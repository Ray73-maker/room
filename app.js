var _m=Object.defineProperty;var mn=(i,e)=>{for(var t in e)_m(i,t,{get:e[t],enumerable:!0})};var Wd=0,Mh=1,Xd=2;var Rs=1,qd=2,yr=3,xi=0,jt=1,an=2,ln=0,Mr=1,go=2,_h=3,Sh=4,cl=5;var Jn=100,Yd=101,Zd=102,Kd=103,jd=104,Cs=200,Jd=201,Qd=202,$d=203,bh=204,wh=205,xo=206,ef=207,vo=208,tf=209,nf=210,sf=211,rf=212,of=213,af=214,Pa=0,Ia=1,La=2,sr=3,Da=4,Na=5,Ua=6,za=7,hl=0,lf=1,cf=2,vi=0,yo=1,Mo=2,_o=3,Ps=4,So=5,bo=6,wo=7,ch="attached",hf="detached",Th=300,Is=301,_r=302,ul=303,dl=304,An=1e3,Yn=1001,Oa=1002,Dt=1003,uf=1004;var To=1005;var zt=1006,fl=1007;var oi=1008;var cn=1009,Ah=1010,Eh=1011,Sr=1012,pl=1013,ai=1014,hn=1015,_t=1016,ml=1017,gl=1018,Vi=1020,Rh=35902,Ch=35899,Ph=1021,Ih=1022,un=1023,Oi=1026,li=1027,as=1028,xl=1029,ls=1030,vl=1031;var yl=1033,Ao=33776,Eo=33777,Ro=33778,Co=33779,Ml=35840,_l=35841,Sl=35842,bl=35843,wl=36196,Tl=37492,Al=37496,El=37488,Rl=37489,Po=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Ul=37813,zl=37814,Ol=37815,Fl=37816,Bl=37817,kl=37818,Gl=37819,Vl=37820,Hl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Io=36285,Kl=36286;var Zr=2300,Fa=2301,Ra=2302,hh=2303,uh=2400,dh=2401,fh=2402;var df=3200;var br=0,ff=1,ci="",Gt="srgb",Kr="srgb-linear",jr="linear",wt="srgb";var Ca=7680;var pf=519,mf=512,gf=513,xf=514,Lh=515,vf=516,yf=517,Dh=518,Nh=519,Mf=35044;var Uh="300 es",Zn=2e3,rr=2001;function Sm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){let i=Jr("canvas");return i.style.display="block",i}var ld={},or=null;function zh(...i){let e="THREE."+i.shift();or?or("log",e,...i):console.log(e,...i)}function Sf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Sf(i);let e="THREE."+i.shift();if(or)or("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Sf(i);let e="THREE."+i.shift();if(or)or("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hr(...i){let e=i.join(" ");e in ld||(ld[e]=!0,nt(...i))}function bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wf={[Pa]:Pa,[La]:Ua,[Da]:Da,[sr]:Na,[Ia]:Ia,[Ua]:La,[za]:za,[Na]:sr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,Wr=Math.PI/180,Ms=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Oh(i,e){return(i%e+e)%e}function wm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tm(i,e,t){return i!==e?(t-i)/(e-i):0}function Xr(i,e,t){return(1-t)*i+t*e}function Am(i,e,t,n){return Xr(i,e,1-Math.exp(-t*n))}function Em(i,e=1){return e-Math.abs(Oh(i,e*2)-e)}function Rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Im(i,e){return i+Math.random()*(e-i)}function Lm(i){return i*(.5-Math.random())}function Dm(i){i!==void 0&&(cd=i);let e=cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nm(i){return i*Wr}function Um(i){return i*Ms}function zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,e){if(e.constructor===Float32Array)return i;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Af(i,e){if(e.constructor===Float32Array)return i;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kn={DEG2RAD:Wr,RAD2DEG:Ms,generateUUID:Ls,clamp:ft,euclideanModulo:Oh,mapLinear:wm,inverseLerp:Tm,lerp:Xr,damp:Am,pingpong:Em,smoothstep:Rm,smootherstep:Cm,randInt:Pm,randFloat:Im,randFloatSpread:Lm,seededRandom:Dm,degToRad:Nm,radToDeg:Um,isPowerOfTwo:zm,ceilPowerOfTwo:Om,floorPowerOfTwo:Fh,setQuaternionFromProperEuler:Fm,normalize:Af,denormalize:Tf},Xh=class Xh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xh.prototype.isVector2=!0;var Be=Xh,xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qh=class qh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qh.prototype.isVector3=!0;var L=qh,Fc=new L,hd=new xt,Yh=class Yh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],M=s[4],S=s[7],b=s[2],w=s[5],x=s[8];return r[0]=o*v+a*y+l*b,r[3]=o*m+a*M+l*w,r[6]=o*g+a*S+l*x,r[1]=c*v+u*y+h*b,r[4]=c*m+u*M+h*w,r[7]=c*g+u*S+h*x,r[2]=f*v+d*y+p*b,r[5]=f*m+d*M+p*w,r[8]=f*g+d*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yh.prototype.isMatrix3=!0;var lt=Yh,Bc=new lt,ud=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var mt=Bm();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=Jr("canvas")),Hs.width=e.width,Hs.height=e.height;let s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},km=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kc(s[o].image)):r.push(kc(s[o]))}else r=kc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Gm=0,Gc=new L,on=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=zt,o=oi,a=un,l=cn,c=i.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ls(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Th;on.DEFAULT_ANISOTROPY=1;var Zh=class Zh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,S=(d+1)/2,b=(g+1)/2,w=(u+f)/4,x=(h+v)/4,_=(p+m)/4;return M>S&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=_/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zh.prototype.isVector4=!0;var gt=Zh,ka=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fi=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},$r=class extends Tt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Fi(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},ll=class ll{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Hm)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ji.crossVectors(n,Nn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ji.crossVectors(n,Nn)),ji.normalize(),oa.crossVectors(Nn,ji),s[0]=ji.x,s[4]=oa.x,s[8]=Nn.x,s[1]=ji.y,s[5]=oa.y,s[9]=Nn.y,s[2]=ji.z,s[6]=oa.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],M=n[7],S=n[11],b=n[15],w=s[0],x=s[4],_=s[8],P=s[12],T=s[1],C=s[5],E=s[9],U=s[13],N=s[2],B=s[6],I=s[10],k=s[14],j=s[3],O=s[7],z=s[11],Y=s[15];return r[0]=o*w+a*T+l*N+c*j,r[4]=o*x+a*C+l*B+c*O,r[8]=o*_+a*E+l*I+c*z,r[12]=o*P+a*U+l*k+c*Y,r[1]=u*w+h*T+f*N+d*j,r[5]=u*x+h*C+f*B+d*O,r[9]=u*_+h*E+f*I+d*z,r[13]=u*P+h*U+f*k+d*Y,r[2]=p*w+v*T+m*N+g*j,r[6]=p*x+v*C+m*B+g*O,r[10]=p*_+v*E+m*I+g*z,r[14]=p*P+v*U+m*k+g*Y,r[3]=y*w+M*T+S*N+b*j,r[7]=y*x+M*C+S*B+b*O,r[11]=y*_+M*E+S*I+b*z,r[15]=y*P+M*U+S*k+b*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=l*d-c*f,M=a*d-c*h,S=a*f-l*h,b=o*d-c*u,w=o*f-l*u,x=o*h-a*u;return t*(v*y-m*M+g*S)-n*(p*y-m*b+g*w)+s*(p*M-v*b+g*x)-r*(p*S-v*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*a-n*o,M=t*l-s*o,S=t*c-r*o,b=n*l-s*a,w=n*c-r*a,x=s*c-r*l,_=u*v-h*p,P=u*m-f*p,T=u*g-d*p,C=h*m-f*v,E=h*g-d*v,U=f*g-d*m,N=y*U-M*E+S*C+b*T-w*P+x*_;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return e[0]=(a*U-l*E+c*C)*B,e[1]=(s*E-n*U-r*C)*B,e[2]=(v*x-m*w+g*b)*B,e[3]=(f*w-h*x-d*b)*B,e[4]=(l*T-o*U-c*P)*B,e[5]=(t*U-s*T+r*P)*B,e[6]=(m*S-p*x-g*M)*B,e[7]=(u*x-f*S+d*M)*B,e[8]=(o*E-a*T+c*_)*B,e[9]=(n*T-t*E-r*_)*B,e[10]=(p*w-v*S+g*y)*B,e[11]=(h*S-u*w-d*y)*B,e[12]=(a*P-o*C-l*_)*B,e[13]=(t*C-n*P+s*_)*B,e[14]=(v*M-p*b-m*y)*B,e[15]=(u*b-h*M+f*y)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,v=o*u,m=o*h,g=a*h,y=l*c,M=l*u,S=l*h,b=n.x,w=n.y,x=n.z;return s[0]=(1-(v+g))*b,s[1]=(d+S)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+M)*x,s[9]=(m-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ni.copy(this);let c=1/o,u=1/a,h=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Zn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===rr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Zn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===rr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ll.prototype.isMatrix4=!0;var et=ll,Ws=new L,ni=new et,Vm=new L(0,0,0),Hm=new L(1,1,1),ji=new L,oa=new L,Nn=new L,fd=new et,pd=new xt,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wm=0,md=new L,Xs=new xt,Pi=new et,aa=new L,zr=new L,Xm=new L,qm=new xt,gd=new L(1,0,0),xd=new L(0,1,0),vd=new L(0,0,1),yd={type:"added"},Ym={type:"removed"},qs={type:"childadded",child:null},Vc={type:"childremoved",child:null},Ht=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new En,n=new xt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new lt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(gd,e)}rotateY(e){return this.rotateOnAxis(xd,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return md.copy(e).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gd,e)}translateY(e){return this.translateOnAxis(xd,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(zr,aa,this.up):Pi.lookAt(aa,zr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Pi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),qs.child=e,this.dispatchEvent(qs),qs.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new L(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},la={h:0,s:0,l:0};function Hc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Oh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Hc(o,r,e+1/3),this.g=Hc(o,r,e),this.b=Hc(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return mt.workingToColorSpace(Mn.copy(this),e),Math.round(ft(Mn.r*255,0,255))*65536+Math.round(ft(Mn.g*255,0,255))*256+Math.round(ft(Mn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Gt){mt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(la);let n=Xr(Ji.h,la.h,t),s=Xr(Ji.s,la.s,t),r=Xr(Ji.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Le;Le.NAMES=Ef;var Bi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new L,Ii=new L,Wc=new L,Li=new L,Ys=new L,Zs=new L,Md=new L,Xc=new L,qc=new L,Yc=new L,Zc=new gt,Kc=new gt,jc=new gt,ts=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Ii.subVectors(n,t),Wc.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Ii),l=ii.dot(Wc),c=Ii.dot(Ii),u=Ii.dot(Wc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zc.setScalar(0),Kc.setScalar(0),jc.setScalar(0),Zc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Ii.subVectors(e,t),ii.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ii.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ys.subVectors(s,n),Zs.subVectors(r,n),Xc.subVectors(e,n);let l=Ys.dot(Xc),c=Zs.dot(Xc);if(l<=0&&c<=0)return t.copy(n);qc.subVectors(e,s);let u=Ys.dot(qc),h=Zs.dot(qc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ys,o);Yc.subVectors(e,r);let d=Ys.dot(Yc),p=Zs.dot(Yc);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Zs,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Md.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Md,a);let g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_n=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),ha.subVectors(this.max,Or),Ks.subVectors(e.a,Or),js.subVectors(e.b,Or),Js.subVectors(e.c,Or),Qi.subVectors(js,Ks),$i.subVectors(Js,js),gs.subVectors(Ks,Js);let t=[0,-Qi.z,Qi.y,0,-$i.z,$i.y,0,-gs.z,gs.y,Qi.z,0,-Qi.x,$i.z,0,-$i.x,gs.z,0,-gs.x,-Qi.y,Qi.x,0,-$i.y,$i.x,0,-gs.y,gs.x,0];return!Jc(t,Ks,js,Js,ha)||(t=[1,0,0,0,1,0,0,0,1],!Jc(t,Ks,js,Js,ha))?!1:(ua.crossVectors(Qi,$i),t=[ua.x,ua.y,ua.z],Jc(t,Ks,js,Js,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new L,new L,new L,new L,new L,new L,new L,new L],si=new L,ca=new _n,Ks=new L,js=new L,Js=new L,Qi=new L,$i=new L,gs=new L,Or=new L,ha=new L,ua=new L,xs=new L;function Jc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),u=n.dot(xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ui=Km();function Km(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function jm(i){Math.abs(i)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),i=ft(i,-65504,65504),Ui.floatView[0]=i;let e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((e&8388607)>>Ui.shiftTable[t])}function Jm(i){let e=i>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(i&1023)]+Ui.exponentTable[e],Ui.floatView[0]}var _s=class{static toHalfFloat(e){return jm(e)}static fromHalfFloat(e){return Jm(e)}},Yt=new L,da=new Be,Qm=0,Vt=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?Bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.array)}};var ki=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ss=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=new _n,Fr=new L,Qc=new L,Kn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$m.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(Qc)),this.expandByPoint(Fr.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},eg=0,qn=new et,$c=new Ht,Qs=new L,Un=new _n,Br=new _n,rn=new L,Rt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sm(e)?Ss:ki)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Un.min,Br.min),Un.expandByPoint(rn),rn.addVectors(Un.max,Br.max),Un.expandByPoint(rn)):(Un.expandByPoint(Br.min),Un.expandByPoint(Br.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),rn.add(Qs)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let u=new L,h=new L,f=new L,d=new Be,p=new Be,v=new Be,m=new L,g=new L;function y(P,T,C){c[P]=c[T]=c[C]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,C),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let E=1/(p.x*v.y-v.x*p.y);isFinite(E)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(E),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(E),a[P].add(m),a[T].add(m),a[C].add(m),l[P].add(g),l[T].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,T=M.length;P<T;++P){let C=M[P],E=C.start,U=C.count;for(let N=E,B=E+U;N<B;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new L,b=new L,w=new L,x=new L;function _(P){w.fromBufferAttribute(s,P),x.copy(w);let T=a[P];S.copy(T),S.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(x,T);let E=b.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,E)}for(let P=0,T=n.count;P<T;++P)c[P]&&_(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new Vt(f,u,h)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eh=new L,tg=new L,ng=new lt,zn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=eh.subVectors(n,t).cross(tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ng.getNormalMatrix(e),s=this.coplanarPoint(eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ig=0,mi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Mr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=wh,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ni=new L,th=new L,fa=new L,pa=new L,hr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){th.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(th);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),a=pa.dot(this.direction),l=-pa.dot(fa),c=pa.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(th).addScaledVector(fa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,S=Math.abs(l),b=Math.abs(c),w=Math.abs(u),x,_,P,T,C,E,U,N,B,I,k,j;if(S>=b&&S>=w?(P=l,E=h,B=p,j=g,l>=0?(x=c,_=u,T=f,C=d,U=v,N=m,I=y,k=M):(x=u,_=c,T=d,C=f,U=m,N=v,I=M,k=y)):b>=w?(P=c,E=f,B=v,j=y,c>=0?(x=u,_=l,T=d,C=h,U=m,N=p,I=M,k=g):(x=l,_=u,T=h,C=d,U=p,N=m,I=g,k=M)):(P=u,E=d,B=m,j=M,u>=0?(x=l,_=c,T=h,C=f,U=p,N=v,I=g,k=y):(x=c,_=l,T=f,C=h,U=v,N=p,I=y,k=g)),P===0)return null;let O=x/P,z=_/P,Y=1/P,te=T-O*E,J=C-z*E,ee=U-O*B,fe=N-z*B,G=I-O*j,W=k-z*j,V=G*fe-W*ee,ne=te*W-J*G,Q=ee*J-fe*te;if(s){if(V<0||ne<0||Q<0)return null}else if((V<0||ne<0||Q<0)&&(V>0||ne>0||Q>0))return null;let K=V+ne+Q;if(K===0)return null;let me=Y*(V*E+ne*B+Q*j);return(K>0?me<0:me>0)?null:this.at(me/K,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=new et,vs=new hr,ma=new Kn,Sd=new L,ga=new L,xa=new L,va=new L,nh=new L,ya=new L,bd=new L,Ma=new L,qe=class extends Ht{constructor(e=new Rt,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(nh.fromBufferAttribute(h,e),o?ya.addScaledVector(nh,u):ya.addScaledVector(nh.sub(t),u))}t.add(ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(ma.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ma,Sd)===null||vs.origin.distanceToSquared(Sd)>(e.far-e.near)**2))&&(_d.copy(r).invert(),vs.copy(e.ray).applyMatrix4(_d),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,b=M;S<b;S+=3){let w=a.getX(S),x=a.getX(S+1),_=a.getX(S+2);s=_a(this,g,e,n,c,u,h,w,x,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=_a(this,o,e,n,c,u,h,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,b=M;S<b;S+=3){let w=S,x=S+1,_=S+2;s=_a(this,g,e,n,c,u,h,w,x,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,M=m+1,S=m+2;s=_a(this,o,e,n,c,u,h,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function sg(i,e,t,n,s,r,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ma);return c<t.near||c>t.far?null:{distance:c,point:Ma.clone(),object:i}}function _a(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ga),i.getVertexPosition(l,xa),i.getVertexPosition(c,va);let u=sg(i,e,t,n,ga,xa,va,bd);if(u){let h=new L;ts.getBarycoord(bd,ga,xa,va,h),s&&(u.uv=ts.getInterpolatedAttribute(s,a,l,c,h,new Be)),r&&(u.uv1=ts.getInterpolatedAttribute(r,a,l,c,h,new Be)),o&&(u.normal=ts.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ts.getNormal(ga,xa,va,f.normal),u.face=f,u.barycoord=h}return u}var kr=new gt,wd=new gt,Td=new gt,rg=new gt,Ad=new et,Sa=new L,ih=new Kn,Ed=new et,sh=new hr,ur=class extends qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ch,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingSphere.expandByPoint(Sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(s),e.ray.intersectsSphere(ih)!==!1&&(Ed.copy(s).invert(),sh.copy(e.ray).applyMatrix4(Ed),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ch?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wd.fromBufferAttribute(s.attributes.skinIndex,e),Td.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(kr.copy(t),t.set(0,0,0,0)):(kr.set(t.x,t.y,t.z,1),t.set(0,0,0)),kr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Td.getComponent(r);if(o!==0){let a=wd.getComponent(r);Ad.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(rg.copy(kr).applyMatrix4(Ad),o)}}return t.isVector4&&(t.w=kr.w),t.applyMatrix4(this.bindMatrixInverse)}},dr=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dn=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Dt,u=Dt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new et,og=new et,fr=class i{constructor(e=[],t=[]){this.uuid=Ls(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:og;Rd.multiplyMatrices(a,t[r]),Rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Dn(t,e,e,un,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(nt("Skeleton: No bone found with UUID:",r),o=new dr),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},bs=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new et,Cd=new et,ba=[],Pd=new _n,ag=new et,Gr=new qe,Vr=new Kn,Cn=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Pd.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(Pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Vr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Cd.multiplyMatrices(n,$s),Gr.matrixWorld=Cd,Gr.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,t.push(l)}ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(s*this.count),s,this.count,as,hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ys=new Kn,lg=new Be(.5,.5),wa=new L,ns=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],M=r[13],S=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,g-p,b-y).normalize(),s[1].setComponents(c+o,d+u,g+p,b+y).normalize(),s[2].setComponents(c+a,d+h,g+v,b+M).normalize(),s[3].setComponents(c-a,d-h,g-v,b-M).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,g-m,b-S).normalize();else if(s[4].setComponents(c-l,d-f,g-m,b-S).normalize(),t===Zn)s[5].setComponents(c+l,d+f,g+m,b+S).normalize();else if(t===rr)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=lg.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Id=new et,Ga=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var eo=class extends on{constructor(e=[],t=Is,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pn=class extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends on{constructor(e,t,n=ai,s,r,o,a=Dt,l=Dt,c,u=Oi,h=1){if(u!==Oi&&u!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},to=class extends ri{constructor(e,t=ai,n=Is,s,r,o=Dt,a=Dt,l,c=Oi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},no=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mt=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function p(v,m,g,y,M,S,b,w,x,_,P){let T=S/x,C=b/_,E=S/2,U=b/2,N=w/2,B=x+1,I=_+1,k=0,j=0,O=new L;for(let z=0;z<I;z++){let Y=z*C-U;for(let te=0;te<B;te++){let J=te*T-E;O[v]=J*y,O[m]=Y*M,O[g]=N,c.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[g]=w>0?1:-1,u.push(O.x,O.y,O.z),h.push(te/x),h.push(1-z/_),k+=1}}for(let z=0;z<_;z++)for(let Y=0;Y<x;Y++){let te=f+Y+B*z,J=f+Y+B*(z+1),ee=f+(Y+1)+B*(z+1),fe=f+(Y+1)+B*z;l.push(te,J,fe),l.push(J,ee,fe),j+=6}a.addGroup(d,j,P),d+=j,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var On=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=n/2,g=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function y(){let S=new L,b=new L,w=0,x=(t-e)/n;for(let _=0;_<=r;_++){let P=[],T=_/r,C=T*(t-e)+e;for(let E=0;E<=s;E++){let U=E/s,N=U*l+a,B=Math.sin(N),I=Math.cos(N);b.x=C*B,b.y=-T*n+m,b.z=C*I,h.push(b.x,b.y,b.z),S.set(B,x,I).normalize(),f.push(S.x,S.y,S.z),d.push(U,1-T),P.push(p++)}v.push(P)}for(let _=0;_<s;_++)for(let P=0;P<r;P++){let T=v[P][_],C=v[P+1][_],E=v[P+1][_+1],U=v[P][_+1];(e>0||P!==0)&&(u.push(T,C,U),w+=3),(t>0||P!==r-1)&&(u.push(C,E,U),w+=3)}c.addGroup(g,w,0),g+=w}function M(S){let b=p,w=new Be,x=new L,_=0,P=S===!0?e:t,T=S===!0?1:-1;for(let E=1;E<=s;E++)h.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let E=0;E<=s;E++){let N=E/s*l+a,B=Math.cos(N),I=Math.sin(N);x.x=P*I,x.y=m*T,x.z=P*B,h.push(x.x,x.y,x.z),f.push(0,T,0),w.x=B*.5+.5,w.y=I*.5*T+.5,d.push(w.x,w.y),p++}for(let E=0;E<s;E++){let U=b+E,N=C+E;S===!0?u.push(N,N+1,U):u.push(N+1,N,U),_+=3}c.addGroup(g,_,S===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var io=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new L,S=new L,b=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],S),d(t[w+2],b),l(M,S,b,y)}function l(y,M,S,b){let w=b+1,x=[];for(let _=0;_<=w;_++){x[_]=[];let P=y.clone().lerp(S,_/w),T=M.clone().lerp(S,_/w),C=w-_;for(let E=0;E<=C;E++)E===0&&_===w?x[_][E]=P:x[_][E]=P.clone().lerp(T,E/C)}for(let _=0;_<w;_++)for(let P=0;P<2*(w-_)-1;P++){let T=Math.floor(P/2);P%2===0?(f(x[_][T+1]),f(x[_+1][T]),f(x[_][T])):(f(x[_][T+1]),f(x[_+1][T+1]),f(x[_+1][T]))}}function c(y){let M=new L;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let S=m(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;o.push(S,1-b)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let M=o[y+0],S=o[y+2],b=o[y+4],w=Math.max(M,S,b),x=Math.min(M,S,b);w>.9&&x<.1&&(M<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let S=y*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function p(){let y=new L,M=new L,S=new L,b=new L,w=new Be,x=new Be,_=new Be;for(let P=0,T=0;P<r.length;P+=9,T+=6){y.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),w.set(o[T+0],o[T+1]),x.set(o[T+2],o[T+3]),_.set(o[T+4],o[T+5]),b.copy(y).add(M).add(S).divideScalar(3);let C=m(b);v(w,T+0,y,C),v(x,T+2,M,C),v(_,T+4,S,C)}}function v(y,M,S,b){b<0&&y.x===1&&(o[M]=y.x-1),S.x===0&&S.z===0&&(o[M]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Be:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new et;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},so=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Va=class extends so{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ld=new L,Dd=new L,rh=new kh,oh=new kh,ah=new kh,pr=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Dd.subVectors(s[0],s[1]).add(s[0]),c=Dd);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),rh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,m),oh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,m),ah.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(rh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),oh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ah.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(rh.calc(l),oh.calc(l),ah.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function cg(i,e){let t=1-i;return t*t*e}function hg(i,e){return 2*(1-i)*i*e}function ug(i,e){return i*i*e}function qr(i,e,t,n){return cg(i,e)+hg(i,t)+ug(i,n)}function dg(i,e){let t=1-i;return t*t*t*e}function fg(i,e){let t=1-i;return 3*t*t*i*e}function pg(i,e){return 3*(1-i)*i*i*e}function mg(i,e){return i*i*i*e}function Yr(i,e,t,n,s){return dg(i,e)+fg(i,t)+pg(i,n)+mg(i,s)}var Ha=class extends jn{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,s.x,r.x,o.x,a.x),Yr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends jn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,s.x,r.x,o.x,a.x),Yr(e,s.y,r.y,o.y,a.y),Yr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends jn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends jn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends jn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends jn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y),qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Nd(a,l.x,c.x,u.x,h.x),Nd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},gg=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:pr,CubicBezierCurve:Ha,CubicBezierCurve3:Wa,EllipseCurve:so,LineCurve:Xa,LineCurve3:qa,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:ro,SplineCurve:Za});var mr=class i extends io{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var oo=class i extends io{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sn=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let M=0;M<c;M++){let S=M*h-r;p.push(S,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,S=y+c*(g+1),b=y+1+c*(g+1),w=y+1+c*g;d.push(M,S,w),d.push(S,b,w)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ws=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,f=new L,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,S=o+M*a,b=e*Math.cos(S),w=Math.sqrt(e*e-b*b),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let P=_/t,T=s+P*r;h.x=-w*Math.cos(T),h.y=b,h.z=w*Math.sin(T),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(P+x,1-M),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let M=u[g][y+1],S=u[g][y],b=u[g+1][y],w=u[g+1][y+1];(g!==0||o>0)&&d.push(M,S,w),(g!==n-1||l<Math.PI)&&d.push(S,b,w)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ao=class i extends Rt{constructor(e=new ro(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Be,u=new L,h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),g()}function m(M){u=e.getPointAt(M/t,u);let S=o.normals[M],b=o.binormals[M];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,_=Math.sin(x),P=-Math.cos(x);l.x=P*S.x+_*b.x,l.y=P*S.y+_*b.y,l.z=P*S.z+_*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let S=1;S<=s;S++){let b=(s+1)*(M-1)+(S-1),w=(s+1)*M+(S-1),x=(s+1)*M+S,_=(s+1)*(M-1)+S;p.push(b,w,_),p.push(w,x,_)}}function y(){for(let M=0;M<=t;M++)for(let S=0;S<=s;S++)c.x=M/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new gg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ud(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function Ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Xt={clone:Ds,merge:bn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gr=class extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fn=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var lo=class extends mi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},co=class extends mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=br,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ka=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=e,a=2*t-n;break;case fh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:o=e,l=2*n-t;break;case fh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,S=d*m-d*v;for(let b=0;b!==a;++b)r[b]=g*o[u+b]+y*o[c+b]+M*o[l+b]+S*o[h+b];return r}},Qa=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},$a=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},el=class extends is{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*f+p*2,y=h[g],M=h[g+1],S=e*f+p*2,b=u[S],w=u[S+1],x=_g(n,t,y,b,s);r[p]=Rf(x,v,M,w,m)}return r}};function Rf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _g(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Rf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Mg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=er(t,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:er(e.times,Array),values:er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:er(e.settings.inTangents,Array),outTangents:er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new el(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){at("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&bm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Fa;var ss=class extends Bn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Zr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="color";var nl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)xt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ho=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Bn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Zr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new rl,ol=class{constructor(e){this.manager=e!==void 0?e:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uo=class extends gi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lh=new et,Fd=new L,Bd=new L,xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fd),Bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===rr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Aa=new L,Ea=new xt,fi=new L,fo=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ea,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Aa,Ea,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new L,kd=new Be,Gd=new Be,Kt=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Gd),t.subVectors(Gd,kd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ph=class extends xr{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},vr=class extends gi{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mh=class extends xr{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},Ts=class extends gi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gi=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends xr{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends gi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},po=class extends gi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var tr=-90,nr=1,os=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(tr,nr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(tr,nr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(tr,nr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(tr,nr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(tr,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},al=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Sg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Sg(){this._document.hidden===!1&&this.reset()}var Vh="\\[\\]\\.:\\/",bg=new RegExp("["+Vh+"]","g"),Hh="[^"+Vh+"]",wg="[^"+Vh.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Ag=/(WCOD+)?/.source.replace("WCOD",wg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Cg=new RegExp("^"+Tg+Ag+Eg+Rg+"$"),Pg=["material","materials","bones","map"],xh=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=xh;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z3=new Float32Array(1);var Vd=new et,Es=class{constructor(e,t,n=0,s=1/0){this.ray=new hr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(e,t=!0,n=[]){return vh(e,this,n,t),n.sort(Hd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vh(e[s],this,n,t);return n.sort(Hd),n}};function Hd(i,e){return i.distance-e.distance}function vh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)vh(r[o],e,t,!0)}}var Kh=class Kh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Kh.prototype.isMatrix2=!0;var yh=Kh;function Wh(i,e,t,n){let s=Ig(n);switch(t){case Ph:return i*e;case as:return i*e/s.components*s.byteLength;case xl:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case Ih:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case yl:return i*e*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:case bl:return Math.max(i,16)*Math.max(e,8)/4;case Ml:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Tl:case El:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case Po:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Io:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ig(i){switch(i){case cn:case Ah:return{byteLength:1,components:1};case Sr:case Eh:case _t:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case ai:case pl:case hn:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i1=`#define PI 3.141592653589793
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
} // validated`,s1=`vec3 transformedNormal = objectNormal;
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
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",h1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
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
}`,_1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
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
#endif`,I1=`uniform sampler2D dfgLUT;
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
}`,L1=`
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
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
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H1=`#if defined( USE_POINTS_UV )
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
#endif`,W1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`#ifdef USE_MORPHTARGETS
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
#endif`,j1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,_x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform float backgroundBlurriness;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Kx=`#define LAMBERT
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
}`,jx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,nv=`#define PHONG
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
}`,iv=`#define STANDARD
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
}`,sv=`#define STANDARD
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
}`,rv=`#define TOON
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
}`,ov=`#define TOON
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
}`,av=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 color;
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
}`,uv=`uniform float rotation;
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
}`,dv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Ng,alphahash_pars_fragment:Ug,alphamap_fragment:zg,alphamap_pars_fragment:Og,alphatest_fragment:Fg,alphatest_pars_fragment:Bg,aomap_fragment:kg,aomap_pars_fragment:Gg,batching_pars_vertex:Vg,batching_vertex:Hg,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:jg,clipping_planes_pars_vertex:Jg,clipping_planes_vertex:Qg,color_fragment:$g,color_pars_fragment:e1,color_pars_vertex:t1,color_vertex:n1,common:i1,defaultnormal_vertex:s1,displacementmap_pars_vertex:r1,displacementmap_vertex:o1,emissivemap_fragment:a1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:h1,envmap_fragment:u1,envmap_common_pars_fragment:d1,envmap_pars_fragment:f1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:T1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:x1,fog_fragment:v1,fog_pars_fragment:y1,gradientmap_pars_fragment:M1,lightmap_pars_fragment:_1,lights_lambert_fragment:S1,lights_lambert_pars_fragment:b1,lights_pars_begin:w1,lights_toon_fragment:A1,lights_toon_pars_fragment:E1,lights_phong_fragment:R1,lights_phong_pars_fragment:C1,lights_physical_fragment:P1,lights_physical_pars_fragment:I1,lights_fragment_begin:L1,lights_fragment_maps:D1,lights_fragment_end:N1,lightprobes_pars_fragment:U1,logdepthbuf_fragment:z1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:B1,map_fragment:k1,map_pars_fragment:G1,map_particle_fragment:V1,map_particle_pars_fragment:H1,metalnessmap_fragment:W1,metalnessmap_pars_fragment:X1,morphinstance_vertex:q1,morphcolor_vertex:Y1,morphnormal_vertex:Z1,morphtarget_pars_vertex:K1,morphtarget_vertex:j1,normal_fragment_begin:J1,normal_fragment_maps:Q1,normal_pars_fragment:$1,normal_pars_vertex:ex,normal_vertex:tx,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ox,opaque_fragment:ax,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:dx,roughnessmap_fragment:fx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:Mx,skinning_vertex:_x,skinnormal_vertex:Sx,specularmap_fragment:bx,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ax,transmission_fragment:Ex,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Px,uv_vertex:Ix,worldpos_vertex:Lx,background_vert:Dx,background_frag:Nx,backgroundCube_vert:Ux,backgroundCube_frag:zx,cube_vert:Ox,cube_frag:Fx,depth_vert:Bx,depth_frag:kx,distance_vert:Gx,distance_frag:Vx,equirect_vert:Hx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:Zx,meshlambert_vert:Kx,meshlambert_frag:jx,meshmatcap_vert:Jx,meshmatcap_frag:Qx,meshnormal_vert:$x,meshnormal_frag:ev,meshphong_vert:tv,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:lv,shadow_vert:cv,shadow_frag:hv,sprite_vert:uv,sprite_frag:dv},Ye={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Mi={basic:{uniforms:bn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:bn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:bn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:bn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:bn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Le(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:bn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:bn([Ye.points,Ye.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:bn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:bn([Ye.common,Ye.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:bn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:bn([Ye.sprite,Ye.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:bn([Ye.common,Ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:bn([Ye.lights,Ye.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Mi.physical={uniforms:bn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var jl={r:0,b:0,g:0},fv=new et,Qf=new lt;Qf.set(-1,0,0,0,1,0,0,0,1);function pv(i,e,t,n,s,r){let o=new Le(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let S=y.backgroundBlurriness>0;M=e.get(M,S)}return M}function p(y){let M=!1,S=d(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,M){let S=d(M);S&&S.isCubeTexture?(c===void 0&&(c=new qe(new Mt(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Ds(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qf),c.material.toneMapped=mt.getTransfer(S.colorSpace)!==wt,(u!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new qe(new Sn(2,2),new vt({name:"BackgroundMaterial",uniforms:Ds(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=mt.getTransfer(S.colorSpace)!==wt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(jl,Gh(i)),t.buffers.color.setClear(jl.r,jl.g,jl.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:v,dispose:g}}function mv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,E,U,N,B){let I=!1,k=h(C,N,U,E);r!==k&&(r=k,c(r.object)),I=d(C,N,U,B),I&&p(C,N,U,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,S(C,E,U,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,E,U,N){let B=N.wireframe===!0,I=n[E.id];I===void 0&&(I={},n[E.id]=I);let k=C.isInstancedMesh===!0?C.id:0,j=I[k];j===void 0&&(j={},I[k]=j);let O=j[U.id];O===void 0&&(O={},j[U.id]=O);let z=O[B];return z===void 0&&(z=f(l()),O[B]=z),z}function f(C){let E=[],U=[],N=[];for(let B=0;B<t;B++)E[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:U,attributeDivisors:N,object:C,attributes:{},index:null}}function d(C,E,U,N){let B=r.attributes,I=E.attributes,k=0,j=U.getAttributes();for(let O in j)if(j[O].location>=0){let Y=B[O],te=I[O];if(te===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),Y===void 0||Y.attribute!==te||te&&Y.data!==te.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function p(C,E,U,N){let B={},I=E.attributes,k=0,j=U.getAttributes();for(let O in j)if(j[O].location>=0){let Y=I[O];Y===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));let te={};te.attribute=Y,Y&&Y.data&&(te.data=Y.data),B[O]=te,k++}r.attributes=B,r.attributesNum=k,r.index=N}function v(){let C=r.newAttributes;for(let E=0,U=C.length;E<U;E++)C[E]=0}function m(C){g(C,0)}function g(C,E){let U=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;U[C]=1,N[C]===0&&(i.enableVertexAttribArray(C),N[C]=1),B[C]!==E&&(i.vertexAttribDivisor(C,E),B[C]=E)}function y(){let C=r.newAttributes,E=r.enabledAttributes;for(let U=0,N=E.length;U<N;U++)E[U]!==C[U]&&(i.disableVertexAttribArray(U),E[U]=0)}function M(C,E,U,N,B,I,k){k===!0?i.vertexAttribIPointer(C,E,U,B,I):i.vertexAttribPointer(C,E,U,N,B,I)}function S(C,E,U,N){v();let B=N.attributes,I=U.getAttributes(),k=E.defaultAttributeValues;for(let j in I){let O=I[j];if(O.location>=0){let z=B[j];if(z===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let Y=z.normalized,te=z.itemSize,J=e.get(z);if(J===void 0)continue;let ee=J.buffer,fe=J.type,G=J.bytesPerElement,W=fe===i.INT||fe===i.UNSIGNED_INT||z.gpuType===pl;if(z.isInterleavedBufferAttribute){let V=z.data,ne=V.isInterleavedBuffer===!0?V.stride:V.itemSize,Q=z.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)g(O.location+K,V.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let K=0;K<O.locationSize;K++)m(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let K=0;K<O.locationSize;K++)M(O.location+K,te/O.locationSize,fe,Y,ne*G,(Q+te/O.locationSize*K)*G,W)}else{if(z.isInstancedBufferAttribute){for(let V=0;V<O.locationSize;V++)g(O.location+V,z.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let V=0;V<O.locationSize;V++)m(O.location+V);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let V=0;V<O.locationSize;V++)M(O.location+V,te/O.locationSize,fe,Y,te*G,te/O.locationSize*V*G,W)}}else if(k!==void 0){let Y=k[j];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(O.location,Y);break;case 3:i.vertexAttrib3fv(O.location,Y);break;case 4:i.vertexAttrib4fv(O.location,Y);break;default:i.vertexAttrib1fv(O.location,Y)}}}}y()}function b(){P();for(let C in n){let E=n[C];for(let U in E){let N=E[U];for(let B in N){let I=N[B];for(let k in I)u(I[k].object),delete I[k];delete N[B]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let E=n[C.id];for(let U in E){let N=E[U];for(let B in N){let I=N[B];for(let k in I)u(I[k].object),delete I[k];delete N[B]}}delete n[C.id]}function x(C){for(let E in n){let U=n[E];for(let N in U){let B=U[N];if(B[C.id]===void 0)continue;let I=B[C.id];for(let k in I)u(I[k].object),delete I[k];delete B[C.id]}}}function _(C){for(let E in n){let U=n[E],N=C.isInstancedMesh===!0?C.id:0,B=U[N];if(B!==void 0){for(let I in B){let k=B[I];for(let j in k)u(k[j].object),delete k[j];delete B[I]}delete U[N],Object.keys(U).length===0&&delete n[E]}}}function P(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function gv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===_t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==cn&&x!==hn&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:b,samples:w}}function vv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zn,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,M=y*4,S=g.clippingState||null;l.value=S,S=u(p,f,M,d);for(let b=0;b!==M;++b)S[b]=t[b];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,S=d;M!==v;++M,S+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Ns=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ln});r.uniforms.tEquirect.value=t;let o=new qe(s,r),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=zt),new os(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Pf=256,yv=3,Mv=20,$f=256,e0=16,_v=3,Sv=new L,bv=new Le,Tr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new os(1,10,null),this._boxMesh=new qe(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Sv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(bv));let m=new os(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pf,Fh(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===_r?this._setSize(e.image.length===0?Pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=If(e,!1,!1),n=Math.log2(e)-yv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=If(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Is||e.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wv(),this._integrationMaterial=Tv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/e0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-_v)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/($f*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Av());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function If(i,e,t){return new Ns(i,{minFilter:oi,generateMipmaps:e,type:_t,colorSpace:Kr,depthBuffer:t})}function No(i,e,t){return new vt({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:jt,blending:ln,depthTest:!1,depthWrite:!1})}function wv(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$f}u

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
	`)}function Tv(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function Av(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mv}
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
	`)}function Lf(){return No("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Df(){return No("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ev(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ul||d===dl)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Ns(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ul||d===dl,v=d===Is||d===_r;if(p||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Tr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Tr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===ul?f.mapping=Is:d===dl&&(f.mapping=_r),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Rv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hr("WebGLRenderer: "+n+" extension not supported."),s}}}function Cv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?Ss:ki,S=new M(Math.ceil(y/3)*6,1),b=S.array;if(v!==null){let x=v.array;g=v.version;for(let _=0,P=0;_<y;_+=3){let T=x[_+0],C=x[_+1],E=x[_+2];b[P++]=T,b[P++]=C,b[P++]=C,b[P++]=E,b[P++]=E,b[P++]=T}}else{g=m.version;for(let x=0,_=0;x<y;x+=3){let P=x+0,T=x+1,C=x+2;b[_++]=P,b[_++]=T,b[_++]=T,b[_++]=C,b[_++]=C,b[_++]=P}}S.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,S)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Pv(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lv(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*b*4*h),x=new Qr(w,S,b,h);x.type=hn,x.needsUpdate=!0;let _=M*4;for(let T=0;T<h;T++){let C=m[T],E=g[T],U=y[T],N=S*b*4*T;for(let B=0;B<C.count;B++){let I=B*_;d===!0&&(s.fromBufferAttribute(C,B),w[N+I+0]=s.x,w[N+I+1]=s.y,w[N+I+2]=s.z,w[N+I+3]=0),p===!0&&(s.fromBufferAttribute(E,B),w[N+I+4]=s.x,w[N+I+5]=s.y,w[N+I+6]=s.z,w[N+I+7]=0),v===!0&&(s.fromBufferAttribute(U,B),w[N+I+8]=s.x,w[N+I+9]=s.y,w[N+I+10]=s.z,w[N+I+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Be(S,b)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Dv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Nv={[yo]:"LINEAR_TONE_MAPPING",[Mo]:"REINHARD_TONE_MAPPING",[_o]:"CINEON_TONE_MAPPING",[Ps]:"ACES_FILMIC_TONE_MAPPING",[bo]:"AGX_TONE_MAPPING",[wo]:"NEUTRAL_TONE_MAPPING",[So]:"CUSTOM_TONE_MAPPING"};function Uv(i,e,t,n,s,r){let o=new Tt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Rt;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qe(u,h),d=new Gi(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,M=[],S=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let x=0;x<M.length;x++){let _=M[x];_.setSize&&_.setSize(b,w)}},this.setEffects=function(b){M=b,S=M.length>0&&M[0].isRenderPass===!0;let w=o.width,x=o.height;M.length>0&&a===null&&(a=new Tt(w,x,{type:_t,depthBuffer:!1,stencilBuffer:!1}),l=new Tt(w,x,{type:_t,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&M.some(P=>P.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new ri(w,x),r===!0&&(c.format=li,c.type=Vi)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let P=0;P<M.length;P++){let T=M[P];T.setSize&&T.setSize(w,x),_&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===vi&&M.length===0)return!1;if(y=w,w!==null){let x=w.width,_=w.height;(o.width!==x||o.height!==_)&&this.setSize(x,_)}return S===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(b,w){b.toneMapping=g,m=!0;let x=o,_=a;for(let P=0;P<M.length;P++){let T=M[P];T.enabled!==!1&&(T.render(b,_,x,w),T.needsSwap!==!1&&(x=_,_=_===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,h.defines={},mt.getTransfer(p)===wt&&(h.defines.SRGB_TRANSFER="");let P=Nv[v];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var t0=new on,n0=new ri(1,1),i0=new to(1),s0=new Qr,r0=new Fi,o0=new eo,Nf=[],Uf=[],zf=new Float32Array(16),Of=new Float32Array(9),Ff=new Float32Array(4);function Ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $l(i,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),Qt(t,n)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),Qt(t,n)}}function Vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),Qt(t,n)}}function Hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function ec(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function Jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(n0):r=t0,t.setTexture2D(e||r,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||r0,s)}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(i0):r=o0,t.setTextureCube(e||r,s)}function e2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||s0,s)}function t2(i){switch(i){case 5126:return zv;case 35664:return Ov;case 35665:return Fv;case 35666:return Bv;case 35674:return kv;case 35675:return Gv;case 35676:return Vv;case 5124:case 35670:return Hv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return Zv;case 36295:return Kv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return e2}}function n2(i,e){i.uniform1fv(this.addr,e)}function i2(i,e){let t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function s2(i,e){let t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function r2(i,e){let t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function o2(i,e){let t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a2(i,e){let t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l2(i,e){let t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c2(i,e){i.uniform1iv(this.addr,e)}function h2(i,e){i.uniform2iv(this.addr,e)}function u2(i,e){i.uniform3iv(this.addr,e)}function d2(i,e){i.uniform4iv(this.addr,e)}function f2(i,e){i.uniform1uiv(this.addr,e)}function p2(i,e){i.uniform2uiv(this.addr,e)}function m2(i,e){i.uniform3uiv(this.addr,e)}function g2(i,e){i.uniform4uiv(this.addr,e)}function x2(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ec(n0):o=t0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function v2(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||r0,r[o])}function y2(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ec(i0):o=o0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function M2(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||s0,r[o])}function _2(i){switch(i){case 5126:return n2;case 35664:return i2;case 35665:return s2;case 35666:return r2;case 35674:return o2;case 35675:return a2;case 35676:return l2;case 5124:case 35670:return c2;case 35667:case 35671:return h2;case 35668:case 35672:return u2;case 35669:case 35673:return d2;case 5125:return f2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return y2;case 36289:case 36303:case 36311:case 36292:return M2}}var Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t2(t.type)}},$h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_2(t.type)}},eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},jh=/(\w+)(\])?(\[|\.)?/g;function Bf(i,e){i.seq.push(e),i.map[e.id]=e}function S2(i,e,t){let n=i.name,s=n.length;for(jh.lastIndex=0;;){let r=jh.exec(n),o=jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bf(t,c===void 0?new Qh(a,i,e):new $h(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new eu(a),Bf(t,h)),t=h}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);S2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var b2=37297,w2=0;function T2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gf=new lt;function A2(i){mt._getMatrix(Gf,mt.workingColorSpace,i);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+T2(i.getShaderSource(e),a)}else return r}function E2(i,e){let t=A2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R2={[yo]:"Linear",[Mo]:"Reinhard",[_o]:"Cineon",[Ps]:"ACESFilmic",[bo]:"AgX",[wo]:"Neutral",[So]:"Custom"};function C2(i,e){let t=R2[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new L;function P2(){mt.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function L2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Do(i){return i!==""}function Hf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(N2,U2)}function U2(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tu(t)}var z2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(i){return i.replace(z2,O2)}function O2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var F2={[Rs]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function B2(i){return F2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k2={[_r]:"ENVMAP_MODE_REFRACTION"};function G2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":k2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V2={[hl]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};function H2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":V2[i.combine]||"ENVMAP_BLENDING_NONE"}function W2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=B2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=G2(t),h=H2(t),f=I2(t),d=L2(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Do).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Do).join(`
`),m.length>0&&(m+=`
`)):(v=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),m=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ct.tonemapping_pars_fragment:"",t.toneMapping!==vi?C2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,E2("linearToOutputTexel",t.outputColorSpace),P2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),o=tu(o),o=Hf(o,t),o=Wf(o,t),a=tu(a),a=Hf(a,t),a=Wf(a,t),o=Xf(o),a=Xf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,M=g+m+a,S=kf(s,s.VERTEX_SHADER,y),b=kf(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",E=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(b)||"",N=C.trim(),B=E.trim(),I=U.trim(),k=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,b);else{let O=Vf(s,S,"vertex"),z=Vf(s,b,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+O+`
`+z)}else N!==""?nt("WebGLProgram: Program Info Log:",N):(B===""||I==="")&&(j=!1);j&&(T.diagnostics={runnable:k,programLog:N,vertexShader:{log:B,prefix:v},fragmentShader:{log:I,prefix:m}})}s.deleteShader(S),s.deleteShader(b),x=new wr(s,p),_=D2(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,b2)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=b,this}var X2=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iu(e),t.set(e,n)),n}},iu=class{constructor(e){this.id=X2++,this.code=e,this.usedTimes=0}};function q2(i){return i===ls||i===Po||i===Io}function Y2(i,e,t,n,s,r){let o=new lr,a=new nu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,_,P,T,C,E){let U=T.fog,N=C.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||B,I),j=f[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Y=z!==void 0?z.length:0,te=0;N.morphAttributes.position!==void 0&&(te=1),N.morphAttributes.normal!==void 0&&(te=2),N.morphAttributes.color!==void 0&&(te=3);let J,ee,fe,G;if(j){let We=Mi[j];J=We.vertexShader,ee=We.fragmentShader}else{J=x.vertexShader,ee=x.fragmentShader;let We=a.getVertexShaderStage(x),ut=a.getFragmentShaderStage(x);a.update(x,We,ut),fe=We.id,G=ut.id}let W=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),ne=C.isInstancedMesh===!0,Q=C.isBatchedMesh===!0,K=!!x.map,me=!!x.matcap,he=!!k,q=he&&k.isPMREMTexture===!0,se=!!x.aoMap,ge=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,Ge=!!x.displacementMap,ce=!!x.emissiveMap,Se=!!x.metalnessMap,Te=!!x.roughnessMap,Ie=x.anisotropy>0,Z=x.clearcoat>0,Ze=x.diffuseRoughness>0,De=x.dispersion>0,pe=x.retroreflectivity>0,re=x.iridescence>0,Ne=x.sheen>0,Ae=x.transmission>0,ze=Ie&&!!x.anisotropyMap,D=Z&&!!x.clearcoatMap,A=Z&&!!x.clearcoatNormalMap,$=Z&&!!x.clearcoatRoughnessMap,Me=Ze&&!!x.diffuseRoughnessMap,de=re&&!!x.iridescenceMap,we=re&&!!x.iridescenceThicknessMap,Ce=Ne&&!!x.sheenColorMap,F=Ne&&!!x.sheenRoughnessMap,ie=!!x.specularMap,ve=!!x.specularColorMap,X=!!x.specularIntensityMap,_e=Ae&&!!x.transmissionMap,ye=Ae&&!!x.thicknessMap,Oe=!!x.gradientMap,Ue=!!x.alphaMap,ke=x.alphaTest>0,Ke=!!x.alphaHash,st=!!x.extensions,Pe=vi;x.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let tt=q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,it={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:J,fragmentShader:ee,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:G,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Q,batchingColor:Q&&C._colorsTexture!==null,instancing:ne,instancingColor:ne&&C.instanceColor!==null,instancingMorph:ne&&C.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:K,matcap:me,envMap:he,envMapMode:he&&k.mapping,envMapPMREM:q,envMapMaxLod:q?tt.length-1:null,envMapSize:q?tt[0].width:null,aoMap:se,lightMap:ge,bumpMap:xe,normalMap:be,displacementMap:Ge,emissiveMap:ce,normalMapObjectSpace:be&&x.normalMapType===ff,normalMapTangentSpace:be&&x.normalMapType===br,packedNormalMap:be&&x.normalMapType===br&&q2(x.normalMap.format),metalnessMap:Se,roughnessMap:Te,anisotropy:Ie,anisotropyMap:ze,clearcoat:Z,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Ze,diffuseRoughnessMap:Me,dispersion:De,retroreflection:pe,iridescence:re,iridescenceMap:de,iridescenceThicknessMap:we,sheen:Ne,sheenColorMap:Ce,sheenRoughnessMap:F,specularMap:ie,specularColorMap:ve,specularIntensityMap:X,transmission:Ae,transmissionMap:_e,thicknessMap:ye,gradientMap:Oe,opaque:x.transparent===!1&&x.blending===Mr&&x.alphaToCoverage===!1,alphaMap:Ue,alphaTest:ke,alphaHash:Ke,combine:x.combine,mapUv:K&&d(x.map.channel),aoMapUv:se&&d(x.aoMap.channel),lightMapUv:ge&&d(x.lightMap.channel),bumpMapUv:xe&&d(x.bumpMap.channel),normalMapUv:be&&d(x.normalMap.channel),displacementMapUv:Ge&&d(x.displacementMap.channel),emissiveMapUv:ce&&d(x.emissiveMap.channel),metalnessMapUv:Se&&d(x.metalnessMap.channel),roughnessMapUv:Te&&d(x.roughnessMap.channel),anisotropyMapUv:ze&&d(x.anisotropyMap.channel),clearcoatMapUv:D&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:F&&d(x.sheenRoughnessMap.channel),specularMapUv:ie&&d(x.specularMap.channel),specularColorMapUv:ve&&d(x.specularColorMap.channel),specularIntensityMapUv:X&&d(x.specularIntensityMap.channel),transmissionMapUv:_e&&d(x.transmissionMap.channel),thicknessMapUv:ye&&d(x.thicknessMap.channel),alphaMapUv:Ue&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(be||Ie),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(K||Ue),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:V,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:te,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:E.filter(We=>We.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:K&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:ce&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===an,flipSided:x.side===jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:st&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&x.extensions.multiDraw===!0||Q)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function v(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)_.push(P),_.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(_,x),g(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function m(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let _=f[x.type],P;if(_){let T=Mi[_];P=Xt.clone(T.uniforms)}else P=x.uniforms;return P}function M(x,_){let P=u.get(_);return P!==void 0?++P.usedTimes:(P=new W2(i,_,x,s),c.push(P),u.set(_,P)),P}function S(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:w}}function Z2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function K2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(f,d,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,v,m,g){let y=a(f,d,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||K2),n.length>1&&n.sort(d||Yf),s.length>1&&s.sort(d||Yf)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function j2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Zf,i.set(n,[o])):s>=r.length?(o=new Zf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function J2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Q2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $2=0;function ey(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ty(i){let e=new J2,t=Q2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new et,o=new et;function a(c){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,y=0,M=0,S=0,b=0,w=0,x=0,_=0,P=0,T=0;c.sort(ey);for(let E=0,U=c.length;E<U;E++){let N=c[E],B=N.color,I=N.intensity,k=N.distance,j=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ls?j=N.shadow.map.texture:j=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*I,h+=B.g*I,f+=B.b*I;else if(N.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(N.sh.coefficients[O],I);T++}else if(N.isSunLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,Y=t.get(N);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=j;let te=z.getViewportCount();for(let J=0;J<te;J++)n.sunShadowMatrix[v+J]=z.getMatrix(J),n.sunShadowCascade[v+J]=z._cascadeData[J];v+=te,p++}n.sun[d]=O,d++}else if(N.isDirectionalLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,Y=t.get(N);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=N.shadow.matrix,b++}n.directional[m]=O,m++}else if(N.isSpotLight){let O=e.get(N);O.position.setFromMatrixPosition(N.matrixWorld),O.color.copy(B).multiplyScalar(I),O.distance=k,O.coneCos=Math.cos(N.angle),O.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),O.decay=N.decay,n.spot[y]=O;let z=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,z.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[y]=z.matrix,N.castShadow){let Y=t.get(N);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=j,x++}y++}else if(N.isRectAreaLight){let O=e.get(N);O.color.copy(B).multiplyScalar(I),O.halfWidth.set(N.width*.5,0,0),O.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=O,M++}else if(N.isPointLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),O.distance=N.distance,O.decay=N.decay,N.castShadow){let z=N.shadow,Y=t.get(N);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=N.shadow.matrix,w++}n.point[g]=O,g++}else if(N.isHemisphereLight){let O=e.get(N);O.skyColor.copy(N.color).multiplyScalar(I),O.groundColor.copy(N.groundColor).multiplyScalar(I),n.hemi[S]=O,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==M||C.hemiLength!==S||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==_||C.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-P,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=T,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=M,C.hemiLength=S,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=_,C.numLightProbes=T,n.version=$2++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let S=c[y];if(S.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(S.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Kf(i){let e=new ty(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ny(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Kf(i),e.set(s,[a])):r>=o.length?(a=new Kf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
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
}`,ry=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],oy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],jf=new et,Lo=new L,Jh=new L;function ay(i,e,t){let n=new ns,s=new Be,r=new Be,o=new gt,a=new Ka,l=new ja,c={},u=t.maxTextureSize,h={[xi]:jt,[jt]:xi,[an]:an},f=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:iy,fragmentShader:sy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(w,x,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===qd&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let P=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),E=i.state;E.setBlending(ln),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=w.length;N<B;N++){let I=w[N],k=I.shadow;if(k===void 0){nt("WebGLShadowMap:",I,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=O,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===yr){if(I.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Tt(s.x,s.y,{format:ls,type:_t,minFilter:zt,magFilter:zt,generateMipmaps:!1}),k.map.texture.name=I.name+".shadowMap",k.map.depthTexture=new ri(s.x,s.y,hn),k.map.depthTexture.name=I.name+".shadowMapDepth",k.map.depthTexture.format=Oi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dt,k.map.depthTexture.magFilter=Dt}else I.isPointLight?(k.map=new Ns(s.x),k.map.depthTexture=new to(s.x,ai)):(k.map=new Tt(s.x,s.y),k.map.depthTexture=new ri(s.x,s.y,ai)),k.map.depthTexture.name=I.name+".shadowMap",k.map.depthTexture.format=Oi,this.type===Rs?(k.map.depthTexture.compareFunction=O?Dh:Lh,k.map.depthTexture.minFilter=zt,k.map.depthTexture.magFilter=zt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dt,k.map.depthTexture.magFilter=Dt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();I.isPointLight!==!0&&k.updateMatrices(I,_);let Y=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:_.layers;for(let te=0;te<z;te++){let J=k.getCamera(te);if(I.isPointLight){let ee=k.camera,fe=k.matrix,G=I.distance||ee.far;G!==ee.far&&(ee.far=G,ee.updateProjectionMatrix()),Lo.setFromMatrixPosition(I.matrixWorld),ee.position.copy(Lo),Jh.copy(ee.position),Jh.add(ry[te]),ee.up.copy(oy[te]),ee.lookAt(Jh),ee.updateMatrixWorld(),fe.makeTranslation(-Lo.x,-Lo.y,-Lo.z),jf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),k._frustum.setFromProjectionMatrix(jf,ee.coordinateSystem,ee.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,te),i.clear();else{te===0&&(i.setRenderTarget(k.map),i.clear());let ee=k.getViewport(te);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),E.viewport(o)}n=k.getFrustum(te),S(x,_,J,I,Y,this.type)}k.isPointLightShadow!==!0&&this.type===yr&&y(k,_),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,T,C)};function y(w,x){let _=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Tt(s.x,s.y,{format:ls,type:_t}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,_,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,_,d,v,null)}function M(w,x,_,P){let T=null,C=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=_.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let E=T.uuid,U=x.uuid,N=c[E];N===void 0&&(N={},c[E]=N);let B=N[U];B===void 0&&(B=T.clone(),N[U]=B,x.addEventListener("dispose",b)),T=B}if(T.visible=x.visible,T.wireframe=x.wireframe,P===yr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:h[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let E=i.properties.get(T);E.light=_}return T}function S(w,x,_,P,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===yr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let N=e.update(w),B=w.material;if(Array.isArray(B)){let I=N.groups;for(let k=0,j=I.length;k<j;k++){let O=I[k],z=B[O.materialIndex];if(z&&z.visible){let Y=M(w,z,P,C);w.onBeforeShadow(i,w,x,_,N,Y,O),i.renderBufferDirect(_,null,N,Y,w,O),w.onAfterShadow(i,w,x,_,N,Y,O)}}}else if(B.visible){let I=M(w,B,P,C);w.onBeforeShadow(i,w,x,_,N,I,null),i.renderBufferDirect(_,null,N,I,w,null),w.onAfterShadow(i,w,x,_,N,I,null)}}let U=w.children;for(let N=0,B=U.length;N<B;N++)S(U[N],x,_,P,T,C)}function b(w){w.target.removeEventListener("dispose",b);for(let _ in c){let P=c[_],T=w.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function ly(i,e){function t(){let X=!1,_e=new gt,ye=null,Oe=new gt(0,0,0,0);return{setMask:function(Ue){ye!==Ue&&!X&&(i.colorMask(Ue,Ue,Ue,Ue),ye=Ue)},setLocked:function(Ue){X=Ue},setClear:function(Ue,ke,Ke,st,Pe){Pe===!0&&(Ue*=st,ke*=st,Ke*=st),_e.set(Ue,ke,Ke,st),Oe.equals(_e)===!1&&(i.clearColor(Ue,ke,Ke,st),Oe.copy(_e))},reset:function(){X=!1,ye=null,Oe.set(-1,0,0,0)}}}function n(){let X=!1,_e=!1,ye=null,Oe=null,Ue=null;return{setReversed:function(ke){if(_e!==ke){let Ke=e.get("EXT_clip_control");ke?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),_e=ke;let st=Ue;Ue=null,this.setClear(st)}},getReversed:function(){return _e},setTest:function(ke){ke?V(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(ke){ye!==ke&&!X&&(i.depthMask(ke),ye=ke)},setFunc:function(ke){if(_e&&(ke=wf[ke]),Oe!==ke){switch(ke){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=ke}},setLocked:function(ke){X=ke},setClear:function(ke){Ue!==ke&&(Ue=ke,_e&&(ke=1-ke),i.clearDepth(ke))},reset:function(){X=!1,ye=null,Oe=null,Ue=null,_e=!1}}}function s(){let X=!1,_e=null,ye=null,Oe=null,Ue=null,ke=null,Ke=null,st=null,Pe=null;return{setTest:function(tt){X||(tt?V(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(tt){_e!==tt&&!X&&(i.stencilMask(tt),_e=tt)},setFunc:function(tt,it,We){(ye!==tt||Oe!==it||Ue!==We)&&(i.stencilFunc(tt,it,We),ye=tt,Oe=it,Ue=We)},setOp:function(tt,it,We){(ke!==tt||Ke!==it||st!==We)&&(i.stencilOp(tt,it,We),ke=tt,Ke=it,st=We)},setLocked:function(tt){X=tt},setClear:function(tt){Pe!==tt&&(i.clearStencil(tt),Pe=tt)},reset:function(){X=!1,_e=null,ye=null,Oe=null,Ue=null,ke=null,Ke=null,st=null,Pe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,S=null,b=null,w=null,x=null,_=new Le(0,0,0),P=0,T=!1,C=null,E=null,U=null,N=null,B=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=j>=1):O.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=j>=2);let z=null,Y={},te=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),ee=new gt().fromArray(te),fe=new gt().fromArray(J);function G(X,_e,ye,Oe){let Ue=new Uint8Array(4),ke=i.createTexture();i.bindTexture(X,ke),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<ye;Ke++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(_e+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return ke}let W={};W[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(sr),xe(!1),be(Mh),V(i.CULL_FACE),se(ln);function V(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function ne(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function Q(X,_e){return f[X]!==_e?(i.bindFramebuffer(X,_e),f[X]=_e,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_e),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function K(X,_e){let ye=p,Oe=!1;if(X){ye=d.get(_e),ye===void 0&&(ye=[],d.set(_e,ye));let Ue=X.textures;if(ye.length!==Ue.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let ke=0,Ke=Ue.length;ke<Ke;ke++)ye[ke]=i.COLOR_ATTACHMENT0+ke;ye.length=Ue.length,Oe=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(ye)}function me(X){return v!==X?(i.useProgram(X),v=X,!0):!1}let he={[Jn]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[Zd]:i.FUNC_REVERSE_SUBTRACT};he[Kd]=i.MIN,he[jd]=i.MAX;let q={[Cs]:i.ZERO,[Jd]:i.ONE,[Qd]:i.SRC_COLOR,[bh]:i.SRC_ALPHA,[nf]:i.SRC_ALPHA_SATURATE,[vo]:i.DST_COLOR,[xo]:i.DST_ALPHA,[$d]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[tf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[rf]:i.ONE_MINUS_CONSTANT_COLOR,[of]:i.CONSTANT_ALPHA,[af]:i.ONE_MINUS_CONSTANT_ALPHA};function se(X,_e,ye,Oe,Ue,ke,Ke,st,Pe,tt){if(X===ln){m===!0&&(ne(i.BLEND),m=!1);return}if(m===!1&&(V(i.BLEND),m=!0),X!==cl){if(X!==g||tt!==T){if((y!==Jn||b!==Jn)&&(i.blendEquation(i.FUNC_ADD),y=Jn,b=Jn),tt)switch(X){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",X);break}else switch(X){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",X);break}M=null,S=null,w=null,x=null,_.set(0,0,0),P=0,g=X,T=tt}return}Ue=Ue||_e,ke=ke||ye,Ke=Ke||Oe,(_e!==y||Ue!==b)&&(i.blendEquationSeparate(he[_e],he[Ue]),y=_e,b=Ue),(ye!==M||Oe!==S||ke!==w||Ke!==x)&&(i.blendFuncSeparate(q[ye],q[Oe],q[ke],q[Ke]),M=ye,S=Oe,w=ke,x=Ke),(st.equals(_)===!1||Pe!==P)&&(i.blendColor(st.r,st.g,st.b,Pe),_.copy(st),P=Pe),g=X,T=!1}function ge(X,_e){X.side===an?ne(i.CULL_FACE):V(i.CULL_FACE);let ye=X.side===jt;_e&&(ye=!ye),xe(ye),X.blending===Mr&&X.transparent===!1?se(ln):se(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Oe=X.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ce(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(X){C!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),C=X)}function be(X){X!==Wd?(V(i.CULL_FACE),X!==E&&(X===Mh?i.cullFace(i.BACK):X===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),E=X}function Ge(X){X!==U&&(k&&i.lineWidth(X),U=X)}function ce(X,_e,ye){X?(V(i.POLYGON_OFFSET_FILL),(N!==_e||B!==ye)&&(N=_e,B=ye,o.getReversed()&&(_e=-_e,ye=-ye),i.polygonOffset(_e,ye))):ne(i.POLYGON_OFFSET_FILL)}function Se(X){X?V(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function Te(X){X===void 0&&(X=i.TEXTURE0+I-1),z!==X&&(i.activeTexture(X),z=X)}function Ie(X,_e,ye){ye===void 0&&(z===null?ye=i.TEXTURE0+I-1:ye=z);let Oe=Y[ye];Oe===void 0&&(Oe={type:void 0,texture:void 0},Y[ye]=Oe),(Oe.type!==X||Oe.texture!==_e)&&(z!==ye&&(i.activeTexture(ye),z=ye),i.bindTexture(X,_e||W[X]),Oe.type=X,Oe.texture=_e)}function Z(){let X=Y[z];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function pe(){try{i.texSubImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function re(){try{i.texSubImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function ze(){try{i.texStorage2D(...arguments)}catch(X){at("WebGLState:",X)}}function D(){try{i.texStorage3D(...arguments)}catch(X){at("WebGLState:",X)}}function A(){try{i.texImage2D(...arguments)}catch(X){at("WebGLState:",X)}}function $(){try{i.texImage3D(...arguments)}catch(X){at("WebGLState:",X)}}function Me(X){return h[X]!==void 0?h[X]:i.getParameter(X)}function de(X,_e){h[X]!==_e&&(i.pixelStorei(X,_e),h[X]=_e)}function we(X){ee.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),ee.copy(X))}function Ce(X){fe.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),fe.copy(X))}function F(X,_e){let ye=c.get(_e);ye===void 0&&(ye=new WeakMap,c.set(_e,ye));let Oe=ye.get(X);Oe===void 0&&(Oe=i.getUniformBlockIndex(_e,X.name),i.uniformBlockBinding(_e,Oe,Oe),ye.set(X,Oe))}function ie(X,_e,ye){let Ue=c.get(_e).get(X);l[Ue]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,ye),l[Ue]=ye)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},z=null,Y={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,S=null,b=null,w=null,x=null,_=new Le(0,0,0),P=0,T=!1,C=null,E=null,U=null,N=null,B=null,ee.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:ne,bindFramebuffer:Q,drawBuffers:K,useProgram:me,setBlending:se,setMaterial:ge,setFlipSided:xe,setCullFace:be,setLineWidth:Ge,setPolygonOffset:ce,setScissorTest:Se,activeTexture:Te,bindTexture:Ie,unbindTexture:Z,compressedTexImage2D:Ze,compressedTexImage3D:De,texImage2D:A,texImage3D:$,pixelStorei:de,getParameter:Me,updateUBOMapping:F,uniformBlockBinding:ie,texStorage2D:ze,texStorage3D:D,texSubImage2D:pe,texSubImage3D:re,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ae,scissor:we,viewport:Ce,reset:ve}}function cy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return m?new OffscreenCanvas(D,A):Jr("canvas")}function y(D,A,$){let Me=1,de=ze(D);if((de.width>$||de.height>$)&&(Me=$/Math.max(de.width,de.height)),Me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let we=Math.floor(Me*de.width),Ce=Math.floor(Me*de.height);f===void 0&&(f=g(we,Ce));let F=A?g(we,Ce):f;return F.width=we,F.height=Ce,F.getContext("2d").drawImage(D,0,0,we,Ce),nt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+we+"x"+Ce+")."),F}else return"data"in D&&nt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function M(D){return D.generateMipmaps}function S(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,A,$,Me,de,we=!1){if(D!==null){if(i[D]!==void 0)return i[D];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ce;Me&&(Ce=e.get("EXT_texture_norm16"),Ce||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=A;if(A===i.RED&&($===i.FLOAT&&(F=i.R32F),$===i.HALF_FLOAT&&(F=i.R16F),$===i.UNSIGNED_BYTE&&(F=i.R8),$===i.UNSIGNED_SHORT&&Ce&&(F=Ce.R16_EXT),$===i.SHORT&&Ce&&(F=Ce.R16_SNORM_EXT)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.R8UI),$===i.UNSIGNED_SHORT&&(F=i.R16UI),$===i.UNSIGNED_INT&&(F=i.R32UI),$===i.BYTE&&(F=i.R8I),$===i.SHORT&&(F=i.R16I),$===i.INT&&(F=i.R32I)),A===i.RG&&($===i.FLOAT&&(F=i.RG32F),$===i.HALF_FLOAT&&(F=i.RG16F),$===i.UNSIGNED_BYTE&&(F=i.RG8),$===i.UNSIGNED_SHORT&&Ce&&(F=Ce.RG16_EXT),$===i.SHORT&&Ce&&(F=Ce.RG16_SNORM_EXT)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.RG8UI),$===i.UNSIGNED_SHORT&&(F=i.RG16UI),$===i.UNSIGNED_INT&&(F=i.RG32UI),$===i.BYTE&&(F=i.RG8I),$===i.SHORT&&(F=i.RG16I),$===i.INT&&(F=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.RGB8UI),$===i.UNSIGNED_SHORT&&(F=i.RGB16UI),$===i.UNSIGNED_INT&&(F=i.RGB32UI),$===i.BYTE&&(F=i.RGB8I),$===i.SHORT&&(F=i.RGB16I),$===i.INT&&(F=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),$===i.UNSIGNED_INT&&(F=i.RGBA32UI),$===i.BYTE&&(F=i.RGBA8I),$===i.SHORT&&(F=i.RGBA16I),$===i.INT&&(F=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_SHORT&&Ce&&(F=Ce.RGB16_EXT),$===i.SHORT&&Ce&&(F=Ce.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),A===i.RGBA){let ie=we?jr:mt.getTransfer(de);$===i.FLOAT&&(F=i.RGBA32F),$===i.HALF_FLOAT&&(F=i.RGBA16F),$===i.UNSIGNED_BYTE&&(F=ie===wt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ce&&(F=Ce.RGBA16_EXT),$===i.SHORT&&Ce&&(F=Ce.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function x(D,A){let $;return D?A===null||A===ai||A===Vi?$=i.DEPTH24_STENCIL8:A===hn?$=i.DEPTH32F_STENCIL8:A===Sr&&($=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ai||A===Vi?$=i.DEPTH_COMPONENT24:A===hn?$=i.DEPTH_COMPONENT32F:A===Sr&&($=i.DEPTH_COMPONENT16),$}function _(D,A){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Dt&&D.minFilter!==zt?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function P(D){let A=new WeakRef(D);n.get(D).__ref=A,p.add(A),v.register(D,A,A)}function T(D){let A=n.get(D).__ref;A!==void 0&&(p.delete(A),v.unregister(A))}function C(D){U(D.target)}function E(D){N(D.target)}function U(D){D.removeEventListener("dispose",C),T(D),I(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function N(D){D.removeEventListener("dispose",E),T(D),j(D)}function B(){for(let D of p){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):U(A))}p.clear(),h.clear()}function I(D){let A=n.get(D);if(A.__webglInit===void 0)return;let $=D.source,Me=d.get($);if(Me){let de=Me[A.__cacheKey];de.usedTimes--,de.usedTimes===0&&k(D),Object.keys(Me).length===0&&d.delete($)}n.remove(D)}function k(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let $=D.source,Me=d.get($);delete Me[A.__cacheKey],o.memory.textures--}function j(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&U($),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let we=0;we<A.__webglFramebuffer[de].length;we++)i.deleteFramebuffer(A.__webglFramebuffer[de][we]);else i.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)i.deleteFramebuffer(A.__webglFramebuffer[de]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Me=D.textures;for(let de=0,we=Me.length;de<we;de++){let Ce=n.get(Me[de]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),o.memory.textures--),n.remove(Me[de])}n.remove(D)}let O=0;function z(){O=0}function Y(){return O}function te(D){O=D}function J(){let D=O;return D>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,D}function ee(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function fe(D,A){let $=n.get(D);if(D.isVideoTexture&&Ne(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let Me=D.image;if(Me===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge($,D,A);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function G(D,A){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){ge($,D,A);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function W(D,A){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){ge($,D,A);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function V(D,A){let $=n.get(D);if(D.version>0&&$.__version!==D.version){xe($,D,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let ne={[An]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},Q={[Dt]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[fl]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},K={[mf]:i.NEVER,[Nh]:i.ALWAYS,[gf]:i.LESS,[Lh]:i.LEQUAL,[xf]:i.EQUAL,[Dh]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function me(D,A){if(A.type===hn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===zt||A.magFilter===fl||A.magFilter===To||A.magFilter===oi||A.minFilter===zt||A.minFilter===fl||A.minFilter===To||A.minFilter===oi)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ne[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ne[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ne[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Q[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Q[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Dt||A.minFilter!==To&&A.minFilter!==oi||A.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function he(D,A){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",C),P(A));let Me=A.source,de=d.get(Me);de===void 0&&(de={},d.set(Me,de));let we=ee(A);if(we!==D.__cacheKey){de[we]===void 0&&(de[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),de[we].usedTimes++;let Ce=de[D.__cacheKey];Ce!==void 0&&(de[D.__cacheKey].usedTimes--,Ce.usedTimes===0&&k(A)),D.__cacheKey=we,D.__webglTexture=de[we].texture}return $}function q(D,A,$){return Math.floor(Math.floor(D/$)/A)}function se(D,A,$,Me){let we=D.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,Me,A.data);else{we.sort((X,_e)=>X.start-_e.start);let Ce=0;for(let X=1;X<we.length;X++){let _e=we[Ce],ye=we[X],Oe=_e.start+_e.count,Ue=q(ye.start,A.width,4),ke=q(_e.start,A.width,4);ye.start<=Oe+1&&Ue===ke&&q(ye.start+ye.count-1,A.width,4)===Ue?_e.count=Math.max(_e.count,ye.start+ye.count-_e.start):(++Ce,we[Ce]=ye)}we.length=Ce+1;let F=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let X=0,_e=we.length;X<_e;X++){let ye=we[X],Oe=Math.floor(ye.start/4),Ue=Math.ceil(ye.count/4),ke=Oe%A.width,Ke=Math.floor(Oe/A.width),st=Ue,Pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(i.TEXTURE_2D,0,ke,Ke,st,Pe,$,Me,A.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,F),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ge(D,A,$){let Me=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Me=i.TEXTURE_3D);let de=he(D,A),we=A.source;t.bindTexture(Me,D.__webglTexture,i.TEXTURE0+$);let Ce=n.get(we);if(we.version!==Ce.__version||de===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Pe=mt.getPrimaries(mt.workingColorSpace),tt=A.colorSpace===ci?null:mt.getPrimaries(A.colorSpace),it=A.colorSpace===ci||Pe===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=y(A.image,!1,s.maxTextureSize);ie=Ae(A,ie);let ve=r.convert(A.format,A.colorSpace),X=r.convert(A.type),_e=w(A.internalFormat,ve,X,A.normalized,A.colorSpace,A.isVideoTexture);me(Me,A);let ye,Oe=A.mipmaps,Ue=A.isVideoTexture!==!0,ke=Ce.__version===void 0||de===!0,Ke=we.dataReady,st=_(A,ie);if(A.isDepthTexture)_e=x(A.format===li,A.type),ke&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,_e,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,_e,ie.width,ie.height,0,ve,X,null));else if(A.isDataTexture)if(Oe.length>0){Ue&&ke&&t.texStorage2D(i.TEXTURE_2D,st,_e,Oe[0].width,Oe[0].height);for(let Pe=0,tt=Oe.length;Pe<tt;Pe++)ye=Oe[Pe],Ue?Ke&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,ye.width,ye.height,ve,X,ye.data):t.texImage2D(i.TEXTURE_2D,Pe,_e,ye.width,ye.height,0,ve,X,ye.data);A.generateMipmaps=!1}else Ue?(ke&&t.texStorage2D(i.TEXTURE_2D,st,_e,ie.width,ie.height),Ke&&se(A,ie,ve,X)):t.texImage2D(i.TEXTURE_2D,0,_e,ie.width,ie.height,0,ve,X,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ue&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,_e,Oe[0].width,Oe[0].height,ie.depth);for(let Pe=0,tt=Oe.length;Pe<tt;Pe++)if(ye=Oe[Pe],A.format!==un)if(ve!==null)if(Ue){if(Ke)if(A.layerUpdates.size>0){let it=Wh(ye.width,ye.height,A.format,A.type);for(let We of A.layerUpdates){let ut=ye.data.subarray(We*it/ye.data.BYTES_PER_ELEMENT,(We+1)*it/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,We,ye.width,ye.height,1,ve,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,ye.width,ye.height,ie.depth,ve,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,_e,ye.width,ye.height,ie.depth,0,ye.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?Ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,ye.width,ye.height,ie.depth,ve,X,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,_e,ye.width,ye.height,ie.depth,0,ve,X,ye.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ue&&ke&&t.texStorage2D(i.TEXTURE_2D,st,_e,Oe[0].width,Oe[0].height);for(let Pe=0,tt=Oe.length;Pe<tt;Pe++)ye=Oe[Pe],A.format!==un?ve!==null?Ue?Ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,ye.width,ye.height,ve,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,_e,ye.width,ye.height,0,ye.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?Ke&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,ye.width,ye.height,ve,X,ye.data):t.texImage2D(i.TEXTURE_2D,Pe,_e,ye.width,ye.height,0,ve,X,ye.data)}else if(A.isDataArrayTexture)if(Ue){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,_e,ie.width,ie.height,ie.depth),Ke)if(A.layerUpdates.size>0){let Pe=Wh(ie.width,ie.height,A.format,A.type);for(let tt of A.layerUpdates){let it=ie.data.subarray(tt*Pe/ie.data.BYTES_PER_ELEMENT,(tt+1)*Pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ie.width,ie.height,1,ve,X,it)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,X,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,ie.width,ie.height,ie.depth,0,ve,X,ie.data);else if(A.isData3DTexture)Ue?(ke&&t.texStorage3D(i.TEXTURE_3D,st,_e,ie.width,ie.height,ie.depth),Ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,X,ie.data)):t.texImage3D(i.TEXTURE_3D,0,_e,ie.width,ie.height,ie.depth,0,ve,X,ie.data);else if(A.isFramebufferTexture){if(ke)if(Ue)t.texStorage2D(i.TEXTURE_2D,st,_e,ie.width,ie.height);else{let Pe=ie.width,tt=ie.height;for(let it=0;it<st;it++)t.texImage2D(i.TEXTURE_2D,it,_e,Pe,tt,0,ve,X,null),Pe>>=1,tt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Pe=i.canvas;if(Pe.hasAttribute("layoutsubtree")||Pe.setAttribute("layoutsubtree","true"),ie.parentNode!==Pe){Pe.appendChild(ie),h.add(A),Pe.onpaint=tt=>{let it=tt.changedElements;for(let We of h)it.includes(We.image)&&(We.needsUpdate=!0)},Pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let it=i.RGBA,We=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,We,ut,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Ue&&ke){let Pe=ze(Oe[0]);t.texStorage2D(i.TEXTURE_2D,st,_e,Pe.width,Pe.height)}for(let Pe=0,tt=Oe.length;Pe<tt;Pe++)ye=Oe[Pe],Ue?Ke&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,ve,X,ye):t.texImage2D(i.TEXTURE_2D,Pe,_e,ve,X,ye);A.generateMipmaps=!1}else if(Ue){if(ke){let Pe=ze(ie);t.texStorage2D(i.TEXTURE_2D,st,_e,Pe.width,Pe.height)}Ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,X,ie)}else t.texImage2D(i.TEXTURE_2D,0,_e,ve,X,ie);M(A)&&A.mipmapsAutoUpdate===!0&&S(Me),Ce.__version=we.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function xe(D,A,$){if(A.image.length!==6)return;let Me=he(D,A),de=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let we=n.get(de);if(de.version!==we.__version||Me===!0){t.activeTexture(i.TEXTURE0+$);let Ce=mt.getPrimaries(mt.workingColorSpace),F=A.colorSpace===ci?null:mt.getPrimaries(A.colorSpace),ie=A.colorSpace===ci||Ce===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ve=A.isCompressedTexture||A.image[0].isCompressedTexture,X=A.image[0]&&A.image[0].isDataTexture,_e=[];for(let We=0;We<6;We++)!ve&&!X?_e[We]=y(A.image[We],!0,s.maxCubemapSize):_e[We]=X?A.image[We].image:A.image[We],_e[We]=Ae(A,_e[We]);let ye=_e[0],Oe=r.convert(A.format,A.colorSpace),Ue=r.convert(A.type),ke=w(A.internalFormat,Oe,Ue,A.normalized,A.colorSpace),Ke=A.isVideoTexture!==!0,st=we.__version===void 0||Me===!0,Pe=de.dataReady,tt=_(A,ye);me(i.TEXTURE_CUBE_MAP,A);let it;if(A.isDepthTexture){if(ke=x(A.format===li,A.type),st)if(Ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ke,ye.width,ye.height);else for(let We=0;We<6;We++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,ke,ye.width,ye.height,0,Oe,Ue,null)}else if(ve){Ke&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,ke,ye.width,ye.height);for(let We=0;We<6;We++){it=_e[We].mipmaps;for(let ut=0;ut<it.length;ut++){let Ot=it[ut];A.format!==un?Oe!==null?Ke?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,ut,0,0,Ot.width,Ot.height,Oe,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,ut,ke,Ot.width,Ot.height,0,Ot.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,ut,0,0,Ot.width,Ot.height,Oe,Ue,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,ut,ke,Ot.width,Ot.height,0,Oe,Ue,Ot.data)}}}else{if(it=A.mipmaps,Ke&&st){it.length>0&&tt++;let We=ze(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,ke,We.width,We.height)}for(let We=0;We<6;We++)if(X){Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,_e[We].width,_e[We].height,Oe,Ue,_e[We].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,ke,_e[We].width,_e[We].height,0,Oe,Ue,_e[We].data);for(let ut=0;ut<it.length;ut++){let Ln=it[ut].image[We].image;Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,ut+1,0,0,Ln.width,Ln.height,Oe,Ue,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,ut+1,ke,Ln.width,Ln.height,0,Oe,Ue,Ln.data)}}else{Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Oe,Ue,_e[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,ke,Oe,Ue,_e[We]);for(let ut=0;ut<it.length;ut++){let Ot=it[ut];Ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,ut+1,0,0,Oe,Ue,Ot.image[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,ut+1,ke,Oe,Ue,Ot.image[We])}}}M(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),we.__version=de.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function be(D,A,$,Me,de,we){let Ce=r.convert($.format,$.colorSpace),F=r.convert($.type),ie=w($.internalFormat,Ce,F,$.normalized,$.colorSpace),ve=n.get(A),X=n.get($);if(X.__renderTarget=A,!ve.__hasExternalTextures){let _e=Math.max(1,A.width>>we),ye=Math.max(1,A.height>>we);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,we,ie,_e,ye,A.depth,0,Ce,F,null):t.texImage2D(de,we,ie,_e,ye,0,Ce,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),re(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,de,X.__webglTexture,0,pe(A)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,de,X.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(D,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let Me=A.depthTexture,de=Me&&Me.isDepthTexture?Me.type:null,we=x(A.stencilBuffer,de),Ce=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(A),we,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(A),we,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,we,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,D)}else{let Me=A.textures;for(let de=0;de<Me.length;de++){let we=Me[de],Ce=r.convert(we.format,we.colorSpace),F=r.convert(we.type),ie=w(we.internalFormat,Ce,F,we.normalized,we.colorSpace);re(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(A),ie,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(A),ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(D,A,$){let Me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(A.depthTexture);de.__renderTarget=A;let we=Me?A.depthTexture.image[0]:A.depthTexture.image;(!de.__webglTexture||we.width!==A.width||we.height!==A.height)&&(we.width=A.width,we.height=A.height,A.depthTexture.needsUpdate=!0),Me?V(A.depthTexture,0):fe(A.depthTexture,0);let Ce=de.__webglTexture,F=pe(A),ie=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,ve=A.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Oi)re(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,Ce,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,Ce,0);else if(A.depthTexture.format===li)re(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,Ce,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(D){let A=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let Me=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Me){let de=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Me.removeEventListener("dispose",de)};Me.addEventListener("dispose",de),A.__depthDisposeCallback=de}A.__boundDepthTexture=Me}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let Me=0;Me<6;Me++)ce(A.__webglFramebuffer[Me],D,Me);else D.texture.mipmaps.length>0?ce(A.__webglFramebuffer[0],D,0):ce(A.__webglFramebuffer,D,0);else if($){A.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Me]),A.__webglDepthbuffer[Me]===void 0)A.__webglDepthbuffer[Me]=i.createRenderbuffer(),Ge(A.__webglDepthbuffer[Me],D,!1);else{let de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=A.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,we)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ge(A.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(D,A,$){let Me=n.get(D);A!==void 0&&be(Me.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Se(D)}function Ie(D){let A=D.texture,$=n.get(D),Me=n.get(A);D.addEventListener("dispose",E),P(D);let de=D.textures,we=D.isWebGLCubeRenderTarget===!0,Ce=de.length>1;if(Ce||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=A.version,o.memory.textures++),we){$.__webglFramebuffer=[];for(let F=0;F<6;F++)if(A.mipmaps.length>0){$.__webglFramebuffer[F]=[];for(let ie=0;ie<A.mipmaps.length;ie++)$.__webglFramebuffer[F][ie]=i.createFramebuffer()}else $.__webglFramebuffer[F]=i.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let F=0;F<A.mipmaps.length;F++)$.__webglFramebuffer[F]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let F=0,ie=de.length;F<ie;F++){let ve=n.get(de[F]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&re(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let F=0;F<de.length;F++){let ie=de[F];$.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[F]);let ve=r.convert(ie.format,ie.colorSpace),X=r.convert(ie.type),_e=w(ie.internalFormat,ve,X,ie.normalized,ie.colorSpace,D.isXRRenderTarget===!0),ye=pe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,_e,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,$.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),me(i.TEXTURE_CUBE_MAP,A);for(let F=0;F<6;F++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)be($.__webglFramebuffer[F][ie],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ie);else be($.__webglFramebuffer[F],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);M(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let F=0,ie=de.length;F<ie;F++){let ve=de[F],X=n.get(ve),_e=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_e=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,X.__webglTexture),me(_e,ve),be($.__webglFramebuffer,D,ve,i.COLOR_ATTACHMENT0+F,_e,0),M(ve)&&S(_e)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Me.__webglTexture),me(F,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)be($.__webglFramebuffer[ie],D,A,i.COLOR_ATTACHMENT0,F,ie);else be($.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,F,0);M(A)?S(F):A.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Se(D)}function Z(D){let A=D.textures;for(let $=0,Me=A.length;$<Me;$++){let de=A[$];if(M(de)&&de.mipmapsAutoUpdate===!0){let we=b(D),Ce=n.get(de).__webglTexture;t.bindTexture(we,Ce),S(we),t.unbindTexture()}}}let Ze=[];function De(D){if(D.samples>0){if(re(D)===!1){let A=D.textures,$=D.width,Me=D.height,de=i.COLOR_BUFFER_BIT,we=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(D),F=A.length>1;if(F)for(let ve=0;ve<A.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ve=0;ve<A.length;ve++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[ve]);let X=n.get(A[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,$,Me,0,0,$,Me,de,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+ve),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ze.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let ve=0;ve<A.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[ve]);let X=n.get(A[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function pe(D){return Math.min(s.maxSamples,D.samples)}function re(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ne(D){let A=o.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function Ae(D,A){let $=D.colorSpace,Me=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Kr&&$!==ci&&(mt.getTransfer($)===wt?(Me!==un||de!==cn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",$)),A}function ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=z,this.getTextureUnits=Y,this.setTextureUnits=te,this.setTexture2D=fe,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=Te,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=be,this.useMultisampledRTT=re,this.dispose=B}function hy(i,e){function t(n,s=ci){let r,o=mt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===_t)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Ih)return i.RGB;if(n===un)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===as)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Ro||n===Co)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===_l||n===Sl||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Tl||n===Al||n===El||n===Rl||n===Po||n===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Tl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===zl||n===Ol||n===Fl||n===Bl||n===kl||n===Gl||n===Vl||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===Io||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new su,g={},y=t.getContextAttributes(),M=null,S=null,b=[],w=[],x=new Be,_=null,P=null,T=new Kt;T.viewport=new gt;let C=new Kt;C.viewport=new gt;let E=[T,C],U=new al,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let fe=b[ee];return fe===void 0&&(fe=new cr,b[ee]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ee){let fe=b[ee];return fe===void 0&&(fe=new cr,b[ee]=fe),fe.getGripSpace()},this.getHand=function(ee){let fe=b[ee];return fe===void 0&&(fe=new cr,b[ee]=fe),fe.getHandSpace()};function I(ee){let fe=w.indexOf(ee.inputSource);if(fe===-1)return;let G=b[fe];G!==void 0&&(G.update(ee.inputSource,ee.frame,c||o),G.dispatchEvent({type:ee.type,data:ee.inputSource}))}function k(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let ee=0;ee<b.length;ee++){let fe=w[ee];fe!==null&&(w[ee]=null,b[ee].disconnect(fe))}N=null,B=null,m.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(M),d=null,f=null,h=null,s=null,S=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),P!==null){let ee=P.camera;ee.fov=P.fov,ee.zoom=P.zoom,ee.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,W=null,V=null;y.depth&&(V=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=y.stencil?li:Oi,W=y.stencil?Vi:ai);let ne={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Tt(f.textureWidth,f.textureHeight,{format:un,type:cn,depthTexture:new ri(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let G={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Tt(d.framebufferWidth,d.framebufferHeight,{format:un,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(ee){for(let fe=0;fe<ee.removed.length;fe++){let G=ee.removed[fe],W=w.indexOf(G);W>=0&&(w[W]=null,b[W].disconnect(G))}for(let fe=0;fe<ee.added.length;fe++){let G=ee.added[fe],W=w.indexOf(G);if(W===-1){for(let ne=0;ne<b.length;ne++)if(ne>=w.length){w.push(G),W=ne;break}else if(w[ne]===null){w[ne]=G,W=ne;break}if(W===-1)break}let V=b[W];V&&V.connect(G)}}function O(ee,fe){fe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(fe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let fe=ee.near,G=ee.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(G=m.depthFar)),U.near=C.near=T.near=fe,U.far=C.far=T.far=G,(N!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,B=U.far),U.layers.mask=ee.layers.mask|6,T.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;let W=ee.parent,V=U.cameras;O(U,W);for(let ne=0;ne<V.length;ne++)O(V[ne],W);U.projectionMatrix.copy(T.projectionMatrix),U.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&ee.isPerspectiveCamera&&(P={camera:ee,fov:ee.fov,zoom:ee.zoom}),z(ee,U,W)};function z(ee,fe,G){G===null?ee.matrix.copy(fe.matrixWorld):(ee.matrix.copy(G.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(fe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(fe.projectionMatrix),ee.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ms*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ee){return g[ee]};let Y=null;function te(ee,fe){if(u=fe.getViewerPose(c||o),p=fe,u!==null){let G=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let W=!1;G.length!==U.cameras.length&&(U.cameras.length=0,W=!0);for(let K=0;K<G.length;K++){let me=G[K],he=null;if(d!==null)he=d.getViewport(me);else{let se=h.getViewSubImage(f,me);he=se.viewport,K===0&&(e.setRenderTargetTextures(S,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(S))}let q=E[K];q===void 0&&(q=new Kt,q.layers.enable(K),q.viewport=new gt,E[K]=q),q.matrix.fromArray(me.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(me.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(he.x,he.y,he.width,he.height),K===0&&(U.matrix.copy(q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),W===!0&&U.cameras.push(q)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let K=h.getDepthInformation(G[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(V&&V.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let K=0;K<G.length;K++){let me=G[K].camera;if(me){let he=g[me];he||(he=new no,g[me]=he);let q=h.getCameraImage(me);he.sourceTexture=q}}}}for(let G=0;G<b.length;G++){let W=w[G],V=b[G];W!==null&&V!==void 0&&V.update(W,fe,c||o)}Y&&Y(ee,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let J=new Jf;J.setAnimationLoop(te),this.setAnimationLoop=function(ee){Y=ee},this.dispose=function(){}}},fy=new et,a0=new lt;a0.set(-1,0,0,0,1,0,0,0,1);function py(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Gh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,S=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(a0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function my(i,e,t,n){let s={},r={};function o(y,M){let S=M.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,M){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(y,b);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let M=i.createBuffer(),S=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],S=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=S.length;w<x;w++){let _=S[w];if(Array.isArray(_))for(let P=0,T=_.length;P<T;P++)u(_[P],w,P,b);else u(_,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,M,S,b){if(f(y,M,S,b)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let _=0;for(let P=0;P<x.length;P++){let T=x[P],C=v(T,!0);h(T,y.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function f(y,M,S,b){let w=y.value,x=M+"_"+S;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let _=b[x],P=!1;for(let T=0;T<w.length;T++)d(w[T],_,T)===!0&&(P=!0);return P}return d(w,b,x)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let b=M[S];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,S=0,b=16;for(let x=0,_=M.length;x<_;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,C=P.length;T<C;T++){let E=P[T],U=Array.isArray(E.value)?E.value:[E.value],N=Array.isArray(M[x])||Array.isArray(E.value),B=S;for(let k=0,j=U.length;k<j;k++){let O=U[k],z=v(O,N),Y=S%b,te=Y%z.boundary,J=Y+te;S+=te,J!==0&&b-J<z.storage&&(S+=b-J),k===0&&(B=S),S+=z.storage}let I=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new I((S-B)/Float32Array.BYTES_PER_ELEMENT),E.__offset=B}}let w=S%b;return w>0&&(S+=b-w),y.__size=S,y.__cache={},this}function v(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function xy(){return yi===null&&(yi=new Dn(gy,16,16,ls,_t),yi.name="DFG_LUT",yi.minFilter=zt,yi.magFilter=zt,yi.wrapS=Yn,yi.wrapT=Yn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Ql=class{constructor(e={}){let{canvas:t=_f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([yl,vl,xl]),g=new Set([cn,ai,Sr,Vi,ml,gl]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},b=null,w=null,x=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,E=null,U=null,N=null,B=null;this._outputColorSpace=Gt;let I=0,k=0,j=null,O=-1,z=null,Y=new gt,te=new gt,J=null,ee=new Le(0),fe=0,G=t.width,W=t.height,V=1,ne=null,Q=null,K=new gt(0,0,G,W),me=new gt(0,0,G,W),he=!1,q=new ns,se=new Ga,ge=!1,xe=!1,be=new et,Ge=new L,ce=new gt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ie(){return j===null?V:1}let Z=n;function Ze(R,H){return t.getContext(R,H)}let De,pe,re,Ne,Ae,ze,D,A,$,Me,de,we,Ce,F,ie,ve,X,_e,ye,Oe,Ue,ke,Ke;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",We,!1),Z===null){let H="webgl2";if(Z=Ze(H,R),Z===null)throw Ze(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(R){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",We,!1),at("WebGLRenderer: "+R.message),R}function st(){De=new Rv(Z),De.init(),Ue=new hy(Z,De),pe=new xv(Z,De,e,Ue),re=new ly(Z,De),pe.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),U=Z.createFramebuffer(),N=Z.createFramebuffer(),B=Z.createFramebuffer(),Ne=new Iv(Z),Ae=new Z2,ze=new cy(Z,De,re,Ae,pe,Ue,Ne),D=new Ev(T),A=new Dg(Z),ke=new mv(Z,A),$=new Cv(Z,A,Ne,ke),Me=new Dv(Z,$,A,ke,Ne),_e=new Lv(Z,pe,ze),ie=new vv(Ae),de=new Y2(T,D,De,pe,ke,ie),we=new py(T,Ae),Ce=new j2,F=new ny(De),X=new pv(T,D,re,Me,p,l),ve=new ay(T,Me,pe),Ke=new my(Z,Ne,pe,re),ye=new gv(Z,De,Ne),Oe=new Pv(Z,De,Ne),Ne.programs=de.programs,T.capabilities=pe,T.extensions=De,T.properties=Ae,T.renderLists=Ce,T.shadowMap=ve,T.state=re,T.info=Ne}v!==cn&&(P=new Uv(v,t.width,t.height,a,s,r));let Pe=new ru(T,Z);this.xr=Pe,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let R=De.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=De.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(G,W,!1))},this.getSize=function(R){return R.set(G,W)},this.setSize=function(R,H,ae=!0){if(Pe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,W=H,t.width=Math.floor(R*V),t.height=Math.floor(H*V),ae===!0&&(t.style.width=R+"px",t.style.height=H+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(G*V,W*V).floor()},this.setDrawingBufferSize=function(R,H,ae){G=R,W=H,V=ae,t.width=Math.floor(R*ae),t.height=Math.floor(H*ae),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(v===cn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Y)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,H,ae,oe){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,H,ae,oe),re.viewport(Y.copy(K).multiplyScalar(Ie()).round())},this.getScissor=function(R){return R.copy(me)},this.setScissor=function(R,H,ae,oe){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,H,ae,oe),re.scissor(te.copy(me).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){re.setScissorTest(he=R)},this.setOpaqueSort=function(R){ne=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,ae=!0){let oe=0;if(R){let le=!1;if(j!==null){let Re=j.texture.format;le=m.has(Re)}if(le){let Re=j.texture.type,Ve=g.has(Re),Fe=X.getClearColor(),He=X.getClearAlpha(),$e=Fe.r,rt=Fe.g,ht=Fe.b;Ve?(y[0]=$e,y[1]=rt,y[2]=ht,y[3]=He,Z.clearBufferuiv(Z.COLOR,0,y)):(M[0]=$e,M[1]=rt,M[2]=ht,M[3]=He,Z.clearBufferiv(Z.COLOR,0,M))}else oe|=Z.COLOR_BUFFER_BIT}H&&(oe|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(oe|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&Z.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),E=R},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",We,!1),X.dispose(),Ce.dispose(),F.dispose(),ze.dispose(),Ae.dispose(),D.dispose(),Me.dispose(),$.dispose(),ke.dispose(),Ke.dispose(),de.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",fn),Pe.removeEventListener("sessionend",qi),di.stop()};function tt(R){R.preventDefault(),zh("WebGLRenderer: Context Lost."),C=!0}function it(){zh("WebGLRenderer: Context Restored."),C=!1;let R=Ne.autoReset,H=ve.enabled,ae=ve.autoUpdate,oe=ve.needsUpdate,le=ve.type;st(),Ne.autoReset=R,ve.enabled=H,ve.autoUpdate=ae,ve.needsUpdate=oe,ve.type=le}function We(R){at("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){let H=R.target;H.removeEventListener("dispose",ut),Ot(H)}function Ot(R){Ln(R),Ae.remove(R)}function Ln(R){let H=Ae.get(R).programs;H!==void 0&&(H.forEach(function(ae){de.releaseProgram(ae)}),R.isShaderMaterial&&de.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,ae,oe,le,Re){H===null&&(H=Se);let Ve=le.isMesh&&le.matrixWorld.determinantAffine()<0,Fe=Ut(R,H,ae,oe,le);re.setMaterial(oe,Ve);let He=ae.index,$e=1;if(oe.wireframe===!0){if(He=$.getWireframeAttribute(ae),He===void 0)return;$e=2}let rt=ae.drawRange,ht=ae.attributes.position,je=rt.start*$e,dt=(rt.start+rt.count)*$e;Re!==null&&(je=Math.max(je,Re.start*$e),dt=Math.min(dt,(Re.start+Re.count)*$e)),He!==null?(je=Math.max(je,0),dt=Math.min(dt,He.count)):ht!=null&&(je=Math.max(je,0),dt=Math.min(dt,ht.count));let Bt=dt-je;if(Bt<0||Bt===1/0)return;ke.setup(le,oe,Fe,ae,He);let Pt,Et=ye;if(He!==null&&(Pt=A.get(He),Et=Oe,Et.setIndex(Pt)),le.isMesh)oe.wireframe===!0?(re.setLineWidth(oe.wireframeLinewidth*Ie()),Et.setMode(Z.LINES)):Et.setMode(Z.TRIANGLES);else if(le.isLine){let Zt=oe.linewidth;Zt===void 0&&(Zt=1),re.setLineWidth(Zt*Ie()),le.isLineSegments?Et.setMode(Z.LINES):le.isLineLoop?Et.setMode(Z.LINE_LOOP):Et.setMode(Z.LINE_STRIP)}else le.isPoints?Et.setMode(Z.POINTS):le.isSprite&&Et.setMode(Z.TRIANGLES);if(le.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Et.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Zt=le._multiDrawStarts,Je=le._multiDrawCounts,nn=le._multiDrawCount,yt=He?A.get(He).bytesPerElement:1,ps=Ae.get(oe).currentProgram.getUniforms();for(let vn=0;vn<nn;vn++)ps.setValue(Z,"_gl_DrawID",vn),Et.render(Zt[vn]/yt,Je[vn])}else if(le.isInstancedMesh)Et.renderInstances(je,Bt,le.count);else if(ae.isInstancedBufferGeometry){let Zt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Je=Math.min(ae.instanceCount,Zt);Et.renderInstances(je,Bt,Je)}else Et.render(je,Bt)};function ei(R,H,ae,oe){E!==null&&R.isNodeMaterial&&E.setObject(oe,R),ge===!0&&ie.setState(R,ae,!1),R.transparent===!0&&R.side===an&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,Zi(R,H,oe),R.side=xi,R.needsUpdate=!0,Zi(R,H,oe),R.side=an):Zi(R,H,oe)}this.compile=function(R,H,ae=null){ae===null&&(ae=R),E!==null&&E.renderStart(R,H,ae),w=F.get(ae),w.init(H),_.push(w),ae.traverseVisible(function(le){le.isLight&&le.layers.test(H.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),R!==ae&&R.traverseVisible(function(le){le.isLight&&le.layers.test(H.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),w.setupLights(),E!==null&&E.updateLights(w.state.lightsArray),xe=this.localClippingEnabled,ge=ie.init(this.clippingPlanes,xe),ge===!0&&ie.setGlobalState(this.clippingPlanes,H),E!==null&&ve.render(w.state.shadowsArray,ae,H);let oe=new Set;return R.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Re=le.material;if(Re)if(Array.isArray(Re))for(let Ve=0;Ve<Re.length;Ve++){let Fe=Re[Ve];ei(Fe,ae,H,le),oe.add(Fe)}else ei(Re,ae,H,le),oe.add(Re)}),w=_.pop(),E!==null&&E.renderEnd(),oe},this.compileAsync=function(R,H,ae=null){let oe=this.compile(R,H,ae);return new Promise(le=>{function Re(){if(oe.forEach(function(Ve){let He=Ae.get(Ve).currentProgram;(He===void 0||He.isReady())&&oe.delete(Ve)}),oe.size===0){le(R);return}setTimeout(Re,10)}De.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let ui=null;function qt(R){ui&&ui(R)}function fn(){di.stop()}function qi(){di.start()}let di=new Jf;di.setAnimationLoop(qt),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(R){ui=R,Pe.setAnimationLoop(R),R===null?di.stop():di.start()},Pe.addEventListener("sessionstart",fn),Pe.addEventListener("sessionend",qi),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;E!==null&&E.renderStart(R,H);let ae=Pe.enabled===!0&&Pe.isPresenting===!0,oe=P!==null&&(j===null||ae)&&P.begin(T,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(H),H=Pe.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,H,j),w=F.get(R,_.length),w.init(H),w.state.textureUnits=ze.getTextureUnits(),_.push(w),be.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?se.setFromArrayCamera(H):q.setFromProjectionMatrix(be,Zn,H.reversedDepth),xe=this.localClippingEnabled,ge=ie.init(this.clippingPlanes,xe),b=Ce.get(R,x.length),b.init(),x.push(b),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let Ve=T.xr.getDepthSensingMesh();Ve!==null&&Bs(Ve,H,-1/0,T.sortObjects)}Bs(R,H,0,T.sortObjects),b.finish(),E!==null&&E.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(ne,Q),Te=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Te&&X.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ie.beginShadows();let le=w.state.shadowsArray;if(ve.render(le,R,H),ge===!0&&ie.endShadows(),(oe&&P.hasRenderPass())===!1){let Ve=b.opaque,Fe=b.transmissive;if(w.setupLights(),H.isArrayCamera){let He=H.cameras;if(Fe.length>0)for(let $e=0,rt=He.length;$e<rt;$e++){let ht=He[$e];ia(Ve,Fe,R,ht)}Te&&X.render(R);for(let $e=0,rt=He.length;$e<rt;$e++){let ht=He[$e];Nr(b,R,ht,ht.viewport)}}else Fe.length>0&&ia(Ve,Fe,R,H),Te&&X.render(R),Nr(b,R,H)}j!==null&&k===0&&(ze.updateMultisampleRenderTarget(j),ze.updateRenderTargetMipmap(j)),oe&&P.end(T),R.isScene===!0&&R.onAfterRender(T,R,H),ke.resetDefaultState(),O=-1,z=null,_.pop(),_.length>0?(w=_[_.length-1],ze.setTextureUnits(w.state.textureUnits),ge===!0&&ie.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,E!==null&&E.renderEnd()};function Bs(R,H,ae,oe){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Ve=H.isArrayCamera?se:q;if(!R.frustumCulled||R.intersectsFrustum(Ve)){oe&&ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(be);let Fe=Me.update(R),He=R.material;He.visible&&b.push(R,Fe,He,ae,ce.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Ve=H.isArrayCamera?se:q;if(!R.frustumCulled||R.intersectsFrustum(Ve)){let Fe=Me.update(R),He=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ce.copy(R.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),ce.copy(Fe.boundingSphere.center)),ce.applyMatrix4(R.matrixWorld).applyMatrix4(be)),Array.isArray(He)){let $e=Fe.groups;for(let rt=0,ht=$e.length;rt<ht;rt++){let je=$e[rt],dt=He[je.materialIndex];dt&&dt.visible&&b.push(R,Fe,dt,ae,ce.z,je,H)}}else He.visible&&b.push(R,Fe,He,ae,ce.z,null,H)}}}let Re=R.children;for(let Ve=0,Fe=Re.length;Ve<Fe;Ve++)Bs(Re[Ve],H,ae,oe)}function Nr(R,H,ae,oe){let{opaque:le,transmissive:Re,transparent:Ve}=R;w.setupLightsView(ae),ge===!0&&ie.setGlobalState(T.clippingPlanes,ae),oe&&re.viewport(Y.copy(oe)),le.length>0&&Yi(le,H,ae),Re.length>0&&Yi(Re,H,ae),Ve.length>0&&Yi(Ve,H,ae),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function ia(R,H,ae,oe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[oe.id]===void 0){let je=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[oe.id]=new Tt(1,1,{generateMipmaps:!0,type:je?_t:cn,minFilter:oi,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Re=w.state.transmissionRenderTarget[oe.id],Ve=oe.viewport||Y;Re.setSize(Ve.z*T.transmissionResolutionScale,Ve.w*T.transmissionResolutionScale);let Fe=T.getRenderTarget(),He=T.getActiveCubeFace(),$e=T.getActiveMipmapLevel();T.setRenderTarget(Re),T.getClearColor(ee),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),Te&&X.render(ae);let rt=T.toneMapping;T.toneMapping=vi;let ht=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),w.setupLightsView(oe),ge===!0&&ie.setGlobalState(T.clippingPlanes,oe),Yi(R,ae,oe),ze.updateMultisampleRenderTarget(Re),ze.updateRenderTargetMipmap(Re),De.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let dt=0,Bt=H.length;dt<Bt;dt++){let Pt=H[dt],{object:Et,geometry:Zt,material:Je,group:nn}=Pt;if(Je.side===an&&Et.layers.test(oe.layers)){let yt=Je.side;Je.side=jt,Je.needsUpdate=!0,fs(Et,ae,oe,Zt,Je,nn),Je.side=yt,Je.needsUpdate=!0,je=!0}}je===!0&&(ze.updateMultisampleRenderTarget(Re),ze.updateRenderTargetMipmap(Re))}T.setRenderTarget(Fe,He,$e),T.setClearColor(ee,fe),ht!==void 0&&(oe.viewport=ht),T.toneMapping=rt}function Yi(R,H,ae){let oe=H.isScene===!0?H.overrideMaterial:null;for(let le=0,Re=R.length;le<Re;le++){let Ve=R[le],{object:Fe,geometry:He,group:$e}=Ve,rt=Ve.material;rt.allowOverride===!0&&oe!==null&&(rt=oe),Fe.layers.test(ae.layers)&&fs(Fe,H,ae,He,rt,$e)}}function fs(R,H,ae,oe,le,Re){E!==null&&le.isNodeMaterial&&E.setObject(R,le),R.onBeforeRender(T,H,ae,oe,le,Re),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),le.onBeforeRender(T,H,ae,oe,R,Re),le.transparent===!0&&le.side===an&&le.forceSinglePass===!1?(le.side=jt,le.needsUpdate=!0,T.renderBufferDirect(ae,H,oe,le,R,Re),le.side=xi,le.needsUpdate=!0,T.renderBufferDirect(ae,H,oe,le,R,Re),le.side=an):T.renderBufferDirect(ae,H,oe,le,R,Re),R.onAfterRender(T,H,ae,oe,le,Re)}function Ur(R){let H=0;for(let ae of R)ae.texture!==null&&H++;return H}function Zi(R,H,ae){H.isScene!==!0&&(H=Se);let oe=Ae.get(R),le=w.state.lights,Re=w.state.shadowsArray,Ve=le.state.version,Fe=de.getParameters(R,le.state,Re,H,ae,w.state.lightProbeGridArray),He=de.getProgramCacheKey(Fe),$e=oe.programs;oe.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,oe.fog=H.fog;let rt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;oe.envMap=D.get(R.envMap||oe.environment,rt),oe.envMapRotation=oe.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,$e===void 0&&(R.addEventListener("dispose",ut),$e=new Map,oe.programs=$e,oe.programVariants=new Map);let ht=$e.get(He);if(ht!==void 0){if(oe.currentProgram===ht&&oe.lightsStateVersion===Ve)return Vs(R,Fe),ht}else Fe.uniforms=de.getUniforms(R),E!==null&&R.isNodeMaterial&&E.build(R,ae,Fe),R.onBeforeCompile(Fe,T),ht=de.acquireProgram(Fe,He),$e.set(He,ht),oe.uniforms=Fe.uniforms;let je=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(je.clippingPlanes=ie.uniform),Vs(R,Fe),oe.needsLights=ue(R),oe.lightsStateVersion=Ve,oe.needsLights&&(je.ambientLightColor.value=le.state.ambient,je.lightProbe.value=le.state.probe,je.sunLights.value=le.state.sun,je.sunLightShadows.value=le.state.sunShadow,je.directionalLights.value=le.state.directional,je.directionalLightShadows.value=le.state.directionalShadow,je.spotLights.value=le.state.spot,je.spotLightShadows.value=le.state.spotShadow,je.rectAreaLights.value=le.state.rectArea,je.ltc_1.value=le.state.rectAreaLTC1,je.ltc_2.value=le.state.rectAreaLTC2,je.pointLights.value=le.state.point,je.pointLightShadows.value=le.state.pointShadow,je.hemisphereLights.value=le.state.hemi,je.sunShadowMatrix.value=le.state.sunShadowMatrix,je.sunShadowCascade.value=le.state.sunShadowCascade,je.directionalShadowMatrix.value=le.state.directionalShadowMatrix,je.spotLightMatrix.value=le.state.spotLightMatrix,je.spotLightMap.value=le.state.spotLightMap,je.pointShadowMatrix.value=le.state.pointShadowMatrix),oe.numLightProbeGrids=Ur(w.state.lightProbeGridArray),oe.currentProgram=ht,oe.uniformsList=null,ht}function ks(R,H,ae,oe,le){let Re=Ae.get(R),Ve=Re.currentProgram.id+","+oe+","+le,Fe=Re.programVariants.get(Ve);return Fe===void 0?(Fe=Zi(R,H,ae),Re.programVariants.set(Ve,Fe)):(Re.currentProgram=Fe,Re.uniformsList=null,Re.outputColorSpace=oe,Re.toneMapping=le),Fe}function Gs(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=wr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Vs(R,H){let ae=Ae.get(R);ae.outputColorSpace=H.outputColorSpace,ae.batching=H.batching,ae.batchingColor=H.batchingColor,ae.instancing=H.instancing,ae.instancingColor=H.instancingColor,ae.instancingMorph=H.instancingMorph,ae.skinning=H.skinning,ae.morphTargets=H.morphTargets,ae.morphNormals=H.morphNormals,ae.morphColors=H.morphColors,ae.morphTargetsCount=H.morphTargetsCount,ae.numClippingPlanes=H.numClippingPlanes,ae.numIntersection=H.numClipIntersection,ae.vertexAlphas=H.vertexAlphas,ae.vertexTangents=H.vertexTangents,ae.toneMapping=H.toneMapping}function Ut(R,H,ae,oe,le){H.isScene!==!0&&(H=Se),ze.resetTextureUnits();let Re=H.fog,Ve=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?H.environment:null,Fe=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mt.workingColorSpace,He=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,$e=D.get(oe.envMap||Ve,He),rt=oe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ht=!!ae.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),je=!!ae.morphAttributes.position,dt=!!ae.morphAttributes.normal,Bt=!!ae.morphAttributes.color,Pt=vi;oe.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pt=T.toneMapping);let Et=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Zt=Et!==void 0?Et.length:0,Je=Ae.get(oe),nn=w.state.lights;if(ge===!0&&(xe===!0||R!==z)){let kt=R===z&&oe.id===O;ie.setState(oe,R,kt)}let yt=!1,ps=!1;oe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==nn.state.version||le.isBatchedMesh&&Je.batching===!1||!le.isBatchedMesh&&Je.batching===!0||le.isBatchedMesh&&Je.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Je.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Je.instancing===!1||!le.isInstancedMesh&&Je.instancing===!0||le.isSkinnedMesh&&Je.skinning===!1||!le.isSkinnedMesh&&Je.skinning===!0||le.isInstancedMesh&&Je.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Je.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Je.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Je.instancingMorph===!1&&le.morphTexture!==null||Je.envMap!==$e||oe.fog===!0&&Je.fog!==Re||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ie.numPlanes||Je.numIntersection!==ie.numIntersection)||Je.vertexAlphas!==rt||Je.vertexTangents!==ht||Je.morphTargets!==je||Je.morphNormals!==dt||Je.morphColors!==Bt||Je.morphTargetsCount!==Zt||Je.numLightProbeGrids!==Ur(w.state.lightProbeGridArray)?yt=!0:(Je.outputColorSpace!==Fe||Je.toneMapping!==Pt)&&(ps=!0):(yt=!0,Je.__version=oe.version);let vn=Je.currentProgram;(yt===!0||ps===!0)&&(vn=ps===!0?ks(oe,H,le,Fe,Pt):Zi(oe,H,le),E&&oe.isNodeMaterial&&E.onUpdateProgram(oe,vn,Je));let ra=!1,Ki=!1,ms=!1,bt=vn.getUniforms(),pn=Je.uniforms;if(re.useProgram(vn.program)&&(ra=!0,Ki=!0,ms=!0),oe.id!==O&&(O=oe.id,Ki=!0),ra||z!==R){re.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),bt.setValue(Z,"projectionMatrix",R.projectionMatrix),bt.setValue(Z,"viewMatrix",R.matrixWorldInverse);let sn=bt.map.cameraPosition;sn!==void 0&&sn.setValue(Z,Ge.setFromMatrixPosition(R.matrixWorld)),pe.logarithmicDepthBuffer&&bt.setValue(Z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&bt.setValue(Z,"isOrthographic",R.isOrthographicCamera===!0),z!==R&&(z=R,Ki=!0,ms=!0)}if(Je.needsLights&&(nn.state.sunShadowMap.length>0&&bt.setValue(Z,"sunShadowMap",nn.state.sunShadowMap,ze),nn.state.directionalShadowMap.length>0&&bt.setValue(Z,"directionalShadowMap",nn.state.directionalShadowMap,ze),nn.state.spotShadowMap.length>0&&bt.setValue(Z,"spotShadowMap",nn.state.spotShadowMap,ze),nn.state.pointShadowMap.length>0&&bt.setValue(Z,"pointShadowMap",nn.state.pointShadowMap,ze)),le.isSkinnedMesh){bt.setOptional(Z,le,"bindMatrix"),bt.setOptional(Z,le,"bindMatrixInverse");let kt=le.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),bt.setValue(Z,"boneTexture",kt.boneTexture,ze))}le.isBatchedMesh&&(bt.setOptional(Z,le,"batchingTexture"),bt.setValue(Z,"batchingTexture",le._matricesTexture,ze),bt.setOptional(Z,le,"batchingIdTexture"),bt.setValue(Z,"batchingIdTexture",le._indirectTexture,ze),bt.setOptional(Z,le,"batchingColorTexture"),le._colorsTexture!==null&&bt.setValue(Z,"batchingColorTexture",le._colorsTexture,ze));let ti=ae.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&_e.update(le,ae,vn),(Ki||Je.receiveShadow!==le.receiveShadow)&&(Je.receiveShadow=le.receiveShadow,bt.setValue(Z,"receiveShadow",le.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&H.environment!==null&&(pn.envMapIntensity.value=H.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=xy()),Ki){if(bt.setValue(Z,"toneMappingExposure",T.toneMappingExposure),Je.needsLights&&sa(pn,ms),Re&&oe.fog===!0&&we.refreshFogUniforms(pn,Re),we.refreshMaterialUniforms(pn,oe,V,W,w.state.transmissionRenderTarget[R.id]),Je.needsLights&&Je.numLightProbeGrids>0){let kt=S,sn=0;for(let Ci of w.state.lightProbeGridArray)Ci.texture!==null&&(kt.textures[sn]=Ci.texture,kt.min[sn]=Ci.boundingBox.min,kt.max[sn]=Ci.boundingBox.max,kt.resolution[sn]=Ci.resolution,sn++);for(let Ci in kt)kt[Ci].length=sn;pn.probesSH.value=kt.textures,pn.probesMin.value=kt.min,pn.probesMax.value=kt.max,pn.probesResolution.value=kt.resolution}wr.upload(Z,Gs(Je),pn,ze)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(wr.upload(Z,Gs(Je),pn,ze),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&bt.setValue(Z,"center",le.center),bt.setValue(Z,"modelViewMatrix",le.modelViewMatrix),bt.setValue(Z,"normalMatrix",le.normalMatrix),bt.setValue(Z,"modelMatrix",le.matrixWorld),oe.uniformsGroups!==void 0){let kt=oe.uniformsGroups;for(let sn=0,Ci=kt.length;sn<Ci;sn++){let ad=kt[sn];Ke.update(ad,vn),Ke.bind(ad,vn)}}return vn}function sa(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function ue(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,H,ae){let oe=Ae.get(R);oe.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Ae.get(R.texture).__webglTexture=H,Ae.get(R.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ae,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let ae=Ae.get(R);ae.__webglFramebuffer=H,ae.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,ae=0){j=R,I=H,k=ae;let oe=null,le=!1,Re=!1;if(R){let Fe=Ae.get(R);if(Fe.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(Z.FRAMEBUFFER,Fe.__webglFramebuffer),Y.copy(R.viewport),te.copy(R.scissor),J=R.scissorTest,re.viewport(Y),re.scissor(te),re.setScissorTest(J),O=-1;return}else if(Fe.__webglFramebuffer===void 0)ze.setupRenderTarget(R);else if(Fe.__hasExternalTextures)ze.rebindTextures(R,Ae.get(R.texture).__webglTexture,Ae.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let rt=R.depthTexture;if(Fe.__boundDepthTexture!==rt){if(rt!==null&&Ae.has(rt)&&(R.width!==rt.image.width||R.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(R)}}let He=R.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Re=!0);let $e=Ae.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($e[H])?oe=$e[H][ae]:oe=$e[H],le=!0):R.samples>0&&ze.useMultisampledRTT(R)===!1?oe=Ae.get(R).__webglMultisampledFramebuffer:Array.isArray($e)?oe=$e[ae]:oe=$e,Y.copy(R.viewport),te.copy(R.scissor),J=R.scissorTest}else Y.copy(K).multiplyScalar(V).floor(),te.copy(me).multiplyScalar(V).floor(),J=he;if(ae!==0&&(oe=U),re.bindFramebuffer(Z.FRAMEBUFFER,oe)&&re.drawBuffers(R,oe),re.viewport(Y),re.scissor(te),re.setScissorTest(J),le){let Fe=Ae.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,ae)}else if(Re){let Fe=H;for(let He=0;He<R.textures.length;He++){let $e=Ae.get(R.textures[He]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+He,$e.__webglTexture,ae,Fe)}}else if(R!==null&&ae!==0){let Fe=Ae.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Fe.__webglTexture,ae)}O=-1};function Ee(R){let H=Ae.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=pe.textureFormatReadable(R.format),H.__typeReadable=pe.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,ae,oe,le,Re,Ve,Fe=0){if(!(R&&R.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(He=He[Ve],Array.isArray(He)&&(He=He[0])),He){re.bindFramebuffer(Z.FRAMEBUFFER,He);try{let $e=R.textures[Fe],rt=$e.format,ht=$e.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Fe);let je=Ee($e);if(je.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-oe&&ae>=0&&ae<=R.height-le&&Z.readPixels(H,ae,oe,le,Ue.convert(rt),Ue.convert(ht),Re)}finally{let $e=j!==null?Ae.get(j).__webglFramebuffer:null;re.bindFramebuffer(Z.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,H,ae,oe,le,Re,Ve,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(He=He[Ve],Array.isArray(He)&&(He=He[0])),He)if(H>=0&&H<=R.width-oe&&ae>=0&&ae<=R.height-le){re.bindFramebuffer(Z.FRAMEBUFFER,He);let $e=R.textures[Fe],rt=$e.format,ht=$e.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Fe);let je=Ee($e);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dt),Z.bufferData(Z.PIXEL_PACK_BUFFER,Re.byteLength,Z.STREAM_READ),Z.readPixels(H,ae,oe,le,Ue.convert(rt),Ue.convert(ht),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Bt=j!==null?Ae.get(j).__webglFramebuffer:null;re.bindFramebuffer(Z.FRAMEBUFFER,Bt);let Pt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await bf(Z,Pt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Re),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(dt),Z.deleteSync(Pt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,ae=0){let oe=Math.pow(2,-ae),le=Math.floor(R.image.width*oe),Re=Math.floor(R.image.height*oe),Ve=H!==null?H.x:0,Fe=H!==null?H.y:0;ze.setTexture2D(R,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ae,0,0,Ve,Fe,le,Re),re.unbindTexture()},this.copyTextureToTexture=function(R,H,ae=null,oe=null,le=0,Re=0){let Ve,Fe,He,$e,rt,ht,je,dt,Bt,Pt=R.isCompressedTexture?R.mipmaps[Re]:R.image;if(ae!==null)Ve=ae.max.x-ae.min.x,Fe=ae.max.y-ae.min.y,He=ae.isBox3?ae.max.z-ae.min.z:1,$e=ae.min.x,rt=ae.min.y,ht=ae.isBox3?ae.min.z:0;else{let bt=Math.pow(2,-le);Ve=Math.floor(Pt.width*bt),Fe=Math.floor(Pt.height*bt),R.isDataArrayTexture?He=Pt.depth:R.isData3DTexture?He=Math.floor(Pt.depth*bt):He=1,$e=0,rt=0,ht=0}oe!==null?(je=oe.x,dt=oe.y,Bt=oe.z):(je=0,dt=0,Bt=0);let Et=Ue.convert(H.format),Zt=Ue.convert(H.type),Je;H.isData3DTexture?(ze.setTexture3D(H,0),Je=Z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ze.setTexture2DArray(H,0),Je=Z.TEXTURE_2D_ARRAY):(ze.setTexture2D(H,0),Je=Z.TEXTURE_2D),re.activeTexture(Z.TEXTURE0),re.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,H.flipY),re.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),re.pixelStorei(Z.UNPACK_ALIGNMENT,H.unpackAlignment);let nn=re.getParameter(Z.UNPACK_ROW_LENGTH),yt=re.getParameter(Z.UNPACK_IMAGE_HEIGHT),ps=re.getParameter(Z.UNPACK_SKIP_PIXELS),vn=re.getParameter(Z.UNPACK_SKIP_ROWS),ra=re.getParameter(Z.UNPACK_SKIP_IMAGES);re.pixelStorei(Z.UNPACK_ROW_LENGTH,Pt.width),re.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pt.height),re.pixelStorei(Z.UNPACK_SKIP_PIXELS,$e),re.pixelStorei(Z.UNPACK_SKIP_ROWS,rt),re.pixelStorei(Z.UNPACK_SKIP_IMAGES,ht);let Ki=R.isDataArrayTexture||R.isData3DTexture,ms=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let bt=Ae.get(R),pn=Ae.get(H),ti=Ae.get(bt.__renderTarget),kt=Ae.get(pn.__renderTarget);re.bindFramebuffer(Z.READ_FRAMEBUFFER,ti.__webglFramebuffer),re.bindFramebuffer(Z.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let sn=0;sn<He;sn++)Ki&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ae.get(R).__webglTexture,le,ht+sn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ae.get(H).__webglTexture,Re,Bt+sn)),Z.blitFramebuffer($e,rt,$e+Ve,rt+Fe,je,dt,je+Ve,dt+Fe,Z.DEPTH_BUFFER_BIT,Z.NEAREST);re.bindFramebuffer(Z.READ_FRAMEBUFFER,null),re.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(le!==0||R.isRenderTargetTexture||Ae.has(R)){let bt=Ae.get(R),pn=Ae.get(H);re.bindFramebuffer(Z.READ_FRAMEBUFFER,N),re.bindFramebuffer(Z.DRAW_FRAMEBUFFER,B);for(let ti=0;ti<He;ti++)Ki?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,bt.__webglTexture,le,ht+ti):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,bt.__webglTexture,le),ms?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,pn.__webglTexture,Re,Bt+ti):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,pn.__webglTexture,Re),le!==0?Z.blitFramebuffer($e,rt,$e+Ve,rt+Fe,je,dt,je+Ve,dt+Fe,Z.COLOR_BUFFER_BIT,Z.NEAREST):ms?Z.copyTexSubImage3D(Je,Re,je,dt,Bt+ti,$e,rt,Ve,Fe):Z.copyTexSubImage2D(Je,Re,je,dt,$e,rt,Ve,Fe);re.bindFramebuffer(Z.READ_FRAMEBUFFER,null),re.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ms?R.isDataTexture||R.isData3DTexture?Z.texSubImage3D(Je,Re,je,dt,Bt,Ve,Fe,He,Et,Zt,Pt.data):H.isCompressedArrayTexture?Z.compressedTexSubImage3D(Je,Re,je,dt,Bt,Ve,Fe,He,Et,Pt.data):Z.texSubImage3D(Je,Re,je,dt,Bt,Ve,Fe,He,Et,Zt,Pt):R.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Re,je,dt,Ve,Fe,Et,Zt,Pt.data):R.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Re,je,dt,Pt.width,Pt.height,Et,Pt.data):Z.texSubImage2D(Z.TEXTURE_2D,Re,je,dt,Ve,Fe,Et,Zt,Pt);re.pixelStorei(Z.UNPACK_ROW_LENGTH,nn),re.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,yt),re.pixelStorei(Z.UNPACK_SKIP_PIXELS,ps),re.pixelStorei(Z.UNPACK_SKIP_ROWS,vn),re.pixelStorei(Z.UNPACK_SKIP_IMAGES,ra),Re===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&Z.generateMipmap(Je),re.unbindTexture()},this.initRenderTarget=function(R){Ae.get(R).__webglFramebuffer===void 0&&ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ze.setTextureCube(R,0):R.isData3DTexture?ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ze.setTexture2DArray(R,0):ze.setTexture2D(R,0),re.unbindTexture()},this.resetState=function(){I=0,k=0,j=null,re.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var $t=Math.PI/180,Uo=180/Math.PI,en=Object.freeze({lat:37.54,lon:127.01,tzHours:9}),$w=Object.freeze({lat:37.46,lon:126.95});function vy(i){return i.getTime()/864e5+24405875e-1}function yy(i){if(i>85)return 0;let e=Math.tan(i*$t),t;return i>5?t=58.1/e-.07/(e*e*e)+86e-6/(e*e*e*e*e):i>-.575?t=1735+i*(-518.2+i*(103.4+i*(-12.79+i*.711))):t=-20.772/e,t/3600}function tc(i,e=en.lat,t=en.lon){let n=vy(i),s=(n-2451545)/36525,r=((280.46646+s*(36000.76983+s*3032e-7))%360+360)%360,o=357.52911+s*(35999.05029-1537e-7*s),a=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(o*$t)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*o*$t)*(.019993-101e-6*s)+Math.sin(3*o*$t)*289e-6,c=r+l,u=125.04-1934.136*s,h=c-.00569-.00478*Math.sin(u*$t),d=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Math.cos(u*$t),p=Math.asin(Math.sin(d*$t)*Math.sin(h*$t)),v=Math.tan(d/2*$t)**2,m=4*Uo*(v*Math.sin(2*r*$t)-2*a*Math.sin(o*$t)+4*a*v*Math.sin(o*$t)*Math.cos(2*r*$t)-.5*v*v*Math.sin(4*r*$t)-1.25*a*a*Math.sin(2*o*$t)),y=((((n+.5)%1+1)%1*1440+m+4*t)%1440+1440)%1440,M=y/4<0?y/4+180:y/4-180,S=e*$t,b=Math.sin(S)*Math.sin(p)+Math.cos(S)*Math.cos(p)*Math.cos(M*$t),w=Math.acos(Math.min(1,Math.max(-1,b))),x=90-w*Uo,_=Math.cos(S)*Math.sin(w),P;if(Math.abs(_)<1e-9)P=180;else{let T=Math.acos(Math.min(1,Math.max(-1,(Math.sin(S)*Math.cos(w)-Math.sin(p))/_)));P=M>0?(T*Uo+180)%360:(540-T*Uo)%360}return{azimuth:P,elevation:x+yy(x),trueElevation:x,declination:p*Uo,eqTime:m}}function nc(i,e){let t=i*$t,n=e*$t;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]}function ou(i,e,t,n=0,s=0,r=0){return new Date(Date.UTC(i,e-1,t,n-en.tzHours,s,r))}function _i(i){let e=new Date(i.getTime()+en.tzHours*36e5);return{year:e.getUTCFullYear(),month:e.getUTCMonth()+1,day:e.getUTCDate(),hour:e.getUTCHours(),minute:e.getUTCMinutes(),second:e.getUTCSeconds()}}var My=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/,_y=/^(\d{4})-(\d{1,2})-(\d{1,2})$/;function Sy(i,e,t){if(e<1||e>12||t<1||t>31)return!1;let n=_i(ou(i,e,t,12));return n.year===i&&n.month===e&&n.day===t}function by(i,e=null,t=new Date){if(i==null||i==="")return null;let n=e,s=String(i).trim(),r=s.split(/[T ]/);if(r.length===2)[n,s]=r;else if(r.length!==1)return null;let o=My.exec(s);if(!o)return null;let a=Number(o[1]),l=Number(o[2]),c=o[3]?Number(o[3]):0;if(a>23||l>59||c>59)return null;let u,h,f;if(n){let d=_y.exec(String(n).trim());if(!d||([u,h,f]=[Number(d[1]),Number(d[2]),Number(d[3])],!Sy(u,h,f)))return null}else({year:u,month:h,day:f}=_i(t));return ou(u,h,f,a,l,c)}function ic(i,e){if(i==null)return null;let t=String(i).trim().toLowerCase();return e.includes(t)?t:null}function au(i){if(i==null||i==="")return null;let e=Number(i);return Number.isFinite(e)?e:null}function wy(i=""){let e=new URLSearchParams;for(let t of String(i).replace(/^#/,"").split("--")){let n=t.indexOf("-");if(n<=0)continue;let s=t.slice(0,n).toLowerCase(),r=t.slice(n+1);s==="t"&&/^\d{3,4}$/.test(r)&&(r=`${r.slice(0,-2)}:${r.slice(-2)}`),s==="date"&&/^\d{8}$/.test(r)&&(r=`${r.slice(0,4)}-${r.slice(4,6)}-${r.slice(6)}`),e.set(s,r)}return e.toString()}function l0(i="",e=""){let t=new URLSearchParams(wy(e));for(let[n,s]of new URLSearchParams(i))t.set(n,s);return t.toString()}var Ty=[["q",["low","mid","high"]],["lights",["on","off"]],["door",["open","closed"]],["blinds",["open","half","closed"]],["ao",["0","1"]],["gi",["0","1"]],["post",["0","1"]],["hud",["0","1"]]];function c0(i="",e=new Date){let t=new URLSearchParams(i),n=t.get("capture")==="1",s=t.get("t")??t.get("time"),r=by(s,t.get("date"),e),o=au(t.get("speed"));(o==null||o<0)&&(o=1),n&&(o=0);let a=au(t.get("dpr"));a!=null&&(a=Math.min(3,Math.max(.25,a)));let l=[];s!=null&&r==null&&l.push(`t=${s} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD574\uC11C \uC9C0\uAE08 \uC2DC\uAC01\uC744 \uC368\uC694.`);for(let[h,f]of Ty){let d=t.get(h);d!=null&&!f.includes(d)&&l.push(`${h}=${d} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(${f.join(", ")} \uAC00\uC6B4\uB370 \uD558\uB098).`)}t.get("speed")!=null&&au(t.get("speed"))==null&&l.push(`speed=${t.get("speed")} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(0 \uC774\uC0C1\uC758 \uC22B\uC790).`);let c=t.get("clouds"),u=c!=null&&c.trim()!==""&&Number.isFinite(Number(c))&&Number(c)>=0&&Number(c)<=100?Number(c):null;return c!=null&&u==null&&l.push(`clouds=${c} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(0~100). \uC2E4\uC81C \uB0A0\uC528\uB97C \uC368\uC694.`),{time:r,speed:o,cam:t.get("cam")||null,capture:n,hud:n?!1:t.get("hud")!=="0",debug:t.get("debug")==="1",quality:ic(t.get("q"),["low","mid","high"]),dpr:a,lights:ic(t.get("lights"),["on","off"]),door:ic(t.get("door"),["open","closed"]),blinds:ic(t.get("blinds"),["open","half","closed"]),gi:t.get("gi")!=="0",post:t.get("post")!=="0",ao:t.get("ao")==="0"?!1:t.get("ao")==="1"?!0:null,clouds:u,warnings:l}}var zo={};mn(zo,{BLIND:()=>Dy,BOOKS:()=>Hy,BOOK_HOLD:()=>Wy,BUILDING:()=>Zy,CAPTURE_SPOTS:()=>qy,CAPTURE_TIMES:()=>Yy,CEILING_H:()=>Ay,CHARACTER:()=>Fy,DOORS:()=>Ny,DOOR_SPEC:()=>zy,ENTRANCE_DOOR_SPEC:()=>Uy,FURNITURE:()=>Oy,LIGHTS:()=>ky,MIRROR:()=>By,OUTLETS:()=>Vy,OUTSIDE:()=>Ky,PLAYER:()=>Xy,ROOMS:()=>lu,SWITCHES:()=>Gy,T_EXT:()=>Ry,T_PART:()=>Ey,T_SLAB:()=>Cy,WALLS:()=>Py,WINDOWS:()=>Ly,WINDOW_OPEN_SEC:()=>Iy});var Ay=2.4,Ey=.14,Ry=.22,Cy=.2;var lu={desk:{id:"desk",name:"\uCC45\uC0C1 \uBC29",x0:0,x1:3.9,z0:0,z1:3.8},bed:{id:"bed",name:"\uCE68\uB300 \uBC29",x0:-2.94,x1:-.14,z0:0,z1:4.8}},St=lu.desk,It=lu.bed,Py=[{id:"north",note:"\uBD81\uCABD \uBCBD. \uB450 \uBC29\uC5D0 \uAC78\uCCD0 \uC788\uACE0 \uCC45\uC0C1 \uBC29 \uCABD\uC5D0 \uB098\uAC00\uB294 \uBB38\uC774 \uC788\uC5B4\uC694.",along:"x",x0:It.x0-.22,x1:St.x1+.22,z0:-.22,z1:0,faces:[{side:"z1",room:"desk",a0:St.x0,a1:St.x1},{side:"z1",room:"bed",a0:It.x0,a1:It.x1}],exterior:!0},{id:"desk-east",note:"\uCC45\uC0C1 \uBC29 \uB3D9\uCABD \uBCBD. \uCC45\uC0C1\uC774 \uBD99\uC5B4 \uC788\uC5B4\uC694.",along:"z",x0:St.x1,x1:St.x1+.22,z0:0,z1:St.z1+.22,faces:[{side:"x0",room:"desk",a0:St.z0,a1:St.z1}],exterior:!0},{id:"desk-south",note:"\uCC45\uC0C1 \uBC29 \uB0A8\uCABD \uBCBD. \uB0A8\uD5A5 \uCC3D\uC774 \uC788\uC5B4\uC694.",along:"x",x0:0,x1:St.x1,z0:St.z1,z1:St.z1+.22,faces:[{side:"z0",room:"desk",a0:St.x0,a1:St.x1}],exterior:!0},{id:"partition",note:"\uB450 \uBC29 \uC0AC\uC774 \uBCBD. \uB0A8\uCABD \uB05D\uC5D0 \uC0AC\uC774 \uBB38\uC774 \uC788\uC5B4\uC694.",along:"z",x0:-.14,x1:0,z0:0,z1:St.z1,faces:[{side:"x1",room:"desk",a0:St.z0,a1:St.z1},{side:"x0",room:"bed",a0:0,a1:St.z1}],exterior:!1},{id:"bed-east-outer",note:"\uCE68\uB300 \uBC29\uC774 \uB0A8\uCABD\uC73C\uB85C 1 m \uB354 \uB098\uC628 \uBD80\uBD84\uC758 \uB3D9\uCABD \uBCBD. \uC624\uD6C4\uC5D0 \uCC45\uC0C1 \uBC29 \uCC3D\uC5D0 \uADF8\uB298\uC744 \uB4DC\uB9AC\uC6CC\uC694.",along:"z",x0:-.14,x1:-.14+.22,z0:St.z1,z1:It.z1+.22,faces:[{side:"x0",room:"bed",a0:St.z1,a1:It.z1}],exterior:!0},{id:"bed-south",note:"\uCE68\uB300 \uBC29 \uB0A8\uCABD \uBCBD.",along:"x",x0:It.x0-.22,x1:-.14,z0:It.z1,z1:It.z1+.22,faces:[{side:"z0",room:"bed",a0:It.x0,a1:It.x1}],exterior:!0},{id:"bed-west",note:"\uCE68\uB300 \uBC29 \uC11C\uCABD \uBCBD. \uC11C\uD5A5 \uCC3D\uC774 \uC788\uC5B4\uC694.",along:"z",x0:It.x0-.22,x1:It.x0,z0:0,z1:It.z1,faces:[{side:"x1",room:"bed",a0:It.z0,a1:It.z1}],exterior:!0}],Iy=.9,Ly=[{id:"south",name:"\uCC45\uC0C1 \uBC29 \uB0A8\uCABD \uCC3D",wall:"desk-south",room:"desk",a0:.35,a1:1.85,sill:1,head:2.2,facing:[0,0,1],blind:{type:"horizontal",raised:.5,tiltDeg:0}},{id:"west",name:"\uCE68\uB300 \uBC29 \uC11C\uCABD \uCC3D",wall:"bed-west",room:"bed",a0:.7,a1:2.2,sill:1,head:2.2,facing:[-1,0,0],blind:{type:"horizontal",raised:.5,tiltDeg:0}}],Dy={stops:[0,.5,1],seconds:1.8,closedTiltDeg:80},Ny=[{id:"exit",name:"\uD604\uAD00\uBB38",kind:"entrance",wall:"north",room:"desk",a0:.56,a1:1.46,head:2.1,hingeAt:"a0",swing:[0,0,1],openDeg:90,open:!1,locked:!1},{id:"between",name:"\uC0AC\uC774 \uBB38",kind:"room",wall:"partition",room:"bed",a0:2.86,a1:3.76,head:2.1,hingeAt:"a1",swing:[-1,0,0],openDeg:88,open:!0,locked:!1}],Uy={jamb:.045,leafThickness:.045,threshold:.02,handleHeight:1,lockHeight:1.12,peepholeHeight:1.5,latchHeight:1.35,hingeHeights:[.2,1,1.85],hingeRadius:.009},zy={jamb:.04,leafThickness:.036,floorGap:.008,handleHeight:1,hingeHeights:[.2,1,1.85],hingeRadius:.007,casing:.05,casingThickness:.012},Oy={desk:{name:"\uCC45\uC0C1",room:"desk",x0:St.x1-1.9,x1:St.x1,z0:St.z1-.86-.6,z1:St.z1-.86,h:.73},chair:{name:"\uBC14\uD034 \uB2EC\uB9B0 \uCC45\uC0C1 \uC758\uC790",room:"desk",x:St.x1-.68,z:St.z1-.47,yawDeg:12,radius:.3,seatH:.46,seatedEye:.78,standOff:.62,rollSpeed:.6},wardrobe:{name:"\uC637\uC7A5",room:"bed",x0:It.x1-.55,x1:It.x1,z0:1.55,z1:2.55,h:2.05},bookshelf:{name:"\uCC45\uC7A5",room:"bed",x0:It.x1-.55,x1:It.x1,z0:0,z1:1.55,h:1.9,books:[{row:3,col:1,ids:["hightop-physics","hightop-chemistry","hightop-biology","xistory-algebra","xistory-calculus1"]}]},laptop:{name:"\uB178\uD2B8\uBD81",room:"desk",x:St.x1-.8,z:St.z1-.86-.27,w:.31,d:.22,openDeg:108},bed:{name:"\uCE68\uB300",room:"bed",x0:It.x0,x1:It.x0+2,z0:0,z1:1,h:.5,head:"west",headAt:.32,lyingEye:.68,standOff:.35}},Fy={layer:3,headLayer:4,stride:{walk:1.3,run:2},self:{model:"mannequin",height:1.73,build:{shoulders:1,chest:1,waist:1,hips:1,limbs:1},skin:"#c3c4c6",ears:!0}},By={id:"mirror",name:"\uC804\uC2E0 \uAC70\uC6B8",room:"bed",wall:"bed-west",a0:3.06,a1:3.56,bottom:.35,top:1.85,facing:[1,0,0],frame:.02,depth:.025},ky=[{id:"desk-ceiling",name:"\uCC45\uC0C1 \uBC29 \uCC9C\uC7A5 \uB4F1",kind:"ceiling",room:"desk",x:(St.x0+St.x1)/2,z:(St.z0+St.z1)/2,size:.5,colorTempK:5700,lumens:3600},{id:"bed-ceiling",name:"\uCE68\uB300 \uBC29 \uCC9C\uC7A5 \uB4F1",kind:"ceiling",room:"bed",x:(It.x0+It.x1)/2,z:(It.z0+It.z1)/2,size:.5,colorTempK:5700,lumens:3600},{id:"desk-lamp",name:"\uCC45\uC0C1 \uC2A4\uD0E0\uB4DC",kind:"lamp",room:"desk",x:St.x1-.22,z:St.z1-.86-.42,colorTempK:3e3,lumens:450}],Gy=[{id:"sw-desk",light:"desk-ceiling",room:"desk",x:1.66,y:1.2,z:0,face:[0,0,1]},{id:"sw-bed",light:"bed-ceiling",room:"bed",x:It.x1,y:1.2,z:2.705,face:[-1,0,0]}],Vy=[{id:"out-desk",room:"desk",x:St.x1,y:.3,z:3.35,face:[-1,0,0]},{id:"out-bed",room:"bed",x:It.x0+1.2,y:.3,z:It.z1,face:[0,0,-1]}],Hy={"hightop-physics":{series:"hightop",subject:"\uBB3C\uB9AC\uD559",w:.215,h:.278,d:.021,pages:240},"hightop-chemistry":{series:"hightop",subject:"\uD654\uD559",w:.215,h:.278,d:.021,pages:240},"hightop-biology":{series:"hightop",subject:"\uC0DD\uBA85\uACFC\uD559",w:.215,h:.278,d:.021,pages:240},"xistory-algebra":{series:"xistory",subject:"\uB300\uC218",grade:"\uACE02",w:.21,h:.285,d:.03,pages:320},"xistory-calculus1":{series:"xistory",subject:"\uBBF8\uC801\uBD84\u2160",grade:"\uACE02",w:.21,h:.285,d:.03,pages:320}},Wy={closed:{x:.08,y:-.2,z:-.46,tilt:-.5},open:{x:0,y:-.11,z:-.56,tilt:-.42},write:{x:0,y:-.07,z:-.48,tilt:-.26},scale:.3,board:.0025,takeSec:.6,openSec:.45,turnSec:.45,poseSec:.3,placeSec:.55},Xy={eyeHeight:1.6,radius:.22,walkSpeed:1.15,runSpeed:2.2,crouchSpeed:.6,reach:.7,start:{x:1.01,z:.55,yawDeg:180,pitchDeg:-4}},qy=[{id:"entry",name:"\uB098\uAC00\uB294 \uBB38 \uC55E\uC5D0\uC11C \uBCF8 \uCC45\uC0C1 \uBC29",pos:[.75,1.6,.3],look:[2.6,1,3.3],fov:68},{id:"window",name:"\uB0A8\uCABD \uCC3D \uC815\uBA74",pos:[1.25,1.6,1.25],look:[1.1,1.45,3.8],fov:62},{id:"view-south",name:"\uB0A8\uCABD \uCC3D\uBC16",pos:[1.1,1.6,3.3],look:[1.1,1.52,9],fov:62},{id:"view-west",name:"\uC11C\uCABD \uCC3D\uBC16",pos:[-2.4,1.6,1.45],look:[-9,1.52,1.45],fov:62},{id:"desk",name:"\uCC45\uC0C1 \uC55E",pos:[1.45,1.6,1.55],look:[3.3,.75,2.75],fov:62},{id:"door",name:"\uCC45\uC0C1 \uBC29\uC5D0\uC11C \uC0AC\uC774 \uBB38 \uB108\uBA38",pos:[2.3,1.6,2.5],look:[-1.6,1.1,3.35],fov:62},{id:"bed",name:"\uCE68\uB300 \uCABD",pos:[-1.8,1.6,4.4],look:[-2.1,.7,.6],fov:68},{id:"mirror-self",name:"\uAC70\uC6B8 \uC55E(\uAC70\uC6B8\uC5D0 \uBE44\uCE5C \uB098)",pos:[-1.45,1.6,3.31],look:[-2.94,1.2,3.31],fov:62},{id:"look-down",name:"\uCC45\uC0C1 \uBC29\uC5D0\uC11C \uB0B4\uB824\uB2E4\uBCF8 \uB0B4 \uBAB8",pos:[1.4,1.6,2.4],look:[1.4,0,1.75],fov:68},{id:"shore",name:"\uB0A8\uCABD \uCC3D\uC5D0\uC11C \uB0B4\uB824\uB2E4\uBCF8 \uAC15\uAC00",pos:[1.1,1.6,3.35],look:[1.1,-3.2,14],fov:62},{id:"exit",name:"\uD604\uAD00\uBB38",pos:[1.35,1.6,2.7],look:[.95,1.1,0],fov:62},{id:"mirror",name:"\uAC70\uC6B8 \uC55E",pos:[-1.05,1.6,3.45],look:[-2.94,1.15,3.31],fov:62},{id:"shelves",name:"\uC637\uC7A5\uACFC \uCC45\uC7A5",pos:[-2.55,1.6,3.3],look:[-.4,1,1.35],fov:68},{id:"stair-top",name:"\uD604\uAD00\uBB38 \uBC16 \uACC4\uB2E8\uC2E4",outside:!0,pos:[1.3,1.6,-.6],look:[.9,-.6,-4.2],fov:68},{id:"stair-ground",name:"1\uCE35 \uACC4\uB2E8\uC2E4\uACFC \uCD9C\uC785\uBB38",outside:!0,pos:[.45,-3.72,-.45],look:[2.6,-4.2,-1],fov:68},{id:"building-south",name:"\uAC15\uAC00\uC5D0\uC11C \uBCF8 \uAC74\uBB3C",outside:!0,pos:[10,-3.9,10.5],look:[.6,-2.2,2],fov:62},{id:"building-north",name:"\uBD81\uB3D9\uCABD\uC5D0\uC11C \uBCF8 \uACC4\uB2E8\uC2E4",outside:!0,pos:[9,-3.8,-9],look:[1.3,-2.4,-2.2],fov:62},{id:"pier",name:"\uC794\uAD50\uC5D0\uC11C \uBCF8 \uB098\uB8FB\uBC30\uC640 \uD55C\uAC15",outside:!0,pos:[2.6,-4.55,12.5],look:[4.4,-7,20.5],fov:62},{id:"boat-river",name:"\uAC15 \uC704\uC5D0\uC11C \uBCF8 \uC794\uAD50\uC640 \uAC74\uBB3C",outside:!0,pos:[9.5,-6.3,34],look:[2.5,-3.6,4],fov:62}],Yy=[{id:"morning",name:"\uC544\uCE68",time:"2026-12-02T09:00"},{id:"noon",name:"\uD55C\uB0AE",time:"2026-12-02T12:20"},{id:"dusk",name:"\uD574 \uC9C8 \uB158",time:"2026-12-02T16:45"},{id:"night",name:"\uBC24",time:"2026-12-02T21:00"}],Zy={ground:-5.32,second:-2.66,slab:.25,roofTop:2.75,parapet:.45,clad:.03,groundInset:.6,louver:{w:.045,d:.09,gap:.115},core:{x0:0,x1:2.6,z1:-.22,wall:.2,midWall:.2,landing:1.3,rest:1.2,risers:8,tread:.28,rail:.9,exit:{z0:-1.32,z1:-.42,h:2.1}}},Ky={floorAboveGround:5.6,radius:45e3,rings:150,segments:360,flowSpeed:{han:.8,stream:.45},hazeDistance:22e3,waterLevel:2.5,waterRisePerKmEast:.5,hillAmplitude:45,riverInFront:{window:"south",gap:10},walkRadius:150,mountains:[["\uAD00\uC545\uC0B0",37.4445,126.964,632,2600],["\uC0BC\uC131\uC0B0",37.4385,126.93,481,1800],["\uAD00\uC545 \uB2A5\uC120",37.453,126.945,380,1500],["\uD638\uC554\uC0B0",37.443,126.92,393,900],["\uAD6D\uC0AC\uBD09",37.4945,126.9405,184,700],["\uC11C\uB2EC\uC0B0",37.502,126.9615,179,700],["\uB178\uB7C9\uC9C4 \uC5B8\uB355",37.511,126.945,80,600],["\uBD09\uCC9C \uC5B8\uB355",37.48,126.96,170,900],["\uC6B0\uBA74\uC0B0",37.471,127.007,293,1500],["\uCCAD\uACC4\uC0B0",37.422,127.056,618,2500],["\uB0A8\uC0B0",37.5512,126.9882,262,1e3],["\uC778\uC655\uC0B0",37.5847,126.9573,338,900],["\uBD81\uC545\uC0B0",37.594,126.975,342,900],["\uC548\uC0B0",37.5786,126.9437,296,900],["\uBD81\uD55C\uC0B0",37.6588,126.9779,836,3500],["\uB3C4\uBD09\uC0B0",37.6988,127.0151,740,2500],["\uC218\uB77D\uC0B0",37.6976,127.0817,638,2e3],["\uBD88\uC554\uC0B0",37.6644,127.0915,508,1500],["\uC6A9\uB9C8\uC0B0",37.5735,127.088,348,1200],["\uC544\uCC28\uC0B0",37.552,127.101,287,900],["\uACC4\uC591\uC0B0",37.5553,126.7075,395,1800],["\uC218\uB9AC\uC0B0",37.356,126.905,489,2200],["\uC18C\uB798\uC0B0",37.447,126.8,299,1200],["\uC131\uC8FC\uC0B0",37.47,126.78,217,1e3],["\uAD11\uAD50\uC0B0",37.346,127.023,582,3e3],["\uBAA8\uB77D\uC0B0",37.395,126.958,385,1e3],["\uB0A8\uD55C\uC0B0\uC131",37.479,127.185,497,2500],["\uAC80\uB2E8\uC0B0",37.515,127.238,657,2e3],["\uC608\uBD09\uC0B0",37.546,127.288,683,2200],["\uAC1C\uD654\uC0B0",37.58,126.807,128,600],["\uBD09\uC81C\uC0B0",37.548,126.845,104,600],["\uC9C0\uC591\uC0B0",37.495,126.835,125,600],["\uC640\uC6B0\uC0B0",37.5536,126.9282,100,500],["\uB178\uACE0\uC0B0",37.556,126.937,106,400],["\uB355\uC591\uC0B0",37.601,126.824,125,500],["\uC6D0\uC801\uC0B0",37.518,126.73,200,1500],["\uBB38\uD559\uC0B0",37.441,126.69,217,1e3],["\uAD6C\uB8E1\uC0B0",37.473,127.065,306,1300],["\uB300\uBAA8\uC0B0",37.476,127.08,293,1200],["\uBD09\uC0B0",37.615,126.905,209,900],["\uB9E4\uBD09\uC0B0",37.548,127.016,175,600],["\uC591\uB9D0\uC0B0",37.5318,126.914,35,260,!0],["\uC120\uC720\uBD09",37.543,126.899,45,220,!0],["\uBC24\uC12C \uBC14\uC704",37.538,126.9265,20,150,!0]],graniteMountains:["\uAD00\uC545\uC0B0","\uC0BC\uC131\uC0B0","\uAD00\uC545 \uB2A5\uC120","\uD638\uC554\uC0B0","\uBD81\uD55C\uC0B0","\uB3C4\uBD09\uC0B0","\uC218\uB77D\uC0B0","\uBD88\uC554\uC0B0","\uC778\uC655\uC0B0","\uBD81\uC545\uC0B0"],islands:[["\uC5EC\uC758\uB3C4",37.5262,126.9255,1900,650,30,5],["\uB178\uB4E4\uC12C",37.5175,126.9586,194,194,0,3],["\uBC24\uC12C \uB3D9\uCABD",37.5378,126.9315,213,213,0,3],["\uBC24\uC12C \uC11C\uCABD",37.5401,126.9256,196,196,0,3],["\uC120\uC720\uB3C4",37.5435,126.9,193,193,0,4],["\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 1",37.5815,126.849,94,94,0,2.5],["\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 2",37.6102,126.7892,181,181,0,2.5],["\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 3",37.6269,126.7723,207,207,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 4",37.5507,127.2309,122,122,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 5",37.5583,127.2215,80,80,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 6",37.5625,127.2184,93,93,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 7",37.5644,127.2198,162,162,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 8",37.568,127.2161,93,93,0,2.5]],islandOutlines:{\uC5EC\uC758\uB3C4:[[37.53413,126.91036],[37.53473,126.91043],[37.53518,126.91067],[37.53546,126.91097],[37.53576,126.91157],[37.53586,126.91282],[37.53564,126.91496],[37.53512,126.91794],[37.5341,126.9223],[37.53275,126.92727],[37.53248,126.92789],[37.53218,126.92824],[37.53209,126.92898],[37.53196,126.92934],[37.53104,126.93057],[37.52958,126.93299],[37.52811,126.93501],[37.52573,126.93777],[37.52408,126.94003],[37.52174,126.94288],[37.52082,126.94387],[37.51997,126.94456],[37.51933,126.94473],[37.51866,126.9445],[37.51793,126.94358],[37.51738,126.94223],[37.51675,126.93904],[37.5156,126.93412],[37.51533,126.9322],[37.51538,126.92922],[37.51578,126.92624],[37.51636,126.92412],[37.51739,126.92158],[37.51845,126.91945],[37.51945,126.9179],[37.5201,126.91711],[37.52072,126.91661],[37.52304,126.91525],[37.52532,126.91339],[37.52777,126.91204],[37.53051,126.91103],[37.53171,126.9107]],\uB178\uB4E4\uC12C:[[37.5173,126.9616],[37.5167,126.9625],[37.5162,126.9624],[37.5161,126.9621],[37.5161,126.9605],[37.5166,126.9584],[37.5179,126.9553],[37.5182,126.9549],[37.5187,126.9549],[37.519,126.9551],[37.5192,126.9557],[37.5189,126.9574],[37.5182,126.9595]],"\uBC24\uC12C \uB3D9\uCABD":[[37.5357,126.934],[37.5362,126.932],[37.5366,126.9312],[37.5373,126.929],[37.5381,126.9284],[37.5382,126.9281],[37.5388,126.928],[37.5386,126.9289],[37.5389,126.9294],[37.5387,126.9295],[37.5383,126.9288],[37.5381,126.9293],[37.538,126.9299],[37.538,126.9301],[37.5388,126.9303],[37.539,126.9294],[37.5389,126.9283],[37.539,126.928],[37.5393,126.9282],[37.54,126.9291],[37.54,126.9294],[37.5392,126.9315],[37.5387,126.9324],[37.5385,126.9334],[37.5381,126.9335],[37.5372,126.9345],[37.5363,126.9348]],"\uBC24\uC12C \uC11C\uCABD":[[37.5406,126.9221],[37.5413,126.924],[37.5412,126.9259],[37.5414,126.927],[37.5408,126.9282],[37.54,126.9288],[37.5393,126.9279],[37.5385,126.9278],[37.5386,126.927],[37.5402,126.9217]],\uC120\uC720\uB3C4:[[37.5449,126.8959],[37.5453,126.8961],[37.5454,126.8966],[37.5446,126.8996],[37.5441,126.9007],[37.5442,126.9009],[37.544,126.9014],[37.5438,126.9013],[37.5435,126.9023],[37.5424,126.9034],[37.5417,126.9033],[37.5415,126.9026],[37.542,126.9009],[37.5442,126.8968]],"\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 1":[[37.5806,126.8499],[37.5822,126.847],[37.5826,126.847],[37.5827,126.8473],[37.5823,126.8482],[37.5808,126.8509],[37.5806,126.8509],[37.5804,126.8507]],"\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 2":[[37.6094,126.7878],[37.6111,126.7867],[37.6116,126.7868],[37.6118,126.7873],[37.6117,126.7882],[37.611,126.7903],[37.6105,126.7912],[37.61,126.7915],[37.6092,126.7915],[37.6088,126.7911],[37.6086,126.7903],[37.6089,126.7884]],"\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 3":[[37.6282,126.7698],[37.6264,126.7772],[37.6262,126.7779],[37.6258,126.7781],[37.6254,126.777],[37.6255,126.7749],[37.6266,126.7707],[37.6275,126.7691],[37.6277,126.7668],[37.628,126.7662],[37.6282,126.766],[37.6285,126.7663],[37.6286,126.7672]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 4":[[37.5508,127.2323],[37.5501,127.2327],[37.5504,127.2319],[37.5499,127.2319],[37.5499,127.2312],[37.5493,127.2312],[37.5492,127.2308],[37.5501,127.23],[37.5515,127.2296],[37.552,127.2296],[37.5517,127.2312]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 5":[[37.5579,127.2211],[37.5598,127.2207],[37.5579,127.2223],[37.557,127.2221],[37.5571,127.2218]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 6":[[37.5616,127.2187],[37.5624,127.2173],[37.5627,127.2174],[37.5634,127.217],[37.5634,127.2178],[37.5625,127.2195],[37.5622,127.2197],[37.5619,127.2197],[37.5617,127.2193],[37.5619,127.2189]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 7":[[37.5649,127.2223],[37.5644,127.2223],[37.5638,127.2218],[37.5632,127.2219],[37.5636,127.2215],[37.5642,127.2215],[37.5643,127.2213],[37.5643,127.221],[37.5637,127.2213],[37.5637,127.221],[37.5654,127.2204],[37.5653,127.22],[37.563,127.2205],[37.5623,127.2209],[37.5619,127.2208],[37.5627,127.2201],[37.5643,127.2178],[37.565,127.2175],[37.5653,127.217],[37.5656,127.2173],[37.5654,127.2193],[37.5656,127.22],[37.5656,127.2213]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 8":[[37.568,127.2176],[37.5677,127.2176],[37.5678,127.2172],[37.5673,127.2165],[37.5671,127.2156],[37.5683,127.2149],[37.5688,127.2149],[37.569,127.2152],[37.5687,127.2156],[37.5686,127.2163]]},ferry:{x:3,root:9,length:14,width:1.5,postEvery:2.4,boat:{length:4.2,beam:1.3,depth:.45,sink:.12,at:19,side:1},seat:{t:-.12,eye:.8},speed:1.6,back:.7,turn:.55,range:1e3,minDepth:.12,leave:1.2},pier:{at:[37.5322,126.92942],landward:4,length:22,width:2.2,deck:1.1,postEvery:3,postR:.11,boat:{length:8.5,beam:1.9,depth:.62,draft:.05},boatSide:1},roads:{width:4,paths:[["\uB458\uB808 \uAE38",!0,[[37.53386,126.91104],[37.53441,126.91103],[37.53484,126.91113],[37.53501,126.91123],[37.53513,126.91139],[37.53524,126.91161],[37.53531,126.91192],[37.53533,126.91279],[37.53507,126.91521],[37.53494,126.91607],[37.53455,126.91799],[37.53364,126.92188],[37.53262,126.92577],[37.53229,126.92679],[37.5322,126.92731],[37.53209,126.92749],[37.53176,126.92787],[37.53167,126.92811],[37.5317,126.92862],[37.53167,126.9288],[37.53062,126.93012],[37.53,126.93123],[37.52917,126.93256],[37.52759,126.93472],[37.52627,126.93629],[37.52534,126.93728],[37.52376,126.93948],[37.52152,126.94222],[37.52058,126.94327],[37.51974,126.94397],[37.51945,126.94413],[37.51921,126.94414],[37.51902,126.94405],[37.51868,126.94369],[37.5183,126.94309],[37.518,126.94239],[37.51788,126.94199],[37.51761,126.94078],[37.51728,126.93886],[37.51694,126.9376],[37.51664,126.93606],[37.51612,126.93396],[37.51591,126.93265],[37.51585,126.9319],[37.51587,126.93013],[37.51593,126.92916],[37.51607,126.92778],[37.51635,126.92617],[37.5166,126.92519],[37.51685,126.92438],[37.51738,126.92302],[37.51786,126.92191],[37.51871,126.92014],[37.51991,126.91825],[37.52044,126.91763],[37.52068,126.91739],[37.52096,126.91721],[37.52213,126.91662],[37.52339,126.91579],[37.52399,126.91532],[37.52506,126.91437],[37.52557,126.91398],[37.52705,126.91314],[37.52805,126.91263],[37.53083,126.91162],[37.53161,126.9114]]],["\uBD81\uC11C\uCABD \uAE38",!1,[[37.53501,126.91123],[37.53489,126.9115],[37.53404,126.91258],[37.53344,126.91358],[37.53323,126.91386],[37.5327,126.91475],[37.53167,126.91632],[37.53094,126.91764],[37.5305,126.91858],[37.53015,126.9192],[37.52923,126.92068],[37.52819,126.92309],[37.52742,126.9247]]],["\uC120\uCC29\uC7A5 \uC6D0 \uC774\uC74C \uAE38",!1,[[37.53126,126.9267],[37.53144,126.9268],[37.53145,126.92724],[37.53128,126.92736]]],["\uBD81\uCABD \uAE38",!1,[[37.53129,126.92666],[37.53063,126.92627],[37.52966,126.92584],[37.52854,126.92562],[37.52803,126.92568]]],["\uB3D9\uCABD \uAE38",!1,[[37.5267,126.92722],[37.52664,126.92763],[37.52642,126.92856],[37.52597,126.93016],[37.52539,126.93269],[37.5249,126.93444],[37.52462,126.93581],[37.52404,126.93802],[37.52392,126.93882],[37.52406,126.93909]]],["\uB0A8\uB3D9\uCABD \uAE38",!1,[[37.52608,126.92689],[37.52508,126.92825],[37.52482,126.92848],[37.52448,126.9289],[37.52368,126.92971],[37.52324,126.93023],[37.52261,126.93087],[37.52157,126.93171],[37.52091,126.93233],[37.52056,126.93278],[37.51957,126.93388],[37.51848,126.93485],[37.51674,126.93669]]],["\uB0A8\uC11C\uCABD \uAE38",!1,[[37.52598,126.92509],[37.52563,126.9248],[37.52542,126.92453],[37.52346,126.92156],[37.52242,126.92013],[37.52071,126.91808],[37.52044,126.91763]]]],circles:[["\uAC00\uC6B4\uB370 \uC6D0",37.52688,126.9259,117.4],["\uC120\uCC29\uC7A5 \uC6D0",37.53176,126.92699,57.7]]},rivers:[{name:"\uD55C\uAC15",han:!0,points:[[37.7917,126.5216,1370],[37.7907,126.5266,1370],[37.7894,126.5308,1370],[37.7816,126.5487,1370],[37.7795,126.5523,1370],[37.7722,126.5624,1370],[37.7681,126.5669,1370],[37.7641,126.5716,1950],[37.7626,126.5744,2020],[37.7618,126.5777,2020],[37.762,126.5812,1920],[37.7628,126.5857,1640],[37.7636,126.5889,1620],[37.7644,126.5945,1640],[37.7643,126.5968,1780],[37.7642,126.6016,2520],[37.7647,126.6038,2520],[37.7669,126.6077,2570],[37.7696,126.6109,2590],[37.7755,126.616,2630],[37.7808,126.6219,2530],[37.7818,126.6237,2500],[37.7825,126.6258,2470],[37.7829,126.6339,1940],[37.7836,126.6428,1860],[37.7831,126.6461,1810],[37.7817,126.6517,1710],[37.7804,126.6548,1670],[37.7789,126.6578,1670],[37.7758,126.662,1760],[37.7728,126.6649,1760],[37.7679,126.668,1760],[37.763,126.6733,1920],[37.7586,126.6755,1910],[37.752,126.6761,1650],[37.7449,126.6774,1550],[37.7386,126.678,1530],[37.7323,126.6793,1570],[37.7276,126.6793,1540],[37.723,126.6781,1520],[37.7122,126.6724,1180],[37.7037,126.6689,990],[37.7002,126.6681,960],[37.6948,126.6676,840],[37.6921,126.6669,840],[37.6885,126.6663,1280],[37.6859,126.6668,1370],[37.6834,126.668,1370],[37.6796,126.6709,1340],[37.6761,126.6744,1280],[37.668,126.685,1160],[37.6651,126.6908,1060],[37.6597,126.7039,1120],[37.656,126.7089,1460],[37.6513,126.7158,1380],[37.6426,126.7314,1060],[37.6388,126.7391,1030],[37.6337,126.7472,1100],[37.6275,126.7596,1100],[37.6257,126.7648,1090],[37.6233,126.7735,1060],[37.6221,126.7765,1130],[37.6128,126.7919,1240],[37.6113,126.7948,1230],[37.6095,126.7987,910],[37.6058,126.8037,800],[37.5966,126.8129,730],[37.5928,126.8179,850],[37.5865,126.8303,1030],[37.579,126.8458,960],[37.5744,126.8529,880],[37.5665,126.8667,900],[37.5618,126.8736,890],[37.5542,126.8877,950],[37.5403,126.9087,840],[37.5391,126.9141,860],[37.5387,126.9245,1140],[37.5361,126.9331,1150],[37.5345,126.9359,1150],[37.5281,126.9443,1170],[37.526,126.9463,1170],[37.522,126.9492,950],[37.5201,126.9515,780],[37.5166,126.9605,780],[37.5121,126.9704,910],[37.5109,126.9748,920],[37.5105,126.9794,920],[37.5107,126.9853,910],[37.5119,126.9897,870],[37.5187,127.0019,730],[37.524,127.0081,710],[37.529,127.0148,660],[37.5356,127.0207,800],[37.5371,127.0233,800],[37.5378,127.0264,770],[37.5378,127.0297,710],[37.5373,127.033,670],[37.5318,127.0522,650],[37.5307,127.0553,650],[37.5257,127.0648,800],[37.5241,127.0699,850],[37.523,127.0766,870],[37.5226,127.0812,880],[37.5229,127.0869,890],[37.5238,127.0902,890],[37.5264,127.095,950],[37.5302,127.0999,1e3],[37.5411,127.11,680],[37.5456,127.1133,680],[37.5567,127.118,730],[37.5592,127.1195,740],[37.5623,127.1221,740],[37.5661,127.127,700],[37.5692,127.1327,690],[37.5706,127.1369,700],[37.5712,127.1403,760],[37.5715,127.1472,770],[37.5725,127.1504,740],[37.5738,127.1535,650],[37.5803,127.1659,600],[37.5832,127.1742,570],[37.5856,127.1791,610],[37.5871,127.1822,840],[37.5878,127.1844,850],[37.5881,127.1867,850],[37.588,127.1914,840],[37.5871,127.1961,820],[37.5853,127.2002,750],[37.5829,127.2036,700],[37.5759,127.2109,700],[37.5725,127.2147,980],[37.5675,127.2196,1040],[37.5588,127.2268,1040],[37.5501,127.2329,750],[37.5479,127.2349,620],[37.546,127.2374,490],[37.544,127.2412,410],[37.5406,127.2504,330],[37.5324,127.2654,250],[37.5274,127.2774,340],[37.525,127.2821,430],[37.5237,127.2835,430],[37.5221,127.2846,430],[37.5137,127.2884,430],[37.5122,127.2896,430],[37.511,127.2911,430],[37.5103,127.2929,430],[37.51,127.2962,430],[37.5103,127.2995,430],[37.5113,127.3023,430],[37.5125,127.3037,430],[37.514,127.3048,430],[37.5236,127.3099,430]]},{name:"\uC0DB\uAC15",slope:.3,points:[[37.5359,126.9088,150],[37.5315,126.9094,150],[37.5288,126.9103,150],[37.5261,126.9115,150],[37.5235,126.9133,150],[37.5214,126.9148,150],[37.519,126.9167,150],[37.5172,126.9195,150],[37.5159,126.9225,150],[37.5148,126.9259,150],[37.5144,126.9293,150],[37.5144,126.9328,150],[37.5151,126.9365,150],[37.5158,126.9396,150],[37.5165,126.9429,150],[37.5207,126.9476,150]]},{name:"\uC548\uC591\uCC9C",slope:1.2,points:[[37.5588,126.8785,130],[37.5548,126.8768,130],[37.5533,126.877,130],[37.5517,126.8779,130],[37.5477,126.8809,125],[37.5438,126.8852,125],[37.5353,126.8897,125],[37.5337,126.8897,120],[37.5314,126.8888,120],[37.5298,126.8873,120],[37.5284,126.885,120],[37.5271,126.8815,120],[37.5262,126.8805,120],[37.5247,126.8798,120],[37.5179,126.8799,115],[37.5165,126.8796,115],[37.515,126.8789,115],[37.508,126.8732,115],[37.4993,126.87,110],[37.4968,126.8696,110],[37.4891,126.8712,110],[37.4827,126.8731,105],[37.4779,126.8755,105],[37.4733,126.8782,105],[37.4606,126.8892,100],[37.4576,126.8914,100],[37.4522,126.8941,95],[37.4392,126.9,95],[37.4375,126.9003,95],[37.4357,126.9002,95],[37.4344,126.8999,90],[37.4308,126.898,90],[37.4298,126.8977,90],[37.4285,126.8976,90],[37.4243,126.8984,90],[37.4232,126.8983,90],[37.4219,126.8978,90],[37.4196,126.8964,90],[37.4178,126.8951,90],[37.4148,126.8923,85],[37.4116,126.8906,85],[37.4107,126.8906,85],[37.4094,126.8919,85],[37.4077,126.8941,85],[37.404,126.8955,85],[37.4034,126.8968,85],[37.4034,126.8977,85],[37.405,126.9034,80],[37.4075,126.9069,80],[37.4097,126.9146,80],[37.4099,126.9157,80],[37.4098,126.9164,80],[37.4095,126.9173,80],[37.4055,126.9216,75],[37.4042,126.9238,75],[37.3995,126.9296,75],[37.3973,126.9316,75],[37.394,126.939,70],[37.3934,126.9398,70],[37.392,126.9409,70],[37.3912,126.9411,70],[37.3894,126.9413,70],[37.388,126.9408,70],[37.3859,126.9412,70],[37.384,126.9402,70],[37.3818,126.9392,70],[37.3812,126.939,70],[37.3804,126.9393,70],[37.3788,126.9418,65],[37.3778,126.944,65],[37.3766,126.9459,65],[37.3761,126.9464,65],[37.3753,126.9466,65],[37.3737,126.9455,65],[37.3733,126.9455,65],[37.3726,126.9457,65],[37.371,126.947,65],[37.3699,126.947,65],[37.3686,126.9491,65],[37.3662,126.9517,60],[37.3661,126.9521,60],[37.3661,126.955,60],[37.3657,126.9558,60],[37.365,126.9561,60],[37.363,126.9563,60],[37.3605,126.9562,60],[37.3587,126.957,60],[37.3575,126.9586,60],[37.356,126.9612,60],[37.3555,126.9624,60],[37.3553,126.9648,60],[37.3543,126.9661,55],[37.3533,126.9686,55],[37.353,126.9689,55],[37.3509,126.9705,55],[37.3487,126.9708,55],[37.3482,126.9723,55],[37.3466,126.974,55],[37.3459,126.9741,55],[37.3453,126.9745,55],[37.3422,126.9768,55],[37.3412,126.9779,55],[37.3404,126.9782,50],[37.3401,126.9797,50],[37.3395,126.9799,50],[37.3389,126.9809,50],[37.3377,126.981,50],[37.3372,126.9806,50],[37.3359,126.9808,50],[37.3349,126.9801,50],[37.3341,126.9801,50],[37.3335,126.9804,50]]},{name:"\uB3C4\uB9BC\uCC9C",slope:2,points:[[37.5165,126.8796,40],[37.516,126.881,40],[37.5121,126.8896,40],[37.5103,126.8914,40],[37.5088,126.8925,40],[37.5071,126.8935,40],[37.5064,126.8936,40],[37.5029,126.8932,35],[37.5018,126.8929,35],[37.4974,126.8936,35],[37.4885,126.8969,35],[37.4872,126.8981,35],[37.4856,126.9007,35],[37.4852,126.9021,35],[37.485,126.9058,35],[37.4865,126.911,35],[37.4882,126.9144,35],[37.4894,126.9162,35],[37.4897,126.9173,30],[37.4894,126.92,30],[37.4886,126.9216,30],[37.4861,126.9235,30],[37.4816,126.9289,30],[37.4783,126.9324,30],[37.4778,126.9336,30],[37.4772,126.9366,30],[37.4769,126.9371,30],[37.4758,126.937,30],[37.4748,126.9361,30],[37.4743,126.9354,30],[37.4738,126.9337,30],[37.4734,126.9334,30],[37.4725,126.9333,30],[37.4717,126.9338,30],[37.4711,126.9354,30],[37.4706,126.9394,30],[37.4708,126.9424,25],[37.4707,126.9432,25],[37.4703,126.944,25],[37.4678,126.9472,25],[37.4652,126.9482,25],[37.4642,126.9481,25],[37.4616,126.949,25],[37.4611,126.9488,25],[37.4595,126.9474,25],[37.4571,126.9477,25]]},{name:"\uD64D\uC81C\uCC9C",slope:2,points:[[37.5551,126.8853,50],[37.5577,126.8909,50],[37.5592,126.8931,50],[37.5614,126.8978,45],[37.5616,126.8987,45],[37.5627,126.901,45],[37.5667,126.9151,45],[37.5753,126.926,40],[37.5785,126.9323,40],[37.5798,126.9357,35],[37.5807,126.9372,35],[37.5812,126.9376,35],[37.5816,126.9377,35],[37.5843,126.936,35],[37.5859,126.9354,35],[37.5876,126.9358,35],[37.5886,126.9367,35],[37.5907,126.9401,35],[37.5914,126.9414,35],[37.5925,126.9447,35],[37.5933,126.9458,30],[37.5949,126.9472,30],[37.597,126.9464,30],[37.5982,126.947,30],[37.5985,126.9475,30],[37.5984,126.9486,30],[37.5978,126.95,30],[37.5974,126.9504,30],[37.5961,126.9508,30],[37.5958,126.9512,30],[37.5959,126.9521,30],[37.5968,126.9535,30],[37.596,126.9548,30],[37.5959,126.9556,30],[37.5965,126.9562,30],[37.5985,126.9562,30],[37.5989,126.9565,30],[37.6006,126.9583,25],[37.6008,126.9588,25],[37.6009,126.9595,25],[37.6008,126.9603,25],[37.6002,126.962,25],[37.6002,126.9626,25],[37.6006,126.9626,25],[37.6014,126.9617,25],[37.6021,126.9615,25],[37.6032,126.9619,25],[37.6039,126.963,25]]},{name:"\uC911\uB791\uCC9C",slope:1,points:[[37.5375,127.023,130],[37.5415,127.0252,130],[37.5427,127.0265,130],[37.5458,127.0319,125],[37.5509,127.0379,125],[37.5522,127.0406,125],[37.5527,127.043,125],[37.553,127.0456,125],[37.5531,127.0484,125],[37.5527,127.0507,125],[37.5499,127.0607,120],[37.5498,127.0617,120],[37.5502,127.0631,120],[37.5509,127.064,120],[37.5571,127.0693,120],[37.5603,127.0723,115],[37.5707,127.0781,115],[37.5729,127.0784,115],[37.5801,127.0776,110],[37.5815,127.0767,110],[37.5882,127.0712,110],[37.5924,127.0704,110],[37.5958,127.0693,110],[37.5973,127.0696,105],[37.6007,127.0722,105],[37.6023,127.0726,105],[37.608,127.0716,105],[37.6154,127.0715,105],[37.62,127.0711,100],[37.6229,127.0703,100],[37.6244,127.0697,100],[37.6284,127.0652,100],[37.6323,127.0637,100],[37.6351,127.0605,95],[37.6375,127.0589,95],[37.6396,127.0562,95],[37.6408,127.0552,95],[37.642,127.0549,95],[37.6453,127.0557,95],[37.6465,127.0558,95],[37.6502,127.0543,95],[37.6557,127.054,90],[37.6605,127.0515,90],[37.6639,127.0512,90],[37.6648,127.0509,90],[37.6668,127.0496,90],[37.6685,127.0489,90],[37.6736,127.0492,85],[37.6778,127.0506,85],[37.6842,127.0522,85],[37.6849,127.0521,85],[37.6879,127.0501,85],[37.6887,127.0499,85],[37.6911,127.0501,85],[37.6929,127.0491,80],[37.6979,127.0485,80],[37.7009,127.0487,80],[37.704,127.0514,80],[37.7053,127.052,80],[37.707,127.0517,80],[37.7106,127.0503,80],[37.7117,127.0502,75],[37.7145,127.0508,75],[37.717,127.05,75],[37.718,127.0491,75],[37.7201,127.0491,75],[37.7228,127.05,75],[37.7246,127.0515,75],[37.7267,127.0522,75],[37.7284,127.0524,75],[37.7299,127.0539,70],[37.7304,127.0541,70],[37.7348,127.054,70],[37.7372,127.0532,70],[37.7407,127.0541,70],[37.7435,127.0544,70],[37.7446,127.0539,70],[37.7492,127.0504,65],[37.7517,127.0474,65],[37.7525,127.0467,65],[37.7556,127.0454,65],[37.7573,127.0453,65],[37.7599,127.0444,65],[37.7626,127.0451,65],[37.7656,127.0467,65],[37.7703,127.0462,60],[37.7719,127.0458,60],[37.7729,127.0462,60],[37.7746,127.0478,60],[37.7756,127.0484,60],[37.781,127.0488,60],[37.7821,127.0483,60],[37.7826,127.0477,60],[37.7832,127.0476,60],[37.7844,127.0489,60],[37.7856,127.0496,60],[37.7863,127.0498,60],[37.7877,127.0495,55],[37.7882,127.0497,55],[37.7892,127.0505,55],[37.7907,127.0504,55],[37.7928,127.0494,55],[37.794,127.0493,55],[37.7954,127.0487,55],[37.798,127.0484,55],[37.7985,127.0473,55],[37.7991,127.0471,55],[37.8028,127.0465,55],[37.8038,127.0447,55],[37.8041,127.0428,50],[37.8045,127.0417,50],[37.8042,127.0403,50],[37.8044,127.0398,50],[37.8044,127.0374,50],[37.8046,127.0362,50],[37.805,127.0353,50],[37.8049,127.0339,50],[37.8055,127.0326,50],[37.8063,127.0319,50]]},{name:"\uCCAD\uACC4\uCC9C",slope:1.5,points:[[37.5527,127.0507,40],[37.5543,127.0518,40],[37.5565,127.0522,40],[37.5582,127.0519,40],[37.568,127.0471,35],[37.5694,127.0463,35],[37.5701,127.0457,35],[37.5711,127.0437,35],[37.5722,127.0406,35],[37.5724,127.037,35],[37.572,127.0355,35],[37.5715,127.0346,35],[37.5702,127.0326,35],[37.5697,127.0309,35],[37.5699,127.0296,35],[37.5718,127.0228,30],[37.5719,127.0219,30],[37.5716,127.0203,30],[37.5702,127.0175,30],[37.5697,127.0156,30],[37.5698,127.0093,30],[37.5696,127.0018,30],[37.5687,126.9968,30],[37.5681,126.9887,25],[37.5681,126.9867,25],[37.5688,126.9834,25],[37.5691,126.9786,25]]},{name:"\uD0C4\uCC9C",slope:1,points:[[37.5243,127.0674,120],[37.5195,127.0672,120],[37.5059,127.0693,115],[37.5048,127.0696,115],[37.5037,127.0702,115],[37.5031,127.0708,115],[37.5017,127.0733,115],[37.5016,127.077,115],[37.5009,127.0809,115],[37.4998,127.0851,110],[37.4991,127.0863,110],[37.4975,127.0903,110],[37.4978,127.0915,110],[37.4962,127.0965,110],[37.4952,127.0992,110],[37.4942,127.1007,110],[37.4932,127.1025,110],[37.4921,127.1054,110],[37.4914,127.1063,110],[37.4892,127.1079,105],[37.4878,127.1093,105],[37.4843,127.1121,105],[37.4826,127.1125,105],[37.4811,127.1134,105],[37.4808,127.1142,105],[37.4799,127.115,105],[37.479,127.1157,105],[37.478,127.116,105],[37.4767,127.1176,105],[37.4755,127.1186,105],[37.4739,127.1188,105],[37.4688,127.1226,100],[37.4678,127.123,100],[37.4664,127.1225,100],[37.4641,127.1203,100],[37.4596,127.118,100],[37.4579,127.1175,100],[37.4557,127.1174,100],[37.4545,127.1176,100],[37.4499,127.1175,95],[37.4471,127.1178,95],[37.4447,127.1176,95],[37.4426,127.1178,95],[37.4386,127.1194,95],[37.4335,127.1179,95],[37.4313,127.1179,95],[37.4285,127.1171,90],[37.4237,127.1177,90],[37.4212,127.1177,90],[37.417,127.1191,90],[37.4109,127.1232,90],[37.407,127.1247,85],[37.4001,127.1247,85],[37.3995,127.1249,85],[37.3941,127.1246,85],[37.3856,127.1169,80],[37.3824,127.1155,80],[37.3794,127.1116,80],[37.3774,127.1094,80],[37.3754,127.1089,80],[37.3716,127.1088,80],[37.3699,127.109,75],[37.3602,127.1087,75],[37.3587,127.1089,75],[37.3573,127.1108,75],[37.3563,127.1129,75],[37.3532,127.118,75],[37.3523,127.1204,70],[37.3514,127.1211,70],[37.3462,127.121,70],[37.3453,127.1206,70],[37.3431,127.1202,70],[37.3421,127.1193,70],[37.3416,127.1185,70],[37.341,127.1154,70],[37.3404,127.1141,70],[37.3393,127.1127,70],[37.338,127.1123,70],[37.3371,127.1123,70],[37.3321,127.1134,65],[37.3314,127.1132,65],[37.3281,127.1112,65],[37.3273,127.1111,65],[37.3264,127.1114,65],[37.3262,127.1112,65],[37.3253,127.1115,65],[37.3245,127.1112,65],[37.324,127.1105,65],[37.323,127.1098,65],[37.3212,127.1079,65],[37.3204,127.1059,65],[37.3198,127.1053,65],[37.3188,127.1048,65],[37.3153,127.1048,60],[37.312,127.1042,60],[37.3028,127.1042,60],[37.3014,127.1055,60],[37.2979,127.1073,60],[37.2959,127.1089,55],[37.2949,127.1112,55],[37.2944,127.1119,55],[37.2936,127.1123,55],[37.2922,127.1154,55],[37.2916,127.1229,55],[37.2911,127.1236,55],[37.2906,127.1267,55],[37.2916,127.1291,55],[37.2917,127.1305,55],[37.2899,127.1336,50],[37.2904,127.1365,50],[37.29,127.1376,50],[37.2901,127.1394,50],[37.2903,127.1402,50],[37.2902,127.1411,50],[37.2898,127.1424,50],[37.2905,127.1446,50]]},{name:"\uC591\uC7AC\uCC9C",slope:2,points:[[37.5017,127.0733,40],[37.5004,127.0732,40],[37.5,127.073,40],[37.4974,127.0738,40],[37.4955,127.0735,40],[37.4937,127.0719,40],[37.4916,127.0695,40],[37.4908,127.0683,40],[37.4903,127.0668,40],[37.4891,127.0599,40],[37.4888,127.0588,40],[37.4883,127.0577,40],[37.4806,127.0447,35],[37.475,127.0399,35],[37.4739,127.0376,35],[37.473,127.0339,35],[37.4719,127.0324,35],[37.4704,127.031,35],[37.4679,127.029,35],[37.4642,127.0302,35],[37.4584,127.0258,35],[37.456,127.0201,35],[37.4553,127.0159,30],[37.4556,127.0136,30],[37.4555,127.0123,30],[37.4551,127.0089,30],[37.4548,127.0079,30],[37.4533,127.0055,30],[37.4527,127.0037,30],[37.4522,127.0033,30],[37.4505,127.0037,30],[37.4498,127.0032,30],[37.449,127.0003,30],[37.4484,126.9993,30],[37.4466,126.998,30],[37.4454,126.9966,30]]},{name:"\uCC3D\uB989\uCC9C",slope:1.5,points:[[37.5891,126.8249,50],[37.5921,126.8307,50],[37.5954,126.8322,50],[37.5965,126.8333,50],[37.5971,126.8333,50],[37.5973,126.8338,50],[37.5973,126.8405,50],[37.597,126.8417,50],[37.597,126.8428,45],[37.5971,126.8444,45],[37.5975,126.845,45],[37.5976,126.8464,45],[37.5978,126.8469,45],[37.5982,126.8472,45],[37.5996,126.8477,45],[37.6021,126.8499,45],[37.6026,126.8513,45],[37.604,126.8532,45],[37.605,126.854,45],[37.6051,126.8544,45],[37.6064,126.8559,45],[37.6067,126.856,45],[37.608,126.8578,45],[37.6085,126.8582,45],[37.6093,126.8584,45],[37.6097,126.8589,45],[37.6099,126.8595,45],[37.6113,126.8615,45],[37.6119,126.8619,45],[37.6126,126.8629,45],[37.6135,126.8647,45],[37.6148,126.8663,45],[37.6157,126.869,45],[37.6177,126.8706,45],[37.6187,126.8725,45],[37.6193,126.8729,45],[37.6201,126.8727,40],[37.621,126.8734,40],[37.6226,126.8741,40],[37.6231,126.8739,40],[37.6245,126.8743,40],[37.6254,126.8749,40],[37.6295,126.8763,40],[37.6337,126.8748,40],[37.6412,126.8768,40],[37.644,126.8796,40],[37.6478,126.8855,40],[37.6484,126.8878,40],[37.6499,126.8913,35],[37.6503,126.893,35],[37.6505,126.8932,35],[37.6513,126.8955,35],[37.6515,126.8969,35],[37.6511,126.8991,35],[37.6502,126.9021,35],[37.6502,126.9025,35],[37.6491,126.9059,35],[37.6488,126.9075,35],[37.6481,126.9098,35],[37.6477,126.9108,35],[37.6451,126.9142,35],[37.6451,126.9153,35],[37.6457,126.9219,35],[37.6459,126.923,35],[37.647,126.9249,35],[37.6477,126.9258,35],[37.6493,126.9273,35],[37.6502,126.9286,35],[37.6505,126.9293,35],[37.6506,126.931,30],[37.6505,126.9333,30],[37.6509,126.9358,30],[37.6525,126.9372,30],[37.6559,126.9394,30],[37.6568,126.9403,30],[37.6578,126.9424,30],[37.6588,126.9462,30],[37.6589,126.9473,30]]},{name:"\uAD74\uD3EC\uCC9C",slope:.5,points:[[37.617,126.7855,50],[37.6099,126.786,50],[37.6092,126.7855,50],[37.608,126.7855,50],[37.6072,126.7852,50],[37.6055,126.7869,50],[37.6048,126.7879,50],[37.6013,126.784,50],[37.5998,126.7815,45],[37.5988,126.7795,45],[37.5981,126.7789,45],[37.5971,126.7787,45],[37.5962,126.7791,45],[37.5957,126.7796,45],[37.5942,126.7824,45],[37.5933,126.7826,45],[37.5893,126.7773,45],[37.5876,126.779,45],[37.5869,126.7801,45],[37.582,126.7782,45],[37.5798,126.7763,45],[37.5778,126.7758,45],[37.5747,126.7725,45],[37.5723,126.7708,40],[37.5708,126.7692,40],[37.5684,126.7686,40],[37.5677,126.7673,40],[37.5659,126.768,40],[37.5646,126.7681,40],[37.5546,126.7669,40],[37.5536,126.7666,40],[37.5515,126.7652,40],[37.5474,126.7635,40],[37.5439,126.7628,40],[37.5392,126.761,40],[37.5372,126.7605,35],[37.5288,126.76,35],[37.5194,126.7601,35],[37.5192,126.7604,35],[37.5188,126.7603,35],[37.5179,126.7594,35],[37.5172,126.7581,35],[37.5147,126.7491,35],[37.5146,126.7476,35],[37.5153,126.7444,35],[37.5152,126.7427,35],[37.5132,126.7393,30],[37.5121,126.7355,30],[37.5109,126.7343,30],[37.5104,126.7334,30],[37.5089,126.7268,30],[37.5088,126.7222,30],[37.5078,126.721,30]]}]};var cu=Object.freeze({cover:.25,low:.15,mid:.1,high:.15,code:1,windSpeed:3,windDir:290}),jy=1800*1e3,Jy=300*1e3,Qy=60*1e3;function $y(i){return`https://api.open-meteo.com/v1/forecast?latitude=${i.lat.toFixed(2)}&longitude=${i.lon.toFixed(2)}&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,weather_code,wind_speed_10m,wind_direction_10m&past_days=2&forecast_days=3&wind_speed_unit=ms&timezone=Asia%2FSeoul`}function h0(i,e){let t=i&&i.hourly;if(!t||!Array.isArray(t.time))return null;let n=-1,s=1/0;for(let l=0;l<t.time.length;l++){let c=Math.abs(Date.parse(`${t.time[l]}:00+09:00`)-e);c<s&&(s=c,n=l)}if(n<0||!(s<=5400*1e3))return null;let r=l=>{let c=t[l]?.[n];return Number.isFinite(c)?Math.max(0,Math.min(1,c/100)):null},o=(l,c)=>Number.isFinite(t[l]?.[n])?t[l][n]:c,a=r("cloud_cover");return a==null?null:{cover:a,low:r("cloud_cover_low")??a,mid:r("cloud_cover_mid")??0,high:r("cloud_cover_high")??0,code:o("weather_code",0),windSpeed:o("wind_speed_10m",3),windDir:o("wind_direction_10m",270)}}function eM(i){let e=Math.max(0,Math.min(1,i/100));return{...cu,cover:e,low:e,mid:e*.6,high:e*.4,code:e>.85?3:e>.4?2:e>.1?1:0}}function u0({params:i,time:e,site:t,fetchFn:n=globalThis.fetch}){let s={...cu,source:"default",update:f},r={...cu},o=null,a=0,l=0,c=!0,u=i.clouds==null&&!i.capture&&typeof n=="function";i.clouds!=null&&(r=eM(i.clouds),Object.assign(s,r,{source:"param"}));async function h(){a=Date.now()+Jy;try{let d=await n($y(t),{cache:"no-store"});if(!d.ok)return;let p=await d.json();if(!h0(p,e.now().getTime()))return;o=p,a=Date.now()+jy,l=0}catch{}}function f(d){if(u&&Date.now()>=a&&h(),o&&Date.now()>=l){l=Date.now()+Qy;let m=h0(o,e.now().getTime());m&&(r=m,s.source="live",s.code=m.code,c&&(Object.assign(s,m),c=!1))}let p=1-Math.exp(-Math.max(0,d)/20);for(let m of["cover","low","mid","high","windSpeed"])s[m]+=(r[m]-s[m])*p;let v=(r.windDir-s.windDir+540)%360-180;s.windDir=(s.windDir+v*p+360)%360}return s}function d0(i={}){let e=new Map(Object.entries(i)),t=new Map,n=[];function s(r,o){let a=t.get(r);if(a)for(let l of[...a])l(o,r);for(let l of[...n])r.startsWith(l.prefix)&&l.fn(o,r)}return{get(r){return e.get(r)},has(r){return e.has(r)},set(r,o){return e.has(r)&&Object.is(e.get(r),o)?!1:(e.set(r,o),s(r,o),!0)},on(r,o){if(r.endsWith("*")){let l={prefix:r.slice(0,-1),fn:o};return n.push(l),()=>{let c=n.indexOf(l);c>=0&&n.splice(c,1)}}let a=t.get(r);return a||t.set(r,a=new Set),a.add(o),()=>a.delete(o)},keys(r=""){return[...e.keys()].filter(o=>o.startsWith(r))}}}var tM=3;function f0(i,e={},t=90){let n={};for(let o of i.DOORS){let a=!!o.open,l=i.WALLS.find(c=>c.id===o.wall);e.door&&l&&!l.exterior&&!o.locked&&(a=e.door==="open"),n[`door.${o.id}.open`]=a,n[`door.${o.id}.locked`]=!!o.locked,n[`door.${o.id}.t`]=a?1:0}let s=t<tM,r=e.lights?e.lights==="on":s;for(let o of i.LIGHTS)n[`light.${o.id}.on`]=r;for(let o of i.WINDOWS){if(!o.blind)continue;let a={open:1,half:.5,closed:0}[e.blinds];n[`blind.${o.id}.raised`]=a??o.blind.raised,n[`blind.${o.id}.tiltDeg`]=o.blind.tiltDeg}return n}var nM=3e4;function p0({start:i=null,speed:e=1,clock:t=()=>Date.now()}={}){let n=i==null&&e===1,s=i?i.getTime():t(),r=e,o=t(),a=new Set,l=()=>{let c=new Date(n?t():s);for(let u of[...a])u(c)};return{now(){return new Date(n?t():s)},set(c){s=c.getTime(),n=!1,l()},followReal(){n=!0,r=1,o=t(),l()},get speed(){return r},set speed(c){let u=Number.isFinite(c)?c:1;u!==r&&(n&&(s=t(),n=!1),r=u)},get isReal(){return n},update(c){if(n){let u=t();Math.abs(u-o)>nM&&l(),o=u;return}r!==0&&c>0&&(s+=c*r*1e3)},onJump(c){return a.add(c),()=>a.delete(c)}}}var Us=i=>String(i).padStart(2,"0");function m0(i,e=!1){let t=_i(i),n=t.hour<12?"\uC624\uC804":"\uC624\uD6C4",s=t.hour%12===0?12:t.hour%12;return`${n} ${s}:${Us(t.minute)}${e?":"+Us(t.second):""}`}function g0(i,e=!1){let t=_i(i),n=`${t.year}-${Us(t.month)}-${Us(t.day)}T${Us(t.hour)}:${Us(t.minute)}`;return e?`${n}:${Us(t.second)}`:n}var iM={low:{pixelRatio:1,maxPixels:14e5,minPixelRatio:.75,antialias:!1,sunShadowSize:2048,lampShadowSize:512},mid:{pixelRatio:1.5,maxPixels:32e5,minPixelRatio:1,antialias:!0,sunShadowSize:4096,lampShadowSize:1024},high:{pixelRatio:2,maxPixels:6e6,minPixelRatio:1,antialias:!0,sunShadowSize:4096,lampShadowSize:1024}};function sM(i,e=globalThis.navigator){return i.quality?i.quality:i.capture?"high":!!e&&(e.maxTouchPoints||0)>1?"mid":"high"}function x0(i,e){let t=sM(e),n={tier:t,...iM[t]},s=new Ql({canvas:i,antialias:n.antialias&&e.post===!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.capture});s.outputColorSpace=Gt,s.toneMapping=Ps,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=Rs,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let r=s.getContext(),o=new Be,a=1,l=1,c=0,u=0,h=!0,f=!1;function d(b,w){if(e.dpr!=null)return Math.min(e.dpr,3);if(e.capture)return 1;let x=globalThis.devicePixelRatio||1,_=Math.sqrt(n.maxPixels/Math.max(1,b*w)),P=Math.min(x,n.pixelRatio,2,_)*l;return Math.max(Math.min(n.minPixelRatio,x),P)}function p(b=!1){let w=Math.max(1,Math.floor(i.clientWidth||globalThis.innerWidth||1)),x=Math.max(1,Math.floor(i.clientHeight||globalThis.innerHeight||1)),_=d(w,x);return!b&&w===c&&x===u&&_===a?!1:(c=w,u=x,a=_,s.setPixelRatio(_),s.setSize(w,x,!1),!0)}let v=()=>{h=!0};globalThis.addEventListener?.("resize",v),globalThis.addEventListener?.("orientationchange",v);let m=typeof ResizeObserver<"u"?new ResizeObserver(v):null;m?.observe(i);let g=new Set;i.addEventListener("webglcontextlost",b=>{b.preventDefault(),f=!0}),i.addEventListener("webglcontextrestored",()=>{f=!1,h=!0,s.shadowMap.needsUpdate=!0;for(let b of g)b()});let y=0,M=0,S=0;return{renderer:s,quality:n,gl:r,get pixelRatio(){return a},get contextLost(){return f},get cssSize(){return{width:c,height:u}},render(b,w){if(f)return;h&&(h=!1,p());let x=c/u;w.isPerspectiveCamera&&Math.abs(w.aspect-x)>1e-6&&(w.aspect=x,w.updateProjectionMatrix()),s.render(b,w)},resize:p,requestShadowUpdate(){s.shadowMap.needsUpdate=!0},stats(){let b=s.info;return{calls:b.render.calls,triangles:b.render.triangles,geometries:b.memory.geometries,textures:b.memory.textures,programs:b.programs?b.programs.length:0}},adapt(b){if(e.capture||e.dpr!=null||e.quality||(M+=b,S++,M<1e3))return;let w=M/S;M=0,S=0,y=w>36?y+1e3:0,y>=3e3&&l>.5&&(y=0,l=Math.max(.5,l*.85),h=!0)},onContextRestored(b){return g.add(b),()=>g.delete(b)},getDrawingBufferSize(){return s.getDrawingBufferSize(o).clone()},dispose(){globalThis.removeEventListener?.("resize",v),globalThis.removeEventListener?.("orientationchange",v),m?.disconnect(),s.dispose()}}}var hu={wall:{color:15526886,roughness:.92,dithering:!0},ceiling:{color:15855852,roughness:.96,dithering:!0,shadowSide:an},floor:{color:13216384,roughness:.48,dithering:!0},baseboard:{color:14473940,roughness:.4},moulding:{color:15658473,roughness:.6},exterior:{color:12170152,roughness:.9,shadowSide:an},doorLeaf:{color:15790058,roughness:.5},doorFrame:{color:15658472,roughness:.5},metalHandle:{color:13224390,roughness:.38,metalness:1},chrome:{color:15132390,roughness:.08,metalness:1},windowFrame:{color:15921902,roughness:.38},glass:{color:263942,roughness:.03,metalness:0,transparent:!0,opacity:.08,depthWrite:!1,side:an,envMapIntensity:1},blindSlat:{color:15658730,roughness:.55,side:an},furnitureWhite:{color:15790059,roughness:.5},mirrorFrame:{color:11842221,roughness:.45},mattress:{color:15328990,roughness:.95},bedding:{color:14803942,roughness:.95},pillow:{color:15921645,roughness:.95},chairFabric:{color:3882563,roughness:.96},plasticDark:{color:2039843,roughness:.5},plasticWhite:{color:15592938,roughness:.42},lampBody:{color:15724524,roughness:.42},bookCover:{color:16777215,roughness:.78},laptopBody:{color:11119535,roughness:.38,metalness:.25},laptopScreen:{color:789776,roughness:.18},laptopKeys:{color:2829617,roughness:.6},ledDiffuser:{color:16053490,roughness:.6,emissive:16777215,emissiveIntensity:0},lampFrame:{color:14605526,roughness:.45},gasket:{color:5593180,roughness:.8},latch:{color:13224389,roughness:.32,metalness:.3},insectScreen:{color:2763822,roughness:.9,transparent:!0,opacity:.3,depthWrite:!1,side:an},switchPlate:{color:15987696,roughness:.38},switchLed:{color:3811868,roughness:.5,emissive:16751178,emissiveIntensity:0}},v0=Object.freeze(Object.keys(hu));function y0(){let i=new Map,e=new Set;function t(n){let s=hu[n];if(!s)throw new Error(`'${n}'\uC774\uB77C\uB294 \uC7AC\uC9C8\uC740 \uC5C6\uC5B4\uC694. \uC4F8 \uC218 \uC788\uB294 \uC774\uB984: ${v0.join(", ")}`);let r=new Fn(s);return r.name=n,r}return{get(n){let s=i.get(n);return s||(s=t(n),i.set(n,s)),s},clone(n){let s=this.get(n).clone();return s.name=`${n} (\uC0AC\uBCF8)`,e.add(s),s},has(n){return n in hu},names(){return v0},dispose(){for(let n of i.values())n.dispose();for(let n of e)n.dispose();i.clear(),e.clear()}}}var rM=["\uC77C\uC694\uC77C","\uC6D4\uC694\uC77C","\uD654\uC694\uC77C","\uC218\uC694\uC77C","\uBAA9\uC694\uC77C","\uAE08\uC694\uC77C","\uD1A0\uC694\uC77C"];function M0(i){let e=_i(i),t=rM[new Date(Date.UTC(e.year,e.month-1,e.day)).getUTCDay()],n=e.hour<12?"\uC624\uC804":"\uC624\uD6C4",s=e.hour%12===0?12:e.hour%12;return`${e.month}\uC6D4 ${e.day}\uC77C ${t} ${n} ${s}:${String(e.minute).padStart(2,"0")}`}function _0({fromUrl:i,isReal:e,speed:t}){if(e)return null;let n=[];return i&&n.push("\uC8FC\uC18C\uB85C \uC815\uD55C \uC2DC\uAC01\uC774\uC5D0\uC694"),t===0?n.push("\uC2DC\uAC04\uC774 \uBA48\uCDB0 \uC788\uC5B4\uC694"):t!==1&&Number.isFinite(t)&&n.push(`\uC2DC\uAC04\uC774 ${Number(t.toFixed(2))}\uBC30\uB85C \uD758\uB7EC\uC694`),n.length===0&&n.push("\uC2E4\uC81C \uC2DC\uAC01\uACFC \uB2EC\uB77C\uC694"),n.join(" \xB7 ")}var S0="room-hud-style",oM=`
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
`;function b0(i=document){if(i.getElementById(S0))return;let e=i.createElement("style");e.id=S0,e.textContent=oM,i.head.appendChild(e)}var aM="\uC67C\uCABD \uC544\uB798 \uC774\uB3D9 \uB9C9\uB300\uB97C \uB04C\uBA74 \uAC78\uC5B4\uC694 \xB7 \uB2EC\uB9AC\uB824\uBA74 \uB2EC\uB9AC\uAE30 \uBC84\uD2BC\uC744 \uCF1C\uC694 \xB7 \uADF8 \uBC16\uC758 \uD654\uBA74\uC744 \uB04C\uBA74 \uB458\uB7EC\uBD10\uC694 \xB7 \uBB3C\uAC74\uC744 \uD1A1 \uB204\uB974\uBA74 \uC4F8 \uC218 \uC788\uC5B4\uC694",lM="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uC2DC\uC791\uD574\uC694 \xB7 W A S D\uB85C \uAC78\uC5B4\uC694 \xB7 Shift\uB97C \uB204\uB978 \uCC44 \uAC78\uC73C\uBA74 \uB2EC\uB824\uC694 \xB7 \uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBD10\uC694 \xB7 \uB204\uB974\uAC70\uB098 E \uD0A4\uB85C \uBB3C\uAC74\uC744 \uC368\uC694 \xB7 C \uC218\uADF8\uB9AC\uAE30 \xB7 \uC2A4\uD398\uC774\uC2A4 \uC810\uD504",cM=1500,hM=600,uM=350;function uu(i=window){let e=n=>typeof i.matchMedia=="function"&&i.matchMedia(n).matches;return e("(pointer: coarse)")?!0:(i.navigator?.maxTouchPoints??0)>0&&!e("(pointer: fine)")}function Gn(i,e,t,n="div"){let s=i.createElement(n);return s.className=e,t?.appendChild(s),s}function dM(){return{toast(){},setPrompt(){},setVisible(){},update(){},setCrosshair(){},setStick(){},noteInput(){},setActions(){}}}function w0(i){let e=i.params??{};if(e.capture===!0||e.hud===!1||typeof document>"u")return dM();let n=document;b0(n);let s=n.getElementById("ui")??n.body,r=Gn(n,"room-hud",s);s===n.body&&(r.style.position="fixed");let o=Gn(n,"room-hud-clock",r),a=Gn(n,"room-hud-clock-text room-hud-pill",o),l=Gn(n,"room-hud-clock-note room-hud-pill",o),c="";function u(){let E=i.time;if(!E)return;let U=E.now(),N=_0({fromUrl:e.time!=null,isReal:E.isReal!==!1,speed:E.speed??1})??"",B=`${Math.floor(U.getTime()/6e4)}|${N}`;B!==c&&(c=B,a.textContent=M0(U),l.textContent=N)}let h=Gn(n,"room-hud-crosshair",r),f=Gn(n,"room-hud-prompt room-hud-pill",r),d=null,p=Gn(n,"room-hud-bottom",r),v=Gn(n,"room-hud-actions",p),m="",g=new Map,y=Gn(n,"room-hud-toast room-hud-pill",p);y.setAttribute("role","status"),y.setAttribute("aria-live","polite");let M=0,S=0,b=Gn(n,"room-hud-hint room-hud-pill is-on",p);b.textContent=uu()?aM:lM;let w="shown",x=0,_=Gn(n,"room-hud-stick",r),P=Gn(n,"room-hud-stick-base",_),T=Gn(n,"room-hud-stick-knob",_),C=0;return u(),{toast(E,U=2200){if(clearTimeout(M),clearTimeout(S),E==null||E===""){y.classList.remove("is-on"),y.textContent="";return}y.textContent=String(E),y.offsetWidth,y.classList.add("is-on"),M=setTimeout(()=>{y.classList.remove("is-on"),S=setTimeout(()=>y.textContent="",uM+50)},Math.max(300,U))},setActions(E,U="default"){Array.isArray(E)&&E.length?g.set(U,E):g.delete(U);let N=[...g.values()].flat(),B=JSON.stringify(N.map(I=>[I.text,I.label,I.dot,!!I.active,!!I.disabled]));if(B===m){N.forEach((I,k)=>{v.children[k]&&(v.children[k]._press=I.onPress)});return}m=B,v.replaceChildren();for(let I of N){let k=n.createElement("button");if(k.type="button",k.className="room-hud-action room-hud-pill"+(I.active?" is-active":""),k.disabled=!!I.disabled,I.dot){let j=n.createElement("span");j.className="room-hud-action-dot",j.style.background=I.dot,k.appendChild(j)}k.appendChild(n.createTextNode(I.text)),k.setAttribute("aria-label",I.label??I.text),k._press=I.onPress,k.addEventListener("pointerdown",j=>{j.preventDefault(),j.stopPropagation(),k.disabled||k._press?.()}),v.appendChild(k)}},setPrompt(E){let U=E==null||E===""?null:String(E);U!==d&&(d=U,U!=null&&(f.textContent=U),f.classList.toggle("is-on",U!=null))},setVisible(E){r.hidden=!E},update(E){u()},setCrosshair(E){h.classList.toggle("is-on",!!E)},setStick(E){if(!E){_.classList.remove("is-on");return}if(E.radius!==C){C=E.radius;let N=`${E.radius*2}px`;P.style.width=N,P.style.height=N,P.style.margin=`${-E.radius}px 0 0 ${-E.radius}px`}let U=r.getBoundingClientRect();_.style.transform=`translate3d(${E.x-U.left}px, ${E.y-U.top}px, 0)`,T.style.transform=`translate3d(${E.dx}px, ${E.dy}px, 0)`,_.classList.add("is-on")},noteInput(){w==="shown"&&(w="leaving",x=setTimeout(()=>{b.classList.remove("is-on"),x=setTimeout(()=>{b.hidden=!0,w="gone"},hM+50)},cM))}}}function fM(i,e,t,n){let s=e<i.x0?i.x0:e>i.x1?i.x1:e,r=t<i.z0?i.z0:t>i.z1?i.z1:t,o=e-s,a=t-r,l=o*o+a*a;if(l>1e-18){let u=Math.sqrt(l);return n.x=o/u,n.z=a/u,u}let c=e-i.x0;return n.x=-1,n.z=0,i.x1-e<c&&(c=i.x1-e,n.x=1,n.z=0),t-i.z0<c&&(c=t-i.z0,n.x=0,n.z=-1),i.z1-t<c&&(c=i.z1-t,n.x=0,n.z=1),-c}function pM(i,e,t,n){let s=e-i.x,r=t-i.z,o=s*s+r*r;if(o>1e-18){let a=Math.sqrt(o);return n.x=s/a,n.z=r/a,a-i.r}return n.x=1,n.z=0,-i.r}function mM(i,e,t,n){let s=(e-i.x0)*i.ux+(t-i.z0)*i.uz;s=s<0?0:s>i.len?i.len:s;let r=e-(i.x0+i.ux*s),o=t-(i.z0+i.uz*s),a=r*r+o*o;if(a>1e-18){let l=Math.sqrt(a);return n.x=r/l,n.z=o/l,l-i.half}return n.x=-i.uz,n.z=i.ux,-i.half}var Rr=(i,e,t,n,s)=>({id:i,type:"box",dist:fM,x0:e,x1:t,z0:n,z1:s}),T0=(i,e,t,n)=>({id:i,type:"circle",dist:pM,x:e,z:t,r:n});function gM(i,e,t,n,s,r){let o=Math.hypot(n-e,s-t),a=o>0?(n-e)/o:1,l=o>0?(s-t)/o:0;return{id:i,type:"segment",dist:mM,x0:e,z0:t,x1:n,z1:s,half:r/2,len:o,ux:a,uz:l}}var Er=(...i)=>i.every(e=>Number.isFinite(e));function xM(i,e){let t=vM(i,e);return Number.isFinite(e.above)&&(t.above=e.above),t}function vM(i,e){if(e&&e.type==="segment"&&Er(e.x0,e.z0,e.x1,e.z1))return gM(i,e.x0,e.z0,e.x1,e.z1,Number.isFinite(e.thickness)?Math.max(0,e.thickness):0);if(e&&e.type==="box"&&Er(e.x0,e.x1,e.z0,e.z1))return Rr(i,Math.min(e.x0,e.x1),Math.max(e.x0,e.x1),Math.min(e.z0,e.z1),Math.max(e.z0,e.z1));if(e&&e.type==="circle"&&Er(e.x,e.z,e.radius))return T0(i,e.x,e.z,Math.max(0,e.radius));throw new TypeError(`collision.setDynamic('${i}'): \uBAA8\uC591\uC744 \uC54C \uC218 \uC5C6\uC5B4\uC694. { type: 'segment', x0, z0, x1, z1, thickness } \uAF34\uC774\uC5B4\uC57C \uD574\uC694.`)}function yM(i,e,t){let n=i.along==="x",s=n?i.x0:i.z0,r=n?i.x1:i.z1,o=e.map(u=>[u.a0+t,u.a1-t]).filter(([u,h])=>h>u).sort((u,h)=>u[0]-h[0]),a=[],l=s,c=(u,h)=>{if(h-u<=1e-9)return;let f=`wall:${i.id}:${a.length}`;a.push(n?Rr(f,u,h,i.z0,i.z1):Rr(f,i.x0,i.x1,u,h))};for(let[u,h]of o)c(l,Math.min(u,r)),l=Math.max(l,h);return c(l,r),a}function MM(i,e){let t=i.along==="x",n=new Set((i.faces??[]).map(h=>h.side)),[s,r]=t?["z0","z1"]:["x0","x1"];if(n.has(s)===n.has(r))return null;let o=n.has(s)?r:s,a=(i[s]+i[r])/2,l=o===s?i[s]:a,c=o===s?a:i[r],u=`guard:${e.id}`;return t?Rr(u,e.a0,e.a1,l,c):Rr(u,l,c,e.a0,e.a1)}function _M(i,e){let t=[],n=i.DOORS??[],s=i.DOOR_SPEC?.jamb??0;for(let r of i.WALLS??[]){let o=n.filter(a=>a.wall===r.id);if(t.push(...yM(r,o,s)),e.guardLocked&&r.exterior)for(let a of o){let l=a.locked?MM(r,a):null;l&&t.push(l)}}for(let[r,o]of Object.entries(i.FURNITURE??{})){let a=`furniture:${r}`,l=Er(o.x0,o.x1,o.z0,o.z1)?Rr(a,o.x0,o.x1,o.z0,o.z1):Er(o.x,o.z,o.radius)?T0(a,o.x,o.z,o.radius):null;l&&(Number.isFinite(o.h)&&(l.top=o.h),t.push(l))}return t}function SM(i){let e=i.ROOMS??{},t=i.T_EXT??0,n=i.T_PART??0,s=[];return e.desk&&s.push({x0:-n,x1:e.desk.x1+t,z0:(e.desk.z0??0)-t,z1:e.desk.z1+t}),e.bed&&s.push({x0:e.bed.x0-t,x1:-n,z0:(e.bed.z0??0)-t,z1:e.bed.z1+t}),s}function A0(i,e={}){let t=_M(i,{guardLocked:e.guardLocked!==!1}),n=SM(i),s=(x,_)=>n.some(P=>x>=P.x0&&x<=P.x1&&_>=P.z0&&_<=P.z1),r={terrain:null,dry:null,surfaces:[],solids:[]},o=(x,_,P)=>_>=x.x0&&_<=x.x1&&P>=x.z0&&P<=x.z1,a=new Map,l=new Set,c=t,u=()=>{let x=l.size?t.filter(_=>!l.has(_.id)):t;c=a.size?[...x,...a.values()]:x},h={x:0,z:0},f={shape:null,depth:0,nx:0,nz:0},d={x:0,z:0},p=-1/0,v=(x,_)=>{let P=p;p=Number.isFinite(x)?x:-1/0;try{return _()}finally{p=P}};function m(x,_,P){f.shape=null,f.depth=0;for(let T=0;T<c.length;T++){if(c[T].top!==void 0&&c[T].top<=p||c[T].above!==void 0&&p<=c[T].above)continue;let C=P-c[T].dist(c[T],x,_,h);C>f.depth&&(f.shape=c[T],f.depth=C,f.nx=h.x,f.nz=h.z)}return f.depth}function g(x,_,P,T,C){let E=P,U=T;for(let N=0;N<12;N++){let B=C-x.dist(x,P,T,h),I=h.x,k=h.z,j=C-_.dist(_,P,T,h),O=h.x,z=h.z;if(Math.abs(B)<=1e-9&&Math.abs(j)<=1e-9)return d.x=P,d.z=T,!0;let Y=I*z-k*O;if(Math.abs(Y)<.05||(P+=(B*z-j*k)/Y,T+=(j*I-B*O)/Y,Math.hypot(P-E,T-U)>C))return!1}return!1}function y(x,_,P){for(let T=0;T<24&&!(m(x,_,P)<=1e-9);T++){let C=f.shape;if(x+=f.nx*f.depth,_+=f.nz*f.depth,m(x,_,P)<=1e-9)break;let E=f.shape;E!==C&&g(C,E,x,_,P)&&(x=d.x,_=d.z)}return d.x=x,d.z=_,m(x,_,P)<=1e-6}function M(x,_,P){return m(x,_,P)<=1e-6}function S(x,_,P=0){let T=-1/0;if(s(x,_))T=0;else{for(let C of r.surfaces){if(!o(C,x,_))continue;let E=typeof C.h=="function"?C.h(x,_):C.y;E<=P+1e-6&&E>T&&(T=E)}r.terrain&&!r.solids.some(C=>o(C,x,_))&&(!r.dry||r.dry(x,_))&&(T=Math.max(T,r.terrain(x,_)))}for(let C of c)C.top===void 0||C.top>P||C.top<=T||C.dist(C,x,_,h)<0&&(T=C.top);return T}function b(x,_,P){if(y(x,_,P))return{x:d.x,z:d.z};for(let T=1;T<=200;T++){let C=T*.02;for(let E=0;E<24;E++){let U=E/24*Math.PI*2+T*.37,N=x+Math.cos(U)*C,B=_+Math.sin(U)*C;if(M(N,B,P))return{x:N,z:B}}}return{x:d.x,z:d.z}}function w(x,_,P,T,C){let E=x,U=_;if(!M(E,U,C)){let z=b(E,U,C);E=z.x,U=z.z}let N=P-x,B=T-_,I=Math.hypot(N,B);if(!(I>0))return{x:E,z:U};let k=Math.ceil(I/Math.max(C*.25,.01));if(k>240)return b(P,T,C);let j=N/k,O=B/k;for(let z=0;z<k&&y(E+j,U+O,C);z++)E=d.x,U=d.z;return{x:E,z:U}}return{setDynamic(x,_){_==null?a.delete(x):a.set(x,xM(x,_)),u()},moveFurniture(x,_,P){let T=t.find(C=>C.id===x);T&&T.type==="circle"&&Er(_,P)&&(T.x=_,T.z=P)},ignore(x,_){_?l.add(x):l.delete(x),u()},resolve:(x,_,P,T)=>v(T,()=>b(x,_,P)),isFree:(x,_,P,T)=>v(T,()=>M(x,_,P)),move:(x,_,P,T,C,E)=>v(E,()=>w(x,_,P,T,C)),groundAt:S,setOutside({terrain:x=null,dry:_=null,surfaces:P=[],solids:T=[]}={}){r={terrain:x,dry:_,surfaces:P,solids:T}},inside:s,canStand:(x,_)=>Number.isFinite(S(x,_,1/0)),debugShapes(){return c.map(({dist:x,..._})=>({..._}))}}}var bM=6;function E0(i){let e=i.layout?.PLAYER?.reach??.9,t=new Map,n=new Es;n.layers.enable(1);let s=new Be,r=[];function o(p){if(!p.visible||p.userData.noRaycast||p.isMesh&&p.layers.test(n.layers)&&p.raycast(n,r)===!1)return;let v=p.children;for(let m=0;m<v.length;m++)o(v[m])}function a(p){for(let v=p;v;v=v.parent){let m=t.get(v);if(m)return{entry:m,target:v}}return null}function l(p,v){if(t.size===0)return null;let{camera:m,scene:g}=i;if(m.updateMatrixWorld(),s.set(p,v),n.setFromCamera(s,m),n.near=0,n.far=bM,r.length=0,o(g),r.length===0)return null;let y=r[0];for(let w=1;w<r.length;w++)r[w].distance<y.distance&&(y=r[w]);let M=a(y.object);if(r.length=0,!M)return null;let S=m.matrixWorld.elements,b=Math.hypot(y.point.x-S[12],y.point.z-S[14]);return{...M,point:y.point,distance:b,reachable:b<=M.entry.reach}}function c(p,v){let m=i.canvas.getBoundingClientRect();return m.width>0&&m.height>0?{x:(p-m.left)/m.width*2-1,y:-((v-m.top)/m.height)*2+1,px:2/m.width,py:2/m.height}:null}function u(p,v,m=0){let g=c(p,v);if(!g)return null;let y=l(g.x,g.y);if(y?.reachable||!(m>0))return y;let M=y;for(let S of[.5,1])for(let b=0;b<8;b++){let w=b/8*Math.PI*2+S,x=l(g.x+Math.cos(w)*m*S*g.px,g.y+Math.sin(w)*m*S*g.py);if(x?.reachable)return x;M??(M=x)}return M}let h=()=>l(0,0);function f(p){if(!p||!p.reachable)return null;let{label:v}=p.entry,m=typeof v=="function"?v({point:p.point,distance:p.distance}):v;return m==null||m===""?null:String(m)}function d(p){if(!p)return!1;let{entry:v,target:m,point:g,distance:y}=p;return p.reachable?(v.onUse?.({id:v.id,object:m,point:g,distance:y}),!0):!1}return{add(p,{id:v,label:m=null,onUse:g,reach:y=e}={}){if(!p?.isObject3D)throw new TypeError("interact.add: \uCCAB \uBC88\uC9F8 \uAC12\uC740 three\uC758 \uBB3C\uCCB4(Object3D)\uC5EC\uC57C \uD574\uC694.");let M={id:v,label:m,onUse:g,reach:y>0?y:e};return t.set(p,M),()=>{t.get(p)===M&&t.delete(p)}},useAt(p,v,m=0){return d(u(p,v,m))},useCenter(){return d(h())},hoverAt(p,v){return f(u(p,v))},hoverCenter(){return f(h())},update(p){}}}var R0=.95,wM=.4,C0=9.8,sc=85*Math.PI/180,Si=64,TM=1.7,AM=.14,EM=.003,du=.0022,P0=12,RM=450,D0="room-pose",CM=.75,I0=1.25,PM=.7,IM=1.25,L0=64;function LM(){try{let i=JSON.parse(localStorage.getItem(D0)||"null");if(i&&[i.x,i.z,i.yaw,i.pitch].every(Number.isFinite))return{x:i.x,z:i.z,yaw:i.yaw,pitch:i.pitch}}catch{}return null}function DM(i,e){let t=Math.PI/180,n=2*Math.atan(Math.tan(i*t/2)*e)/t;return!(e>0)||n>=L0?i:2*Math.atan(Math.tan(L0*t/2)/e)/t}function N0(i){let e=i.layout.PLAYER,t=i.canvas,n=e.start,s={x:n.x,z:n.z,yaw:n.yawDeg*Math.PI/180,pitch:n.pitchDeg*Math.PI/180},r=i.params.cam||i.params.capture?null:LM();r&&i.collision?.isFree(r.x,r.z,e.radius)&&Object.assign(s,r);let o=0,a="",l={x:0,z:0},c=e.eyeHeight,u=!1,h=!1,f=i.camera.fov,d=i.camera.fov,p=0,v=0,m=0,g=()=>p<=m+1e-4&&v<=0,y=.06,M=.3,S=.25,b=.6,w=(F,ie,ve,X)=>{let _e=i.collision.groundAt(F,ie,ve);return Number.isFinite(_e)?_e:X},x=()=>p+(g()?y:M),_=new Set,P=!1,T=!1,C=null,E=null,U=new Map,N=new Set,B=0,I=null,k=null,j=null,O=null,z=typeof document<"u"&&uu()&&!i.params.capture,Y=z&&i.params.hud!==!1,te={x:0,y:0},J=null,ee=null,fe=new En(0,0,0,"YXZ"),G=new xt,W=new xt,V=new et,ne=new L(0,1,0),Q=new L,K=new L,me=new L;function he(F,ie,ve){return K.crossVectors(ne,F),ie===0?Q.copy(ne):Q.copy(K).multiplyScalar(ie),K.crossVectors(Q,F),me.copy(Q).negate(),ve.setFromRotationMatrix(V.makeBasis(K,F,me))}function q(F=0){let ie=i.camera.position,ve=i.camera.quaternion;if(J)if(J.kind==="sit")ie.set(J.x,J.eyeY,J.z),ve.setFromEuler(fe.set(s.pitch,s.yaw,J.camRoll||0,"YXZ"));else{let X=1-Math.abs(J.body.dot(he(J.head,0,W)));ie.set(J.x,J.eyeY+Math.min(1,X*3)*.07,J.z),ve.copy(J.body).multiply(G.setFromEuler(fe.set(J.headPitch,J.headYaw,0,"YXZ")))}else{let X=i.collision.inside?.(s.x,s.z)===!1?1/0:i.layout.CEILING_H-.12;ie.set(s.x,Math.min(p+c,X),s.z),ve.setFromEuler(fe.set(s.pitch,s.yaw,0,"YXZ"))}if(ee){ee.t=Math.min(1,ee.t+F/CM);let X=ee.t*ee.t*(3-2*ee.t);ie.lerpVectors(ee.pos,ie,X),G.copy(ve),ve.copy(ee.quat).slerp(G,X),ee.t>=1&&(ee=null)}}q();function se(){ee={pos:i.camera.position.clone(),quat:i.camera.quaternion.clone(),t:0}}function ge(){let F=J?J.kind==="sit"?[{text:J.standText||"\uC77C\uC5B4\uB098\uAE30",onPress:Ge,disabled:J.canStand===!1}]:[{text:"\u25C0 \uB3CC\uC544\uB215\uAE30",label:"\uC67C\uCABD\uC73C\uB85C \uB3CC\uC544\uB215\uAE30",onPress:()=>ce(-1),disabled:J.side<0},{text:"\uB3CC\uC544\uB215\uAE30 \u25B6",label:"\uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uC544\uB215\uAE30",onPress:()=>ce(1),disabled:J.side>0},{text:"\uC77C\uC5B4\uB098\uAE30",onPress:Ge}]:null;i.hud.setActions?.(F,"rest"),O&&(O.textContent=J?J.kind==="sit"?J.moveText||"\uC549\uC74C":"\uB204\uC6C0":u?"\uC218\uADF8\uB824 \uAC77\uAE30":h?"\uB2EC\uB9AC\uAE30":"\uAC77\uAE30")}function xe(F){Te()&&(se(),_.clear(),E=null,l.x=l.z=0,u=!1,h=!1,J={...F,before:{x:s.x,z:s.z}},$(),ge())}function be(F,ie,ve){let X=Math.sin(s.yaw),_e=Math.cos(s.yaw),ye=(-X*ie+_e*ve)*J.roll,Oe=(-_e*ie-X*ve)*J.roll,Ue=1-Math.exp(-F*(ie||ve?4:6));if(l.x+=(ye-l.x)*Ue,l.z+=(Oe-l.z)*Ue,Math.hypot(l.x,l.z)<.001)return;let ke=Math.max(e.radius,J.radius||0),Ke=Math.max(1,Math.ceil(Math.hypot(l.x,l.z)*F/.05)),st=J.x,Pe=J.z;for(let tt=0;tt<Ke;tt++){let it=i.collision.resolve(st+l.x*F/Ke,Pe+l.z*F/Ke,ke);if(i.collision.inside&&!i.collision.inside(it.x,it.z))break;st=it.x,Pe=it.z}J.x=s.x=st,J.z=s.z=Pe,J.onMove?.(st,Pe)}function Ge(){if(!J)return;let F=J;if(F.canStand===!1)return;let ve=(F.standAt?F.standAt(s.yaw):[]).find(X=>i.collision.isFree(X.x,X.z,e.radius))||(F.drive?null:F.before);ve&&(F.onStand?.(),se(),s.x=ve.x,s.z=ve.z,F.kind==="lie"&&(s.yaw=Number.isFinite(F.standYaw)?F.standYaw:s.yaw,s.pitch=-.08),p=m=Number.isFinite(ve.y)?ve.y:w(s.x,s.z,p+y,0),v=0,l.x=l.z=0,c=e.eyeHeight,J=null,_.clear(),E=null,ge(),ze())}function ce(F){if(J?.kind!=="lie")return;let ie=Math.max(-1,Math.min(1,J.side+F));ie!==J.side&&(J.side=ie,J.headYaw*=.3,J.headPitch=ie===0?-.3:0,ge())}let Se={enabled:!0,get crouching(){return u},get running(){return De()},get airborne(){return!g()},get feet(){return p},update:re,get stickHome(){return Y?{...te}:null},getPose:()=>({...s}),look(F,ie){Number.isFinite(F)&&(s.yaw=F),Number.isFinite(ie)&&(s.pitch=Math.max(-sc,Math.min(sc,ie)))},get bodyState(){return{rest:J?J.kind:null,x:s.x,z:s.z,feet:p,yaw:Number.isFinite(J?.bodyYaw)?J.bodyYaw:s.yaw,pitch:s.pitch,crouch:Math.max(0,Math.min(1,(e.eyeHeight-c)/(e.eyeHeight-R0))),lieBody:J?.kind==="lie"?J.body:null,headYaw:J?.kind==="lie"?J.headYaw:0,headPitch:J?.kind==="lie"?J.headPitch:0}},get resting(){return J?J.kind:null},get lyingSide(){return J?.kind==="lie"?J.side:null},sit(F){xe({kind:"sit",...F})},lie(F){xe({kind:"lie",...F,side:0,headYaw:0,headPitch:-.3,body:he(F.head,0,new xt)})},standUp:Ge,roll:ce,lookBy(F,ie){Te()&&Z(F,ie,du)},setPose(F){if(J){let ie=J;J=null,ee=null,ie.onStand?.(),ge()}Object.assign(s,F),l.x=l.z=0,p=m=w(s.x,s.z,Number.isFinite(F.feet)?F.feet+y:0,0),v=0,q()},jump:Ze,setCrouch(F){J||(u=!!F,u&&(h=!1),$())},setRun(F){J||(h=!!F,h&&(u=!1),$())}},Te=()=>Se.enabled&&!i.params.capture,Ie=F=>{try{t.setPointerCapture(F)}catch{}};function Z(F,ie,ve){if(J?.kind==="lie"){J.headYaw=Math.max(-I0,Math.min(I0,J.headYaw-F*ve)),J.headPitch=Math.max(-IM,Math.min(PM,J.headPitch-ie*ve));return}s.yaw-=F*ve,s.pitch=Math.max(-sc,Math.min(sc,s.pitch-ie*ve))}function Ze(){if(J){Ge();return}if(!(!Te()||!g())){if(u){u=!1,$();return}v=Math.sqrt(2*C0*wM)}}function De(){return u?!1:_.has("ShiftLeft")||_.has("ShiftRight")?!0:h}function pe(){let F=0,ie=0;if((_.has("KeyW")||_.has("ArrowUp"))&&(F+=1),(_.has("KeyS")||_.has("ArrowDown"))&&(F-=1),(_.has("KeyD")||_.has("ArrowRight"))&&(ie+=1),(_.has("KeyA")||_.has("ArrowLeft"))&&(ie-=1),E){let X=E.dx/Si,_e=E.dy/Si;Math.hypot(X,_e)>AM&&(ie+=X,F-=_e)}let ve=Math.hypot(F,ie);return ve>1&&(F/=ve,ie/=ve),{f:F,r:ie}}function re(F){if(!Te()){q();return}if(J){Ne(F);return}let{f:ie,r:ve}=pe(),X=u?e.crouchSpeed:De()?e.runSpeed:e.walkSpeed,_e=Math.sin(s.yaw),ye=Math.cos(s.yaw),Oe=(-_e*ie+ye*ve)*X,Ue=(-ye*ie-_e*ve)*X,ke=1-Math.exp(-F*(ie||ve?9:12));l.x+=(Oe-l.x)*ke,l.z+=(Ue-l.z)*ke;let Ke=Math.hypot(l.x,l.z)*F,st=Math.max(1,Math.ceil(Ke/.08)),Pe=g();for(let ut=0;ut<st;ut++){let Ot=s.x+l.x*F/st,Ln=s.z+l.z*F/st,ei=Pe?p+y:p+M,ui=fn=>i.collision.groundAt(fn.x,fn.z,ei)>=m-b,qt=i.collision.resolve(Ot,Ln,e.radius,ei);if(!ui(qt)){let fn=i.collision.resolve(Ot,s.z,e.radius,ei),qi=i.collision.resolve(s.x,Ln,e.radius,ei);qt=ui(fn)?fn:ui(qi)?qi:null}if(!qt)break;if(s.x=qt.x,s.z=qt.z,Pe){let fn=i.collision.groundAt(s.x,s.z,ei);m=fn,fn>=p-S&&(p=fn)}}m=w(s.x,s.z,x(),m),p<m&&(p=m,v=0),(p>m||v>0)&&(v-=C0*F,p+=v*F,p<=m&&(p=m,v=0));let tt=u?R0:e.eyeHeight;c+=(tt-c)*(1-Math.exp(-F*9)),q(F);let We=(i.params.capture?d:DM(d,i.camera.aspect))+(De()&&Math.hypot(l.x,l.z)>e.walkSpeed*1.1?5:0);if(Math.abs(We-f)>.02&&(f+=(We-f)*(1-Math.exp(-F*6)),i.camera.fov=f,i.camera.updateProjectionMatrix()),Ae(F),o-=F,o<=0&&!i.params.capture){o=2;let ut=JSON.stringify({x:+s.x.toFixed(3),z:+s.z.toFixed(3),yaw:+s.yaw.toFixed(3),pitch:+s.pitch.toFixed(3)});if(ut!==a){a=ut;try{localStorage.setItem(D0,ut)}catch{}}}}function Ne(F){let{f:ie,r:ve}=pe();if(J.kind==="sit"&&J.drive){let X=J.drive(F,ie,ve,s.yaw);J.x=s.x=X.x,J.z=s.z=X.z,J.eyeY=X.eyeY,J.camRoll=X.roll||0,J.bodyYaw=X.bodyYaw,s.yaw+=X.dYaw||0,X.canStand!==J.canStand&&(J.canStand=X.canStand,ge())}else if(J.kind==="sit")J.onYaw?.(s.yaw,F),J.roll&&be(F,ie,ve);else{if(E&&ie>.6){Ge(),q(F);return}he(J.head,J.side,W),J.body.slerp(W,1-Math.exp(-F*5))}q(F),Ae(F)}function Ae(F){if(B-=F,(P||Y)&&B<=0){B=P?.12:.2;let ie=i.interact.hoverCenter();i.hud.setPrompt(ie),P||i.hud.setCrosshair(!!ie)}}if(i.params.capture||typeof document>"u")return Se;function ze(){if(!Y){i.hud.setStick(null);return}i.hud.setStick({x:te.x,y:te.y,dx:E?E.dx:0,dy:E?E.dy:0,radius:Si}),j?.classList.toggle("is-moving",!!E),j?.classList.toggle("is-running",De())}function D(F,ie){let ve=F-te.x,X=ie-te.y,_e=Math.hypot(ve,X);_e>Si&&(ve*=Si/_e,X*=Si/_e),E.dx=ve,E.dy=X,ze()}function A(){let F=document.createElement("div");F.style.cssText="position:fixed;left:0;bottom:0;width:0;height:0;visibility:hidden;padding-left:env(safe-area-inset-left,0px);padding-bottom:env(safe-area-inset-bottom,0px)",document.body.appendChild(F);let ie=getComputedStyle(F),ve=parseFloat(ie.paddingLeft)||0,X=parseFloat(ie.paddingBottom)||0;F.remove(),te.x=ve+44+Si,te.y=window.innerHeight-X-58-Si,O&&(O.style.left=`${te.x}px`,O.style.top=`${te.y+Si+10}px`),ze()}if(Y){let F=document.createElement("style");F.textContent=`
      .room-hud-stick.is-on { opacity: 0.6; }
      .room-hud-stick.is-on.is-moving { opacity: 1; }
      .room-hud-stick.is-running .room-hud-stick-knob { background: rgba(255, 205, 96, 0.95); }
      .room-move-label.is-running { background: rgba(255, 205, 96, 0.92); color: #17181b; }
      .room-move-label { position: fixed; transform: translateX(-50%); padding: 3px 9px; border-radius: 10px; background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12px/1.2 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; pointer-events: none; white-space: nowrap; }
    `,document.head.appendChild(F),O=document.createElement("div"),O.className="room-move-label",O.textContent="\uAC77\uAE30",(document.getElementById("ui")??document.body).appendChild(O),j=document.querySelector(".room-hud-stick"),A(),window.addEventListener("resize",A),window.addEventListener("orientationchange",()=>setTimeout(A,250))}else z&&(A(),window.addEventListener("resize",A));function $(){I&&I.classList.toggle("is-on",u),k&&k.classList.toggle("is-on",h),O&&(O.textContent=u?"\uC218\uADF8\uB824 \uAC77\uAE30":h?"\uB2EC\uB9AC\uAE30":"\uAC77\uAE30",O.classList.toggle("is-running",h&&!u)),Y&&ze()}if(Y){let F=document.createElement("style");F.textContent=`
      .room-actions { position: absolute; right: calc(18px + env(safe-area-inset-right, 0px)); bottom: calc(22px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; gap: 12px; pointer-events: none; }
      .room-actions button { pointer-events: auto; touch-action: none; width: 68px; height: 68px; border-radius: 50%; white-space: nowrap; padding: 0; border: 1px solid rgba(255,255,255,0.35); background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12.5px/1 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); -webkit-user-select: none; user-select: none; }
      .room-actions button.is-on { background: rgba(244,243,239,0.86); color: #17181b; }
    `,document.head.appendChild(F);let ie=document.createElement("div");ie.className="room-actions";let ve=(X,_e,ye)=>{let Oe=document.createElement("button");return Oe.type="button",Oe.textContent=X,Oe.setAttribute("aria-label",_e),Oe.addEventListener("pointerdown",Ue=>{Ue.preventDefault(),Ue.stopPropagation(),i.hud.noteInput(),ye()}),ie.appendChild(Oe),Oe};ve("\uC810\uD504","\uB6F0\uC5B4\uC624\uB974\uAE30",Ze),I=ve("\uC218\uADF8\uB9AC\uAE30","\uC218\uADF8\uB9AC\uAE30",()=>Se.setCrouch(!u)),k=ve("\uB2EC\uB9AC\uAE30","\uB2EC\uB9AC\uAE30 \uCF1C\uACE0 \uB044\uAE30",()=>Se.setRun(!h)),(document.getElementById("ui")??document.body).appendChild(ie)}let Me=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);window.addEventListener("keydown",F=>{if(!(!Te()||F.metaKey||F.ctrlKey||F.altKey)){if(J?.kind==="lie"&&Me.has(F.code)){if(F.preventDefault(),F.repeat)return;F.code==="KeyA"||F.code==="ArrowLeft"?ce(-1):F.code==="KeyD"||F.code==="ArrowRight"?ce(1):(F.code==="KeyW"||F.code==="ArrowUp")&&Ge();return}if(Me.has(F.code)){_.add(F.code),i.hud.noteInput(),F.preventDefault();return}F.repeat||(F.code==="KeyC"?(Se.setCrouch(!u),F.preventDefault()):F.code==="Space"?(Ze(),F.preventDefault()):F.code==="KeyE"&&(i.interact.useCenter(),F.preventDefault()))}}),window.addEventListener("keyup",F=>_.delete(F.code));let de=()=>{_.clear(),E=null,U.clear(),C=null,ze()};window.addEventListener("blur",de),document.addEventListener("visibilitychange",()=>{document.hidden&&de()}),document.addEventListener("pointerlockchange",()=>{P=document.pointerLockElement===t,i.hud.setCrosshair(P),P||i.hud.setPrompt(null)}),document.addEventListener("pointerlockerror",()=>{T=!0}),document.addEventListener("mousemove",F=>{P&&Te()&&Z(F.movementX,F.movementY,du)}),t.addEventListener("pointerdown",F=>{if(Te()){if(i.hud.noteInput(),!(F.pointerType==="mouse"&&P)&&i.pen?.down(F)){F.preventDefault(),Ie(F.pointerId),N.add(F.pointerId);return}if(F.pointerType==="mouse"){if(F.button!==0)return;if(P){i.interact.useCenter();return}C={id:F.pointerId,x:F.clientX,y:F.clientY,sx:F.clientX,sy:F.clientY,t:performance.now()},Ie(F.pointerId);return}F.preventDefault(),Ie(F.pointerId),z&&!E&&Math.hypot(F.clientX-te.x,F.clientY-te.y)<=Si*TM?(E={id:F.pointerId,dx:0,dy:0},D(F.clientX,F.clientY)):U.set(F.pointerId,{x:F.clientX,y:F.clientY,sx:F.clientX,sy:F.clientY,t:performance.now()})}}),t.addEventListener("pointermove",F=>{if(!Te())return;if(N.has(F.pointerId)){i.pen.move(F);return}if(C&&F.pointerId===C.id){Z(F.clientX-C.x,F.clientY-C.y,du*1.6),C.x=F.clientX,C.y=F.clientY;return}if(E&&F.pointerId===E.id){D(F.clientX,F.clientY);return}let ie=U.get(F.pointerId);ie&&(Z(F.clientX-ie.x,F.clientY-ie.y,EM),ie.x=F.clientX,ie.y=F.clientY)});let we=F=>{if(N.has(F.pointerId)){N.delete(F.pointerId),i.pen?.up(F);return}if(C&&F.pointerId===C.id){let ve=Math.hypot(F.clientX-C.sx,F.clientY-C.sy)<P0,X=performance.now()-C.t<450;if(C=null,F.type==="pointerup"&&ve&&X&&Te()&&!i.interact.useAt(F.clientX,F.clientY)&&!T&&t.requestPointerLock)try{let ye=t.requestPointerLock();ye&&ye.catch&&ye.catch(()=>{T=!0})}catch{T=!0}return}if(E&&F.pointerId===E.id){E=null,ze();return}let ie=U.get(F.pointerId);if(ie){U.delete(F.pointerId);let ve=Math.hypot(F.clientX-ie.sx,F.clientY-ie.sy)<P0;F.type==="pointerup"&&ve&&performance.now()-ie.t<RM&&Te()&&i.interact.useAt(F.clientX,F.clientY,14)}};t.addEventListener("pointerup",we),t.addEventListener("pointercancel",we),t.addEventListener("contextmenu",F=>F.preventDefault());for(let F of["gesturestart","gesturechange","gestureend"])document.addEventListener(F,ie=>ie.preventDefault());t.addEventListener("touchmove",F=>F.preventDefault(),{passive:!1});let Ce=0;return document.addEventListener("touchend",F=>{let ie=performance.now();ie-Ce<320&&F.preventDefault(),Ce=ie},{passive:!1}),Se}var fu=68,NM=.04,UM=6e4,zM=["shadows","gi","env"];function U0({canvas:i,params:e}){let t=p0({start:e.time,speed:e.speed}),n=tc(t.now()),s=d0(f0(zo,e,n.elevation)),r=x0(i,e),o=new Bi;o.name="\uBC29";let a=new Kt(fu,4/3,NM,UM);a.rotation.order="YXZ",a.name="\uB208",o.add(a);let l=new Set,c=new Set,u={shadows:0,gi:0,env:0},h=new Map,f=0,d={params:e,layout:zo,canvas:i,renderer:r.renderer,view:r,quality:r.quality,scene:o,camera:a,state:s,time:t,sun:{azimuth:n.azimuth,elevation:n.elevation,dir:new L(0,1,0),illuminance:0,color:new Le(1,1,1),isUp:n.elevation>0},materials:y0(),weather:u0({params:e,time:t,site:en}),hud:null,collision:null,interact:null,player:null,versions:u,invalidate(p="all"){let v=p==="all"?zM:[p];for(let m of v)m in u&&u[m]++;for(let m of[...c])m(p)},onInvalidate(p){return c.add(p),()=>c.delete(p)},onUpdate(p){return l.add(p),()=>l.delete(p)},runUpdaters(p){for(let v of[...l])v(p,d)},busy(p="\uC900\uBE44"){let v=++f;return h.set(v,p),()=>h.delete(v)},get busyCount(){return h.size},get busyList(){return[...h.values()]}};return r.onContextRestored(()=>d.invalidate("all")),d.hud=w0(d),d.collision=A0(zo),d.interact=E0(d),d.player=N0(d),d}var mu={};mn(mu,{create:()=>HM});var Oo=new L;function Qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Oo.copy(e),Oo[n]=0,Oo.normalize();let c=.5*o/(o+a),u=1-Oo.angleTo(i)/l;return Math.sign(Oo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var rc=class i extends Mt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new L,m=.5/o;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[y+0]=Qn(v,c,"z","y",r,n),d[y+1]=1-Qn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[y+0]=1-Qn(v,c,"z","y",r,n),d[y+1]=1-Qn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[y+0]=1-Qn(v,c,"x","z",r,e),d[y+1]=Qn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Qn(v,c,"x","z",r,e),d[y+1]=1-Qn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Qn(v,c,"x","y",r,e),d[y+1]=1-Qn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[y+0]=Qn(v,c,"x","y",r,e),d[y+1]=1-Qn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Xe(i,e,t,n,s,r,o,a,l={}){let c=t-e,u=s-n,h=o-r,f=l.r?Math.min(l.r,c/2.01,u/2.01,h/2.01):0,d=f>0?new rc(c,u,h,3,f):new Mt(c,u,h),p=(e+t)/2,v=(n+s)/2,m=(r+o)/2,g=d.attributes.position,y=d.attributes.normal,M=d.attributes.uv;for(let b=0;b<g.count;b++){let w=Math.abs(y.getX(b)),x=Math.abs(y.getY(b)),_=Math.abs(y.getZ(b)),P=p+g.getX(b),T=v+g.getY(b),C=m+g.getZ(b);w>=x&&w>=_?M.setXY(b,C,T):x>=_?M.setXY(b,P,C):M.setXY(b,P,T)}let S=new qe(d,a);return S.position.set(p,v,m),S.castShadow=l.cast!==!1,S.receiveShadow=l.recv!==!1,l.name&&(S.name=l.name),l.moving||(S.userData.static=!0),i.add(S),S}function gn(i,e,t,n,s,r,o,a,l={}){let c=new qe(new On(e,t,n,l.segments??24),s);return c.position.set(r,o,a),c.castShadow=l.cast!==!1,c.receiveShadow=l.recv!==!1,l.name&&(c.name=l.name),l.moving||(c.userData.static=!0),i.add(c),c}var oc=i=>Object.fromEntries(i.WALLS.map(e=>[e.id,e]));function ac(i,e){if(i.along==="x"){let s=e[2]>0?i.z0:i.z1,r=e[2]>0?1:-1;return(o,a,l,c,u,h)=>[o,a,l,c,Math.min(s+r*u,s+r*h),Math.max(s+r*u,s+r*h)]}let t=e[0]>0?i.x0:i.x1,n=e[0]>0?1:-1;return(s,r,o,a,l,c)=>[Math.min(t+n*l,t+n*c),Math.max(t+n*l,t+n*c),o,a,s,r]}function z0(i,e){return[...i.WINDOWS.filter(t=>t.wall===e).map(t=>({a0:t.a0,a1:t.a1,y0:t.sill,y1:t.head,kind:"window"})),...i.DOORS.filter(t=>t.wall===e).map(t=>({a0:t.a0,a1:t.a1,y0:0,y1:t.head,kind:"door"}))].sort((t,n)=>t.a0-n.a0)}var Vn=.06,At=.04,O0=.05,cs=.004,Fo=.05,OM=1.45,lc=.0215,pu=.025,FM=.0022,cc=.002,hc=.022,BM=24,kM=.12,{clamp:F0,lerp:GM,smoothstep:B0}=kn;function VM(i){let e=new Sn(i,pu,1,6);e.rotateX(-Math.PI/2);let t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getZ(n)/(pu/2);t.setY(n,FM*(1-s*s))}return e.computeVertexNormals(),e}function HM(i){let e=i.layout,t=oc(e),n=new Qe;n.name="\uCC3D";let s=i.materials.get("windowFrame"),r=new Rn({visible:!1}),o=new Ht;o.rotation.order="YXZ";let a=[];for(let l of e.WINDOWS){let c=t[l.wall],u=ac(c,l.facing),h=(pe,re,Ne,Ae,ze,D,A,$)=>Xe(n,...u(pe,re,Ne,Ae,ze,D),A,{name:l.name,...$}),f=(l.a0+l.a1)/2;h(l.a0,l.a1,l.sill,l.sill+Vn,.06,.17,s),h(l.a0,l.a1,l.head-Vn,l.head,.06,.17,s),h(l.a0,l.a0+Vn,l.sill,l.head,.06,.17,s),h(l.a1-Vn,l.a1,l.sill,l.head,.06,.17,s);let d=l.sill+Vn,p=l.head-Vn,v=(pe,re,Ne,Ae,ze=[])=>{let D=(...Ce)=>{let F=m(...Ce);return ze.push(F),F};D(pe,re,d,d+At,Ne,Ae,s),D(pe,re,p-At,p,Ne,Ae,s),D(pe,pe+At,d+At,p-At,Ne,Ae,s),D(re-At,re,d+At,p-At,Ne,Ae,s);let A=(Ne+Ae)/2;D(pe+At,re-At,d+At,p-At,A-.002,A+.002,i.materials.get("glass"),{cast:!1,recv:!1}).userData.noAO=!0;let $=i.materials.get("gasket"),Me=A-.006,de=A-.002,we={cast:!1};return D(pe+At,re-At,d+At,d+At+cs,Me,de,$,we),D(pe+At,re-At,p-At-cs,p-At,Me,de,$,we),D(pe+At,pe+At+cs,d+At+cs,p-At-cs,Me,de,$,we),D(re-At-cs,re-At,d+At+cs,p-At-cs,Me,de,$,we),ze},m=(pe,re,Ne,Ae,ze,D,A,$)=>h(pe,re,Ne,Ae,ze,D,A,{moving:!0,...$}),g=f+O0/2,y=v(l.a0+Vn,g,.07,.105);v(f-O0/2,l.a1-Vn,.115,.15);let M=i.materials.get("latch"),S=Math.min(OM,(d+p)/2);y.push(m(g-At+.004,g-.004,S-.02,S+.02,.058,.07,M,{cast:!1,r:.003})),y.push(m(g-At-.012,g-At+.016,S-.007,S+.007,.05,.058,M,{cast:!1,r:.004}));let b=`window.${l.id}.open`,w=Math.min(g-(l.a0+Vn)-.03,l.a1-Vn-g),x=c.along==="x"?"x":"z",_=m(g-At-.045,g+.005,S-.12,S+.12,-.008,.05,r,{cast:!1,recv:!1});_.name=`${l.name} \uC5EC\uB2EB\uB294 \uC190\uC7A1\uC774`,_.userData.noAO=!0,y.push(_);let P=y.map(pe=>pe.position[x]),T=i.state.get(b)?1:0,C=()=>{let pe=B0(T,0,1);y.forEach((re,Ne)=>{re.position[x]=P[Ne]+w*pe})};C(),i.interact.add(_,{id:`window.${l.id}`,label:()=>i.state.get(b)?"\uCC3D \uB2EB\uAE30":"\uCC3D \uC5F4\uAE30",onUse:()=>i.state.set(b,!i.state.get(b))}),a.push(pe=>{let re=i.state.get(b)?1:0;if(T===re)return;let Ne=pe/e.WINDOW_OPEN_SEC;T=T<re?Math.min(re,T+Ne):Math.max(re,T-Ne),C(),T===re?i.invalidate("all"):i.invalidate("shadows")});let E=h(l.a0+Vn,g,d,p,.156,.158,i.materials.get("insectScreen"),{cast:!1,recv:!1,name:`${l.name} \uBC29\uCDA9\uB9DD`});E.userData.noAO=!0,h(l.a0+Vn,g,d,d+.015,.152,.162,s,{cast:!1}),h(l.a0+Vn,g,p-.015,p,.152,.162,s,{cast:!1}),h(g-.015,g,d+.015,p-.015,.152,.162,s,{cast:!1}),h(l.a0-.06,l.a1+.06,l.sill-.03,l.sill+.002,-.05,.06,s);let U=i.materials.get("moulding"),N={cast:!1};if(h(l.a0-Fo,l.a1+Fo,l.head,l.head+Fo,-.01,0,U,N).userData.noAO=!0,h(l.a0-Fo,l.a0,l.sill+.002,l.head,-.01,0,U,N).userData.noAO=!0,h(l.a1,l.a1+Fo,l.sill+.002,l.head,-.01,0,U,N).userData.noAO=!0,!l.blind)continue;let B=`blind.${l.id}.raised`,I=`blind.${l.id}.t`,k=l.head-l.sill,j=l.head-.045,O=.003/k,z=Math.floor((j-(l.sill+.003+hc+.004))/lc)+1,Y=(l.head-.033-(hc+z*cc)-l.sill)/k,te=pe=>F0(pe,O,Y),J=pe=>l.sill+k*pe,ee=pe=>F0(Math.floor((j+lc-J(pe)-hc-.004-z*cc)/(lc-cc)),0,z);h(l.a0+.01,l.a1-.01,l.head-.03,l.head,.005,.04,s);let fe=h(l.a0+.012,l.a1-.012,0,1,.006,.035,s,{moving:!0}),G=c.along==="x",W=new Cn(VM(l.a1-l.a0-.024),i.materials.get("blindSlat"),z);W.name=`${l.name} \uBE14\uB77C\uC778\uB4DC`,W.castShadow=!0,W.receiveShadow=!0;let[V,ne,,,Q,K]=u(l.a0,l.a1,0,1,.008,.033),me=(i.state.get(`blind.${l.id}.tiltDeg`)??l.blind.tiltDeg)+BM,he=G?l.facing[2]:-l.facing[0];n.add(W);let q=i.materials.get("blindSlat"),se=l.a1-l.a0-.024,ge=[];for(let pe of[1/6,1/2,5/6]){let re=l.a0+.012+se*pe;for(let Ne of[-1,1]){let Ae=h(re-.001,re+.001,0,1,.02,.022,q,{cast:!1,moving:!0});ge.push({mesh:Ae,u:re,side:Ne})}}let xe=(.008+.033)/2,be=l.a1-.03,Ge=l.a0+.03;h(be-.001,be+.001,l.sill+.3,l.head-.03,.001,.003,q,{cast:!1}),h(be-.005,be+.005,l.sill+.27,l.sill+.3,-.003,.007,i.materials.get("plasticWhite"),{cast:!1,r:.004}),h(Ge-.003,Ge+.003,l.head-.03-.7,l.head-.03,.001,.007,i.materials.get("plasticWhite"),{cast:!1,r:.0025});let ce=te(i.state.get(B)??l.blind.raised),Se=()=>{let pe=ee(ce),re=hc+(z-pe)*cc;fe.scale.y=re,fe.position.y=J(ce)+re/2;let Ne=1-B0(ce,O,kM);o.rotation.y=G?0:Math.PI/2,o.rotation.x=kn.degToRad(GM(me,e.BLIND.closedTiltDeg,Ne))*he;for(let A=0;A<pe;A++)o.position.set((V+ne)/2,j-A*lc,(Q+K)/2),o.updateMatrix(),W.setMatrixAt(A,o.matrix);W.count=pe,W.visible=pe>0;let Ae=l.head-.03,ze=fe.position.y+re/2,D=pu/2*Math.cos(o.rotation.x);for(let A of ge){let[$,Me,,,de,we]=u(A.u,A.u,0,1,xe+A.side*D,xe+A.side*D);A.mesh.visible=pe>0&&Ae>ze,A.mesh.scale.y=Math.max(.001,Ae-ze),A.mesh.position.set(($+Me)/2,(Ae+ze)/2,(de+we)/2)}W.instanceMatrix.needsUpdate=!0,W.boundingSphere=null,W.boundingBox=null};Se(),i.state.set(I,ce);let Te=e.BLIND.stops,Ie=()=>{let pe=i.state.get(B)??l.blind.raised,re=0;for(let Ne=1;Ne<Te.length;Ne++)Math.abs(Te[Ne]-pe)<Math.abs(Te[re]-pe)&&(re=Ne);return re},Z=pe=>{let re=Ie();return re>=Te.length-1?re-1:re<=0?re+1:pe&&pe.y<J(ce)?re-1:re+1},Ze=h(l.a0,l.a1,l.sill,l.head,-.004,.045,r,{cast:!1,recv:!1,moving:!0});Ze.name=`${l.name} \uBE14\uB77C\uC778\uB4DC \uB204\uB974\uB294 \uC790\uB9AC`,Ze.userData.noAO=!0,i.interact.add(Ze,{id:`blind.${l.id}`,label:({point:pe}={})=>Z(pe)>Ie()?"\uBE14\uB77C\uC778\uB4DC \uC62C\uB9AC\uAE30":"\uBE14\uB77C\uC778\uB4DC \uB0B4\uB9AC\uAE30",onUse:({point:pe}={})=>i.state.set(B,Te[Z(pe)])});let De=0;a.push(pe=>{let re=te(i.state.get(B)??l.blind.raised);if(ce===re)return;let Ne=pe/e.BLIND.seconds;ce=ce<re?Math.min(re,ce+Ne):Math.max(re,ce-Ne),Se(),i.state.set(I,ce),ce===re?i.invalidate("all"):De++%3===0&&i.invalidate("shadows")})}return{object3d:n,update:l=>a.forEach(c=>c(l))}}var gu={};mn(gu,{create:()=>XM});var k0=.85,WM=i=>i*i*(3-2*i);function XM(i){let e=i.layout,t=oc(e),n=new Qe;n.name="\uBB38";let s=[];for(let r of e.DOORS){let o=t[r.wall],a=r.kind==="entrance",l=a?e.ENTRANCE_DOOR_SPEC:e.DOOR_SPEC,c=l.jamb,u=l.leafThickness,h=o.along==="x"?o.z1-o.z0:o.x1-o.x0,f=ac(o,[-r.swing[0],0,-r.swing[2]]),d=i.materials.get("doorFrame"),p=i.materials.get("doorLeaf"),v=d;a&&(p=i.materials.clone("doorLeaf"),p.color.set(14473422),p.roughness=.42,v=i.materials.clone("doorFrame"),v.color.set(9409173),v.roughness=.45);let m=(G,W,V,ne,Q,K,me,he)=>Xe(n,...f(G,W,V,ne,Q,K),me,{name:`${r.name} \uD2C0`,...he});if(m(r.a0,r.a0+c,0,r.head,-.012,h+(a?0:.012),v),m(r.a1-c,r.a1,0,r.head,-.012,h+(a?0:.012),v),m(r.a0,r.a1,r.head-c,r.head,-.012,h+(a?0:.012),v),a&&m(r.a0,r.a1,0,l.threshold,-.012,h,v),l.casing){let G=o.faces??[],W=Math.max(...G.map(he=>he.a0)),V=Math.min(...G.map(he=>he.a1)),ne=Math.min(l.casing,r.a0-W-.005),Q=Math.min(l.casing,V-r.a1-.005),K=l.casingThickness,me=r.head+l.casing;for(let[he,q]of[[-K,0],[h,h+K]])ne>.01&&m(r.a0-ne,r.a0,0,me,he,q,d,{name:`${r.name} \uBB38\uC120`}),Q>.01&&m(r.a1,r.a1+Q,0,me,he,q,d,{name:`${r.name} \uBB38\uC120`}),m(r.a0-Math.max(ne,0),r.a1+Math.max(Q,0),r.head,me,he,q,d,{name:`${r.name} \uBB38\uC120`})}let g=r.hingeAt==="a0"?r.a0+c:r.a1-c,y=r.hingeAt==="a0"?1:-1,M=r.a1-r.a0-2*c,[S,b,,,w,x]=f(g,g,0,0,0,0),_=new Qe;_.name=r.name,_.position.set((S+b)/2,0,(w+x)/2),n.add(_);for(let G of l.hingeHeights??[])gn(n,l.hingeRadius,l.hingeRadius,.1,i.materials.get("latch"),_.position.x,G,_.position.z,{cast:!1,segments:16,name:`${r.name} \uACBD\uCCA9`});let P=o.along==="x",T=r.swing[0],C=r.swing[2],E=Math.min(0,y*M),U=Math.max(0,y*M),N=P?Xe(_,E,U,a?.02:l.floorGap,r.head-c-.003,Math.min(0,-C*u),Math.max(0,-C*u),p,{moving:!0,name:`${r.name} \uBB38\uC9DD`}):Xe(_,Math.min(0,-T*u),Math.max(0,-T*u),l.floorGap??.02,r.head-c-.003,E,U,p,{moving:!0,name:`${r.name} \uBB38\uC9DD`}),B=i.materials.get("metalHandle"),I=i.materials.get("plasticDark"),k=(G,W,V,ne,Q,K,me,he={})=>{let q=Math.min(y*G,y*W),se=Math.max(y*G,y*W);for(let ge of a?[1]:[1,-1]){let xe=P?C:T,be=ge>0?xe*Q:-xe*u-xe*Q,Ge=ge>0?xe*K:-xe*u-xe*K;P?Xe(_,q,se,V,ne,Math.min(be,Ge),Math.max(be,Ge),me,{moving:!0,cast:!1,...he}):Xe(_,Math.min(be,Ge),Math.max(be,Ge),V,ne,q,se,me,{moving:!0,cast:!1,...he})}},j=l.handleHeight;if(k(M-.2,M-.06,j-.012,j+.008,.04,.058,B),k(M-.085,M-.06,j-.014,j+.01,0,.045,B),a){k(M-.135,M-.06,l.lockHeight-.08,l.lockHeight+.14,0,.042,I,{r:.01}),k(.04,.3,r.head-c-.1,r.head-c-.04,0,.06,B),k(.28,.6,r.head-c-.047,r.head-c-.032,.03,.045,B);let G=P?C:T;for(let[W,V,ne,Q]of[[.0175,0,.008,i.materials.get("latch")],[.0075,.008,.011,I]]){let K=new qe(new On(W,W,ne-V,24),Q),me=G*(V+ne)/2,he=y*M/2;P?(K.position.set(he,l.peepholeHeight,me),K.rotation.x=Math.PI/2):(K.position.set(me,l.peepholeHeight,he),K.rotation.z=Math.PI/2),_.add(K)}k(M-.14,M-.05,l.latchHeight-.02,l.latchHeight+.02,0,.03,B),k(M-.122,M-.088,l.lockHeight-.065,l.lockHeight-.031,.042,.058,B),k(M-.146,M-.064,l.lockHeight+.028,l.lockHeight+.031,.042,.0435,B),k(M-.118,M-.092,l.lockHeight+.062,l.lockHeight+.074,.042,.046,B),k(M-.105,M-.04,j-.04,j+.036,0,.006,B),k(.01,M-.01,.02,.035,0,.004,I)}let O=Math.sign(P?-C*y:T*y),z=(r.openDeg??90)*Math.PI/180,Y=i.state.get(`door.${r.id}.open`)?1:0,te=0,J=!1,ee=0,fe=(G=!0)=>{let W=O*z*WM(Y)+(te>0?Math.sin(te*40)*.012*te:0);_.rotation.y=W;let V=Math.cos(_.rotation.y),ne=Math.sin(_.rotation.y),Q=P?y*M:0,K=P?0:y*M;if(!G){i.collision.setDynamic(r.id,null);return}i.collision.setDynamic(r.id,{type:"segment",x0:_.position.x,z0:_.position.z,x1:_.position.x+Q*V+K*ne,z1:_.position.z-Q*ne+K*V,thickness:u})};fe(),i.state.set(`door.${r.id}.t`,Y),i.interact.add(_,{id:`door.${r.id}`,label:()=>i.state.get(`door.${r.id}.locked`)?"\uC7A0\uAE34 \uBB38":i.state.get(`door.${r.id}.open`)?"\uBB38 \uB2EB\uAE30":"\uBB38 \uC5F4\uAE30",onUse:()=>{if(i.state.get(`door.${r.id}.locked`)){te=1,i.hud.toast("\uBB38\uC774 \uC7A0\uACA8 \uC788\uC5B4\uC694");return}i.state.set(`door.${r.id}.open`,!i.state.get(`door.${r.id}.open`))}}),s.push(G=>{let W=i.state.get(`door.${r.id}.open`)&&!i.state.get(`door.${r.id}.locked`)?1:0;if(!(Y!==W||te>0))return;Y<W?Y=Math.min(W,Y+G/k0):Y>W&&(Y=Math.max(W,Y-G/k0)),te>0&&(te=Math.max(0,te-G/.4)),fe(Y===W),i.state.set(`door.${r.id}.t`,Y),Y===W&&te===0?(i.invalidate(J?"all":"shadows"),J=!1):Y!==W&&(J=!0,ee++%3===0&&i.invalidate("shadows"))})}return{object3d:n,update:r=>s.forEach(o=>o(r))}}var xu={};mn(xu,{create:()=>KM});var qM=1.15,YM=.015,ZM=.93;function KM(i){let e=i.layout,t=e.CEILING_H,n=new Qe;n.name="\uB4F1\uACFC \uC2A4\uC704\uCE58";for(let s of e.LIGHTS.filter(r=>r.kind==="ceiling")){let r=s.size/2,o=i.materials.clone("ledDiffuser"),a=o.color.clone(),l=i.materials.get("lampFrame"),c=YM,u=t-.04;Xe(n,s.x-r,s.x+r,u,t-.001,s.z-r,s.z-r+c,l,{cast:!1}),Xe(n,s.x-r,s.x+r,u,t-.001,s.z+r-c,s.z+r,l,{cast:!1}),Xe(n,s.x-r,s.x-r+c,u,t-.001,s.z-r+c,s.z+r-c,l,{cast:!1}),Xe(n,s.x+r-c,s.x+r,u,t-.001,s.z-r+c,s.z+r-c,l,{cast:!1}),Xe(n,s.x-r+c,s.x+r-c,t-.032,t-.002,s.z-r+c,s.z+r-c,o,{cast:!1,name:s.name});let h=f=>{o.emissiveIntensity=f?qM:0,o.color.copy(a),f||o.color.multiplyScalar(ZM)};h(i.state.get(`light.${s.id}.on`)),i.state.on(`light.${s.id}.on`,h)}for(let s of e.SWITCHES){let r=new Qe;r.name="\uC2A4\uC704\uCE58",r.position.set(s.x,s.y,s.z),r.rotation.y=Math.atan2(s.face[0],s.face[2]),n.add(r),Xe(r,-.035,.035,-.06,.06,0,.008,i.materials.get("switchPlate"),{cast:!1,moving:!0,r:.003});let o=Xe(r,-.028,.028,-.037,.037,.006,.014,i.materials.get("plasticWhite"),{cast:!1,moving:!0,r:.002}),a=i.materials.clone("switchLed");Xe(r,-.004,.004,-.05,-.04,.008,.0095,a,{cast:!1,moving:!0});let l=`light.${s.light}.on`,c=u=>{o.rotation.x=u?-.14:.14,a.emissiveIntensity=u?0:.7};c(i.state.get(l)),i.state.on(l,c),i.interact.add(r,{id:s.id,label:()=>i.state.get(l)?"\uBD88 \uB044\uAE30":"\uBD88 \uCF1C\uAE30",onUse:()=>i.state.set(l,!i.state.get(l))})}for(let s of e.OUTLETS){let r=new Qe;r.name="\uCF58\uC13C\uD2B8",r.position.set(s.x,s.y,s.z),r.rotation.y=Math.atan2(s.face[0],s.face[2]),n.add(r),Xe(r,-.035,.035,-.06,.06,0,.008,i.materials.get("switchPlate"),{cast:!1,moving:!0,r:.003});let o=(a,l,c,u,h=0,f=0)=>{let d=gn(r,a,a,l,u,h,f,c,{cast:!1,moving:!0,segments:24});d.rotation.x=Math.PI/2};for(let a of[-.026,.026]){o(.019,.002,.0085,i.materials.get("gasket"),0,a),o(.0165,.002,.0089,i.materials.get("plasticWhite"),0,a);for(let l of[-.0095,.0095])o(.0025,.0012,.0097,i.materials.get("plasticDark"),l,a)}}return{object3d:n}}var vu={};mn(vu,{create:()=>jM});function jM(i){let e=i.layout.FURNITURE.desk,t=i.materials.get("furnitureWhite"),n=new Qe;return n.name=e.name,Xe(n,e.x0,e.x1,e.h-.028,e.h,e.z0,e.z1,t,{r:.004}),Xe(n,e.x0+.04,e.x0+.065,0,e.h-.028,e.z0+.04,e.z1-.04,t),Xe(n,e.x1-.065,e.x1-.04,0,e.h-.028,e.z0+.04,e.z1-.04,t),Xe(n,e.x0+.065,e.x1-.065,e.h-.33,e.h-.028,e.z0+.06,e.z0+.078,t),{object3d:n}}var yu={};mn(yu,{create:()=>JM});function JM(i){let e=i.layout.FURNITURE.chair,t=i.materials.clone("chairFabric");t.color.set(12896204);let n=i.materials.get("plasticDark"),s=new Qe;s.name=e.name,s.position.set(e.x,0,e.z),s.rotation.y=e.yawDeg*Math.PI/180;let r={moving:!0};Xe(s,-.23,.23,e.seatH-.07,e.seatH,-.23,.23,t,{r:.03,...r});let o=new qe(QM(),t);o.position.set(0,e.seatH+.13,.225),o.castShadow=o.receiveShadow=!0,s.add(o),Xe(s,-.02,.02,e.seatH-.02,e.seatH+.2,.2,.235,n,r),gn(s,.026,.026,e.seatH-.15,i.materials.get("chrome"),0,(e.seatH-.07+.08)/2+.01,0,r),gn(s,.05,.05,.05,n,0,.0825,0,r),Xe(s,-.1,.1,e.seatH-.11,e.seatH-.07,-.1,.1,n,r);let a=new ws(.03,12,8);for(let h=0;h<5;h++){let f=new Qe;f.rotation.y=h*Math.PI*2/5,s.add(f),Xe(f,-.022,.022,.065,.1,0,.3,n,r);let d=new qe(a,n);d.position.set(0,.035,.29),d.castShadow=!0,f.add(d)}let l="furniture:chair",c=0,u=h=>{c-=h,c<=0&&(c=.1,i.invalidate("shadows"))};return i.interact.add(s,{id:"chair",label:()=>i.player?.resting?null:"\uC758\uC790\uC5D0 \uC549\uAE30",onUse:()=>{i.player?.resting||(i.collision.ignore(l,!0),i.player.sit({x:s.position.x,z:s.position.z,eyeY:e.seatH+e.seatedEye,roll:e.rollSpeed,radius:e.radius,onMove(h,f){s.position.x=h,s.position.z=f,u(1/60)},onStand(){i.collision.moveFurniture(l,s.position.x,s.position.z),i.collision.ignore(l,!1)},onYaw(h,f){let d=h-s.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),!(Math.abs(d)<1e-4)&&(s.rotation.y+=d*(1-Math.exp(-f*10)),u(f))},standAt(h){let f=[];for(let d of[0,1,-1,2,-2,3,-3,4]){let p=h+d*Math.PI/4;f.push({x:s.position.x-Math.sin(p)*e.standOff,z:s.position.z-Math.cos(p)*e.standOff})}return f}}))}}),{object3d:s}}function QM(){let s=new Mt(.42,.48,.03,20,16,1),r=s.attributes.position,o=s.attributes.uv;for(let a=0;a<r.count;a++){let l=r.getX(a),c=r.getY(a)+.48/2,u=r.getZ(a),h=c/.48;l*=.78+.22*Math.sqrt(h);let f=.42/2*(.78+.22*Math.sqrt(h)),d=Math.abs(l)-(f-.12);d>0&&(c=Math.min(c,.48-.12+Math.sqrt(Math.max(0,.12*.12-d*d)))),u-=.9*l*l+.018*Math.sin(Math.PI*Math.min(1,h*1.6)),r.setXYZ(a,l,c,u),o.setXY(a,l,c)}return s.computeVertexNormals(),s}var Mu={};mn(Mu,{create:()=>t_});var $M=95,G0=.7,e_=i=>i*i*(3-2*i);function t_(i){let e=i.layout.FURNITURE.wardrobe,t=i.materials.get("furnitureWhite"),n=i.materials.get("metalHandle"),s=.018,r=.07,o=.02,a=e.x0+o,l=new Qe;l.name=e.name;let c=new Qe;c.name="\uC637\uC7A5 \uBAB8\uD1B5",l.add(c),Xe(c,a,e.x1,r,e.h,e.z0,e.z0+s,t),Xe(c,a,e.x1,r,e.h,e.z1-s,e.z1,t),Xe(c,a,e.x1,e.h-s,e.h,e.z0+s,e.z1-s,t),Xe(c,a,e.x1,r,r+s,e.z0+s,e.z1-s,t),Xe(c,e.x1-.008,e.x1,r+s,e.h-s,e.z0+s,e.z1-s,t),Xe(c,a+.03,e.x1,0,r,e.z0+.01,e.z1-.01,t),Xe(c,a+.01,e.x1-.008,1.74,1.74+s,e.z0+s,e.z1-s,t),gn(c,.012,.012,e.z1-e.z0-2*s,n,(a+e.x1)/2,1.64,(e.z0+e.z1)/2).rotation.x=Math.PI/2;let u=(e.z1-e.z0)/2-.0035,h=["north","south"].map(p=>{let v=p==="north"?1:-1,m=p==="north"?e.z0+.002:e.z1-.002,g=new Qe;g.name=`\uC637\uC7A5 \uBB38 (${p==="north"?"\uBD81\uCABD":"\uB0A8\uCABD"})`,g.position.set(a,0,m),l.add(g);let y={moving:!0};Xe(g,-o,0,r+.01,e.h-.004,Math.min(0,v*u),Math.max(0,v*u),t,{...y,r:.003});let M=i.materials.get("latch");for(let C of[.25,1.85]){gn(g,.0175,.0175,.004,M,.002,C,v*.03,{...y,cast:!1,segments:16}).rotation.z=Math.PI/2;let E=p==="north"?e.z0+s:m-.032,U=p==="north"?m+.032:e.z1-s;Xe(c,a+.004,a+.045,C-.01,C+.01,E,U,M,{cast:!1})}let S=v*(u-.045),b=v*(u-.03);Xe(g,-o-.02,-o,.95,1.2,Math.min(S,b),Math.max(S,b),n,y);let w=`wardrobe.${p}.open`,x=`wardrobe.${p}`,_=i.state.get(w)?1:0,P=0,T=(C=!0)=>{let E=-v*($M*Math.PI/180)*e_(_);if(g.rotation.y=E,!C||_===0){i.collision.setDynamic(x,null);return}i.collision.setDynamic(x,{type:"segment",x0:a,z0:m,x1:a+v*u*Math.sin(E),z1:m+v*u*Math.cos(E),thickness:o})};return T(),i.interact.add(g,{id:x,label:()=>i.state.get(w)?"\uC637\uC7A5 \uB2EB\uAE30":"\uC637\uC7A5 \uC5F4\uAE30",onUse:()=>i.state.set(w,!i.state.get(w))}),C=>{let E=i.state.get(w)?1:0;if(_===E)return;_=_<E?Math.min(E,_+C/G0):Math.max(E,_-C/G0);let U=_===E;T(U),U?i.invalidate("all"):P++%3===0&&i.invalidate("shadows")}}),f=["wardrobe.north.open","wardrobe.south.open"],d=()=>f.some(p=>i.state.get(p));return i.interact.add(c,{id:"wardrobe.body",reach:i.layout.PLAYER.reach+(e.x1-e.x0),label:()=>d()?"\uC637\uC7A5 \uB2EB\uAE30":"\uC637\uC7A5 \uC5F4\uAE30",onUse:()=>{let p=!d();for(let v of f)i.state.set(v,p)}}),{object3d:l,update:p=>h.forEach(v=>v(p))}}var _u={};mn(_u,{create:()=>n_});function n_(i){let e=i.layout.FURNITURE.bookshelf,t=i.materials.get("furnitureWhite"),n=.018,s=(e.z0+e.z1)/2,r=new Qe;r.name=e.name;for(let a of[e.z0,s-n/2,e.z1-n])Xe(r,e.x0,e.x1,0,e.h,a,a+n,t);Xe(r,e.x1-.008,e.x1,0,e.h,e.z0,e.z1,t),Xe(r,e.x0+.01,e.x0+.028,0,.06,e.z0+n,e.z1-n,t);let o=(e.h-.06-n)/5;for(let a=0;a<=5;a++){let l=.06+a*o;Xe(r,e.x0+.002,e.x1-.008,l,l+n,e.z0+n,s-n/2,t),Xe(r,e.x0+.002,e.x1-.008,l,l+n,s+n/2,e.z1-n,t)}return{object3d:r}}var Su={};mn(Su,{create:()=>i_});function i_(i){let e=i.layout.FURNITURE.bed,t=i.materials.get("furnitureWhite"),n=new Qe;n.name=e.name;let s=e.head==="east",r=h=>s?e.x1-h:e.x0+h,o=(h,f)=>[Math.min(r(h),r(f)),Math.max(r(h),r(f))],a=e.x1-e.x0;Xe(n,...o(.04,a),.1,.27,e.z0+.005,e.z1,t,{r:.006}),Xe(n,...o(.04,a-.05),0,.1,e.z0+.05,e.z1-.05,t,{r:.004}),Xe(n,...o(0,.04),0,.92,e.z0+.005,e.z1,t,{r:.006}),Xe(n,...o(.05,a-.012),.27,.48,e.z0+.015,e.z1-.012,i.materials.get("mattress"),{r:.05}),Xe(n,...o(.62,a+.03),.33,.545,e.z0+.012,e.z1+.035,i.materials.get("bedding"),{r:.04}),Xe(n,...o(.56,.7),.33,.565,e.z0+.012,e.z1+.035,i.materials.get("bedding"),{r:.045});let[l,c]=o(.1,.5),u=new qe(s_(c-l,.13,e.z1-e.z0-.32),i.materials.get("pillow"));return u.position.set((l+c)/2,.47,(e.z0+e.z1)/2),u.castShadow=u.receiveShadow=!0,u.userData.static=!0,n.add(u),i.interact.add(n,{id:"bed",label:()=>i.player?.resting?null:"\uCE68\uB300\uC5D0 \uB215\uAE30",onUse:()=>{if(i.player?.resting)return;let h=(e.z0+e.z1)/2,f=e.z1+e.standOff;i.player.lie({x:r(e.headAt),z:h,eyeY:e.lyingEye,head:new L(s?1:-1,0,0),standAt:()=>[r(.7),r(1.2),r(.3),r(1.7)].map(d=>({x:d,z:f})).concat([{x:s?e.x0-e.standOff:e.x1+e.standOff,z:h}]),standYaw:Math.PI})}}),{object3d:n}}function s_(i,e,t){let n=new Mt(i,e,t,10,4,14),s=n.attributes.position,r=n.attributes.uv;for(let o=0;o<s.count;o++){let a=s.getX(o),l=s.getY(o),c=s.getZ(o),u=2*a/i,h=2*c/t,f=.35+.65*Math.sqrt(Math.max(0,1-u*u))*Math.sqrt(Math.max(0,1-h*h)),d=l/e*f*e+e*f/2;s.setXYZ(o,a*(1-.05*h*h),d,c*(1-.04*u*u)),r.setXY(o,a+c,d)}return n.computeVertexNormals(),n}var bu={};mn(bu,{create:()=>r_});function r_(i){let e=i.layout,t=e.LIGHTS.find(d=>d.id==="desk-lamp");if(!t)return null;let n=i.materials.get("lampBody"),s=i.materials.clone("ledDiffuser"),r=new Qe;r.name=t.name,r.position.set(t.x,e.FURNITURE.desk.h,t.z);let o={moving:!0};gn(r,.075,.08,.016,n,0,.008,0,o),gn(r,.008,.008,.36,n,0,.19,0,o),gn(r,.007,.007,.22,n,-.09,.39,0,o).rotation.z=1.15;let a=gn(r,.03,.075,.1,n,-.2,.39,0,o);a.rotation.z=-.25,gn(a,.06,.06,.006,s,0,-.053,0,{...o,cast:!1});for(let[d,p]of[[0,.345],[-.19,.435]])gn(r,.012,.012,.02,n,d,p,0,o).rotation.x=Math.PI/2;let l=`light.${t.id}.on`,c=d=>{s.emissiveIntensity=d?2.2:0};c(i.state.get(l)),i.state.on(l,c),i.interact.add(r,{id:t.id,label:()=>i.state.get(l)?"\uC2A4\uD0E0\uB4DC \uB044\uAE30":"\uC2A4\uD0E0\uB4DC \uCF1C\uAE30",onUse:()=>i.state.set(l,!i.state.get(l))});let u=new Qe;u.name=t.name,u.add(r);let h=e.FURNITURE.desk,f=e.OUTLETS.find(d=>d.room==="desk");if(f){let d=f.x+f.face[0]*.012,p=h.h+.003,v=f.y-.026,m=[[t.x+.05,p,t.z+.04],[d-.03,p,t.z+.12],[d,p,h.z1-.12],[d,p,h.z1-.01],[d,h.h-.05,h.z1+.03],[d,.2,h.z1+.04],[d,.004,h.z1+.09],[d,.004,f.z-.12],[d,v-.06,f.z-.01],[d,v-.012,f.z]].map(([y,M,S])=>new L(y,M,S)),g=new qe(new ao(new pr(m,!1,"centripetal"),140,.002,6),i.materials.get("plasticWhite"));g.name="\uC2A4\uD0E0\uB4DC \uC804\uC120",g.userData.static=!0,u.add(g),Xe(u,Math.min(d,f.x)-.004,Math.max(d,f.x),v-.012,v+.012,f.z-.012,f.z+.012,i.materials.get("plasticWhite"),{cast:!1,r:.003})}return{object3d:u}}var wu={};mn(wu,{create:()=>o_});var Bo=class i extends qe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Le(t.color):new Le(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new zn,h=new L,f=new L,d=new L,p=new et,v=new L(0,0,-1),m=new gt,g=new L,y=new L,M=new gt,S=new et,b=new Tt(r,o,{samples:c,type:_t}),w=new vt({name:l.name!==void 0?l.name:"unspecified",uniforms:Xt.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=S,this.material=w,this.onBeforeRender=function(x,_,P){let T=this.getReflectionCamera(P);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(P.matrixWorld),p.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),p.extractRotation(P.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(d),y.subVectors(f,v),y.reflect(h).negate(),y.add(f),T.position.copy(g),T.up.set(0,1,0),T.up.applyMatrix4(p),T.up.reflect(h),T.lookAt(y),T.far=P.far,T.updateMatrixWorld(),T.projectionMatrix.copy(P.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(T.projectionMatrix),S.multiply(T.matrixWorldInverse),S.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(T.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let E=T.projectionMatrix;T.isOrthographicCamera?(M.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],M.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],M.z=-P.far,M.w=1):(M.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],M.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],M.z=-1,M.w=(1+E.elements[10])/E.elements[14]),m.multiplyScalar(2/m.dot(M)),E.elements[2]=m.x,E.elements[6]=m.y,T.isOrthographicCamera?(E.elements[10]=m.z-a,E.elements[14]=m.w-1):(E.elements[10]=m.z+1-a,E.elements[14]=m.w),n.visible=!1;let U=x.getRenderTarget(),N=x.xr.enabled,B=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(b),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(_,T),x.xr.enabled=N,x.shadowMap.autoUpdate=B,x.setRenderTarget(U);let I=P.viewport;I!==void 0&&x.state.viewport(I),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let _=this._reflectionCameras.get(x);return _===void 0&&(_=x.clone(),this._reflectionCameras.set(x,_)),_}}};Bo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function o_(i){let e=i.layout,t=e.MIRROR;if(!t)return null;let n=e.WALLS.find(x=>x.id===t.wall),s=e.ROOMS[t.room],r=new Qe;r.name=t.name;let o=t.facing[0],a=o>0?n.x1:n.x0,l=Math.min(a,a+o*t.depth),c=Math.max(a,a+o*t.depth),u=i.materials.get("mirrorFrame"),h={r:.004,name:"\uAC70\uC6B8 \uD2C0"};Xe(r,l,c,t.bottom+.001,t.top-.001,t.a0+.001,t.a1-.001,u,{name:"\uAC70\uC6B8 \uD2C0"});let f=Math.min(a,a+o*(t.depth+.007)),d=Math.max(a,a+o*(t.depth+.007));Xe(r,f,d,t.bottom,t.bottom+t.frame,t.a0,t.a1,u,h),Xe(r,f,d,t.top-t.frame,t.top,t.a0,t.a1,u,h),Xe(r,f,d,t.bottom+t.frame,t.top-t.frame,t.a0,t.a0+t.frame,u,h),Xe(r,f,d,t.bottom+t.frame,t.top-t.frame,t.a1-t.frame,t.a1,u,h);let p=i.quality.tier,v=p==="high"?1:p==="mid"?.75:.5,m=t.a1-t.a0-2*t.frame,g=t.top-t.bottom-2*t.frame,y=new Bo(new Sn(m,g),{textureWidth:Math.round(720*v),textureHeight:Math.round(720*v*g/m),color:new Le().setRGB(.45,.465,.46),clipBias:.002,multisample:0});y.name="\uAC70\uC6B8 \uC720\uB9AC",y.rotation.y=o*Math.PI/2,y.position.set(a+o*(t.depth+.001),(t.bottom+t.top)/2,(t.a0+t.a1)/2),y.userData.noAO=!0,y.userData.skipGI=!0,r.add(y);let M=y.getReflectionCamera(i.camera);M.layers.enable(e.CHARACTER.layer),M.layers.enable(e.CHARACTER.headLayer);let S=e.DOORS.filter(x=>!e.WALLS.find(_=>_.id===x.wall).exterior),b=()=>{let x=i.camera.position;return x.x>=s.x0-.2&&x.x<=s.x1+.2&&x.z>=s.z0-.2&&x.z<=s.z1+.2?!0:S.some(_=>(i.state.get(`door.${_.id}.t`)??1)>.02)},w=y.onBeforeRender;return y.onBeforeRender=function(x,_,P){i.metering||_.overrideMaterial||P!==i.camera||!b()||w.call(this,x,_,P)},{object3d:r}}var Uu={};mn(Uu,{create:()=>p_});function a_(i,e,t,n,s){let r=(i-n[0])/s[0],o=(e-n[1])/s[1],a=(t-n[2])/s[2],l=Math.sqrt(r*r+o*o+a*a),c=r/s[0],u=o/s[1],h=a/s[2],f=Math.sqrt(c*c+u*u+h*h);return f<1e-9?-Math.min(s[0],s[1],s[2]):l*(l-1)/f}function l_(i,e,t,n,s,r,o){let a=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],u=a*a+l*l+c*c,h=r-o,f=u-h*h,d=1/u,p=i-n[0],v=e-n[1],m=t-n[2],g=p*a+v*l+m*c,y=g-u,M=p*u-a*g,S=v*u-l*g,b=m*u-c*g,w=M*M+S*S+b*b,x=g*g*u,_=y*y*u,P=Math.sign(h)*h*h*w;return Math.sign(y)*f*_>P?Math.sqrt(w+_)*d-o:Math.sign(g)*f*x<P?Math.sqrt(w+x)*d-r:(Math.sqrt(w*f*d)+g*h)*d-r}function V0(i,e,t){if(t<=1e-6)return Math.min(i,e);let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25}var Tu=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},H0=1;function Wt(i,e,t,n){let s=Math.max(e[0],e[1],e[2])*.1+n+.03;return{f:(r,o,a)=>a_(r,o,a,i,e),box:[i[0]-e[0]-s,i[1]-e[1]-s,i[2]-e[2]-s,i[0]+e[0]+s,i[1]+e[1]+s,i[2]+e[2]+s],k:n,bone:t}}function bi(i,e,t,n,s,r){let o=Math.max(t,n)+r+.03;return{f:(a,l,c)=>l_(a,l,c,i,e,t,n),box:[Math.min(i[0],e[0])-o,Math.min(i[1],e[1])-o,Math.min(i[2],e[2])-o,Math.max(i[0],e[0])+o,Math.max(i[1],e[1])+o,Math.max(i[2],e[2])+o],k:r,bone:s}}var W0=(i,e,t,n)=>e>i.box[0]&&t>i.box[1]&&n>i.box[2]&&e<i.box[3]&&t<i.box[4]&&n<i.box[5];function uc(i,e,t,n){let s=H0;for(let r of i)W0(r,e,t,n)&&(s=V0(s,r.f(e,t,n),r.k));return s}function Au(i,e,t,n){let s=Math.ceil((t[0]-e[0])/n)+1,r=Math.ceil((t[1]-e[1])/n)+1,o=Math.ceil((t[2]-e[2])/n)+1,a=[s,r,o],l=new Float32Array(s*r*o);for(let M=0,S=0;M<o;M++)for(let b=0;b<r;b++)for(let w=0;w<s;w++,S++)l[S]=i(e[0]+w*n,e[1]+b*n,e[2]+M*n);let c=(M,S,b)=>l[M+s*(S+r*b)],u=s-1,h=r-1,f=new Int32Array(u*h*(o-1)).fill(-1),d=[],p=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],v=new Float32Array(8);for(let M=0;M<o-1;M++)for(let S=0;S<r-1;S++)for(let b=0;b<s-1;b++){let w=0;for(let C=0;C<8;C++)v[C]=c(b+(C&1),S+(C>>1&1),M+(C>>2&1)),v[C]<0&&w++;if(w===0||w===8)continue;let x=0,_=0,P=0,T=0;for(let[C,E]of p){let U=v[C],N=v[E];if(U<0==N<0)continue;let B=U/(U-N);x+=(C&1)+((E&1)-(C&1))*B,_+=(C>>1&1)+((E>>1&1)-(C>>1&1))*B,P+=(C>>2&1)+((E>>2&1)-(C>>2&1))*B,T++}f[b+u*(S+h*M)]=d.length/3,d.push(e[0]+(b+x/T)*n,e[1]+(S+_/T)*n,e[2]+(M+P/T)*n)}let m=[],g=M=>f[M[0]+u*(M[1]+h*M[2])],y=[0,0,0];for(let M=0;M<3;M++){let S=(M+1)%3,b=(M+2)%3;for(let w=0;w<o;w++)for(let x=0;x<r;x++)for(let _=0;_<s;_++){if(y[0]=_,y[1]=x,y[2]=w,y[M]>=a[M]-1||y[S]<1||y[b]<1||y[S]>a[S]-2||y[b]>a[b]-2)continue;let P=c(_,x,w),T=[_,x,w];T[M]++;let C=c(T[0],T[1],T[2]);if(P<0==C<0)continue;let E=[...y];E[S]--,E[b]--;let U=[...y];U[b]--;let N=[...y];N[S]--;let B=g(E),I=g(U),k=g(y),j=g(N);B<0||I<0||k<0||j<0||(P<0?m.push(B,I,k,B,k,j):m.push(B,k,I,B,j,k))}}return{pos:d,tris:m}}function Eu(i,e,t){let n=new Float32Array(e.length),s=[[1,-1,-1],[-1,-1,1],[-1,1,-1],[1,1,1]];for(let r=0;r<e.length;r+=3){let o=0,a=0,l=0;for(let[u,h,f]of s){let d=i(e[r]+u*t,e[r+1]+h*t,e[r+2]+f*t);o+=u*d,a+=h*d,l+=f*d}let c=Math.hypot(o,a,l)||1;n[r]=o/c,n[r+1]=a/c,n[r+2]=l/c}return n}function X0({look:i,k:e,at:t,index:n,parent:s}){let r=i.build,o=r.limbs,a=(O,z,Y)=>[O*e,z*e,Y*e],l=O=>{let z=t(O);return[z.x,z.y,z.z]},c=(O,z)=>[O[0]+z[0],O[1]+z[1],O[2]+z[2]],u=(O,z,Y)=>[O[0]+(z[0]-O[0])*Y,O[1]+(z[1]-O[1])*Y,O[2]+(z[2]-O[2])*Y],h=O=>O*e,f=[Wt(a(0,.905,.024),[h(.142*r.hips),h(.105),h(.084)],"hips",h(.05)),Wt(a(0,1.06,.014),[h(.133*r.waist),h(.13),h(.072*r.waist)],"spine",h(.07)),Wt(a(0,1.245,.016),[h(.142*r.chest),h(.165),h(.09*r.chest)],"chest",h(.06)),bi(a(0,1.42,.016),a(0,1.565,.01),h(.057),h(.048),"neck",h(.05)),Wt(a(0,1.315,-.004),[h(.13*r.chest),h(.075),h(.062)],"chest",h(.05))];for(let O of[1,-1])f.push(Wt(a(O*.064*r.hips,.872,.048),[h(.076*r.hips),h(.092),h(.07)],"hips",h(.05)),bi(a(O*.035,1.47,.022),a(O*.158*r.shoulders,1.418,.014),h(.036),h(.04),O>0?"clavicleR":"clavicleL",h(.05)));let d=(O,z)=>{let Y=l(`upperArm${O}`),te=l(`foreArm${O}`),J=l(`hand${O}`),ee=`upperArm${O}`,fe=`foreArm${O}`;return[Wt(c(Y,a(z*.012,-.03,.004)),[h(.05*o),h(.075),h(.054*o)],ee,h(.03)),bi(c(Y,a(0,-.015,0)),te,h(.045*o),h(.034*o),ee,h(.02)),Wt(c(u(Y,te,.52),a(0,0,-.012)),[h(.036*o),h(.08),h(.034*o)],ee,h(.03)),Wt(c(u(Y,te,.45),a(0,0,.016)),[h(.036*o),h(.085),h(.034*o)],ee,h(.03)),Wt(c(te,a(0,0,.006)),[h(.033*o),h(.036),h(.034*o)],fe,h(.02)),bi(te,J,h(.035*o),h(.023*o),fe,h(.02)),Wt(c(u(te,J,.25),a(0,0,-.002)),[h(.039*o),h(.07),h(.034*o)],fe,h(.03))]},p=(O,z)=>{let Y=l(`thigh${O}`),te=l(`shin${O}`),J=l(`foot${O}`),ee=`thigh${O}`,fe=`shin${O}`,G=`foot${O}`,W=J[0];return[bi(c(Y,a(0,0,.006)),c(te,a(0,.03,0)),h(.08*o),h(.055*o),ee,h(.03)),Wt(c(u(Y,te,.8),a(-z*.02,0,-.012)),[h(.04*o),h(.075),h(.042*o)],ee,h(.04)),Wt(c(u(Y,te,.45),a(z*.006,0,-.022)),[h(.068*o),h(.16),h(.058*o)],ee,h(.04)),Wt(c(u(Y,te,.38),a(-z*.004,0,.03)),[h(.064*o),h(.15),h(.054*o)],ee,h(.04)),Wt(c(te,a(0,.004,-.012)),[h(.04*o),h(.056),h(.044*o)],fe,h(.035)),bi(te,c(J,a(0,.01,0)),h(.048*o),h(.03*o),fe,h(.03)),Wt(c(u(te,J,.28),a(0,0,.026)),[h(.048*o),h(.1),h(.046*o)],fe,h(.03)),Wt(c(J,a(0,-.004,.004)),[h(.032*o),h(.032),h(.034)],G,h(.02)),Wt([W,h(.036),J[2]+h(.032)],[h(.032),h(.038),h(.034)],G,h(.025)),Wt([W+z*h(.002),h(.03),J[2]-h(.045)],[h(.042),h(.032),h(.1)],G,h(.03)),Wt([W+z*h(.004),h(.019),J[2]-h(.148)],[h(.044),h(.02),h(.048)],G,h(.02))]},v=[{prims:d("R",1),kind:"arm"},{prims:d("L",-1),kind:"arm"},{prims:p("R",1),kind:"leg"},{prims:p("L",-1),kind:"leg"}],m=[...f,...v.flatMap(O=>O.prims)],g=O=>h(.05)*Tu(1.28*e,1.36*e,O),y=O=>h(.05)*Tu(.72*e,.84*e,O),M=(O,z,Y)=>{let te=uc(f,O,z,Y);for(let J of v){let ee=uc(J.prims,O,z,Y);ee>=H0||(te=V0(te,ee,J.kind==="arm"?g(z):y(z)))}return Math.max(te,-z)},S=.0095*e,b=[1/0,-.02*e,1/0],w=[-1/0,1.66*e,-1/0];for(let O of m)for(let z of[0,2])b[z]=Math.min(b[z],O.box[z]),w[z]=Math.max(w[z],O.box[z+3]);let x=Au(M,b,w,S),_={pos:x.pos,nrm:Array.from(Eu(M,x.pos,S*.5)),idx:x.tris,si:[],sw:[]},P=(O,z)=>{let Y=[O],te=O;for(let J=0;J<z&&s(te);J++)te=s(te),Y.push(te);return Y},T=(O,z)=>z===O||P(z,2).includes(O)||P(O,2).includes(z),C=.016*e,E=(O,z,Y,te)=>{let J=null,ee=1/0,fe=[];for(let ne of O){if(!W0(ne,z,Y,te))continue;let Q=ne.f(z,Y,te);fe.push([ne,Q]),Q<ee&&(ee=Q,J=ne)}let G={};for(let[ne,Q]of fe){if(!T(J.bone,ne.bone))continue;let K=Math.exp(-(Q-ee)/C);K<.001||(G[ne.bone]=(G[ne.bone]||0)+K)}let W=Object.entries(G).sort((ne,Q)=>Q[1]-ne[1]).slice(0,4),V=W.reduce((ne,[,Q])=>ne+Q,0);return W.map(([ne,Q])=>[n[ne],Q/V])},U=(O,z)=>{for(let Y=0;Y<4;Y++)O.si.push(z[Y]?z[Y][0]:0),O.sw.push(z[Y]?z[Y][1]:0)};for(let O=0;O<_.pos.length;O+=3)U(_,E(m,_.pos[O],_.pos[O+1],_.pos[O+2]));for(let[O,z]of[["R",1],["L",-1]]){let Y=t(`foreArm${O}`),te=t(`hand${O}`),J=new L().subVectors(te,Y).normalize(),ee=new L(J.y*z,-J.x*z,0).normalize(),fe=xe=>te.clone().addScaledVector(J,xe*e),G=xe=>[xe.x,xe.y,xe.z],W=[bi(G(fe(-.04)),G(fe(.015)),h(.024*o),h(.022*o),`hand${O}`,h(.012)),Wt(G(fe(.052)),[h(.0165*o),h(.046),h(.041*o)],`hand${O}`,h(.014))],V=new L().crossVectors(J,ee).normalize(),ne=(xe,be,Ge,ce,Se,Te)=>{let Ie=xe.clone(),Z=be.clone().normalize(),Ze=[1,.94,.86,.78];Ge.forEach((De,pe)=>{Z.applyAxisAngle(Te,Se[pe]);let re=Ie.clone().addScaledVector(Z,De*e*(i.proportions?.fingers||1));W.push(bi(G(Ie),G(re),ce*o*Ze[pe]*e,ce*o*Ze[pe+1]*e,`hand${O}`,h(.006))),Ie=re})};for(let[xe,be,Ge,ce]of[[-.026,[.044,.025,.019],.0088,1],[-.0088,[.047,.028,.02],.0092,1.08],[.0088,[.044,.026,.019],.0087,1.15],[.026,[.035,.021,.017],.0077,1.25]]){let Se=fe(.078).add(new L(0,0,xe*e*o)).addScaledVector(ee,.002*e);ne(Se,J.clone().add(new L(0,0,xe*1.2)),be,Ge,[.14*ce,.34*ce,.24*ce],V)}{let xe=fe(.018).add(new L(0,0,-.022*e)).addScaledVector(ee,.006*e),be=J.clone().multiplyScalar(.85).add(new L(0,0,-.38)).addScaledVector(ee,.12);ne(xe,be,[.034,.028,.023],.0118,[.04,.12,.1],new L().crossVectors(be,ee).normalize())}let Q=(xe,be,Ge)=>uc(W,xe,be,Ge),K=[1/0,1/0,1/0],me=[-1/0,-1/0,-1/0];for(let xe of W)for(let be=0;be<3;be++)K[be]=Math.min(K[be],xe.box[be]),me[be]=Math.max(me[be],xe.box[be+3]);let he=.0034*e,q=Au(Q,K,me,he),se=Eu(Q,q.pos,he*.5),ge=_.pos.length/3;for(let xe=0;xe<q.pos.length;xe+=3){_.pos.push(q.pos[xe],q.pos[xe+1],q.pos[xe+2]),_.nrm.push(se[xe],se[xe+1],se[xe+2]);let be=(q.pos[xe]-te.x)*J.x+(q.pos[xe+1]-te.y)*J.y+(q.pos[xe+2]-te.z)*J.z,Ge=Tu(-.02*e,.015*e,be);U(_,Ge>.999?[[n[`hand${O}`],1]]:[[n[`hand${O}`],Ge],[n[`foreArm${O}`],1-Ge]])}for(let xe of q.tris)_.idx.push(xe+ge)}let N=[Wt(a(0,1.642,.018),[h(.075),h(.088),h(.097)],"head",h(.06)),bi(a(0,1.628,-.004),a(0,1.536,-.033),h(.074),h(.032),"head",h(.05)),Wt(a(0,1.562,.014),[h(.058),h(.046),h(.058)],"head",h(.05)),bi(a(0,1.5,.012),a(0,1.6,.004),h(.05),h(.05),"head",h(.04))];if(i.ears!==!1)for(let O of[1,-1])N.push(Wt(a(O*.075,1.618,.014),[h(.011),h(.029),h(.019)],"head",h(.012)));let B=(O,z,Y)=>uc(N,O,z,Y),I=.005*e,k=Au(B,[-.105*e,1.47*e,-.125*e],[.105*e,1.75*e,.13*e],I),j={pos:k.pos,nrm:Array.from(Eu(B,k.pos,I*.5)),idx:k.tris};return{body:_,head:j}}function Ru(i,e,t){let n=new Rt;n.setAttribute("position",new ot(i.pos,3)),n.setAttribute("normal",new ot(i.nrm,3));let s=i.pos.length/3,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=e.r,r[o*3+1]=e.g,r[o*3+2]=e.b;return n.setAttribute("color",new ot(r,3)),t&&(n.setAttribute("skinIndex",new ki(i.si,4)),n.setAttribute("skinWeight",new ot(i.sw,4))),n.setIndex(s>65535?new Ss(i.idx,1):i.idx),n}var Cr={model:"tube",height:1.73,build:{shoulders:1,chest:1,waist:1,hips:1,limbs:1},skin:"#d9b294",top:{color:"#5b6f86",sleeves:"short",style:"tee",shirt:"#f1f0ec",tie:"#101012"},bottom:{color:"#3a3d44"},shoes:"#d8d8d4",soles:"#f4f3ef",hair:{style:"short",color:"#2a221d"},ears:!0,proportions:{arms:1,fingers:1}},c_=16;function h_(i,e,t){let n=.178*e.shoulders,s=.09*e.hips,r=1.405-.3*t.arms,o=r-.243*t.arms,a=[["root",null,[0,0,0]],["hips","root",[0,.95,0]],["spine","hips",[0,1.06,0]],["chest","spine",[0,1.24,0]],["neck","chest",[0,1.46,0]],["head","neck",[0,1.555,.004]]];for(let[l,c]of[[1,"R"],[-1,"L"]])a.push([`clavicle${c}`,"chest",[l*.03,1.42,0]],[`upperArm${c}`,`clavicle${c}`,[l*n,1.405,0]],[`foreArm${c}`,`upperArm${c}`,[l*(n+.03*t.arms),r,.012]],[`hand${c}`,`foreArm${c}`,[l*(n+.05*t.arms),o,.004]],[`thigh${c}`,"hips",[l*s,.9,0]],[`shin${c}`,`thigh${c}`,[l*(s+.005),.49,0]],[`foot${c}`,`shin${c}`,[l*(s+.01),.08,.005]]);return a.map(([l,c,u])=>({name:l,parent:c,p:new L(u[0]*i,u[1]*i,u[2]*i)}))}function Cu(){return{pos:[],col:[],idx:[],si:[],sw:[]}}function Hi(i,e,t,n=null,s={}){let r=s.sides||c_,o=i.pos.length/3,a=new L,l=new L,c=new L,u=new L;e.forEach((f,d)=>{let p=e[Math.max(0,d-1)].p,v=e[Math.min(e.length-1,d+1)].p;a.subVectors(v,p).normalize(),l.crossVectors(t,a).normalize(),c.crossVectors(a,l).normalize();for(let m=0;m<r;m++){let g=m/r*Math.PI*2,y=f.fold?f.fold(g):1;u.copy(f.p).addScaledVector(l,f.rx*y*Math.cos(g)).addScaledVector(c,f.rz*y*Math.sin(g)-(f.cz||0)),s.warp&&s.warp(u,g),i.pos.push(u.x,u.y,u.z);let M=n?n(f,m,u):f.color,S=y===1?1:Math.min(1.07,Math.max(.74,1+(y-1)*3));i.col.push(M.r*S,M.g*S,M.b*S),pc(i,f.w)}});let h=u_(i,o,r)?0:1;for(let f=0;f<e.length-1;f++)for(let d=0;d<r;d++){let p=o+f*r+d,v=o+f*r+(d+1)%r,m=p+r,g=v+r;h?i.idx.push(p,m,v,v,m,g):i.idx.push(p,v,m,v,g,m)}for(let[f,d]of[[0,-1],[e.length-1,1]]){let p=e[f],v=i.pos.length/3,m=e[Math.max(0,Math.min(e.length-1,f-d))].p;u.subVectors(p.p,m).normalize().multiplyScalar(Math.min(p.rx,p.rz)*(f===0&&s.startCap!=null?s.startCap:.5)).add(p.p),i.pos.push(u.x,u.y,u.z);let g=p.color;i.col.push(g.r,g.g,g.b),pc(i,p.w);for(let y=0;y<r;y++){let M=o+f*r+y,S=o+f*r+(y+1)%r;d>0!=!!h?i.idx.push(M,S,v):i.idx.push(S,M,v)}}}function u_(i,e,t){let n=c=>new L(i.pos[c*3],i.pos[c*3+1],i.pos[c*3+2]),s=n(e),r=n(e+1),o=n(e+t),a=new L().subVectors(r,s).cross(new L().subVectors(o,s)),l=new L;for(let c=0;c<t;c++)l.add(n(e+c));return l.divideScalar(t),a.dot(new L().subVectors(s,l))>0}function Pu(i,e,t,n=null,s=!0){let r=i.pos.length/3,o=e[0].pts.length;for(let d of e)d.pts.forEach((p,v)=>{i.pos.push(p.x,p.y,p.z);let m=d.cols[v];i.col.push(m.r,m.g,m.b),pc(i,d.w)});let a=d=>new L(i.pos[d*3],i.pos[d*3+1],i.pos[d*3+2]),l=a(r),c=a(r+1),u=a(r+o),f=new L().subVectors(c,l).cross(new L().subVectors(u,l)).dot(new L().subVectors(l,t))<0;for(let d=0;d<e.length-1;d++)for(let p=0;p<(s?o:o-1);p++){let v=r+d*o+p,m=r+d*o+(p+1)%o,g=v+o,y=m+o;f?i.idx.push(v,g,m,m,g,y):i.idx.push(v,m,g,m,y,g)}if(n){let d=i.pos.length/3;i.pos.push(n.p.x,n.p.y,n.p.z),i.col.push(n.col.r,n.col.g,n.col.b),pc(i,e[0].w);for(let p=0;p<o;p++){let v=r+p,m=r+(p+1)%o;f?i.idx.push(v,m,d):i.idx.push(m,v,d)}}}function pc(i,e){let t=(e||[[0,1]]).slice(0,4),n=t.reduce((s,[,r])=>s+r,0)||1;for(let s=0;s<4;s++)i.si.push(t[s]?t[s][0]:0),i.sw.push(t[s]?t[s][1]/n:0)}function Iu(i,e){let t=new Rt;return t.setAttribute("position",new ot(i.pos,3)),t.setAttribute("color",new ot(i.col,3)),e&&(t.setAttribute("skinIndex",new ki(i.si,4)),t.setAttribute("skinWeight",new ot(i.sw,4))),t.setIndex(i.idx),t.computeVertexNormals(),t}var wn=(i,e,t)=>i+(e-i)*t,Lu=i=>Math.min(1,Math.max(0,i)),wi=(i,e,t)=>{let n=Lu((t-i)/(e-i));return n*n*(3-2*n)},dc=(i,e)=>Math.exp(-(i*i)/(e*e)),fc=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e));function q0(i={}){let e={...Cr,...i,build:{...Cr.build,...i.build||{}},top:{...Cr.top,...i.top||{}},bottom:{...Cr.bottom,...i.bottom||{}},hair:{...Cr.hair,...i.hair||{}},proportions:{...Cr.proportions,...i.proportions||{}}},t=e.top.style==="suit",n=e.height/1.73,s=e.build,r=new Le(e.skin),o=new Le(e.top.color),a=new Le(e.bottom.color),l=new Le(e.shoes),c=new Le(e.hair.color),u=new Le(e.top.shirt),h=new Le(e.top.tie),f=e.proportions,d=h_(n,s,f),p={},v=[],m={};for(let G of d){let W=new dr;if(W.name=G.name,m[G.name]=v.length,v.push(W),p[G.name]=W,G.parent){let V=d.find(ne=>ne.name===G.parent);W.position.subVectors(G.p,V.p),p[G.parent].add(W)}else W.position.copy(G.p)}let g=G=>d.find(W=>W.name===G).p,y=(...G)=>G.map(([W,V])=>[m[W],V]),M=(G,W,V)=>new L(G*n,W*n,V*n),S=(G,W,V,ne,Q,K=0)=>({p:G,rx:W*n,rz:V*n,cz:K*n,w:ne,color:Q});if(e.model==="mannequin"){let G=xe=>d.find(be=>be.name===xe)?.parent||null;p.upperArmR.rotation.z+=.16,p.upperArmL.rotation.z-=.16,v[0].updateMatrixWorld(!0);let ne=X0({look:e,k:n,at:xe=>p[xe].getWorldPosition(new L),index:m,parent:G}),Q=new Fn({vertexColors:!0,roughness:.5,metalness:0});Q.name="\uB9C8\uB124\uD0B9";let K=new ur(Ru(ne.body,r,!0),Q);K.name="\uBAB8",K.frustumCulled=!1,K.add(v[0]),K.updateMatrixWorld(!0),K.bind(new fr(v)),p.upperArmR.rotation.z-=.16,p.upperArmL.rotation.z+=.16,K.updateMatrixWorld(!0);let me=g("head"),he=Ru(ne.head,r,!1);he.translate(-me.x,-me.y,-me.z);let q=Q.clone();q.name="\uB9C8\uB124\uD0B9 \uBA38\uB9AC";let se=new qe(he,q);se.name="\uBA38\uB9AC",p.head.add(se);let ge=new Qe;return ge.name="\uC0AC\uB78C",ge.add(K),{root:ge,bones:p,meshes:[K,se],look:e,eye:M(0,1.612,-.07).sub(me),ankle:g("footR").y}}let b=Cu(),w=new L(0,0,-1),x=[[.795,.02,.02,.012,y(["hips",1]),"hips",!1],[.81,.065,.062,.006,y(["hips",1]),"hips",!1],[.835,.12,.08,.008,y(["hips",1]),"hips",!1],[.87,.16,.095,.014,y(["hips",1]),"hips",!1],[.92,.17,.106,.016,y(["hips",1]),"hips",!1],[.965,.167,.106,.01,y(["hips",.8],["spine",.2]),"hips",!1],[.995,.162,.102,.006,y(["hips",.7],["spine",.3]),"hips",!1],[.997,.169,.108,.006,y(["hips",.7],["spine",.3]),"hips",!0],[1.02,.164,.104,.004,y(["hips",.5],["spine",.5]),"waist",!0],[1.07,.149,.097,0,y(["spine",1]),"waist",!0],[1.13,.152,.1,-.002,y(["spine",1]),"waist",!0],[1.2,.163,.108,-.006,y(["spine",.5],["chest",.5]),"chest",!0],[1.27,.173,.115,-.01,y(["chest",1]),"chest",!0],[1.33,.177,.112,-.008,y(["chest",1]),"shoulders",!0],[1.38,.18,.102,-.002,y(["chest",1]),"shoulders",!0],[1.41,.172,.09,.004,y(["chest",1]),"shoulders",!0],[1.435,.145,.077,.008,y(["chest",1]),"shoulders",!0],[1.455,.108,.068,.008,y(["chest",.7],["neck",.3]),"shoulders",!0],[1.468,.08,.063,.006,y(["chest",.5],["neck",.5]),"shoulders",!0],[1.478,.064,.06,.006,y(["chest",.4],["neck",.6]),"shoulders",!0]].map(([G,W,V,ne,Q,K,me])=>S(M(0,G,0),W*s[K],V*(K==="shoulders"?1:s[K]),Q,me?o:a,ne)),_=(G,W,V)=>V*(dc(fc(G,W),.2)+dc(fc(G,Math.PI-W),.2)),P={.997:G=>1+.03*Math.sin(5*G+.7),1.02:G=>1+.018*Math.sin(5*G+.7),1.07:G=>1+.006*Math.sin(5*G+.7)-_(G,1,.024),1.13:G=>1-_(G,.72,.022),1.2:G=>1-_(G,.42,.016)};t||x.forEach(G=>{let W=P[+(G.p.y/n).toFixed(3)];W&&(G.fold=W)});let T=(G,W)=>{G.y+=.012*n*wi(1.38*n,1.468*n,G.y)*Math.max(0,-Math.sin(W))},C=32;Hi(b,x,w,t?(G,W,V)=>V.y>1.44*n&&Math.sin(W/C*Math.PI*2)>.3?u:G.color:null,{sides:C,warp:T}),Hi(b,[S(M(0,1.44,.004),.066,.063,y(["chest",.6],["neck",.4]),r),S(M(0,1.49,.008),.058,.058,y(["neck",1]),r),S(M(0,1.535,.014),.055,.056,y(["neck",.5],["head",.5]),r),S(M(0,1.57,.018),.05,.05,y(["head",1]),r)],w);let U=(G,W,V)=>{let ne=1;for(;ne<x.length-1&&x[ne].p.y<G;)ne++;let Q=x[ne-1],K=x[ne],me=Lu((G-Q.p.y)/(K.p.y-Q.p.y)),he=wn(Q.rx,K.rx,me),q=wn(Q.rz,K.rz,me),se=wn(Q.cz,K.cz,me),ge=Math.cos(W),xe=Math.sin(W),be=ge/he,Ge=-xe/q,ce=Math.hypot(be,Ge),Se=new L(he*ge+V*be/ce,G,se-q*xe+V*Ge/ce);return T(Se,W),Se};{let G=t?u:o.clone().multiplyScalar(.86),W=Q=>(1.462-.022*Math.sin(Q)+.01*Math.cos(Q)**2)*n,ne=(t?[[-.012,-.002,u],[-.006,.004,u],[.012,.004,u],[.018,-.004,u]]:[[-.012,-.002,o],[-.006,.0035,G],[.002,.0035,G],[.006,-.004,G]]).map(([Q,K,me])=>{let he=[],q=[];for(let se=0;se<C;se++){let ge=se/C*Math.PI*2;he.push(U(W(ge)+Q*n,ge,K*n)),q.push(me)}return{pts:he,cols:q,w:y(["chest",.7],["neck",.3])}});Pu(b,ne,M(0,1.455,0))}if(t){let G=V=>x.reduce((ne,Q)=>Math.abs(Q.p.y-V)<Math.abs(ne.p.y-V)?Q:ne).w,W=(V,ne,Q,K,me)=>{let he=[];for(let q=0;q<=22;q++){let se=wn(V,ne,q/22)*n,ge=1;for(;ge<x.length-1&&x[ge].p.y<se;)ge++;let xe=wn(x[ge-1].rx,x[ge].rx,Lu((se-x[ge-1].p.y)/(x[ge].p.y-x[ge-1].p.y))),be=Math.min(1.2,Q(se/n)*n/xe),Ge=[],ce=[];for(let Se=0;Se<=8;Se++){let Te=Math.PI/2+wn(-be,be,Se/8);Ge.push(U(se,Te,K(se/n)*n)),ce.push(me(se/n))}he.push({pts:Ge,cols:ce,w:G(se)})}Pu(b,he,M(0,1.3,0),null,!1)};W(1.13,1.47,V=>.072*wi(1.13,1.44,V)**.8,()=>.0015,()=>u),W(1.12,1.445,V=>V>1.42?.012:wn(.02,.011,wi(1.2,1.42,V))*wi(1.12,1.17,V),V=>V>1.42?.0075:.004,V=>V>1.42?h.clone().multiplyScalar(1.4):h)}for(let[G,W]of[[1,"R"],[-1,"L"]]){let V=g(`upperArm${W}`),ne=g(`foreArm${W}`),Q=g(`hand${W}`),K=s.limbs,me=A=>A<=1?V.clone().lerp(ne,Math.max(0,A)):ne.clone().lerp(Q,A-1),he=[[-.04,.042,.047,y([`upperArm${W}`,.6],[`clavicle${W}`,.4])],[.08,.05,.051,y([`upperArm${W}`,.9],[`clavicle${W}`,.1])],[.17,.052,.052,y([`upperArm${W}`,1])],[.3,.05,.05,y([`upperArm${W}`,1])],[.55,.046,.047,y([`upperArm${W}`,1])],[.8,.041,.042,y([`upperArm${W}`,1])],[.95,.038,.039,y([`upperArm${W}`,.7],[`foreArm${W}`,.3])],[1,.037,.038,y([`upperArm${W}`,.5],[`foreArm${W}`,.5])],[1.12,.041,.04,y([`foreArm${W}`,.8],[`upperArm${W}`,.2])],[1.3,.042,.038,y([`foreArm${W}`,1])],[1.6,.036,.03,y([`foreArm${W}`,1])],[1.85,.03,.024,y([`foreArm${W}`,1])],[2,.027,.021,y([`foreArm${W}`,.5],[`hand${W}`,.5])]],q=e.top.sleeves==="long"?1.88:.42,se=(A,$)=>{for(let Me=1;Me<he.length;Me++)if(A<=he[Me][0]){let de=he[Me-1],we=he[Me];return wn(de[$+1],we[$+1],(A-de[0])/(we[0]-de[0]))}return he[he.length-1][$+1]},ge=A=>he.reduce(($,Me)=>Math.abs(Me[0]-A)<Math.abs($[0]-A)?Me:$)[3],xe=[],be=!1;for(let[A,$,Me,de]of he){if(A>q&&!be){let ie=S(me(q),se(q,0)*1.1*K,se(q,1)*1.1*K,ge(q),o);t||(ie.fold=ve=>1+.03*Math.sin(4*ve+.5)),xe.push(ie),t&&(xe.push(S(me(q+.006),se(q,0)*.99*K,se(q,1)*.99*K,ge(q),u)),xe.push(S(me(q+.03),se(q,0)*.97*K,se(q,1)*.97*K,ge(q),u)),q+=.032),xe.push(S(me(q+.008),se(q,0)*.97*K,se(q,1)*.97*K,ge(q),r)),be=!0}let we=A<0?V.clone().add(M(-G*.012,.004,0)):me(A),Ce=A<q&&A>0?1.03:1,F=S(we,$*K*Ce,Me*K*Ce,de,A<q?o:r);!t&&A>0&&A<q&&(F.fold=ie=>1+.035*Math.sin(3*ie+A*9)*(.5+.5*Math.cos(ie))),xe.push(F)}Hi(b,xe,w,null,{startCap:.2});let Ge=new L().subVectors(Q,ne).normalize(),ce=new L(-G,0,0),Se=A=>Q.clone().addScaledVector(Ge,A*n),Te=y([`hand${W}`,1]);Hi(b,[S(Se(-.01),.027*K,.02*K,y([`hand${W}`,.6],[`foreArm${W}`,.4]),r),S(Se(.025),.037*K,.022*K,Te,r),S(Se(.06),.042*K,.021*K,Te,r),S(Se(.088),.043*K,.017*K,Te,r),S(Se(.098).addScaledVector(ce,.002*n),.039*K,.013*K,Te,r)],ce);let Ie=new L().crossVectors(Ge,ce).normalize(),Z=(A,$,Me,de,we,Ce)=>{let F=A.clone(),ie=$.clone().normalize(),ve=[F.clone()];Me.forEach((_e,ye)=>{ie.applyAxisAngle(Ce,we[ye]),F=F.clone().addScaledVector(ie,_e*n*f.fingers),ve.push(F)});let X=[1.06,1,.92,.8];Hi(b,ve.map((_e,ye)=>S(_e,de*K*X[ye],de*K*X[ye]*.88,Te,r)),ce)};for(let[A,$,Me,de]of[[-.025,[.042,.025,.019],.0092,1],[-.0085,[.045,.027,.02],.0096,1.08],[.0085,[.042,.025,.019],.009,1.15],[.025,[.033,.02,.017],.0079,1.25]]){let we=Se(.09).add(M(0,0,A*K)).addScaledVector(ce,.002*n),Ce=Ge.clone().add(new L(0,0,A*1.2));Z(we,Ce,$,Me,[.12*de,.3*de,.22*de],Ie)}{let A=Se(.022).add(M(0,0,-.022)).addScaledVector(ce,.007*n),$=Ge.clone().multiplyScalar(.85).add(new L(0,0,-.38)).addScaledVector(ce,.12),Me=new L().crossVectors($,ce).normalize();Z(A,$,[.032,.027,.022],.0122,[.04,.12,.1],Me)}let Ze=g(`thigh${W}`).x/n,De=g(`shin${W}`).x/n,pe=g(`foot${W}`).x/n,re=A=>A>.49?wn(De,Ze,(A-.49)/.41):wn(pe,De,(A-.08)/.41),Ne=[[1,.07,.075,0,y(["hips",.7],[`thigh${W}`,.3])],[.93,.09,.1,-.008,y(["hips",.35],[`thigh${W}`,.65])],[.85,.089,.097,-.006,y([`thigh${W}`,1])],[.74,.079,.082,0,y([`thigh${W}`,1])],[.62,.067,.07,0,y([`thigh${W}`,.9],[`shin${W}`,.1])],[.53,.059,.062,0,y([`thigh${W}`,.65],[`shin${W}`,.35])],[.49,.057,.06,-.002,y([`thigh${W}`,.5],[`shin${W}`,.5])],[.45,.056,.059,.004,y([`thigh${W}`,.3],[`shin${W}`,.7])],[.38,.059,.065,.012,y([`shin${W}`,1])],[.3,.055,.061,.01,y([`shin${W}`,1])],[.2,.047,.049,.004,y([`shin${W}`,1])],[.168,.048,.05,.002,y([`shin${W}`,1])],[.147,.049,.051,0,y([`shin${W}`,.95],[`foot${W}`,.05])],[.13,.047,.049,0,y([`shin${W}`,.85],[`foot${W}`,.15])],[.1,.046,.048,0,y([`shin${W}`,.6],[`foot${W}`,.4])]].map(([A,$,Me,de,we])=>{let Ce=A>.8?s.hips:1,F=S(M(re(A),A,0),$*K*Ce,Me*K,we,a,de),ie=ve=>dc(fc(ve,Math.PI*1.5),.7);return A>.44&&A<.54&&(F.fold=ve=>1-.04*ie(ve)*(.6+.4*Math.sin(5*ve+A*60))),A>.14&&A<.18&&(F.fold=ve=>1+.06*Math.sin(3*ve+A*90)),F});Hi(b,Ne,w);let Ae=pe,ze=[[.062,.045,.03,.035],[.045,.052,.046,.05],[0,.05,.053,.05],[-.06,.045,.054,.045],[-.12,.036,.051,.036],[-.175,.029,.045,.029],[-.215,.025,.033,.024],[-.235,.022,.016,.012]].map(([A,$,Me,de])=>S(M(Ae,$,A),Me*K,de,y([`foot${W}`,1]),l)),D=new Le(e.soles);Hi(b,ze,new L(0,1,0),(A,$,Me)=>Me.y<.014*n?D:l)}let N=new Fn({vertexColors:!0,roughness:.82,metalness:0});N.name="\uC0AC\uB78C \uBAB8";let B=Iu(b,!0),I=new ur(B,N);I.name="\uBAB8",I.frustumCulled=!1,I.add(v[0]),I.updateMatrixWorld(!0),I.bind(new fr(v));let k=g("head"),j=Cu(),O=(G,W,V,ne)=>S(M(0,G,0),W,V,null,r,ne),z=[O(1.508,.014,.01,-.07),O(1.515,.026,.018,-.07),O(1.528,.042,.038,-.047),O(1.545,.056,.062,-.022),O(1.565,.066,.083,-.008),O(1.59,.073,.096,-.004),O(1.615,.078,.101,-.002),O(1.65,.08,.103,0),O(1.69,.078,.1,.004),O(1.72,.068,.088,.008),O(1.742,.048,.062,.01),O(1.752,.016,.016,.01)];Hi(j,z,w);for(let G of e.ears?[1,-1]:[])Hi(j,[S(M(G*.072,1.6,.012),.004,.012,null,r),S(M(G*.08,1.625,.014),.008,.02,null,r),S(M(G*.079,1.652,.016),.006,.016,null,r)],new L(0,0,-1));let Y=Iu(j,!1);Y.translate(-k.x,-k.y,-k.z);let te=new Fn({vertexColors:!0,roughness:.7,metalness:0});te.name="\uC5BC\uAD74";let J=new qe(Y,te);J.name="\uBA38\uB9AC",p.head.add(J);let ee=[I,J];if(e.hair.style!=="none"){let G=Cu(),W=M(0,1.645,.004),V=De=>{if(De<z[0].p.y||De>z[z.length-1].p.y)return null;let pe=1;for(;z[pe].p.y<De;)pe++;let re=z[pe-1],Ne=z[pe],Ae=(De-re.p.y)/(Ne.p.y-re.p.y);return{rx:wn(re.rx,Ne.rx,Ae),rz:wn(re.rz,Ne.rz,Ae),zc:wn(re.cz,Ne.cz,Ae)}},ne=De=>{let pe=V(De.y);if(!pe)return!1;let re=De.x/pe.rx,Ne=(De.z-pe.zc)/pe.rz;return re*re+Ne*Ne<=1},Q=(De,pe)=>new L(Math.sin(De)*Math.sin(pe),Math.cos(De),-Math.sin(De)*Math.cos(pe)),K=(De,pe)=>{let re=Q(De,pe),Ne=0,Ae=.2*n;for(let ze=0;ze<22;ze++){let D=(Ne+Ae)/2;ne(W.clone().addScaledVector(re,D))?Ne=D:Ae=D}return W.clone().addScaledVector(re,Ne)},me=De=>Math.abs(fc(De,0)),he=22,q=De=>{let pe=me(De),re=[[0,1.664],[.55,1.655],[.95,1.642],[1.4,1.627],[1.85,1.61],[2.4,1.583],[Math.PI,1.565]],Ne=re[re.length-1][1];for(let A=1;A<re.length;A++)if(pe<=re[A][0]){let $=(pe-re[A-1][0])/(re[A][0]-re[A-1][0]);Ne=wn(re[A-1][1],re[A][1],$*$*(3-2*$));break}let Ae=De*he/(Math.PI*2),ze=Math.abs(Ae-Math.floor(Ae)-.5)*2,D=.006*Math.sin(De)*dc(pe,.9);return(Ne+D+(pe<1.1?.013:.006)*ze)*n},se=De=>{let pe=q(De),re=0,Ne=2.9;for(let Ae=0;Ae<20;Ae++){let ze=(re+Ne)/2;K(ze,De).y>pe?re=ze:Ne=ze}return re},ge=(De,pe)=>{let re=me(pe),Ne=wn(.016,.009,wi(.4,1.5,re))+.003*wi(1.8,3,re),Ae=wn(.026,Ne,wi(0,.7,De))*(1-.7*wi(.72,1,De)),ze=1+.14*Math.sin(3*pe+.6)*Math.sin(5*De+.4)+.08*Math.sin(7*pe+De*4);return Ae*ze*(1+.2*Math.sin(pe*he+De*2.5)*wi(.25,1,De))*n},xe=(De,pe)=>.86+.13*Math.sin(De*he+pe*2.5)*wi(.2,1,pe)+.05*Math.sin(De*9+1.3)+.06*(1-pe),be=66,Ge=14,ce=[];for(let De=0;De<be;De++)ce.push(se(De/be*Math.PI*2));let Se=[];for(let De=1;De<=Ge+1;De++){let pe=[],re=[];for(let Ne=0;Ne<be;Ne++){let Ae=Ne/be*Math.PI*2,ze=De===Ge+1,D=ze?.97:(De/Ge)**.9,A=K(ce[Ne]*D,Ae),$=A.clone().sub(W).normalize();pe.push(A.addScaledVector($,ze?-.003*n:ge(D,Ae))),re.push(c.clone().multiplyScalar(ze?.55:xe(Ae,D)))}Se.push({pts:pe,cols:re,w:null})}let Te=K(0,0).add(M(0,.027,0));Pu(G,Se,W,{p:Te,col:c.clone().multiplyScalar(.9)});let Ie=Iu(G,!1);Ie.translate(-k.x,-k.y,-k.z);let Z=new Fn({vertexColors:!0,roughness:.6,metalness:0});Z.name="\uBA38\uB9AC\uCE74\uB77D";let Ze=new qe(Ie,Z);Ze.name="\uBA38\uB9AC\uCE74\uB77D",p.head.add(Ze),ee.push(Ze)}let fe=new Qe;return fe.name="\uC0AC\uB78C",fe.add(I),{root:fe,bones:p,meshes:ee,look:e,eye:M(0,1.612,-.07).sub(k),ankle:g("footR").y}}var mc=i=>{let e={...i};for(let[t,[n,s,r]]of Object.entries(i))t.endsWith("R")&&(e[t.slice(0,-1)+"L"]=[n,-s,-r]);return e},Y0={stand:mc({upperArmR:[.04,0,.07],foreArmR:[.22,0,0],handR:[.06,0,-.08]}),crouch:mc({spine:[-.35,0,0],chest:[-.12,0,0],neck:[.2,0,0],head:[.2,0,0],upperArmR:[.55,0,.12],foreArmR:[.75,0,0],thighR:[1.75,0,.18],shinR:[-2.25,0,0],footR:[.5,0,0]}),sit:mc({spine:[.04,0,0],upperArmR:[.32,0,.06],foreArmR:[.95,0,0],handR:[.1,0,0],thighR:[1.57,0,.07],shinR:[-1.5,0,0],footR:[-.05,0,0]}),lie:mc({upperArmR:[.05,0,.1],foreArmR:[.2,0,0],thighR:[.05,0,.04],shinR:[-.08,0,0],footR:[-.5,0,0]})},d_=[...new Set(Object.values(Y0).flatMap(i=>Object.keys(i)))],Ti=Math.PI/180,Du=Math.PI*2;function Ai(i,e,t){let n=(i-e)%Du;return n>Math.PI&&(n-=Du),n<-Math.PI&&(n+=Du),Math.exp(-(n*n)/(2*t*t))}function f_(i,e=0){let t=5.5+17.7*Math.cos(i)-3.8*Math.sin(i)-3.4*Math.cos(2*i)-.9*Math.sin(2*i),n=5+15*Ai(i,.95,.45)+58*Ai(i,4.5,.7),s=18*Ai(i,0,.3)-32*Ai(i,3.7,.4)+10*Ai(i,5.7,.45);if(e<=0)return{hip:t,knee:n,foot:s};let r=10+32*Math.cos(i+.4),o=12+30*Ai(i,.7,.45)+95*Ai(i,4.2,.8),a=8*Ai(i,0,.3)-30*Ai(i,2.6,.5)+6*Ai(i,5.6,.5);return{hip:t+(r-t)*e,knee:n+(o-n)*e,foot:s+(a-s)*e}}function Nu(i,e,t={}){for(let a of Object.values(i))a?.rotation?.set(0,0,0);for(let a of d_){let l=i[a];if(!l)continue;let c=0,u=0,h=0;for(let[f,d]of Object.entries(e)){let p=d&&Y0[f]?.[a];p&&(c+=p[0]*d,u+=p[1]*d,h+=p[2]*d)}l.rotation.set(c,u,h)}let n=Math.max(-1.1,Math.min(1,t.pitch||0)),s=Math.max(-1.3,Math.min(1.3,t.yaw||0)),r=n<0?.55:1;i.neck.rotation.x+=n*.35*r,i.head.rotation.x+=n*.65*r,i.neck.rotation.y+=s*.4,i.head.rotation.y+=s*.6;let o=t.walk;if(o&&o.amount>.001){let a=o.amount,l=o.run||0,c=o.phase;for(let[m,g]of[["R",c],["L",c+Math.PI]]){let y=f_(g,l);i[`thigh${m}`].rotation.x+=y.hip*Ti*a,i[`shin${m}`].rotation.x-=y.knee*Ti*a,i[`foot${m}`].rotation.x+=(y.foot-y.hip+y.knee)*Ti*a}let u=(4+2*l)*Math.cos(c)*Ti*a,h=-(3+4*l)*Math.cos(c)*Ti*a,f=3.5*Math.sin(c+.6)*Ti*a;i.hips.rotation.y+=u,i.spine.rotation.y-=u*.6,i.chest.rotation.y+=h-u*.4,i.neck.rotation.y-=h,i.hips.rotation.z+=f,i.spine.rotation.z-=f,i.spine.rotation.x-=(1.5+6*l)*Ti*a,i.neck.rotation.x+=(1+4*l)*Ti*a;let d=-Math.cos(c+.25),p=13+25*l,v=2+6*l;for(let[m,g]of[["R",d],["L",-d]]){i[`upperArm${m}`].rotation.x+=(v+p*g)*Ti*a;let y=(4+8*(g+1)/2)*(1-l)+(72+16*(g+1)/2)*l;i[`foreArm${m}`].rotation.x+=y*Ti*a}}}function p_(i){let e=i.layout.CHARACTER,t=q0(e.self),n=t.root;n.name="\uB098(\uAC70\uC6B8\uC5D0 \uBE44\uCE58\uB294 \uBAB8)",n.userData.skipGI=!0,n.userData.noRaycast=!0,n.userData.noAO=!0,n.traverse(C=>C.layers.set(C.isSkinnedMesh?e.layer:e.headLayer)),i.camera.layers.enable(e.layer);let s={stand:1,crouch:0,sit:0,lie:0},r={};for(let C of["stand","crouch"])Nu(t.bones,{stand:0,crouch:0,sit:0,lie:0,[C]:1},{pitch:0}),n.position.set(0,0,0),n.quaternion.identity(),n.updateMatrixWorld(!0),r[C]=t.bones.head.localToWorld(t.eye.clone());let o=.9,a=1.4,l=2.8,c=.15,u=.1,h=null,f=!1,d=0,p=0,v=new L,m=new xt,g=new L(0,1,0),y=new L,M=new L,S=!0,b=null,w=null,x=0,_=0,P={phase:0,amount:0,run:0};function T(C){let U=i.player?.bodyState;if(!U)return;let N={sit:U.rest==="sit"?1:0,lie:U.rest==="lie"?1:0,crouch:U.rest?0:U.crouch};N.stand=Math.max(0,1-N.sit-N.lie-N.crouch);let B=S?1:1-Math.exp(-C*5);for(let fe of Object.keys(s))s[fe]+=(N[fe]-s[fe])*B;let I=s.lie,k=Math.min(1,s.sit+s.lie),j=0,O=!1;if(C>0&&b!==null){let fe=Math.hypot(U.x-b,U.z-w);O=fe>.5,j=O?0:Math.min(3,fe/C)}b=U.x,w=U.z;let z=fe=>Math.atan2(Math.sin(fe),Math.cos(fe));if(h===null||O||U.rest)h=U.yaw,f=!1,d=0;else{let fe=h;if(j>.15)h+=z(U.yaw-h)*(1-Math.exp(-C*6));else{let W=z(U.yaw-h);if(Math.abs(W)>o&&(f=!0),f){let V=Math.sign(W)*Math.min(Math.abs(W),l*C);h+=V,Math.abs(W-V)<.08&&(f=!1)}}let G=z(U.yaw-h);Math.abs(G)>a&&(h=U.yaw-Math.sign(G)*a),d=C>0?Math.abs(z(h-fe))/C:0}if(C>0){let fe=1-Math.exp(-C*8);x+=(j-x)*fe,p+=(Math.min(.5,d*c)-p)*fe}P.run=Math.max(0,Math.min(1,(x-1.3)/.8)),_+=Math.max(x,p)/(e.stride.walk+(e.stride.run-e.stride.walk)*P.run)*Math.PI*2*C,P.phase=_,P.amount=Math.max(Math.min(1,x/.45),Math.min(.3,p))*Math.max(0,1-s.sit-s.lie);let Y=U.rest==="lie"?{pitch:U.headPitch,yaw:U.headYaw}:{pitch:U.pitch};Y.walk=P,Nu(t.bones,s,Y);let te=z(U.yaw-h)*(1-k);t.bones.spine.rotation.y+=te*.25,t.bones.chest.rotation.y+=te*.35,t.bones.neck.rotation.y+=te*.4,m.setFromAxisAngle(g,h),I>.001&&U.lieBody?n.quaternion.copy(m).slerp(U.lieBody,I):n.quaternion.copy(m);let J=s.stand+s.crouch;v.copy(r.stand).multiplyScalar(J>0?s.stand/J:1).addScaledVector(r.crouch,J>0?s.crouch/J:0),v.y=0,v.applyQuaternion(m),n.position.set(U.x-v.x*(1-k),U.feet,U.z-v.z*(1-k)),n.updateMatrixWorld(!0);let ee=Math.min(t.bones.footR.getWorldPosition(y).y,t.bones.footL.getWorldPosition(M).y);if(n.position.y+=U.feet+t.ankle-ee,n.updateMatrixWorld(!0),t.bones.head.localToWorld(y.copy(t.eye)),M.subVectors(i.camera.position,y),n.position.x+=M.x*k,n.position.z+=M.z*k,n.position.y+=M.y*k,k<1){n.updateMatrixWorld(!0),t.bones.head.localToWorld(y.copy(t.eye));let fe=y.x-U.x,G=y.z-U.z,W=Math.hypot(fe,G);W>u&&(fe*=u/W,G*=u/W);let V=i.camera.position;V.x+=(U.x+fe-V.x)*(1-k),V.z+=(U.z+G-V.z)*(1-k)}S=!1}return T(0),{object3d:n,afterPlayer:T}}var Gu={};mn(Gu,{create:()=>w_});var Hn="'Apple SD Gothic Neo', 'Noto Sans KR', 'Noto Sans CJK KR', 'Malgun Gothic', 'WenQuanYi Zen Hei', sans-serif",m_=3200,Q0=1600,zu="#efebe2",Z0="#f8f6f0",K0=900,hi={hightop:{name:"\uD558\uC774\uD0D1",cover:"#1e2a4c",accent:"#f0679a",roughness:.6,spine:g_,front:v_},xistory:{name:"\uC790\uC774\uC2A4\uD1A0\uB9AC",cover:"#f2f2ef",accent:"#1769c2",roughness:.32,spine:x_,front:y_}},j0=i=>`${hi[i.series]?.name??""} ${i.subject}`.trim();function $0(i){let e=Math.min(4,i.renderer?.capabilities?.getMaxAnisotropy?.()??1),t=new Map,n=o=>{let a=new Pn(o);return a.colorSpace=Gt,a.anisotropy=e,a},s=(o,a,l=null)=>{let c=i.materials.clone("bookCover");return c.map=o,c.roughness=a,l&&c.color.set(l),c};function r(o){let a=t.get(o);if(!a){let l=hi[o.series];a={spine:n(l.spine(o)),front:n(l.front(o)),edge:n(J0(o.d,o.h,l.cover,"u")),top:n(J0(o.w,o.d,l.cover,"v"))},t.set(o,a)}return a}return{material:s,spine:o=>r(o).spine,front:o=>r(o).front,shelfMaterials(o){let a=hi[o.series],l=r(o);return[s(l.edge,.85),s(l.spine,a.roughness),s(l.top,.85),s(l.top,.85),s(l.front,a.roughness),s(null,a.roughness,a.cover)]},pageCanvas(o){let a=document.createElement("canvas");a.width=K0,a.height=Math.round(K0*o.h/o.w);let l=new Pn(a);return l.colorSpace=Gt,l.generateMipmaps=!1,l.minFilter=zt,{canvas:a,g:a.getContext("2d"),texture:l}}}}function gc(i,e,t){let n=document.createElement("canvas");return n.width=Math.max(8,Math.round(i*t)),n.height=Math.max(8,Math.round(e*t)),[n,n.getContext("2d")]}function J0(i,e,t,n){let[s,r]=gc(i,e,1600);r.fillStyle=zu,r.fillRect(0,0,s.width,s.height),r.globalAlpha=.08,r.fillStyle="#8a8070";let o=n==="u"?s.width:s.height;for(let l=0;l<o;l+=2)n==="u"?r.fillRect(l,0,1,s.height):r.fillRect(0,l,s.width,1);r.globalAlpha=1,r.fillStyle=t;let a=2;return n==="u"?(r.fillRect(0,0,a,s.height),r.fillRect(s.width-a,0,a,s.height)):(r.fillRect(0,0,s.width,a),r.fillRect(0,s.height-a,s.width,a),r.fillRect(0,0,a,s.height)),s}function ep(i,e,t,n,s,r){let o=hi[n.series],a=s%2===0,l=a?e:0,c=a?e*.08:e*.92;i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.fillStyle=Z0,i.fillRect(0,0,e,t);let u=i.createLinearGradient(l,0,a?e*.9:e*.1,0);if(u.addColorStop(0,"rgba(90, 80, 60, 0.16)"),u.addColorStop(1,"rgba(90, 80, 60, 0)"),i.fillStyle=u,i.fillRect(0,0,e,t),s===0||s===r-1){i.fillStyle="rgba(120, 130, 150, 0.08)",i.fillRect(0,0,e,t);return}let h=t*.115,f=t*.93,d=t*.0275;i.fillStyle="rgba(120, 150, 190, 0.45)";for(let p=h;p<=f;p+=d)i.fillRect(e*.06,Math.round(p),e*.88,Math.max(1,e/600));i.fillStyle="rgba(120, 150, 190, 0.8)",i.fillRect(e*.06,Math.round(h-d),e*.88,Math.max(1.5,e/400)),i.fillStyle="#8a8f98",i.font=`500 ${t*.018}px ${Hn}`,i.textBaseline="alphabetic",i.textAlign=a?"left":"right",i.fillText(j0(n),c,h-d-t*.012),i.fillText(String(s),c,t*.965),i.textAlign=a?"right":"left",i.fillText("DATE  .    .",a?e*.92:e*.08,h-d-t*.012),s===1&&(i.fillStyle=Z0,i.fillRect(e*.06,h-d*.5,e*.88,d*6),i.textAlign="center",i.fillStyle=o.accent,i.font=`800 ${t*.045}px ${Hn}`,i.fillText(j0(n),e*.5,h+d*2.2),i.fillStyle="#5b6170",i.font=`500 ${t*.022}px ${Hn}`,i.fillText("\uD544\uAE30 \uB178\uD2B8",e*.5,h+d*3.4),i.fillText("\uC774\uB984 ______________",e*.5,h+d*4.8))}function Ou(i,e,t,n,s,r,o=0){let a=n.p,l=1e4;if(a.length<3)return;i.setTransform(1,0,0,1,0,0),i.strokeStyle=i.fillStyle=s[n.c]??s[0],i.lineCap="round",i.lineJoin="round";let c=r*e;if(a.length===3){i.beginPath(),i.arc(a[0]/l*e,a[1]/l*t,c*(a[2]/100)/2,0,Math.PI*2),i.fill();return}for(let u=Math.max(3,o-o%3);u<a.length;u+=3)i.lineWidth=c*((a[u-1]+a[u+2])/200),i.beginPath(),i.moveTo(a[u-3]/l*e,a[u-2]/l*t),i.lineTo(a[u]/l*e,a[u+1]/l*t),i.stroke()}function tp(i,e){let[t,n]=gc(i.d,i.h,m_);n.fillStyle=e,n.fillRect(0,0,t.width,t.height),n.translate(t.width/2,0),n.rotate(Math.PI/2),n.textBaseline="middle";let s=(o,a,l=700)=>(n.font=`${l} ${a}px ${Hn}`,o.reduce((c,[u])=>c+n.measureText(u).width,0));return{c:t,g:n,write:(o,a,l,c=700,u="left")=>{let h=s(o,l,c),f=u==="right"?a-h:u==="center"?a-h/2:a;for(let[d,p]of o)n.fillStyle=p,n.fillText(d,f,0),f+=n.measureText(d).width;return f},measure:s,len:t.height,wide:t.width}}function g_(i){let{c:e,write:t,len:n,wide:s}=tp(i,hi.hightop.cover),r="#f0679a",o="#f4f4f6";return t([["HIGH TOP",r]],s*.5,s*.36,800),t([["\uD558\uC774\uD0D1 ",r],[i.subject,o]],n*.5,s*.42,800,"center"),t([["\uB3D9\uC544\uCD9C\uD310",o]],n-s*.5,s*.26,600,"right"),e}function x_(i){let{c:e,write:t,measure:n,len:s,wide:r}=tp(i,hi.xistory.cover),o="#8d7b4c",a="#1769c2",l="#222428",c=t([["Xi",o],[" story",a]],r*.45,r*.42,800);c=t([["2027 \uC790\uC774\uC2A4\uD1A0\uB9AC","#6f6a5c"]],c+r*.35,r*.2,600);let u=[[`${i.grade??""} ${i.subject}`.trim(),l]],h=r*.4,f=n(u,h,800);return t(u,Math.max(c+r*.5,s*.6-f/2),h,800),t([["\uC218\uACBD\uCD9C\uD310\uC0AC","#3a6f3a"]],s-r*.45,r*.2,600,"right"),e}function v_(i){let[e,t]=gc(i.w,i.h,Q0),n=e.width,s=e.height;t.fillStyle=hi.hightop.cover,t.fillRect(0,0,n,s),t.textAlign="center",t.textBaseline="alphabetic",t.fillStyle="#f0679a",t.font=`700 ${s*.13}px ${Hn}`,t.save(),t.translate(n*.53,s*.2),t.scale(.82,1.25),t.fillText("HIGH TOP",0,0),t.restore(),t.fillStyle="#f4f4f6",t.font=`600 ${s*.028}px ${Hn}`,t.fillText("\uACFC\uD559 \uACE0\uC218\uB4E4\uC758 \uD544\uB3C5\uC11C",n*.5,s*.25);let r=n*.5,o=s*.52,a=n*.3;t.lineWidth=1;for(let c=0;c<160;c++){let u=c/160*Math.PI*2,h=a/(Math.abs(Math.cos(u))+Math.abs(Math.sin(u))),f=250+80*Math.sin(u*2);t.strokeStyle=`hsla(${f}, 60%, 78%, 0.75)`,t.beginPath(),t.moveTo(r+Math.cos(u)*a*.14,o+Math.sin(u)*a*.14),t.lineTo(r+Math.cos(u)*h*(.85+.15*(c*37%7)/7),o+Math.sin(u)*h*(.85+.15*(c*53%5)/5)),t.stroke()}for(let[c,u,h,f]of[[.3,.38,.045,"#e8e6e0"],[.48,.34,.024,"#7aa7d8"],[.66,.38,.05,"#a9c98f"],[.7,.54,.035,"#8fb6e0"],[.62,.7,.045,"#c9b8e8"]])t.fillStyle=f,t.beginPath(),t.arc(n*c,s*u,n*h,0,Math.PI*2),t.fill();for(let[c,u,h,f,d]of[[.3,.5,.09,.025,"#e0566a"],[.34,.68,.16,.03,"#6fcfb5"]])t.fillStyle=d,t.beginPath(),t.ellipse(n*c,s*u,n*h,s*f,-.08,0,Math.PI*2),t.fill();t.textAlign="right",t.fillStyle="#f4f4f6",t.font=`600 ${s*.026}px ${Hn}`,t.fillText("\uACE0\uB4F1\uD559\uAD50",n*.9,s*.79),t.font=`800 ${s*.052}px ${Hn}`,t.fillText(i.subject,n*.9,s*.85);let l=t.measureText(i.subject).width;return t.fillStyle="#f0679a",t.fillText("\uD558\uC774\uD0D1 ",n*.9-l,s*.85),t.textAlign="left",t.fillStyle="#f4f4f6",t.font=`700 ${s*.028}px ${Hn}`,t.fillText("\uB3D9\uC544\uCD9C\uD310",n*.06,s*.95),e}function y_(i){let[e,t]=gc(i.w,i.h,Q0),n=e.width,s=e.height;t.fillStyle=hi.xistory.cover,t.fillRect(0,0,n,s),t.textBaseline="alphabetic",t.textAlign="left",t.fillStyle="#9a8a5e",t.font=`900 ${s*.2}px Georgia, 'Times New Roman', serif`,t.fillText("Xi",n*.08,s*.3),t.fillStyle="#1769c2",t.font=`900 ${s*.085}px ${Hn}`,t.fillText("story",n*.09,s*.4),t.textAlign="right",t.fillStyle="#6f6a5c",t.font=`800 ${s*.032}px ${Hn}`,t.fillText("2027",n*.6,s*.15),t.fillStyle="#1769c2",t.fillText("\uC790\uC774\uC2A4\uD1A0\uB9AC",n*.9,s*.15),t.fillStyle="#8c8c88";for(let o=0;o<9;o++)t.fillRect(n*.1,s*(.47+o*.022),n*(.26+o*7%5*.03),s*.006);t.textAlign="left",t.fillStyle="#222428",t.font=`800 ${s*.05}px ${Hn}`,t.fillText(`${i.grade??""} ${i.subject}`.trim(),n*.09,s*.75);let r=(o,a,l,c)=>{t.fillStyle=o,t.beginPath(),t.moveTo(n*.35,s*a),t.quadraticCurveTo(n*.7,s*(a-c),n*.95,s*(a-.12)),t.lineTo(n*.95,s*(l-.12)),t.quadraticCurveTo(n*.7,s*(l-c),n*.35,s*l),t.closePath(),t.fill()};return t.globalAlpha=.75,r("#e7a8c6",.84,.86,.02),r("#cc2f78",.82,.835,.06),r("#7fb7e6",.8,.815,.12),r("#2a63b8",.86,.875,.08),t.globalAlpha=1,t.textAlign="center",t.fillStyle="#3a6f3a",t.font=`700 ${s*.028}px ${Hn}`,t.fillText("\uC218\uACBD\uCD9C\uD310\uC0AC",n*.5,s*.95),e}var ko=["#1c1d22","#1f4fb5","#c8322f"],ip=["\uAC80\uC815","\uD30C\uB791","\uBE68\uAC15"];var xc="room-notes-v1:";function sp(i=0){return{c:i,p:[]}}function rp(i,e,t,n=1){let s=i.p,r=Math.round(np(e)*1e4),o=Math.round(np(t)*1e4),a=Math.round(Math.max(.2,Math.min(2,n))*100),l=s.length;return l>=3&&Math.abs(s[l-3]-r)+Math.abs(s[l-2]-o)<6?!1:(s.push(r,o,a),!0)}function M_(i,e,t,n,s=1){let r=i.p,o=e*1e4,a=t*1e4*s,l=n*1e4;for(let c=0;c<r.length;c+=3){let u=r[c],h=r[c+1]*s;if(c+3>=r.length){if(Math.hypot(u-o,h-a)<=l)return!0;break}let f=r[c+3],d=r[c+4]*s,p=f-u,v=d-h,m=p*p+v*v,g=m>0?Math.max(0,Math.min(1,((o-u)*p+(a-h)*v)/m)):0;if(Math.hypot(u+g*p-o,h+g*v-a)<=l)return!0}return!1}function op(i){let e=new Map;function t(n){let s=e.get(n);if(!s){s={};try{let r=i?.getItem(xc+n),o=r?JSON.parse(r):null;if(o&&typeof o.pages=="object")for(let[a,l]of Object.entries(o.pages))Array.isArray(l)&&(s[a]=l.filter(c=>c&&Array.isArray(c.p)&&c.p.length>=3))}catch{}e.set(n,s)}return s}return{strokes(n,s){let r=t(n);return r[s]??(r[s]=[])},add(n,s,r){this.strokes(n,s).push(r)},remove(n,s,r){let o=this.strokes(n,s),a=o.lastIndexOf(r);return a<0?!1:(o.splice(a,1),!0)},eraseAt(n,s,r,o,a,l=1){let c=this.strokes(n,s),u=[];for(let h=c.length-1;h>=0;h--)M_(c[h],r,o,a,l)&&u.push({index:h,stroke:c.splice(h,1)[0]});return u.reverse()},restore(n,s,r){let o=this.strokes(n,s);for(let{index:a,stroke:l}of r)o.splice(Math.min(a,o.length),0,l)},save(n){if(!i)return!1;let s=t(n),r={};for(let[o,a]of Object.entries(s))a.length&&(r[o]=a);try{return Object.keys(r).length?i.setItem(xc+n,JSON.stringify({v:1,pages:r})):i.removeItem?.(xc+n),!0}catch{return!1}},count(n){return Object.values(t(n)).reduce((s,r)=>s+r.length,0)}}}function ap(){try{let i=globalThis.localStorage;if(!i)return null;let e=xc+"__test";return i.setItem(e,"1"),i.removeItem(e),i}catch{return null}}function np(i){return i<0?0:i>1?1:i}var Fu=1,cp=24,hp=.12,S_=8,b_=i=>i*i*(3-2*i);function up(i,{art:e,books:t,slots:n}){let s=i.layout.BOOK_HOLD,r=op(ap());i.camera.layers.enable(Fu);let o=new Qe;o.name="\uC190\uC5D0 \uB4E0 \uCC45",o.visible=!1;let a=new Qe,l=new Qe,c=new Qe;o.add(a),a.add(l,c);let u=new Mt(1,1,1),h=e.material(null,.9,zu),f=e.material(null,.5,"#888888"),d=e.material(null,.5),p=e.material(null,.5),v=e.material(null,.92),m=e.material(null,.92),g=e.material(null,.92),y=e.material(null,.92);g.side=xi,y.side=jt;let M=new qe(u,[h,h,h,h,v,h]),S=new qe(u,[f,f,f,f,f,d]),b=new qe(u,[h,h,h,h,m,h]),w=new qe(u,[f,f,f,f,f,f]),x=new qe(u,[f,p,f,f,f,f]);l.add(M,S),c.add(b,w),a.add(x);let _=new Sn(1,1,cp,1),P=new Rt;P.setIndex(_.index),P.setAttribute("position",_.attributes.position),P.setAttribute("normal",_.attributes.normal);let T=_.attributes.uv.clone();for(let ue=0;ue<T.count;ue++)T.setX(ue,1-T.getX(ue));P.setAttribute("uv",T);let C=new qe(_,g),E=new qe(P,y);for(let ue of[C,E])ue.visible=!1,ue.frustumCulled=!1,a.add(ue);let U=(()=>{let ue=document.createElement("canvas");ue.width=ue.height=64;let Ee=ue.getContext("2d"),R=Ee.createImageData(64,64);for(let H=0;H<64;H++)for(let ae=0;ae<64;ae++){let oe=Math.max(0,Math.abs(ae-31.5)/31.5*1.25-.25),le=Math.max(0,Math.abs(H-31.5)/31.5*1.25-.25),Re=Math.max(0,1-Math.hypot(oe,le)*1.15);R.data[(H*64+ae)*4+3]=Math.round(255*Re*Re)}return Ee.putImageData(R,0,0),new Pn(ue)})(),N=new qe(new Sn(1,1),new Rn({color:0,map:U,transparent:!0,opacity:.42,depthWrite:!1}));N.visible=!1,N.renderOrder=-1,a.add(N),o.traverse(ue=>{ue.layers.set(Fu),ue.isMesh&&(ue.castShadow=!1,ue.receiveShadow=!0)});let B=i.layout.FURNITURE.desk,I=new qe(new Mt(B.x1-B.x0,.004,B.z1-B.z0),new Rn({visible:!1}));I.name="\uCC45\uC0C1 \uC717\uBA74(\uCC45 \uB193\uAE30)",I.position.set((B.x0+B.x1)/2,B.h+.002,(B.z0+B.z1)/2),I.userData.noAO=!0,I.userData.skipGI=!0,i.interact.add(I,{id:"desk-top-book",label:()=>k&&O==="hand"&&!J&&!ne&&(j==="closed"||j==="open")?"\uCC45 \uB0B4\uB824\uB193\uAE30":null,onUse:({point:ue}={})=>st(ue)});let k=null,j="idle",O="hand",z=0,Y=new L,te=!1,J=!1,ee="pen",fe=0,G=0,W=new Map,V=[],ne=null,Q=Math.PI,K=0,me=1,he={pos:new L,quat:new xt},q=1,se=new Map,ge=()=>k.pages/2-1,xe=()=>({pos:he.pos.clone(),quat:he.quat.clone()});function be(ue,Ee,R,H=0){he.pos.lerpVectors(ue.pos,Ee.pos,R),he.pos.y+=Math.sin(Math.PI*R)*H,he.quat.slerpQuaternions(ue.quat,Ee.quat,R)}let Ge=new En;function ce(ue){let Ee=s[ue],R=Ee.x-(ue==="closed"?k.b.w/2:0);return{pos:new L(R,Ee.y,Ee.z),quat:new xt().setFromEuler(Ge.set(Ee.tilt,0,0))}}function Se(ue,Ee){if(ue.map===Ee)return;let R=!!ue.map;ue.map=Ee,R||(ue.needsUpdate=!0)}function Te(ue,Ee,R){ne={t:0,dur:ue,step:Ee,done:R},Ee(0,0)}function Ie(){let{w:ue,h:Ee,d:R}=k.b,H=s.board,ae=Math.max(.002,R-2*H),oe=ge()>0?G/ge():0,le=Math.max(6e-4,ae*oe),Re=Math.max(6e-4,ae-le);M.scale.set(ue,Ee,le),M.position.set(-ue/2,0,-le/2),S.scale.set(ue+.003,Ee+.006,H),S.position.set(-(ue+.003)/2,0,-le-H/2),b.scale.set(ue,Ee,Re),b.position.set(ue/2,0,-Re/2),w.scale.set(ue+.003,Ee+.006,H),w.position.set((ue+.003)/2,0,-Re-H/2);let Ve=H+(ae+H)*me;x.scale.set(.003,Ee+.006,Ve),x.position.set(-.0015,0,-Re-H+Ve/2),k.tl=le,k.tr=Re}let Z=new et,Ze=new et,De=new L,pe=new xt,re=new L(1,1,1),Ne=new L;function Ae(ue){let{slot:Ee,b:R}=k;Ee.updateWorldMatrix(!0,!1);let H=Ee.matrixWorld.elements;De.set(H[12]-R.w/2,H[13],H[14]+R.d/2-k.tl-s.board),Z.compose(De,pe.identity(),re),Ze.copy(o.matrixWorld).invert(),Z.premultiply(Ze).decompose(ue.pos,ue.quat,Ne)}function ze(){i.camera.updateMatrixWorld(),O==="desk"?(o.position.set(0,0,0),o.quaternion.identity()):i.camera.matrixWorld.decompose(o.position,o.quaternion,Ne),o.updateMatrixWorld(!0)}let D=new L,A=new xt;function $(){i.camera.updateMatrixWorld(),i.camera.matrixWorld.decompose(D,A,Ne)}function Me(ue){return $(),{pos:ue.pos.clone().applyQuaternion(A).add(D),quat:A.clone().multiply(ue.quat)}}let de=i.layout.FURNITURE.desk,we=.025,Ce=new En(0,0,0,"YXZ");function F(ue){let{w:Ee}=k.b,R=s.board,{tl:H,tr:ae}=k,oe,le,Re;if(ue==="closed")oe=de.h+ae+R,le=Math.PI,Re=0;else{let Ve=Math.max(H,ae);oe=de.h+Ve+R,Re=Math.asin(Math.min(1,(Ve-ae)/Ee)),le=-Math.asin(Math.min(1,(Ve-H)/Ee))}return{pos:new L(Y.x,oe+8e-4,Y.z),quat:new xt().setFromEuler(Ce.set(-Math.PI/2,z,0)),phiL:le,phiR:Re}}function ie(ue,Ee){$();let R=new L(0,0,-1).applyQuaternion(A);z=Math.atan2(-R.x,-R.z);let{w:H,h:ae}=k.b,oe=Math.cos(z),le=-Math.sin(z),Re=-Math.sin(z),Ve=-Math.cos(z),Fe=ue.x-(Ee?oe*H/2:0),He=ue.z-(Ee?le*H/2:0),$e=1/0,rt=-1/0,ht=1/0,je=-1/0;for(let Zt of[-H,H])for(let Je of[-ae/2,ae/2]){let nn=Fe+oe*Zt+Re*Je,yt=He+le*Zt+Ve*Je;$e=Math.min($e,nn),rt=Math.max(rt,nn),ht=Math.min(ht,yt),je=Math.max(je,yt)}let dt=de.x0+we,Bt=de.x1-we,Pt=de.z0+we,Et=de.z1-we;$e<dt?Fe+=dt-$e:rt>Bt&&(Fe-=rt-Bt),ht<Pt?He+=Pt-ht:je>Et&&(He-=je-Et),Y.set(Fe,0,He)}function ve(ue,Ee){let{canvas:R,g:H}=Ee;ep(H,R.width,R.height,k.b,ue,k.pages);for(let ae of r.strokes(k.id,ue))Ou(H,R.width,R.height,ae,ko,.0034);Ee.dirty=!0}function X(ue){let Ee=se.get(ue);if(Ee)return se.delete(ue),se.set(ue,Ee),Ee;for(Ee=e.pageCanvas(k.b),ve(ue,Ee),se.set(ue,Ee);se.size>S_;){let[R,H]=se.entries().next().value;se.delete(R),H.texture.dispose()}return Ee}function _e(){for(let ue of se.values())ue.texture.dispose();se.clear()}function ye(){Se(v,X(2*G).texture),Se(m,X(2*G+1).texture)}function Oe(ue){let Ee=t[ue];if(k||!Ee||!n.get(ue))return;let R=2*Math.max(2,Math.round((Ee.pages??200)/2));k={id:ue,b:Ee,slot:n.get(ue),pages:R,tl:0,tr:0},O="hand",G=Math.min(W.get(ue)??0,ge()),Q=Math.PI,K=0,me=1,J=!1,V.length=0;let H=hi[Ee.series];Se(d,e.front(Ee)),Se(p,e.spine(Ee)),f.color.set(H.cover),f.roughness=d.roughness=p.roughness=H.roughness,Ie(),ye();for(let le of k.slot.material)le.visible=!1;o.visible=!0,ze(),j="taking";let ae={pos:new L,quat:new xt},oe=ce("closed");Te(s.takeSec,le=>{Ae(ae),be(ae,oe,le,.03),q=1+(s.scale-1)*le},()=>{j="closed",Ut()}),sa(),Ut()}function Ue(){if(!k)return;if(O==="desk")return Pe(Ue);if(j==="open"){J=!1,Ke(Ue);return}if(j!=="closed")return;ks(),j="returning";let ue=xe(),Ee={pos:new L,quat:new xt};Te(s.takeSec,R=>{Ae(Ee),be(ue,Ee,R,.03),q=s.scale+(1-s.scale)*R},()=>{for(let R of k.slot.material)R.visible=!0;o.visible=!1,k=null,j="idle",_e(),Ut()}),Ut()}function ke(){if(j!=="closed")return;if(O==="desk"){j="opening";let R=xe(),H=F("open");Te(s.openSec,ae=>{be(R,H,ae),Q=Math.PI+(H.phiL-Math.PI)*ae,K=H.phiR*ae,me=1-ae,Ie()},()=>{j="open",Ut()}),Ut();return}j="opening";let ue=xe(),Ee=ce(J?"write":"open");Te(s.openSec,R=>{be(ue,Ee,R),Q=Math.PI+(hp-Math.PI)*R,K=-hp*R,me=1-R,Ie()},()=>{j="open",Ut()}),Ut()}function Ke(ue){if(j!=="open")return;J=!1,j="closing";let Ee=xe(),R=O==="desk"?F("closed"):ce("closed"),H=Q,ae=K;Te(s.openSec,oe=>{be(Ee,R,oe),Q=H+(Math.PI-H)*oe,K=ae*(1-oe),me=oe,Ie()},()=>{j="closed",Ut(),typeof ue=="function"&&ue()}),Ut()}function st(ue){if(!k||O!=="hand"||J||ne||!(j==="closed"||j==="open")||!ue)return!1;let Ee=j==="open";ie(ue,!Ee);let R=Me(he);O="desk",he.pos.copy(R.pos),he.quat.copy(R.quat),ze();let H=F(Ee?"open":"closed"),ae=Q,oe=K,le=q;return j="placing",Te(s.placeSec,Re=>{be(R,H,Re,.05),q=le+(1-le)*Re,Q=ae+(H.phiL-ae)*Re,K=oe+(H.phiR-oe)*Re},()=>{j=Ee?"open":"closed",tt(!0)}),Ut(),!0}function Pe(ue){if(!k||O!=="desk"||ne)return;if(j==="open"){J=!1,Ke(()=>Pe(ue));return}if(j!=="closed")return;J=!1,j="lifting";let Ee=xe();Te(s.placeSec,R=>{let H=Me(ce("closed"));be(Ee,H,R,.05),q=1+(s.scale-1)*R},()=>{O="hand";let R=ce("closed");he.pos.copy(R.pos),he.quat.copy(R.quat),q=s.scale,j="closed",ze(),Ut(),typeof ue=="function"&&ue()}),Ut()}function tt(ue=!1){let Ee=!1;if(k&&O==="desk"){$();let{w:R,h:H}=k.b,ae=D.x-Y.x,oe=D.z-Y.z,le=ae*Math.cos(z)-oe*Math.sin(z),Re=-ae*Math.sin(z)-oe*Math.cos(z),Ve=Math.max(0,Math.abs(le)-R),Fe=Math.max(0,Math.abs(Re)-H/2);Ee=Math.hypot(Ve,Fe)<=(i.layout.PLAYER?.reach??.7)+.05}(Ee!==te||ue)&&(te=Ee,!Ee&&J&&(J=!1),Ut())}function it(ue){if(j!=="open")return;let Ee=G+ue;if(Ee<0||Ee>ge())return;j="turning";let R=ue>0?2*G+1:2*G-1;Se(g,X(R).texture),Se(y,X(R+1).texture),ue>0?Se(m,X(2*G+3).texture):Se(v,X(2*G-2).texture),C.visible=E.visible=!0;let H=-K,ae=Math.PI-Q,oe=ue>0?H:ae,le=ue>0?ae:H;Te(s.turnSec,(Re,Ve)=>We(oe+(le-oe)*Re,Math.sin(Math.PI*Ve)*.55*ue),()=>{if(G=Ee,W.set(k.id,G),C.visible=E.visible=!1,Ie(),ye(),O==="desk"){let Re=F("open");Q=Re.phiL,K=Re.phiR,he.pos.copy(Re.pos)}j="open",Ut()}),Ut()}function We(ue,Ee){let{w:R,h:H}=k.b,ae=_.attributes.position,oe=cp,le=R/oe,Re=0,Ve=.0012;for(let Fe=0;Fe<=oe;Fe++){ae.setXYZ(Fe,Re,H/2,Ve),ae.setXYZ(oe+1+Fe,Re,-H/2,Ve);let He=ue+Ee*(Fe/oe);Re+=Math.cos(He)*le,Ve+=Math.sin(He)*le}ae.needsUpdate=!0,_.computeVertexNormals()}function ut(ue){if(!k||j!=="open"||J===ue)return;if(J=ue,ue&&document.pointerLockElement&&document.exitPointerLock?.(),O==="desk"){Ut();return}j="posing";let Ee=xe(),R=ce(ue?"write":"open");Te(s.poseSec,H=>be(Ee,R,H),()=>{j="open",Ut()}),Ut()}let Ot=new Es;Ot.layers.set(Fu);let Ln=new Be;function ei(ue,Ee){let R=i.canvas.getBoundingClientRect();if(!(R.width>0))return null;Ln.set((ue-R.left)/R.width*2-1,-((Ee-R.top)/R.height)*2+1),o.updateMatrixWorld(!0),Ot.setFromCamera(Ln,i.camera);for(let H of Ot.intersectObjects([M,b],!1))if(!(H.face?.materialIndex!==4||!H.uv))return{page:2*G+(H.object===M?0:1),x:H.uv.x,y:1-H.uv.y};return null}let ui=!1,qt=null,fn=!1;function qi(ue,Ee){let R=sp(fe);r.add(k.id,ue.page,R),V.push({type:"add",page:ue.page,stroke:R}),qt={page:ue.page,stroke:R,drawn:0},di(ue,Ee)}function di(ue,Ee){let R=Ee.pointerType==="pen"&&Ee.pressure>0?.45+Ee.pressure*1.1:1;if(!rp(qt.stroke,ue.x,ue.y,R))return;let H=X(qt.page);Ou(H.g,H.canvas.width,H.canvas.height,qt.stroke,ko,.0034,qt.drawn),qt.drawn=qt.stroke.p.length,H.dirty=!0}function Bs(ue){let Ee=r.eraseAt(k.id,ue.page,ue.x,ue.y,.022,k.b.h/k.b.w);Ee.length&&(V.push({type:"erase",page:ue.page,removed:Ee}),ve(ue.page,X(ue.page)))}function Nr(){let ue=V.pop();!ue||!k||(ue.type==="add"?r.remove(k.id,ue.page,ue.stroke):r.restore(k.id,ue.page,ue.removed),se.has(ue.page)&&ve(ue.page,se.get(ue.page)),Zi(),Ut())}function ia(){(qt||fn)&&Zi(),qt=null,fn=!1,Ut()}i.pen={down(ue){if(!k||j!=="open"||!J||O==="desk"&&!te||ue.pointerType==="mouse"&&ue.button!==0)return!1;if(ue.pointerType==="pen")ui=!0;else if(ui&&ue.pointerType==="touch")return!1;let Ee=ei(ue.clientX,ue.clientY);return Ee?(ee==="eraser"?(fn=!0,Bs(Ee)):qi(Ee,ue),!0):!1},move(ue){if(!k||!J)return;let Ee=typeof ue.getCoalescedEvents=="function"?ue.getCoalescedEvents():[];for(let R of Ee.length?Ee:[ue]){let H=ei(R.clientX,R.clientY);if(ee==="eraser"){H&&fn&&Bs(H);continue}H?!qt||qt.page!==H.page?qi(H,R):di(H,R):qt=null}},up(){ia()}};let Yi=0,fs=null,Ur=!1;function Zi(){fs=k?.id??fs,clearTimeout(Yi),Yi=setTimeout(ks,600)}function ks(){clearTimeout(Yi);let ue=fs??k?.id;fs=null,ue&&!r.save(ue)&&!Ur&&r.count(ue)>0&&(Ur=!0,i.hud.toast("\uD544\uAE30\uB97C \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uCC3D\uC744 \uB2EB\uC73C\uBA74 \uC0AC\uB77C\uC9C8 \uC218 \uC788\uC5B4\uC694.",4500))}typeof window<"u"&&(window.addEventListener("pagehide",ks),document.addEventListener("visibilitychange",()=>{document.hidden&&ks()}));function Gs(ue){if(!(!k||J)){if(j==="closed")return ke();if(j==="open")return ue==="left"?G>0?it(-1):Ke():G<ge()?it(1):Ke()}}function Vs(ue){return!k||J?null:j==="closed"?"\uCC45 \uD3B4\uAE30":j!=="open"?null:ue==="left"?G>0?"\uC55E \uCABD\uC73C\uB85C":"\uCC45 \uB36E\uAE30":G<ge()?"\uB2E4\uC74C \uCABD\uC73C\uB85C":"\uCC45 \uB36E\uAE30"}i.interact.add(l,{id:"held-book-left",label:()=>Vs("left"),onUse:()=>Gs("left")}),i.interact.add(c,{id:"held-book-right",label:()=>Vs("right"),onUse:()=>Gs("right")}),i.interact.add(x,{id:"held-book-spine",label:()=>Vs("right"),onUse:()=>Gs("right")});function Ut(){let ue=i.hud;if(!ue.setActions)return;if(!k||j==="taking"||j==="returning"||j==="placing"||j==="lifting"||O==="desk"&&!te)return ue.setActions(null);let Ee=O==="desk"?[{text:"\uCC45 \uB4E4\uAE30",label:"\uCC45\uC744 \uB2E4\uC2DC \uC190\uC5D0 \uB4E4\uAE30",onPress:()=>Pe()}]:[];if(!J)return j==="closed"||j==="opening"?ue.setActions([{text:"\uCC45 \uD3B4\uAE30",onPress:ke},...Ee]):ue.setActions([{text:"\uD544\uAE30",label:"\uD544\uAE30\uD558\uAE30",onPress:()=>ut(!0)},{text:"\uCC45 \uB36E\uAE30",onPress:()=>Ke()},...Ee]);ue.setActions([{text:"\u25C0",label:"\uC55E \uCABD\uC73C\uB85C",onPress:()=>it(-1),disabled:G<=0},{text:"\u25B6",label:"\uB2E4\uC74C \uCABD\uC73C\uB85C",onPress:()=>it(1),disabled:G>=ge()},{text:"\uD39C",label:`\uD39C(${ip[fe]}). \uB2E4\uC2DC \uB204\uB974\uBA74 \uC0C9\uC744 \uBC14\uAFD4\uC694`,dot:ko[fe],active:ee==="pen",onPress:()=>{ee==="pen"&&(fe=(fe+1)%ko.length),ee="pen",Ut()}},{text:"\uC9C0\uC6B0\uAC1C",active:ee==="eraser",onPress:()=>{ee="eraser",Ut()}},{text:"\uB418\uB3CC\uB9AC\uAE30",disabled:V.length===0,onPress:Nr},{text:"\uD544\uAE30 \uB05D",onPress:()=>ut(!1)}])}function sa(){O==="desk"?($(),a.position.copy(he.pos).sub(D).multiplyScalar(q).add(D)):a.position.copy(he.pos).multiplyScalar(q),a.quaternion.copy(he.quat),a.scale.setScalar(q),l.rotation.y=Q,c.rotation.y=K;let ue=O==="desk"&&j!=="placing"&&j!=="lifting";if(N.visible=ue,ue){let{w:Ee,h:R}=k.b,H=1-me;N.position.set(Ee/2*(1-H),0,-(he.pos.y-de.h)+4e-4),N.scale.set(Ee*(1+H)+.05,R+.05,1)}}return i.onUpdate(ue=>{if(k){if(ze(),ne){ne.t+=ue;let Ee=Math.min(1,ne.t/ne.dur),R=ne;R.step(b_(Ee),Ee),Ee>=1&&ne===R&&(ne=null,R.done?.())}if(k){sa(),O==="desk"&&tt();for(let Ee of se.values())Ee.dirty&&(Ee.texture.needsUpdate=!0,Ee.dirty=!1)}}}),{root:o,extras:[I],shelfLabel(ue){return k&&O==="desk"?null:k?k.id===ue&&!J&&(j==="closed"||j==="open")?"\uCC45 \uAF42\uAE30":null:`${t[ue]?hi[t[ue].series].name+" "+t[ue].subject:"\uCC45"} \uAEBC\uB0B4\uAE30`},shelfUse(ue){k&&O==="desk"||(k?k.id===ue&&!J&&Ue():Oe(ue))},api:{state:()=>({held:k?.id??null,mode:j,writing:J,spread:G,tool:ee,color:fe,onDesk:O==="desk",nearDesk:te,spot:O==="desk"?[+Y.x.toFixed(3),+Y.z.toFixed(3)]:null,strokes:k?r.count(k.id):0,saved:(()=>{try{return Object.keys(localStorage).filter(ue=>ue.startsWith("room-notes-v1:")).length}catch{return-1}})()}),take:Oe,open:ke,close:Ke,turn:it,putBack:Ue,undo:Nr,pickUp:Pe,place:(ue,Ee)=>st(new L(ue,de.h,Ee)),write:ut,tool:ue=>{ee=ue,Ut()},screenOf(ue,Ee,R){o.updateMatrixWorld(!0);let H=ue==="left"?M:b,ae=new L(Ee-.5,.5-R,.5).applyMatrix4(H.matrixWorld).project(i.camera),oe=i.canvas.getBoundingClientRect();return{x:oe.left+(ae.x+1)/2*oe.width,y:oe.top+(1-ae.y)/2*oe.height}}}}}var dp="room-book-places-v1",Bu=5,ku=.0012;function w_(i){let e=i.layout,t=e.FURNITURE.bookshelf;if(!t.books?.length||!e.BOOKS)return null;let n=.018,s=(t.z0+t.z1)/2,r=(t.h-.06-n)/Bu,o=$0(i),a=new Qe;a.name="\uCC45";let l=new Qe;a.add(l);let c=new Map,u=new Map,h=(M,S)=>({floor:.06+M*r+n,zLo:(S===0?t.z0+n:s+n/2)+.006,zHi:(S===0?s-n/2:t.z1-n)-.004}),f=(M,S,b,w,x)=>{M.position.set(t.x0+.014+S.w/2,h(b,w).floor+S.h/2,x+S.d/2),M.updateMatrix(),M.updateMatrixWorld(),u.set(M.name,{row:b,col:w})};for(let M of t.books){let S=h(M.row,M.col).zLo;for(let b of M.ids){let w=e.BOOKS[b];if(!w)continue;let x=new qe(new Mt(w.w,w.h,w.d),o.shelfMaterials(w));x.name=b,x.castShadow=x.receiveShadow=!0,x.userData.static=!0,f(x,w,M.row,M.col,S),l.add(x),c.set(b,x),S+=w.d+ku}}function d(M,S,b,w,x){let _=h(M,S),P=[];for(let[E,U]of c){let N=u.get(E);if(E===x||!N||N.row!==M||N.col!==S)continue;let B=e.BOOKS[E].d;P.push([U.position.z-B/2-ku,U.position.z+B/2+ku])}P.sort((E,U)=>E[0]-U[0]);let T=null,C=_.zLo;for(let[E,U]of[...P,[_.zHi,_.zHi]]){if(E-C>=w){let N=Math.min(Math.max(b,C),E-w);(T===null||Math.abs(N-b)<Math.abs(T-b))&&(T=N)}C=Math.max(C,U)}return T}try{let M=JSON.parse(localStorage.getItem(dp)||"{}");for(let[S,b]of Object.entries(M)){let w=c.get(S),x=e.BOOKS[S];if(!w||!b||!(b.row>=0&&b.row<Bu)||!(b.col===0||b.col===1))continue;let _=d(b.row,b.col,b.z,x.d,S);_!==null&&Math.abs(_-b.z)<.002&&f(w,x,b.row,b.col,_)}}catch{}let p=()=>{try{let M={};for(let[S,b]of c){let w=u.get(S);M[S]={row:w.row,col:w.col,z:Math.round((b.position.z-e.BOOKS[S].d/2)*1e4)/1e4}}localStorage.setItem(dp,JSON.stringify(M))}catch{}},v=up(i,{art:o,books:e.BOOKS,slots:c});a.add(v.root,...v.extras);let m=()=>{let M=v.api.state();return M.held&&!M.onDesk&&!M.writing&&(M.mode==="closed"||M.mode==="open")?M.held:null};function g(M,S,b){let w=m();if(!w)return!1;let x=e.BOOKS[w],_=c.get(w),P=d(M,S,b-x.d/2,x.d,w);return P===null?!1:(f(_,x,M,S,P),p(),i.invalidate?.("all"),v.shelfUse(w),!0)}for(let[M,S]of c)i.interact.add(S,{id:`book-${M}`,label:()=>v.shelfLabel(M)??(m()&&m()!==M?"\uC5EC\uAE30\uC5D0 \uAF42\uAE30":null),onUse:({point:b}={})=>{let w=m();if(w&&w!==M&&b){let x=u.get(M);g(x.row,x.col,b.z)}else v.shelfUse(M)}});let y=new Rn({visible:!1});for(let M=0;M<Bu;M++)for(let S=0;S<2;S++){let b=h(M,S),w=r-n-.01,x=new qe(new Mt(.01,w,b.zHi-b.zLo),y);x.name=`\uCC45\uC7A5 \uCE78 ${M}-${S}`,x.position.set(t.x0+.26,b.floor+w/2,(b.zLo+b.zHi)/2),x.userData.noAO=!0,x.userData.skipGI=!0,l.add(x),i.interact.add(x,{id:`shelf-${M}-${S}`,label:({point:_}={})=>{let P=m();return!P||!_||d(M,S,_.z-e.BOOKS[P].d/2,e.BOOKS[P].d,P)===null?null:"\uC5EC\uAE30\uC5D0 \uAF42\uAE30"},onUse:({point:_}={})=>_&&g(M,S,_.z)})}return i.books=v.api,{object3d:a}}var Vu={};mn(Vu,{create:()=>T_});function T_(i){let e=i.layout,t=e.FURNITURE.laptop;if(!t)return null;let n=i.materials.get("laptopBody"),s=i.materials.get("laptopKeys"),r=i.materials.clone("laptopBody");r.color.multiplyScalar(.9);let o=new Qe;o.name=t.name,o.position.set(t.x,e.FURNITURE.desk.h,t.z);let a=t.w/2,l=t.d/2,c=.015;Xe(o,-a,a,0,c,-l,l,n,{r:.004}),Xe(o,-a+.02,a-.02,c,c+.0012,-l+.015,-l+.115,s,{cast:!1}),Xe(o,-.055,.055,c,c+6e-4,-l+.13,l-.012,r,{cast:!1});let u=new Qe;return u.position.set(0,c,-l),u.rotation.x=-kn.degToRad(t.openDeg),o.add(u),Xe(u,-a,a,.001,.006,0,t.d,n,{r:.003}),Xe(u,-a+.002,a-.002,0,.001,.002,t.d-.002,s,{cast:!1}),Xe(u,-a+.012,a-.012,-4e-4,0,.014,t.d-.01,i.materials.get("laptopScreen"),{cast:!1}),{object3d:o}}var Ju={};mn(Ju,{create:()=>l3,placeByRiver:()=>jp});function hs(i,e,t){let n=111320*Math.cos(i.lat*Math.PI/180);return{x:(t-i.lon)*n,z:-(e-i.lat)*110950}}function vc(i,e){let t=i*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function fp(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=vc(t,n),c=vc(t+1,n),u=vc(t,n+1),h=vc(t+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+h)*o*a}function tn(i,e,t=4){let n=0,s=.5,r=1;for(let o=0;o<t;o++)n+=s*fp(i*r,e*r),r*=2.03,s*=.5;return n/(1-Math.pow(.5,t))}function Hu(i,e){let t=0,n=.5,s=1;for(let r=0;r<4;r++){let o=1-Math.abs(fp(i*s,e*s)*2-1);t+=n*o*o,s*=2.1,n*=.5}return t/.9375}var dn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function pp(i,e){let t=new Set(i.graniteMountains||[]),n=i.mountains.map(([f,d,p,v,m,g])=>({name:f,...hs(e,d,p),h:v,r:m,island:!!g,granite:t.has(f)})),s=i.islands.map(([f,d,p,v,m,g,y])=>{let M=hs(e,d,p),S=g*Math.PI/180,b=i.islandOutlines?.[f]?.map(([x,_])=>hs(e,x,_)),w=null;if(b){w={x0:1/0,z0:1/0,x1:-1/0,z1:-1/0};for(let x of b)w.x0=Math.min(w.x0,x.x),w.x1=Math.max(w.x1,x.x),w.z0=Math.min(w.z0,x.z),w.z1=Math.max(w.z1,x.z)}return{name:f,x:M.x,z:M.z,a:v,b:m,c:Math.cos(S),s:Math.sin(S),h:y,outline:b,box:w}});function r(f,d,p){let v=f.outline,m=1/0,g=0,y=0,M=!1;for(let S=0,b=v.length-1;S<v.length;b=S++){let w=v[b],x=v[S];w.z>p!=x.z>p&&d<(x.x-w.x)*(p-w.z)/(x.z-w.z)+w.x&&(M=!M);let _=x.x-w.x,P=x.z-w.z,T=Math.max(0,Math.min(1,((d-w.x)*_+(p-w.z)*P)/(_*_+P*P))),C=d-(w.x+_*T),E=p-(w.z+P*T),U=Math.hypot(C,E);U<m&&(m=U,g=C/(U||1),y=E/(U||1))}return M?{d:m,nx:-g,nz:-y}:{d:-m,nx:g,nz:y}}let o=[];for(let f of i.rivers){let d=0,p=f.points.map(([v,m,g])=>({...hs(e,v,m),w:g}));for(let v=0;v<p.length-1;v++){let m=p[v],g=p[v+1],y=g.x-m.x,M=g.z-m.z,S=Math.hypot(y,M),b=Math.max(m.w,g.w)/2+1500;o.push({han:!!f.han,slope:(f.slope||0)/1e3,along:d,x0:m.x,z0:m.z,dx:y,dz:M,len:S,w0:m.w,w1:g.w,minX:Math.min(m.x,g.x)-b,maxX:Math.max(m.x,g.x)+b,minZ:Math.min(m.z,g.z)-b,maxZ:Math.max(m.z,g.z)+b}),d+=S}}let a=f=>i.waterLevel+Math.max(0,f)*i.waterRisePerKmEast/1e3;function l(f,d){let p=1/0,v=i.waterLevel,m=!1,g=null,y=1/0,M=null;for(let w of o){if(f<w.minX||f>w.maxX||d<w.minZ||d>w.maxZ)continue;let x=((f-w.x0)*w.dx+(d-w.z0)*w.dz)/(w.len*w.len);x=x<0?0:x>1?1:x;let _=w.x0+w.dx*x,P=w.z0+w.dz*x,T=Math.hypot(f-_,d-P)-(w.w0+(w.w1-w.w0)*x)/2;T<p?(y=p,M=g,p=T,g=w,m=w.han,v=w.han?a(_):i.waterLevel+w.slope*(w.along+w.len*x)):T<y&&(y=T,M=w)}let S=0,b=0;if(g&&(S=-g.dx/g.len,b=-g.dz/g.len,M)){let w=Math.max(0,1-(y-p)/200)*.5;S+=-M.dx/M.len*w,b+=-M.dz/M.len*w;let x=Math.hypot(S,b)||1;S/=x,b/=x}return{d:p,level:v,han:m,fx:S,fz:b}}function c(f,d){let p=null,v=0;for(let m of s){let g=f-m.x,y=d-m.z,M,S,b,w;if(m.outline){if(f<m.box.x0-1e3||f>m.box.x1+1e3||d<m.box.z0-1e3||d>m.box.z1+1e3)continue;let _=r(m,f,d);M=1-_.d/m.b,S=_.nx,b=_.nz,w=dn(1.06,.93,M+(tn(f/220,d/220,2)-.5)*.08)}else{let x=(g*m.c+y*m.s)/m.a,_=(-g*m.s+y*m.c)/m.b;M=Math.hypot(x,_),S=x*m.c/m.a-_*m.s/m.b,b=x*m.s/m.a+_*m.c/m.b;let P=Math.hypot(S,b)||1;S/=P,b/=P,w=dn(1.08,.86,M+(tn(f/220,d/220,2)-.5)*.18)}w>v&&(v=w,p={i:m,e:M,nx:S,nz:b})}return p?{k:v,h:p.i.h,e:p.e,i:p.i,nx:p.nx,nz:p.nz}:null}function u(f,d,p){let v=0,m=0,g=0;for(let y of n){if(y.island!==p)continue;let M=f-y.x,S=d-y.z,b=M*M+S*S;if(b>9*y.r*y.r)continue;let w=Math.sqrt(b)/y.r,x=Math.exp(-2.2*w*w),P=1+((y.h>250?.72+.36*Hu(f/900+y.r,d/900):.9+.15*tn(f/300,d/300,2))-1)*dn(0,.3,w),T=(y.h-i.waterLevel-6)*x*P;v+=T,T>m&&(m=T),y.granite?g=Math.max(g,dn(.4,.8,T/y.h)*dn(.42,.7,Hu(f/180,d/180)*.7+tn(f/90,d/90,2)*.45)):y.h>300&&(g=Math.max(g,dn(.45,.85,T/y.h)*dn(.25,.6,Hu(f/250,d/250))))}return{h:m+.15*(v-m),rock:g}}function h(f,d){let p=l(f,d),v=p.d,m=dn(250,2600,v),g=p.level+4+3*tn(f/600,d/600,3)+i.hillAmplitude*m*(tn(f/2400+7,d/2400,4)-.25),y=u(f,d,!1),M=Math.max(g,p.level+3)+y.h,S=p.level+.8+Math.max(0,v)*.07+Math.max(0,v-90)*.6;v<0?M=p.level-2.5+2.5*dn(-25,0,v):M=Math.min(M,S);let b=v<0?1:0,w=dn(160,20,v)*(1-m),x=22+45*tn(f/700+3,d/700-9,2),_=dn(x,6,v)*(1-m),P=y.rock,T=c(f,d);if(T&&T.k>0){let N=p.level+.6+T.h*(.55+.45*(1-Math.min(1,T.e*T.e)))+1.2*tn(f/120,d/120,2),B=u(f,d,!0),I=p.level-2.5+(N-p.level+2.5)*T.k+B.h*T.k;I>M&&(M=I,b=I<p.level+.05?1:0,w=Math.max(dn(.72,.98,T.e),.12)*(1-dn(8,25,B.h)),_=dn(.84,1,T.e)*(1-dn(8,25,B.h)),P=Math.max(P,dn(10,30,B.h)*.5))}let C=p.fx,E=p.fz;if(T&&T.e<1.6){let{nx:N,nz:B}=T,I=dn(1.6,1,T.e),k=C*N+E*B;C-=N*k*I,E-=B*k*I;let j=Math.hypot(C,E)||1;C/=j,E/=j}let U=b?(p.han?i.flowSpeed.han:i.flowSpeed.stream)*dn(.2,2.2,p.level-M):0;return{h:M,surface:Math.max(M,p.level),depth:M-p.level,water:b,sand:w,beach:_,rock:P,shore:v,level:p.level,flowX:C*U,flowZ:E*U}}return{sample:h,mountains:n,islands:s,segs:o}}function mp(i,e,t,n){let s=Math.log(n/t)/(i-1),r=new Float32Array(1+i*e),o=new Float32Array(r.length),a=1;for(let c=0;c<i;c++){let u=t*Math.exp(s*c),h=c%2*.5;for(let f=0;f<e;f++){let d=(f+h)/e*Math.PI*2;r[a]=Math.cos(d)*u,o[a]=Math.sin(d)*u,a++}}let l=[];for(let c=0;c<e;c++)l.push(0,1+(c+1)%e,1+c);for(let c=0;c<i-1;c++){let u=1+c*e,h=u+e;for(let f=0;f<e;f++){let d=(f+1)%e;l.push(u+f,u+d,h+f),l.push(u+d,h+d,h+f)}}return{xs:r,zs:o,index:l}}function Wi(i){return i*i*.87/(2*6371e3)}function gp(i,e,t,n,s,r,o=6e3){let a=u=>i.sample(e+n*u,t+s*u).water>.5,l=0;for(;l<o&&!a(l);)l+=4;if(l>=o)return{x:0,z:0};let c=Math.max(0,l-4);for(;l-c>.1;){let u=(c+l)/2;a(u)?l=u:c=u}return{x:n*(l-r),z:s*(l-r)}}function xp(i,e){return!e.x&&!e.z?i:{...i,shift:e,sample:(t,n)=>i.sample(t+e.x,n+e.z)}}var yp=[[15,{grass:"#9d916c",reed:"#9f8e68",decid:"#6f6457",pine:"#37452f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}],[75,{grass:"#9a8f66",reed:"#9d8c6a",decid:"#6d6152",pine:"#3a4a31",sand:"#c4b797",rock:"#a29e95",water:"#4f5e62"}],[105,{grass:"#8fa45c",reed:"#a7a87a",decid:"#93a466",pine:"#3e5233",sand:"#c4b797",rock:"#a29e95",water:"#4d6063"}],[135,{grass:"#6f9a45",reed:"#86a05c",decid:"#5f8a3e",pine:"#3a5230",sand:"#c2b593",rock:"#9f9b92",water:"#4a5e60"}],[200,{grass:"#5f8a3a",reed:"#6f9248",decid:"#3f6a2f",pine:"#344a2c",sand:"#c2b593",rock:"#9f9b92",water:"#4b5f5c"}],[260,{grass:"#79904a",reed:"#93995c",decid:"#4f7134",pine:"#354b2d",sand:"#c2b593",rock:"#9f9b92",water:"#4b5d5e"}],[292,{grass:"#ad9a5c",reed:"#c2ad78",decid:"#a5713a",pine:"#3a4c2f",sand:"#c4b797",rock:"#a29e95",water:"#4b5a5f"}],[318,{grass:"#a49470",reed:"#a2906c",decid:"#87674a",pine:"#384a2f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}],[345,{grass:"#9e926d",reed:"#a08f6a",decid:"#716558",pine:"#37452f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}]],Mp=Object.keys(yp[0][1]),yc=yp.map(([i,e])=>[i,Object.fromEntries(Mp.map(t=>[t,new Le(e[t])]))]);function _p(i,e,t){return Math.round((Date.UTC(i,e-1,t)-Date.UTC(i,0,1))/864e5)+1}function Sp(i){let e=yc.length,t=e-1;for(let h=0;h<e;h++)yc[h][0]<=i&&(t=h);let[n,s]=yc[t],[r,o]=yc[(t+1)%e],a=r<=n?r+365:r,l=i<n?i+365:i,c=Math.min(1,Math.max(0,(l-n)/(a-n))),u={};for(let h of Mp)u[h]=s[h].clone().lerp(o[h],c);return u}var Pr=[[15,"#8c8660"],[70,"#9c975e"],[100,"#a7bf5a"],[140,"#7fa046"],[260,"#7d9a44"],[300,"#b3a54a"],[335,"#8c8660"]];function A_(i){let e=Pr.length-1;for(let l=0;l<Pr.length;l++)Pr[l][0]<=i&&(e=l);let[t,n]=Pr[e],[s,r]=Pr[(e+1)%Pr.length],o=s<=t?s+365:s,a=i<t?i+365:i;return new Le(n).lerp(new Le(r),Math.min(1,Math.max(0,(a-t)/(o-t))))}var bp={oak:[[20,"#8a6c4e",.22],[104,"#8a6c4e",.16],[114,"#a9b868",.45],[132,"#6e9846",.95],[170,"#46702f",1],[262,"#4f6d31",1],[292,"#93803c",1],[306,"#9d6c3a",.85],[322,"#8a6646",.45],[340,"#8a6c4e",.25]],zelkova:[[20,"#7a6a55",0],[102,"#7a6a55",0],[110,"#b3c66a",.5],[126,"#7aa24a",1],[200,"#4a7533",1],[272,"#617a3a",1],[292,"#c48a3c",1],[304,"#b86d36",.75],[316,"#9c6c45",.25],[326,"#7a6a55",0]],alder:[[20,"#6f6050",0],[104,"#6f6050",0],[114,"#93b05a",.6],[128,"#5d893e",1],[200,"#3d6531",1],[300,"#56693b",1],[314,"#6f6c45",.55],[328,"#6f6050",0]],maple:[[20,"#76604f",0],[100,"#76604f",0],[108,"#b49a5a",.4],[122,"#86a64c",1],[200,"#4d7a35",1],[280,"#6b7a36",1],[294,"#c4582f",1],[306,"#b8352a",1],[316,"#9a3a2c",.55],[326,"#76604f",0]],cherry:[[20,"#6e5a4c",0],[97,"#6e5a4c",0],[101,"#f1dde0",.7],[109,"#efd9d6",.75],[116,"#90874e",.8],[132,"#5c8540",1],[250,"#56703a",1],[274,"#bb6431",1],[288,"#a34c31",.6],[300,"#6e5a4c",0]],azalea:[[20,"#6c5a4c",0],[91,"#6c5a4c",0],[96,"#d66aa2",.85],[110,"#cf6aa0",.85],[122,"#7f9e4e",1],[200,"#4f7a37",1],[284,"#9a5b34",1],[300,"#8c4b33",.5],[312,"#6c5a4c",0]],lespedeza:[[20,"#7d6c57",0],[110,"#7d6c57",0],[126,"#82a453",1],[222,"#557f3a",1],[236,"#8f6a9e",1],[258,"#6f8243",1],[290,"#b39a4a",1],[308,"#8c7752",.4],[320,"#7d6c57",0]]},vp=Object.fromEntries(Object.entries(bp).map(([i,e])=>[i,e.map(([t,n,s])=>[t,new Le(n),s])]));function Wu(i,e,t){if(i==="pine")return{color:t.pine.clone(),amount:1};if(i==="willow")return{color:A_(e),amount:1};let n=vp[i]||vp.oak,s=n.length,r=s-1;for(let v=0;v<s;v++)n[v][0]<=e&&(r=v);let[o,a,l]=n[r],[c,u,h]=n[(r+1)%s],f=c<=o?c+365:c,d=e<o?e+365:e,p=Math.min(1,Math.max(0,(d-o)/(f-o)));return{color:a.clone().lerp(u,p),amount:l+(h-l)*p}}var LA=["pine","willow",...Object.keys(bp)];function wp(i){let e=i*2654435761>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}var E_={broad:{trunk:3,radius:.27,depth:3,kids:[3,4],spread:40,ratio:.72,up:.22,bend:.18,leaf:2,leafSize:1.9,twig:1,twigSize:2.4,bark:[.33,.29,.25]},vase:{trunk:2.4,radius:.3,depth:3,kids:[3,4],spread:30,ratio:.74,up:.38,bend:.14,leaf:2,leafSize:1.8,twig:1,twigSize:2.3,bark:[.36,.33,.29]},pine:{trunk:7.2,radius:.24,pine:!0,bark:[.45,.27,.18]},alder:{trunk:3.6,radius:.24,depth:3,kids:[3,3],spread:30,ratio:.66,up:.34,bend:.14,leaf:2,leafSize:1.6,twig:1,twigSize:2,bark:[.3,.28,.26]},maple:{trunk:2,radius:.2,depth:3,kids:[3,4],spread:44,ratio:.7,up:.2,bend:.2,leaf:2,leafSize:1.5,twig:1,twigSize:2,bark:[.4,.38,.34]},cherry:{trunk:2.6,radius:.25,depth:3,kids:[3,4],spread:46,ratio:.72,up:.18,bend:.2,leaf:2,leafSize:1.7,twig:1,twigSize:2.2,bark:[.36,.26,.24]},willow:{trunk:2.6,radius:.34,depth:3,kids:[3,4],spread:38,ratio:.7,up:.3,bend:.22,willow:!0,bark:[.34,.31,.26]}},Mc=new L(0,1,0);function Tp(i,e){let t=E_[i],n=wp(e+i.length*101),s={pos:[],nor:[],col:[]},r={pos:[],nor:[],uv:[],card:[]},o=[],a=new L,l=new L,c=new L,u=new L;function h(M,S,b,w,x,_){u.subVectors(S,M).normalize(),c.copy(Math.abs(u.y)<.9?Mc:a.set(1,0,0)).cross(u).normalize();let P=l.copy(u).cross(c).normalize(),T=(C,E,U)=>{let N=U/x*Math.PI*2,B=c.x*Math.cos(N)+P.x*Math.sin(N),I=c.y*Math.cos(N)+P.y*Math.sin(N),k=c.z*Math.cos(N)+P.z*Math.sin(N);return[C.x+B*E,C.y+I*E,C.z+k*E,B,I,k]};for(let C=0;C<x;C++){let E=T(M,b,C),U=T(M,b,C+1),N=T(S,w,C),B=T(S,w,C+1);for(let I of[E,N,U,U,N,B])s.pos.push(I[0],I[1],I[2]),s.nor.push(I[3],I[4],I[5]),s.col.push(t.bark[0]*_,t.bark[1]*_,t.bark[2]*_)}}function f(M,S,b,w,x,_,P,T){let C=_%2*.5,E=_<2?.5:0,U=n(),B=[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]].map(([I,k,j,O])=>({p:[M.x+w.x*I*S+x.x*k*b,M.y+w.y*I*S+x.y*k*b,M.z+w.z*I*S+x.z*k*b],uv:[C+j*.5,E+O*.5]}));for(let I of[0,1,2,0,2,3])r.pos.push(...B[I].p),r.uv.push(...B[I].uv),r.nor.push(0,0,0),r.card.push(P,U,T)}function d(){let M=new L(n()-.5,n()-.5,n()-.5).normalize(),S=new L(n()-.5,n()-.5,n()-.5).cross(M).normalize();return[M,S]}function p(M,S,b,w,x){let _=x<=1?2:1,P=M.clone(),T=S.clone(),C=x===0?7:x===1?5:4;for(let U=0;U<_;U++){T.add(new L((n()-.5)*t.bend,t.up*.5,(n()-.5)*t.bend)).normalize();let N=P.clone().addScaledVector(T,b/_),B=w*(1-.35*(U/_)),I=w*(1-.35*((U+1)/_));h(P,N,B,I,C,.85+.3*n()),P=N}if(x>=t.depth){o.push({p:P,d:T});return}let E=t.kids[0]+Math.floor(n()*(t.kids[1]-t.kids[0]+1));for(let U=0;U<E;U++){let N=x===0?1:.55+.45*n(),B=M.clone().lerp(P,N),I=U*2.39996+n()*.6,k=(t.spread+(n()-.5)*16)*Math.PI/180,j=T.clone(),O=new L().copy(Math.abs(j.y)<.9?Mc:new L(1,0,0)).cross(j).normalize(),z=j.clone().cross(O).normalize(),Y=j.clone().multiplyScalar(Math.cos(k)).addScaledVector(O,Math.sin(k)*Math.cos(I)).addScaledVector(z,Math.sin(k)*Math.sin(I)).normalize();p(B,Y,b*(t.ratio+(n()-.5)*.12),w*.62,x+1)}}if(t.pine){let M=n()*Math.PI*2,S=new L(Math.cos(M),0,Math.sin(M)),b=new L(Math.cos(M+2.2+n()),0,Math.sin(M+2.2+n())),w=new L(0,-.3,0),x=new L(0,1,0).addScaledVector(S,.28+n()*.2).normalize(),_=7,P=t.trunk+1.2;for(let T=0;T<_;T++){let C=T/_;x.addScaledVector(C<.45?S:b,.09).add(new L((n()-.5)*.12,.12,(n()-.5)*.12)).normalize();let E=w.clone().addScaledVector(x,P/_),U=.62+.55*C;if(h(w,E,t.radius*(1-.72*C),t.radius*(1-.72*(T+1)/_),T<3?7:5,U),T>=3){let N=T===_-1?3:2+Math.floor(n()*2);for(let B=0;B<N;B++){let I=T*2.39996+B*(Math.PI*2/N)+(n()-.5)*.8,k=(T-3)/(_-4),j=new L(Math.cos(I),-.08+k*.55+n()*.2,Math.sin(I)).normalize(),O=(2.6+n()*1.2)*(1.05-k*.6),z=E.clone().addScaledVector(j,O*.6);h(E,z,t.radius*.32*(1-k*.3),t.radius*.18,4,.9);for(let Y=0;Y<2;Y++){let te=I+(Y?.55:-.55)+(n()-.5)*.3,J=new L(Math.cos(te),j.y+.25+n()*.15,Math.sin(te)).normalize(),ee=z.clone().addScaledVector(J,O*(.42+n()*.15));h(z,ee,t.radius*.16,.03,4,.95),o.push({p:ee,d:J,w:1.25-k*.35})}}}w=E}for(let T=0;T<3;T++){let C=M+T*2.1;o.push({p:w.clone().add(new L(Math.cos(C)*.7,.2+n()*.3,Math.sin(C)*.7)),d:Mc.clone(),w:.85})}for(let T of o){let C=T.w||1,E=T.p.clone().add(new L(0,.25,0));for(let U=0;U<2;U++){let N=new L(n()-.5,(n()-.5)*.25,n()-.5).normalize(),B=new L(n()-.5,.18+n()*.2,n()-.5).cross(N).normalize();f(E.clone().add(new L((n()-.5)*.5,U*.35,(n()-.5)*.5)),(1.7+n()*.6)*C,(1.3+n()*.4)*C,N,B,2,2,.5)}for(let U=0;U<2;U++){let N=n()*Math.PI,B=new L(Math.cos(N),0,Math.sin(N)),I=new L(-Math.sin(N)*.6,.8,Math.cos(N)*.6).normalize();f(E.clone().add(new L(0,.1,0)),(1.4+n()*.5)*C,(.8+n()*.3)*C,B,I,2,2,.5)}}}else{p(new L(0,-.3,0),new L((n()-.5)*.12,1,(n()-.5)*.12).normalize(),t.trunk+.3,t.radius,0);for(let M of o){if(t.willow){let S=new L(M.p.x,0,M.p.z),b=S.length();for(let w=0;w<2;w++){let x=b>.1?Math.atan2(S.z,S.x)+Math.PI/2+(n()-.5)*1.2:n()*Math.PI*2,_=new L(Math.cos(x),0,Math.sin(x)),P=1.8+n()*1.4,T=M.p.clone().add(new L((n()-.5)*.6,-P/2+.3,(n()-.5)*.6));f(T,.9+n()*.4,P,_,Mc,3,3,1.4)}continue}for(let S=0;S<t.twig;S++){let[b,w]=d();f(M.p.clone().addScaledVector(M.d,.6),t.twigSize,t.twigSize,b,w,1,0,.6)}for(let S=0;S<t.leaf;S++){let[b,w]=d(),x=M.p.clone().add(new L((n()-.5)*1.2,(n()-.2)*.9,(n()-.5)*1.2));f(x,t.leafSize*(.85+.3*n()),t.leafSize*(.85+.3*n()),b,w,0,1,1)}}}let v=new L;for(let M of o)v.add(M.p);v.divideScalar(Math.max(1,o.length)),v.y-=.8;let m=new L;for(let M=0;M<r.pos.length;M+=3)m.set(r.pos[M]-v.x,r.pos[M+1]-v.y,r.pos[M+2]-v.z).normalize(),m.y=m.y*.7+.3,m.normalize(),r.nor[M]=m.x,r.nor[M+1]=m.y,r.nor[M+2]=m.z;let g=new Rt;g.setAttribute("position",new ot(s.pos,3)),g.setAttribute("normal",new ot(s.nor,3)),g.setAttribute("color",new ot(s.col,3));let y=new Rt;return y.setAttribute("position",new ot(r.pos,3)),y.setAttribute("normal",new ot(r.nor,3)),y.setAttribute("uv",new ot(r.uv,2)),y.setAttribute("aCard",new ot(r.card,3)),g.computeBoundingSphere(),y.computeBoundingSphere(),{bark:g,cards:y}}function Ap(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i*2;let t=e.getContext("2d"),n=wp(7),s=a=>`rgb(${a},${a},${a})`;t.save(),t.translate(0,0);for(let a=0;a<420;a++){let l=n()*Math.PI*2,c=Math.sqrt(n())*i*.44,u=i/2+Math.cos(l)*c,h=i/2+Math.sin(l)*c*.9,f=(h-i*.1)/(i*.8);t.fillStyle=s(Math.round(150+105*(1-f*.6)*(.75+.25*n()))),t.beginPath(),t.ellipse(u,h,4+n()*5,2+n()*2.5,n()*Math.PI,0,Math.PI*2),t.fill()}t.restore(),t.save(),t.translate(i,0),t.strokeStyle=s(225),t.lineCap="round";let r=(a,l,c,u,h,f)=>{let d=a+Math.cos(c)*u,p=l-Math.sin(c)*u;if(t.lineWidth=h,t.beginPath(),t.moveTo(a,l),t.lineTo(d,p),t.stroke(),f>=5)return;let v=2+(n()<.4?1:0);for(let m=0;m<v;m++)r(d,p,c+(n()-.5)*1.3,u*(.62+n()*.15),Math.max(.6,h*.65),f+1)};for(let a=0;a<4;a++)r(i/2+(n()-.5)*30,i-4,Math.PI/2+(n()-.5)*.9,i*.22,3,0);t.restore(),t.save(),t.translate(0,i),t.lineCap="round";for(let a=0;a<46;a++){let l=i*.12+n()*i*.76,c=i*.2+n()*i*.6;t.strokeStyle=s(Math.round(150+n()*100)),t.lineWidth=1.4;for(let u=0;u<26;u++){let h=n()*Math.PI*2,f=10+n()*14;t.beginPath(),t.moveTo(l,c),t.lineTo(l+Math.cos(h)*f,c+Math.sin(h)*f*.6),t.stroke()}}t.restore(),t.save(),t.translate(i,i);for(let a=0;a<64;a++){let l=10+n()*(i-20),c=2+n()*i*.3,u=(i-c)*(.45+n()*.5),h=(n()-.5)*.25;t.strokeStyle=s(Math.round(170+n()*80)),t.fillStyle=t.strokeStyle,t.lineWidth=2,t.beginPath(),t.moveTo(l,c);for(let d=0;d<u;d+=6)l+=h*6+(n()-.5)*1.5,c+=6,t.lineTo(l,c);t.stroke();let f=c-u;for(let d=0;d<u;d+=5)t.fillRect(l-h*(u-d)-1.5+(n()-.5)*4,f+d,2.5,4)}t.restore();let o=new Pn(e);return o.colorSpace=Gt,o.anisotropy=2,o}var Ep=4e3,R_=6500,C_=45,P_=900,Rp=i=>Math.max(4.5,i*.015),I_=i=>Math.max(7,i*.03),L_=520,D_=400,N_={oak:[["broad",1],["broad",2]],zelkova:[["vase",3]],alder:[["alder",1]],maple:[["maple",1]],cherry:[["cherry",1]],pine:[["pine",1],["pine",2]],willow:[["willow",1],["willow",2]]},U_={pine:1.2,willow:1.05,maple:1,cherry:1.05};function Tn(i,e){let t=Math.imul(i^2654435769,2246822507)^Math.imul(e+17,3266489909);return t=Math.imul(t^t>>>15,668265263),((t^t>>>13)>>>0)/4294967295}function Xu(i){let e=i.getAttribute("position").count;return i.setAttribute("color",new Vt(new Float32Array(e*3).fill(1),3)),i}function Cp(i){let e=new mr(1,i),t=e.getAttribute("position"),n=new L;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=.82+.3*tn(n.x*2.3+5,n.z*2.3+n.y*1.7,2);t.setXYZ(s,n.x*r,n.y*r*.85,n.z*r)}return e.computeVertexNormals(),Xu(e)}function Pp(i){let e=i?new oo(1,0):new mr(1,0),t=e.getAttribute("position"),n=new L;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=.8+.35*tn(n.x*2.1+3,n.z*2.1-n.y*1.3,2),o=n.y<0?.62:1;t.setXYZ(s,n.x*r*.46*o,.62+n.y*.38*r,n.z*r*.46*o)}return e.computeVertexNormals(),Xu(e)}function Ip(i,{model:e,groundY:t,siteH:n,shading:s}){let r=[],o=i?.quality?.tier==="low"?1.4:1,a=0;for(let V=C_;V<R_;V+=Rp(V)*o){let ne=Rp(V)*o,Q=Math.min(1,(ne/I_(V))**2),K=Math.max(8,Math.round(Math.PI*2*V/ne));for(let me=0;me<K;me++){a++;let he=(me+Tn(a,1))/K*Math.PI*2,q=V+(Tn(a,2)-.5)*ne,se=Math.cos(he)*q,ge=Math.sin(he)*q,xe=e.sample(se,ge);if(xe.water>.5||xe.rock>.5||(xe.beach||0)>.6)continue;let be=xe.h-xe.level,Ge=Math.max(0,(be-7)/16+(tn(se/160,ge/160,3)-.5)*.8),ce=Math.max(0,(tn(se/420+13,ge/420-5,3)-.6)*4),Se=Math.min(1,Ge+ce)*(1-xe.sand*.9),Te=xe.shore>0&&xe.shore<70?1-xe.shore/70:0,Ie=null,Z=Tn(a,3),Ze=Math.min(1,Se*1.6)*.96,De=Z<Ze;if(De)if(tn(se/260+31,ge/260,3)*.7+tn(se/900,ge/900+7,2)*.3>.4+Tn(a,4)*.14)Ie="pine";else{let A=Tn(a,13);be<6?Ie=A<.22?"alder":A<.42?"zelkova":A<.5?"cherry":"oak":Ie=A<.1?"maple":A<.18?"cherry":"oak"}else if(q<Ep&&Z<Ze+(Te*.6+xe.sand*.05)*Q)Ie=Tn(a,14)<.78?"willow":"alder";else if(q<Ep&&Tn(a,10)<.07*Q){let A=Tn(a,5);Ie=A<.45?"zelkova":A<.62?"oak":A<.7?"cherry":"willow"}let pe=!1;if(!Ie&&q<P_&&Tn(a,12)<.1*Q*(1-xe.sand*.7)&&(Ie=Tn(a,15)<.25+Se*1.5?"azalea":"lespedeza",pe=!0),!Ie)continue;let re=q<L_&&!pe,Ne=re?1:1+q/2200,Ae=t+(xe.h-n)-Wi(q)-(re?.1:.4),ze=(pe?.3+.18*Tn(a,6):.8+.4*Tn(a,6))*Ne,D=De&&!re?Math.max(3.1*ze,.62*ne*(.9+.25*Tn(a,11))):0;r.push({kind:Ie,near:re,bush:pe,x:se,y:Ae,z:ge,size:ze,clump:D,tone:Tn(a,7),turn:Tn(a,8)*Math.PI*2,pick:Tn(a,9)})}}if(r.length===0)return null;let l=r.filter(V=>V.near).sort((V,ne)=>V.x*V.x+V.z*V.z-ne.x*ne.x-ne.z*ne.z);for(let V=D_;V<l.length;V++)l[V].near=!1;let c=new et,u=new xt,h=new L,f=new L,d=new L(0,1,0),p=new Qe;p.name="outside-trees";let v=[],m=(V,ne)=>(V.count=ne,V.frustumCulled=!1,V.instanceMatrix.needsUpdate=!0,v.push(V),p.add(V),V),g=Ap();s.card.uniforms.uAtlas.value=g;let y=g?r.filter(V=>V.near):[],M=[];for(let[V,ne]of Object.entries(N_))ne.forEach(([Q,K],me)=>{let he=y.filter(be=>be.kind===V&&Math.floor(be.pick*ne.length)===me);if(!he.length)return;let q=Tp(Q,K);q.cards.setAttribute("aLeaf",new bs(new Float32Array(he.length*4),4));let se=m(new Cn(q.bark,s.bark,he.length),he.length),ge=m(new Cn(q.cards,s.card,he.length),he.length),xe=U_[V]||1.15;he.forEach((be,Ge)=>{u.setFromAxisAngle(d,be.turn),c.compose(h.set(be.x,be.y,be.z),u,f.setScalar(be.size*xe)),se.setMatrixAt(Ge,c),ge.setMatrixAt(Ge,c)}),M.push({kind:V,mine:he,bark:se,cards:ge,leaf:q.cards.getAttribute("aLeaf")})});let S=g?r.filter(V=>!V.near):r,b=7,w=S.filter(V=>V.clump<b),x=S.filter(V=>V.kind==="pine"),_=S.filter(V=>V.kind!=="pine"),P=2e3,T=x.filter(V=>Math.hypot(V.x,V.z)<P),C=x.filter(V=>Math.hypot(V.x,V.z)>=P),E=V=>!V.bush&&Math.hypot(V.x,V.z)<900,U=_.filter(E),N=_.filter(V=>!E(V)),B=m(new Cn(Xu(new On(.16,.24,1,5).translate(0,.5,0)),s.bark,Math.max(1,w.length)),w.length),I=m(new Cn(Cp(1),s.bark,Math.max(1,U.length)),U.length),k=m(new Cn(Cp(0),s.bark,Math.max(1,N.length)),N.length),j=m(new Cn(Pp(!1),s.bark,Math.max(1,T.length)),T.length),O=m(new Cn(Pp(!0),s.bark,Math.max(1,C.length)),C.length);w.forEach((V,ne)=>{let Q=V.kind==="pine"?4.2:V.kind==="willow"?2.6:3.6;u.setFromAxisAngle(d,V.turn),c.compose(h.set(V.x,V.y,V.z),u,f.set(V.size*1.3,Q*V.size,V.size*1.3)),B.setMatrixAt(ne,c)});let z=V=>(ne,Q)=>{let K=ne.kind==="willow";if(u.setFromAxisAngle(d,ne.turn),ne.clump>=b){let me=Math.max(5,ne.clump*.45),he=(10+5*ne.tone)*(1+Math.hypot(ne.x,ne.z)/6e3);c.compose(h.set(ne.x,ne.y+he-me,ne.z),u,f.set(ne.clump,me,ne.clump))}else{let me=Math.max((K?3.6:3.1)*ne.size,ne.clump),he=(K?2.6:3.6)*ne.size+me*(K?.55:.7);c.compose(h.set(ne.x,ne.y+he,ne.z),u,f.set(me,me*(K?.9:1.15),me))}V.setMatrixAt(Q,c)};U.forEach(z(I)),N.forEach(z(k));let Y=V=>(ne,Q)=>{if(u.setFromAxisAngle(d,ne.turn),ne.clump>=b){let K=(13+5*ne.tone)*(1+Math.hypot(ne.x,ne.z)/6e3),me=ne.clump/.42;c.compose(h.set(ne.x,ne.y-1.5,ne.z),u,f.set(me,K,me))}else{let K=11*ne.size;c.compose(h.set(ne.x,ne.y+2.2*ne.size,ne.z),u,f.set(K*.55,K,K*.55))}V.setMatrixAt(Q,c)};T.forEach(Y(j)),C.forEach(Y(O));let te=new Le,J=new Le("#4a3f36"),ee=new Le().setRGB(.36,.31,.27),fe=new Le("#6f6457"),G=new Map;function W(V,ne){G.clear();let Q=he=>(G.has(he)||G.set(he,Wu(he,ne,V)),G.get(he));for(let he of M)he.mine.forEach((q,se)=>{let ge=.82+.36*q.tone;he.bark.setColorAt(se,te.setScalar(ge)),he.cards.setColorAt(se,te.setScalar(ge));let xe=Wu(he.kind,ne+(q.pick-.5)*8,V);he.leaf.setXYZW(se,xe.color.r,xe.color.g,xe.color.b,xe.amount)}),he.leaf.needsUpdate=!0,he.bark.instanceColor.needsUpdate=!0,he.cards.instanceColor.needsUpdate=!0;s.card.uniforms.uTwigColor.value.copy(ee),w.forEach((he,q)=>B.setColorAt(q,te.copy(J).multiplyScalar(.8+.4*he.tone)));let K=he=>(q,se)=>{let ge=Q(q.kind);q.kind==="willow"?te.copy(ge.color).lerp(V.decid,.4):te.copy(fe).lerp(ge.color,Math.min(1,ge.amount*1.15)),he.setColorAt(se,te.multiplyScalar(q.clump>=b?.62+.55*q.tone:.8+.4*q.tone))};U.forEach(K(I)),N.forEach(K(k));let me=he=>(q,se)=>he.setColorAt(se,te.copy(V.pine).multiplyScalar(q.clump>=b?.7+.5*q.tone:.85+.3*q.tone));T.forEach(me(j)),C.forEach(me(O));for(let he of[B,I,k,j,O])he.instanceColor&&(he.instanceColor.needsUpdate=!0)}return{object3d:p,paint:W,count:r.length,near:y.length}}var Lp=Math.PI/180,Wn=180/Math.PI,In=i=>(i%360+360)%360,pt=i=>Math.sin(i*Lp),Ct=i=>Math.cos(i*Lp);function Dp(i){return i.getTime()/864e5+24405875e-1}function qu(i,e=en.lon){let t=Dp(i)-2451545;return In(280.46061837+360.98564736629*t+e)}function z_(i,e,t,n=en.lat,s=en.lon){let r=In(qu(t,s)-i),o=pt(e)*pt(n)+Ct(e)*Ct(n)*Ct(r),a=Math.asin(Math.max(-1,Math.min(1,o)))*Wn,l=-Ct(e)*pt(r),c=pt(e)*Ct(n)-Ct(e)*pt(n)*Ct(r);return{azimuth:In(Math.atan2(l,c)*Wn),elevation:a}}function O_(i){let e=282.9404+470935e-10*i,t=.016709-1151e-12*i,n=In(356.047+.9856002585*i),s=n+t*Wn*pt(n)*(1+t*Ct(n)),r=Ct(s)-t,o=Math.sqrt(1-t*t)*pt(s),a=Math.atan2(o,r)*Wn;return{lon:In(a+e),M:n,w:e}}function Np(i,e=en.lat,t=en.lon){let n=Dp(i)-24515435e-1,s=In(125.1228-.0529538083*n),r=5.1454,o=In(318.0634+.1643573223*n),a=60.2666,l=.0549,c=In(115.3654+13.0649929509*n),u=c+l*Wn*pt(c)*(1+l*Ct(c));for(let te=0;te<5;te++)u=u-(u-l*Wn*pt(u)-c)/(1-l*Ct(u));let h=a*(Ct(u)-l),f=a*Math.sqrt(1-l*l)*pt(u),d=Math.atan2(f,h)*Wn,p=Math.hypot(h,f),v=p*(Ct(s)*Ct(d+o)-pt(s)*pt(d+o)*Ct(r)),m=p*(pt(s)*Ct(d+o)+Ct(s)*pt(d+o)*Ct(r)),g=p*pt(d+o)*pt(r),y=Math.atan2(m,v)*Wn,M=Math.atan2(g,Math.hypot(v,m))*Wn,S=O_(n),b=S.M,w=In(b+S.w),x=In(s+o+c),_=In(x-w),P=In(x-s);y+=-1.274*pt(c-2*_)+.658*pt(2*_)-.186*pt(b)-.059*pt(2*c-2*_)-.057*pt(c-2*_+b)+.053*pt(c+2*_)+.046*pt(2*_-b)+.041*pt(c-b)-.035*pt(_)-.031*pt(c+b)-.015*pt(2*P-2*_)+.011*pt(c-4*_),M+=-.173*pt(P-2*_)-.055*pt(c-P-2*_)-.046*pt(c+P-2*_)+.033*pt(P+2*_)+.017*pt(2*c+P),p+=-.58*Ct(c-2*_)-.46*Ct(2*_),y=In(y);let T=23.4393-3563e-10*n,C=Ct(y)*Ct(M),E=pt(y)*Ct(M)*Ct(T)-pt(M)*pt(T),U=pt(y)*Ct(M)*pt(T)+pt(M)*Ct(T),N=In(Math.atan2(E,C)*Wn),B=Math.atan2(U,Math.hypot(C,E))*Wn,I=z_(N,B,i,e,t),k=Math.asin(1/p)*Wn,j=I.elevation-k*Ct(I.elevation),O=Math.acos(Math.max(-1,Math.min(1,Ct(M)*Ct(y-S.lon))))*Wn,z=(1-Ct(O))/2,Y=In(y-S.lon)<180;return{ra:N,dec:B,azimuth:I.azimuth,elevation:j,distanceKm:p*6378.14,illuminated:z,waxing:Y,eclLon:y,eclLat:M}}var Yu=[["\uC2DC\uB9AC\uC6B0\uC2A4",101.287,-16.716,-1.46,.3],["\uC544\uB974\uD06C\uD22C\uB8E8\uC2A4",213.915,19.182,-.05,.8],["\uC9C1\uB140\uC131(\uBCA0\uAC00)",279.234,38.784,.03,.2],["\uCE74\uD3A0\uB77C",79.172,45.998,.08,.6],["\uB9AC\uAC94",78.634,-8.202,.13,.1],["\uD504\uB85C\uD0A4\uC628",114.825,5.225,.34,.45],["\uBCA0\uD154\uAC8C\uC6B0\uC2A4",88.793,7.407,.5,1],["\uACAC\uC6B0\uC131(\uC54C\uD0C0\uC774\uB974)",297.696,8.868,.76,.35],["\uC54C\uB370\uBC14\uB780",68.98,16.509,.86,.9],["\uC2A4\uD53C\uCE74",201.298,-11.161,.97,.1],["\uC548\uD0C0\uB808\uC2A4",247.352,-26.432,1,1],["\uD3F4\uB8E9\uC2A4",116.329,28.026,1.14,.75],["\uD3EC\uB9D0\uD558\uC6B0\uD2B8",344.413,-29.622,1.16,.35],["\uB370\uB124\uBE0C",310.358,45.28,1.25,.3],["\uB808\uAD74\uB8E8\uC2A4",152.093,11.967,1.35,.2],["\uCE74\uC2A4\uD1A0\uB974",113.65,31.888,1.58,.3],["\uBCA8\uB77C\uD2B8\uB9AD\uC2A4",81.283,6.35,1.64,.15],["\uC54C\uB2D0\uB78C",84.053,-1.202,1.69,.1],["\uC54C\uB2C8\uD0C0\uD06C",85.19,-1.943,1.74,.1],["\uBBFC\uD0C0\uCE74",83.002,-.299,2.23,.1],["\uC0AC\uC774\uD504",86.939,-9.67,2.06,.1],["\uBD81\uADF9\uC131",37.955,89.264,1.98,.55],["\uB450\uBCA0",165.932,61.751,1.79,.7],["\uBA54\uB77C\uD06C",165.46,56.382,2.37,.3],["\uD398\uD06C\uB2E4",178.458,53.695,2.44,.3],["\uBA54\uADF8\uB808\uC988",183.857,57.033,3.31,.3],["\uC54C\uB9AC\uC624\uC2A4",193.507,55.96,1.77,.3],["\uBBF8\uC790\uB974",200.981,54.925,2.27,.3],["\uC54C\uCE74\uC774\uB4DC",206.885,49.313,1.86,.2],["\uC170\uB2E4\uB974",10.127,56.537,2.24,.7],["\uCE74\uD504",2.295,59.15,2.28,.4],["\uAC10\uB9C8 \uCE74\uC2DC\uC624\uD398\uC774\uC544",14.177,60.717,2.15,.2],["\uB8E8\uD06C\uBC14",21.454,60.235,2.68,.35],["\uC138\uAE34",28.599,63.67,3.37,.25]];var Up=`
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
${Up}
vec3 lightAt(vec3 n) {
  float ndl = max(dot(n, uSunDir), 0.0);
  return (uAmb * (0.62 + 0.38 * n.y) + uSun * ndl) * RECIPROCAL_PI;
}
// \uBA3C \uACF3\uC77C\uC218\uB85D \uC9C0\uD3C9\uC120 \uD558\uB298\uC0C9\uC73C\uB85C \uD750\uB824\uC838\uC694.
vec3 aerial(vec3 c, float d) {
  float h = 1.0 - exp(-d / uHazeDist);
  return mix(c, uHorizon * vec3(0.95, 0.98, 1.03), h * 0.96);
}`,F_=`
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
}`,B_=`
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
}`,k_=`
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
}`,G_=`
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
}`,Go=12,V_=`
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
}`,H_=`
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
}`,W_=`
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
}`,X_=`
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
}`,q_=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww; // \uAC00\uC7A5 \uBA3C \uACF3\uC5D0 \uADF8\uB824\uC694
}`,Y_=`
#include <common>
${Up}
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
}`;function zp(i){let e={uSunDir:{value:new L(0,1,0)},uSun:{value:new Le},uAmb:{value:new Le},uHorizon:{value:new Le},uZenith:{value:new Le},uHazeDist:{value:i},uTime:{value:0},uMoonDir:{value:new L(0,-1,0)},uMoonLight:{value:new Le(0,0,0)}},t=(p,v,m={},g={})=>new vt({uniforms:{...e,...m},vertexShader:p,fragmentShader:v,...g}),n=new Dn(new Uint8Array([0]),1,1,as);n.needsUpdate=!0;let s=t(F_,B_,{uWater:{value:new Le(5003872)},uRoadMap:{value:n},uRoadMin:{value:new Be},uRoadSize:{value:new Be(1,1)},uRoadOn:{value:0},uRoadReach:{value:3},uRoadHalf:{value:2},uRoadColor:{value:new Le("#8d7859")}},{vertexColors:!0}),r=t(k_,G_,{},{vertexColors:!0}),o=t(V_,H_,{uLampPos:{value:Array.from({length:Go},()=>new gt)},uLampCol:{value:Array.from({length:Go},()=>new gt)},uLampOn:{value:0},uGlow:{value:0}},{vertexColors:!0}),a=t(W_,X_,{uAtlas:{value:null},uTwigColor:{value:new Le}},{side:an}),l=t(q_,Y_,{uCloud:{value:new gt},uWind:{value:new Be},uSunTrue:{value:new L(0,1,0)},uSunDisc:{value:new Le(0,0,0)},uStars:{value:0},uLst:{value:0},uLat:{value:en.lat*Math.PI/180},uBright:{value:Yu.map(([,p,v,m])=>{let g=p*Math.PI/180,y=v*Math.PI/180;return new gt(Math.cos(y)*Math.cos(g),Math.cos(y)*Math.sin(g),Math.sin(y),.05*1.8**(5.5-m))})},uBrightCol:{value:Yu.map(([,,,,p])=>new Le().setRGB(.75,.85,1).lerp(new Le().setRGB(1,.72,.5),p))}},{depthWrite:!1,side:1}),c=new Le(.55,.68,.95),u=-1e9,h=null,f=new L;function d(p,v){let m=p.sun,g=p.time?.now?p.time.now():new Date,y=l.uniforms;y.uSunTrue.value.copy(m.dir).normalize();let M=Math.asin(Math.max(-1,Math.min(1,y.uSunTrue.value.y)))*180/Math.PI,S=Math.min(1,Math.max(0,(M+.6)/1.2));y.uSunDisc.value.copy(m.color).multiplyScalar(40*S);let b=Math.min(1,Math.max(0,(-4-M)/10));o.uniforms.uLampOn.value=Math.min(1,Math.max(0,(3-M)/5)),o.uniforms.uGlow.value=Math.min(1,Math.max(0,(1-M)/6));let w=g.getTime();Math.abs(w-u)>5e3&&(u=w,h=Np(g),f.set(...nc(h.azimuth,h.elevation)));let x=Math.min(1,Math.max(0,(h.elevation+.5)/1.5));y.uStars.value=b*b*(1-.45*h.illuminated*x),y.uLst.value=qu(g)*Math.PI/180,e.uMoonDir.value.copy(f);let _=p.scene.background,P=_&&_.isColor?.2126*_.r+.7152*_.g+.0722*_.b:.5,T=x*(b>0?1.1*b+P*.6*(1-b):P*.6);e.uMoonLight.value.setRGB(1,.97,.9).multiplyScalar(T),e.uSunDir.value.copy(m.dir),e.uSunDir.value.y<.02&&(e.uSunDir.value.y=.02),e.uSunDir.value.normalize(),e.uSun.value.copy(m.color).multiplyScalar(m.illuminance);let C=p.scene.background;C&&C.isColor&&(e.uHorizon.value.copy(C),e.uZenith.value.copy(C).multiply(c),e.uAmb.value.copy(C).multiplyScalar(3)),e.uTime.value=(e.uTime.value+v)%3600;let E=p.weather;if(E){l.uniforms.uCloud.value.set(E.low,E.mid,E.high,E.cover);let U=(E.windDir+180)*Math.PI/180,N=Math.min(25,Math.max(2,E.windSpeed*2.5)),B=l.uniforms.uWind.value;B.x=(B.x-Math.sin(U)*N*v)%2e5,B.y=(B.y+Math.cos(U)*N*v)%2e5}}return{terrain:s,bark:r,card:a,sky:l,facade:o,uniforms:e,update:d}}function Op(i,e,t={x:0,z:0}){let n=i.roads;if(!n)return[];let s=([o,a])=>{let l=hs(e,o,a);return[l.x-t.x,l.z-t.z]},r=n.paths.map(([o,a,l])=>{let c=l.map(s);return a&&c.push(c[0]),{name:o,pts:c}});for(let[o,a,l,c]of n.circles??[]){let[u,h]=s([a,l]),f=Math.max(24,Math.ceil(2*Math.PI*c/8)),d=[];for(let p=0;p<=f;p++){let v=p/f*Math.PI*2;d.push([u+Math.cos(v)*c,h+Math.sin(v)*c])}r.push({name:o,pts:d})}return r}function Fp(i,e,t=2){if(!i.length)return null;let n=e/2+1,s=1/0,r=1/0,o=-1/0,a=-1/0;for(let{pts:d}of i)for(let[p,v]of d)s=Math.min(s,p),o=Math.max(o,p),r=Math.min(r,v),a=Math.max(a,v);s-=n+t,r-=n+t,o+=n+t,a+=n+t;let l=Math.ceil((o-s)/t)+1,c=Math.ceil((a-r)/t)+1,u=new Float32Array(l*c).fill(n);for(let{pts:d}of i)for(let p=1;p<d.length;p++){let[v,m]=d[p-1],[g,y]=d[p],M=g-v,S=y-m,b=M*M+S*S||1,w=Math.max(0,Math.floor((Math.min(v,g)-n-s)/t)),x=Math.min(l-1,Math.ceil((Math.max(v,g)+n-s)/t)),_=Math.max(0,Math.floor((Math.min(m,y)-n-r)/t)),P=Math.min(c-1,Math.ceil((Math.max(m,y)+n-r)/t));for(let T=_;T<=P;T++){let C=r+T*t;for(let E=w;E<=x;E++){let U=s+E*t,N=Math.max(0,Math.min(1,((U-v)*M+(C-m)*S)/b)),B=Math.hypot(U-v-M*N,C-m-S*N),I=T*l+E;B<u[I]&&(u[I]=B)}}}let h=new Uint8Array(l*c);for(let d=0;d<h.length;d++)h[d]=Math.round(255*(1-u[d]/n));let f=new Dn(h,l,c,as,cn);return f.wrapS=f.wrapT=Yn,f.magFilter=zt,f.minFilter=oi,f.generateMipmaps=!0,f.needsUpdate=!0,{texture:f,min:new Be(s-t/2,r-t/2),size:new Be(l*t,c*t),reach:n,half:e/2}}function Zu(){let i=[],e=[],t=[],n=new Le;return{add:(o,a,l,c=0,u=0)=>{let h=(o.index?o.toNonIndexed():o).applyMatrix4(a),f=h.getAttribute("position").array,d=h.getAttribute("normal").array;n.set(l);let p=1+c*(Math.sin(u*12.9898)*43758.5453%1);for(let v=0;v<f.length;v+=3)i.push(f[v],f[v+1],f[v+2]),e.push(d[v],d[v+1],d[v+2]),t.push(n.r*p,n.g*p,n.b*p)},build:()=>{let o=new Rt;return o.setAttribute("position",new Vt(new Float32Array(i),3)),o.setAttribute("normal",new Vt(new Float32Array(e),3)),o.setAttribute("color",new Vt(new Float32Array(t),3)),o.computeBoundingSphere(),o}}}var Ku=new L(0,1,0);function Z_(i,e,t,n){let{xs:s,zs:r,index:o,y:a,depth:l}=i,c=[];for(let u=0;u<o.length;u+=3){let h=o[u],f=o[u+1],d=o[u+2],p=Math.min(s[h],s[f],s[d]),v=Math.max(s[h],s[f],s[d]),m=Math.min(r[h],r[f],r[d]),g=Math.max(r[h],r[f],r[d]);v<e-n||p>e+n||g<t-n||m>t+n||c.push(h,f,d)}return(u,h)=>{for(let f=0;f<c.length;f+=3){let d=c[f],p=c[f+1],v=c[f+2],m=s[d],g=r[d],y=(r[p]-r[v])*(m-s[v])+(s[v]-s[p])*(g-r[v]),M=((r[p]-r[v])*(u-s[v])+(s[v]-s[p])*(h-r[v]))/y,S=((r[v]-g)*(u-s[v])+(m-s[v])*(h-r[v]))/y,b=1-M-S;if(!(M<-1e-6||S<-1e-6||b<-1e-6))return{y:M*a(d)+S*a(p)+b*a(v),depth:M*l(d)+S*l(p)+b*l(v)}}return null}}var Xi=(i,e,t,n=new xt,s=new L(1,1,1))=>new et().compose(new L(i,e,t),n,s);function ju(i,e,t){let s=[];for(let h=0;h<=18;h++){let f=h/18*2-1,d=Math.abs(f),p=e/2*(1-.42*d**3),v=p*.72*(1-.35*d**4),m=.28*Math.max(0,(d-.55)/.45)**2,g=t+.3*d*d,y=f*i/2;s.push([[y,g,-p],[y,m+.1,-v],[y,m+.1,v],[y,g,p]])}let r=[],o=(h,f,d,p)=>r.push(h,f,d,h,d,p);for(let h=0;h<18;h++){let f=s[h],d=s[h+1];for(let p=0;p<3;p++)o(f[p],d[p],d[p+1],f[p+1])}o(s[0][0],s[0][1],s[0][2],s[0][3]);let a=s[18];o(a[3],a[2],a[1],a[0]);let l=[];for(let h=0;h<r.length;h+=3)l.push(r[h+2],r[h+1],r[h]);let c=r.concat(l),u=new Rt;return u.setAttribute("position",new Vt(new Float32Array(c.flat()),3)),u.computeVertexNormals(),{geometry:u,sec:s}}function Bp(i,{model:e,groundY:t,siteH:n,shading:s,mesh:r}){let o=i.layout.OUTSIDE.pier;if(!o)return null;let a=e.shift||{x:0,z:0},l=hs(en,o.at[0],o.at[1]),c=l.x-a.x,u=l.z-a.z,h=r?Z_(r,c,u,900):null,f=h?(D,A)=>(h(D,A)?.depth??1)<0:(D,A)=>e.sample(D,A).water>.5,d=f(c,u),p=null;for(let D=0;D<72;D++){let A=D/72*Math.PI*2,$=Math.sin(A),Me=-Math.cos(A);for(let de=1;de<400;de+=1)if(f(c+$*de,u+Me*de)!==d){(!p||de<p.s)&&(p={s:de,ux:$,uz:Me});break}}if(!p)return null;let v=p.s-1;for(;v<p.s&&f(c+p.ux*v,u+p.uz*v)===d;)v+=.1;let m=c+p.ux*v,g=u+p.uz*v,y=d?-p.ux:p.ux,M=d?-p.uz:p.uz,S=m,b=g,w=Wi(Math.hypot(S,b)),x=D=>t+(D-n)-w,_=(D,A)=>h?.(D,A)?.y??x(e.sample(D,A).surface),P=_(S+y*1.5,b+M*1.5),T=o.landward,C=S-y*T,E=b-M*T,U=Math.max(P+o.deck,_(C,E)+.12),N=Math.atan2(y,M)-Math.PI/2,B=new xt().setFromAxisAngle(Ku,N),I=(D,A)=>[y*D-M*A,M*D+y*A],k=(D,A)=>{let[$,Me]=I(D,A),de=C+$,we=E+Me;return _(de,we)-(f(de,we)?2.5:0)},j=Zu(),O=o.width,z=o.length,Y=new On(o.postR,o.postR*1.1,1,8),te=[];for(let D=.4;D<=z+.01;D+=o.postEvery)te.push(D);z-te[te.length-1]>.5&&te.push(z-.15),te.forEach((D,A)=>{for(let de of[-O/2+.08,O/2-.08]){let we=k(D,de)-.3,Ce=U+(A===te.length-1?.55:-.05),[F,ie]=I(D,de);j.add(Y,Xi(F,(we+Ce)/2,ie,new xt,new L(1,Ce-we,1)),"#4d4033",.12,D*7+de)}let[$,Me]=I(D,0);j.add(new Mt(.14,.16,O),Xi($,U-.2,Me,B),"#54463a",.1,D)});for(let D of[-O/2+.25,O/2-.25]){let[A,$]=I(z/2,D);j.add(new Mt(z,.16,.1),Xi(A,U-.1,$,B),"#5a4b3d",.08,D)}let J=new Mt(.22,.05,O);for(let D=.12,A=0;D<z;D+=.245,A++){let[$,Me]=I(D,0);j.add(J,Xi($,U-.025,Me,B),"#8b7860",.16,A+.5)}let ee=new Qe;ee.name="outside-pier";let fe=new qe(j.build(),s.bark);fe.position.set(C,0,E),fe.userData.static=!0,ee.add(fe);let G=o.boat,W=o.boatSide,V=z-G.length/2-1.2,ne=W*(O/2+G.beam/2+.25),Q=Zu(),K=ju(G.length,G.beam,G.depth),me=G.draft,he=B.clone(),q=Xi(0,-me,0,he);Q.add(K.geometry,q,"#5f4c39",0,0);for(let D=0;D<K.sec.length-1;D++)for(let A of[0,3]){let $=new L(...K.sec[D][A]),Me=new L(...K.sec[D+1][A]),de=$.clone().add(Me).multiplyScalar(.5),we=$.distanceTo(Me),Ce=Me.clone().sub($).normalize(),F=new xt().setFromUnitVectors(new L(1,0,0),Ce);Q.add(new Mt(we+.02,.05,.07),new et().multiplyMatrices(q,Xi(de.x,de.y+.02,de.z,F)),"#6e5944",0,D)}for(let D of[-.55,0,.5]){let A=Math.abs(D),$=G.beam/2*(1-.42*A**3);Q.add(new Mt(.24,.05,$*2-.06),new et().multiplyMatrices(q,Xi(D*G.length/2,G.depth-.14+.3*A*A,0)),"#7a6650",0,D)}let se=new xt().setFromUnitVectors(Ku,new L(1,.06,.12).normalize());Q.add(new On(.03,.035,G.length*.62,6),new et().multiplyMatrices(q,Xi(0,G.depth*.55,-G.beam*.12,se)),"#6a5a45",0,0);let ge=new qe(Q.build(),s.bark),[xe,be]=I(V,ne),Ge=_(C+xe,E+be);ge.position.set(C+xe,Ge,E+be),ee.add(ge);let ce=Zu(),[Se,Te]=I(te[te.length-1],W*(O/2-.08)),Ie=new L(C+Se,U+.5,E+Te),Z=new L(G.length/2-.3,G.depth+.25-me,0).applyQuaternion(he),Ze=new L(C+xe,Ge,E+be).add(Z),De=Ie.distanceTo(Ze),pe=new xt().setFromUnitVectors(Ku,Ie.clone().sub(Ze).normalize()),re=Ie.clone().add(Ze).multiplyScalar(.5);ce.add(new On(.018,.018,De,5),Xi(re.x,re.y,re.z,pe),"#8a7b5e",0,0);let Ne=new qe(ce.build(),s.bark);ee.add(Ne);let Ae=0;function ze(D){Ae+=D;let A=Math.sin(Ae*1.3)*.025+Math.sin(Ae*.47+1)*.015;ge.position.y=Ge+A}return{object3d:ee,update:ze,info:{rootX:C,rootZ:E,dx:y,dz:M,deckTop:U,waterY:P,shoreFromMark:d?-v:v}}}var Nt={concrete:0,wood:1,metal:2,glass:3,lamp:4,plaster:5,floor:6},Lt=(i,e,t=!1)=>({m:i,inside:t,color:new Le(e)});function Ei(){let i=[],e=[],t=[],n=[],s=new et,r=new xt,o=new L(1,1,1),a=new L(0,0,1);function l(p,v){let m=p.index?p.toNonIndexed():p,g=m.attributes.position.array,y=m.attributes.normal.array;for(let M=0;M<g.length;M+=9){let S=typeof v=="function"?v(y[M],y[M+1],y[M+2]):v;for(let b=0;b<9;b+=3)i.push(g[M+b],g[M+b+1],g[M+b+2]),e.push(y[M+b],y[M+b+1],y[M+b+2]),t.push(S.color.r,S.color.g,S.color.b),n.push(S.m,S.inside?1:0)}m!==p&&m.dispose(),p.dispose()}function c(p,v,m,g,y,M,S){let b=Math.abs(v-p),w=Math.abs(g-m),x=Math.abs(M-y);if(b<1e-4||w<1e-4||x<1e-4)return;let _=new Mt(b,w,x);_.translate((p+v)/2,(m+g)/2,(y+M)/2),l(_,S)}function u(p,v,m,g,y){let M=new L().subVectors(v,p),S=M.length();if(S<1e-4)return;let b=new Mt(m,g,S);r.setFromUnitVectors(a,M.normalize()),b.applyMatrix4(s.compose(new L().addVectors(p,v).multiplyScalar(.5),r,o)),l(b,y)}function h(p,v,m,g,y,M,S,b,w,x){let _=new Set([M,S]);for(let E of w)E.y0>M&&E.y0<S&&_.add(E.y0),E.y1>M&&E.y1<S&&_.add(E.y1);let P=[..._].sort((E,U)=>E-U),T=Math.min(v,v-m*b),C=Math.max(v,v-m*b);for(let E=0;E<P.length-1;E++){let U=P[E],N=P[E+1],B=w.filter(j=>j.y0<=U+1e-6&&j.y1>=N-1e-6).map(j=>[Math.max(g,j.a0),Math.min(y,j.a1)]).filter(([j,O])=>O>j).sort((j,O)=>j[0]-O[0]),I=g,k=(j,O)=>{O-j<1e-4||(p==="x"?c(j,O,U,N,T,C,x):c(T,C,U,N,j,O,x))};for(let[j,O]of B)k(I,j),I=Math.max(I,O);k(I,y)}}function f(p,v,m){let g=p.clone();v&&g.applyMatrix4(v),g.getAttribute("normal")||g.computeVertexNormals(),l(g,m)}function d(){let p=new Rt;return p.setAttribute("position",new ot(i,3)),p.setAttribute("normal",new ot(e,3)),p.setAttribute("color",new ot(t,3)),p.setAttribute("aMat",new ot(n,2)),p.computeBoundingSphere(),p}return{box:c,bar:u,wall:h,geo:f,build:d,get count(){return i.length/3}}}var K_=9342087,j_=15000026,J_=12170410,Q_=10116917,kp=2763822,Gp=[1.5,1.15,.75];function Vp(i,{material:e,terrainAt:t}){let n=i.layout.BUILDING,s=n.core,r=[0,n.second,n.ground],a=(r[0]-r[1])/(2*s.risers),l=(s.risers-1)*s.tread,c=s.x0+s.wall,u=s.x1-s.wall,h=(c+u)/2,f=h-s.midWall/2,d=h+s.midWall/2,p=s.z1,v=p-s.landing,m=v-l,g=m-s.rest,y=g-s.wall,M=n.roofTop+n.parapet,S=2.6,b=n.ground-1.2,w=s.exit,x=Lt(Nt.concrete,K_),_=Lt(Nt.plaster,j_,!0),P=Lt(Nt.floor,J_,!0),T=Lt(Nt.wood,Q_,!0),C=Lt(Nt.metal,kp,!0),E=Lt(Nt.lamp,16773850,!0),U=(ce,Se)=>Se>.5?P:_,N=ce=>(Se,Te,Ie)=>Se*ce[0]+Ie*ce[1]>.5?x:_,B=Ei(),I=[],k=[],j=ce=>({y0:ce+.9,y1:ce+2.1}),z=[(r[0]+r[1])/2,(r[1]+r[2])/2].map(ce=>({a0:.5,a1:s.x1-.5,...j(ce)})),Y=[{a0:w.z0,a1:w.z1,y0:n.ground,y1:n.ground+w.h}];for(let[ce,Se,Te]of[[b,S,null],[S,M,x]])B.wall("z",s.x0,-1,y,p,ce,Se,s.wall,[],Te??N([-1,0])),B.wall("x",y,-1,s.x0,s.x1,ce,Se,s.wall,Se<=S?z:[],Te??N([0,-1])),B.wall("z",s.x1,1,y,p,ce,Se,s.wall,Se<=S?Y:[],Te??N([1,0]));B.box(c,u,S,n.roofTop,g,p,(ce,Se)=>Se<-.5?_:x);let te=i.layout.DOORS.find(ce=>ce.id==="exit"),J=(i.layout.DOOR_SPEC?.jamb??.05)+.03;B.wall("x",p-.02,-1,c,u,n.ground,S,.02,te?[{a0:te.a0-J,a1:te.a1+J,y0:r[0]-.01,y1:r[0]+te.head+J}]:[],_),B.box(f,d,n.ground,S,m,v,_);let ee=(ce,Se,Te,Ie,Z)=>({x0:ce,x1:Se,z0:Te,z1:Ie,y:Z});for(let ce=0;ce<r.length;ce++){let Se=r[ce],Te=ce===r.length-1;if(Te?(B.box(c,s.x1,Se-.3,Se,g,p,U),I.push(ee(c,u,v,p,Se),ee(u-.01,s.x1,w.z0,w.z1,Se))):(B.box(c,u,Se-n.slab,Se,v,p,U),I.push(ee(c,u,v,p,Se))),Te)break;let Ie=r[ce+1],Z=(Se+Ie)/2;for(let pe=1;pe<s.risers;pe++){let re=Se-a*pe;B.box(d,u,re-a-.06,re,v-s.tread*pe,v-s.tread*(pe-1),U)}B.bar(new L((d+u)/2,Se-.2,v),new L((d+u)/2,Z-.2,m),u-d,.2,_),I.push({x0:d,x1:u,z0:m,z1:v,h:(pe,re)=>Se-(Se-Z)*(v-re)/l}),B.box(c,u,Z-n.slab,Z,g,m,U),I.push(ee(c,u,g,m,Z));for(let pe=1;pe<s.risers;pe++){let re=Z-a*pe;B.box(c,f,re-a-.06,re,m+s.tread*(pe-1),m+s.tread*pe,U)}B.bar(new L((c+f)/2,Z-.2,m),new L((c+f)/2,Ie-.2,v),f-c,.2,_),I.push({x0:c,x1:f,z0:m,z1:v,h:(pe,re)=>Z-(Z-Ie)*(re-m)/l});let Ze=s.rail;B.bar(new L(d+.045,Se+Ze,v+.15),new L(d+.045,Z+Ze,m-.15),.05,.05,T),B.bar(new L(f-.045,Z+Ze,m-.15),new L(f-.045,Ie+Ze,v+.15),.05,.05,T);let De=(pe,re,Ne,Ae)=>{Ae?B.box(pe-.16,pe+.16,re-.05,re,Ne-.16,Ne+.16,E):B.box(pe-.2,pe+.2,re-.06,re+.06,Ne,Ne+.07,E),k.push({x:pe,y:re-.1,z:Ae?Ne:Ne+.25,radius:7,color:Gp,inside:!0})};De(h,ce===0?S:Se-n.slab,(v+p)/2,!0),De(h,Z+2.3,g,!1)}B.box(h-.16,h+.16,n.second-n.slab-.05,n.second-n.slab,(v+p)/2-.16,(v+p)/2+.16,E),k.push({x:h,y:n.second-n.slab-.1,z:(v+p)/2,radius:7,color:Gp,inside:!0});{let ce=r[0];B.box(c,f,ce+s.rail-.05,ce+s.rail,v-.03,v+.03,T),B.box(c,f,ce+.1,ce+.13,v-.015,v+.015,C);for(let Se=c+.1;Se<f-.02;Se+=.11)B.box(Se-.01,Se+.01,ce,ce+s.rail-.05,v-.01,v+.01,C)}B.box(d,u,n.ground,n.second-n.slab,v-.08,v,_);{let ce=te?te.a0:.56,Se=te?te.a1:1.46,Te=n.second;B.box(ce-.06,Se+.06,Te,Te+2.16,p-.07,p-.02,Lt(Nt.metal,7171952,!0)),B.box(ce,Se,Te,Te+2.1,p-.09,p-.07,Lt(Nt.metal,4934991,!0)),B.box(Se-.16,Se-.06,Te+.98,Te+1.02,p-.13,p-.09,Lt(Nt.metal,13224390,!0));let Ie=c+.03;for(let Z=0;Z<3;Z++){let Ze=-.75-Z*.3;B.box(c,Ie+.1,n.ground+1.2,n.ground+1.55,Ze-.13,Ze+.13,Lt(Nt.metal,8093570,!0)),B.box(Ie+.1,Ie+.11,n.ground+1.45,n.ground+1.47,Ze-.08,Ze+.08,C)}}let fe=.9,G=(w.z0+w.z1)/2,W=Math.min(n.ground-.05,Number.isFinite(t(s.x1+fe,G))?t(s.x1+fe,G):n.ground-.3),V=n.ground-W,ne=Lt(Nt.concrete,10526103);for(let ce=0;ce<2;ce++){let Se=n.ground-V*(ce+1)/3,Te=s.x1+ce*fe/2,Ie=s.x1+(ce+1)*fe/2;B.box(Te,Ie,W-.4,Se,w.z0-.15,w.z1+.12,(Z,Ze)=>Ze>.5?ne:x)}I.push({x0:s.x1,x1:s.x1+fe,z0:w.z0-.15,z1:w.z1+.12,h:ce=>n.ground-V*(ce-s.x1)/fe}),B.box(s.x1,s.x1+.1,n.ground+2.45,n.ground+2.55,G-.12,G+.12,Lt(Nt.lamp,16773850)),k.push({x:s.x1+.35,y:n.ground+2.3,z:G,radius:6,color:[1.5,1.15,.75],inside:!1});let Q=new Rn({color:11058374,transparent:!0,opacity:.14,depthWrite:!1}),K=new Qe;K.name="stairwell";let me=new qe(B.build(),e);me.userData.static=!0,K.add(me);for(let ce of z){let Se=new Mt(ce.a1-ce.a0,ce.y1-ce.y0,.012);Se.translate((ce.a0+ce.a1)/2,(ce.y0+ce.y1)/2,(y+g)/2);let Te=new qe(Se,Q);Te.renderOrder=2,K.add(Te);let Ie=Ei(),Z=(y+g)/2-.03,Ze=Z+.06;Ie.box(ce.a0,ce.a1,ce.y0,ce.y0+.05,Z,Ze,C),Ie.box(ce.a0,ce.a1,ce.y1-.05,ce.y1,Z,Ze,C),Ie.box(ce.a0,ce.a0+.05,ce.y0,ce.y1,Z,Ze,C),Ie.box(ce.a1-.05,ce.a1,ce.y0,ce.y1,Z,Ze,C),Ie.box((ce.a0+ce.a1)/2-.025,(ce.a0+ce.a1)/2+.025,ce.y0,ce.y1,Z,Ze,C),K.add(new qe(Ie.build(),e))}let he=new Qe;{let ce=w.z1-w.z0,Se=(u+s.x1)/2,Te=Ei(),Ie=Lt(Nt.metal,kp);Te.box(Se-.03,Se+.03,n.ground,n.ground+w.h,w.z0,w.z0+.05,Ie),Te.box(Se-.03,Se+.03,n.ground,n.ground+w.h,w.z1-.05,w.z1,Ie),Te.box(Se-.03,Se+.03,n.ground,n.ground+.1,w.z0,w.z1,Ie),Te.box(Se-.03,Se+.03,n.ground+w.h-.06,n.ground+w.h,w.z0,w.z1,Ie),Te.box(Se-.05,Se+.05,n.ground+.95,n.ground+1.1,w.z1-.12,w.z1-.08,Lt(Nt.metal,13224390)),he.add(new qe(Te.build(),e));let Z=new Mt(.012,w.h-.16,ce-.1);Z.translate(Se,n.ground+.1+(w.h-.16)/2,(w.z0+w.z1)/2);let Ze=new qe(Z,Q);Ze.renderOrder=2,he.add(Ze)}K.add(he);let q=i.collision,se=(ce,Se,Te,Ie)=>({type:"box",x0:ce,x1:Se,z0:Te,z1:Ie});q?.setDynamic?.("core:west",se(s.x0,c,y,p)),q?.setDynamic?.("core:north",se(s.x0,s.x1,y,g)),q?.setDynamic?.("core:east-n",se(u,s.x1,y,w.z0)),q?.setDynamic?.("core:east-s",se(u,s.x1,w.z1,p)),q?.setDynamic?.("core:mid",se(f,d,m,v)),q?.setDynamic?.("core:rail",{type:"segment",x0:c,z0:v,x1:f,z1:v,thickness:.05,above:r[0]-1});let ge={type:"segment",x0:(u+s.x1)/2,z0:w.z0,x1:(u+s.x1)/2,z1:w.z1,thickness:.06},xe=0,be=null;function Ge(ce){let Se=i.player?.getPose?.(),Te=i.player?.feet??0,Ie=Se&&Math.hypot(Se.x-s.x1,Se.z-G)<1.8&&Te<n.ground+1;xe+=((Ie?1:0)-xe)*Math.min(1,ce*3.5),he.position.z=-xe*(w.z1-w.z0-.05);let Z=xe<.8;Z!==be&&(be=Z,q?.setDynamic?.("core:exit",Z?ge:null))}return Ge(0),{object3d:K,surfaces:I,solid:{x0:s.x0,x1:s.x1,z0:y,z1:p},lamps:k,update:Ge,levels:{top:r[0],ground:n.ground,riser:a}}}var $_=9342087,e3=10116917,t3=2763822,n3=3091239;function Hp(i,{material:e}){let t=i.layout,n=t.BUILDING,s=n.core,r=t.ROOMS.desk,o=t.ROOMS.bed,a=t.T_EXT,l=n.clad,c=n.groundInset,u=o.x0-a,h=r.x1+a,f=(r.z0??0)-a,d=r.z1+a,p=o.z1+a,v=-t.T_PART+a,m=n.second-n.slab,g=n.ground-1.2,y=n.roofTop+n.parapet,M=t.CEILING_H,S=Lt(Nt.concrete,$_),b=Lt(Nt.wood,e3),w=Lt(Nt.metal,t3),x=Lt(Nt.glass,n3),_=Lt(Nt.concrete,10591896),P=Lt(Nt.lamp,16773850),T=Ei(),C=[],E=Q=>(t.WINDOWS??[]).filter(K=>K.wall===Q).map(K=>({a0:K.a0,a1:K.a1,y0:K.sill,y1:K.head})),U=(Q,K)=>({a0:Q,a1:K,y0:n.second+.75,y1:n.second+1.85,glass:!0}),N=(Q,K)=>({a0:Q,a1:K,y0:n.ground+.75,y1:n.ground+1.85,glass:!0}),B=[{axis:"x",at:f,out:-1,a0:u-l,a1:s.x0,ground:[u+c,s.x0],holes:[U(-2.5,-.9),N(-2.2,-.9)]},{axis:"x",at:f,out:-1,a0:s.x1,a1:h+l,ground:[s.x1,h+l],holes:[U(3,3.8)]},{axis:"z",at:h,out:1,a0:f-l,a1:d+l,ground:[f-l,d-c],holes:[U(1,2.6),N(1.2,2.8)]},{axis:"x",at:d,out:1,a0:v+l,a1:h+l,inset:!0,holes:[...E("desk-south"),U(.5,3.7)]},{axis:"z",at:v,out:1,a0:d+l,a1:p+l,inset:!0,holes:[]},{axis:"x",at:p,out:1,a0:u-l,a1:v+l,inset:!0,holes:[U(-2.75,-.45)]},{axis:"z",at:u,out:-1,a0:f-l,a1:p+l,inset:!0,holes:[...E("bed-west"),U(.4,4.5)]}],I=(Q,K,me)=>Q.y0>=K-1e-6&&Q.y1<=me+1e-6;for(let Q of B){let K=Q.at+Q.out*l,me=[[m,0,l+.25],[0,M,l],[M,y,l+.2]];for(let[se,ge,xe]of me)T.wall(Q.axis,K,Q.out,Q.a0,Q.a1,se,ge,xe,Q.holes.filter(be=>I(be,se,ge)),S);if(Q.ground){let[se,ge]=Q.ground;T.wall(Q.axis,K,Q.out,se,ge,g,m,l+.25,Q.holes.filter(xe=>I(xe,g,m)),S)}let he=Math.min(K,K-Q.out*(l+.2)),q=Math.max(K,K-Q.out*(l+.2));Q.axis==="x"?T.box(Q.a0,Q.a1,y,y+.03,he-.01,q+.01,Lt(Nt.metal,5987679)):T.box(he-.01,q+.01,y,y+.03,Q.a0,Q.a1,Lt(Nt.metal,5987679));for(let se of Q.holes.filter(ge=>ge.glass)){let ge=K-Q.out*.13,xe=(Ge,ce,Se,Te,Ie)=>Q.axis==="x"?T.box(Ge,ce,Se,Te,ge-Ie,ge+Ie,w):T.box(ge-Ie,ge+Ie,Se,Te,Ge,ce,w);xe(se.a0,se.a1,se.y0,se.y1,.008),Q.axis==="x"?T.box(se.a0,se.a1,se.y0,se.y1,ge+Q.out*.012-.004,ge+Q.out*.012+.004,x):T.box(ge+Q.out*.012-.004,ge+Q.out*.012+.004,se.y0,se.y1,se.a0,se.a1,x);let be=Math.max(1,Math.round((se.a1-se.a0)/1.2));for(let Ge=0;Ge<=be;Ge++){let ce=se.a0+(se.a1-se.a0)*Ge/be;xe(Math.max(se.a0,ce-.025),Math.min(se.a1,ce+.025),se.y0,se.y1,.035)}xe(se.a0,se.a1,se.y0,se.y0+.05,.035),xe(se.a0,se.a1,se.y1-.05,se.y1,.035)}}T.box(u,h,M+.03,n.roofTop,f,d,S),T.box(u,v,M+.03,n.roofTop,d,p,S),T.box(u,h,g,n.ground,f,d,(Q,K)=>K>.5?_:S),T.box(u,v,g,n.ground,d,p,(Q,K)=>K>.5?_:S);let k=u+c,j=d-c,O=p-c,z=v-c,Y=[{axis:"x",at:j,out:1,a0:z,a1:h},{axis:"z",at:z,out:1,a0:j,a1:O},{axis:"x",at:O,out:1,a0:k,a1:z},{axis:"z",at:k,out:-1,a0:f,a1:O}];for(let Q of Y){let K=(he,q,se,ge,xe,be,Ge)=>{let ce=Q.at+Q.out*xe,Se=Q.at+Q.out*be;Q.axis==="x"?T.box(he,q,se,ge,ce,Se,Ge):T.box(ce,Se,se,ge,he,q,Ge)};K(Q.a0,Q.a1,n.ground,m,-.25,-.02,Lt(Nt.metal,1908255)),K(Q.a0,Q.a1,n.ground,m,-.02,0,x);let me=Math.max(1,Math.round((Q.a1-Q.a0)/1.25));for(let he=0;he<=me;he++){let q=Q.a0+(Q.a1-Q.a0)*he/me;K(Math.max(Q.a0,q-.04),Math.min(Q.a1,q+.04),n.ground,m,-.05,.06,w)}K(Q.a0,Q.a1,n.ground,n.ground+.12,-.05,.06,w),K(Q.a0,Q.a1,m-.08,m,-.05,.06,w),K(Q.a0,Q.a1,n.ground+2.2,n.ground+2.26,-.04,.05,w)}let te=[[u,k,f,p],[k,v,O,p],[z,v,j,O],[v,h,j,d]];for(let[Q,K,me,he]of te)T.box(Q,K,m-.025,m,me,he,b);let J=(Q,K)=>{T.box(Q-.07,Q+.07,m-.03,m-.02,K-.07,K+.07,P),C.push({x:Q,y:m-.15,z:K,radius:5,color:[1.4,1.05,.65],inside:!1})};for(let Q of[.8,2.5,4.2])J((u+k)/2,Q);for(let Q of[1.2,3.2])J(Q,(j+d)/2);J(-1.6,(O+p)/2);let ee=(Q,K,me,he)=>T.box(Q,K,n.ground,m,me,he,S);ee(u-l,u+.3,p-.3,p+l),ee(v-.3,v+l,p-.3,p+l),ee(h-.3,h+l,d-.3,d+l),ee(u-l,u+.3,f-l,f+.3),ee(u-l,u+.3,2.3,2.6);let fe=n.louver,G=(Q,K,me,he,q,se,ge)=>{for(let be=he;be+fe.w<=q+1e-6;be+=fe.gap)Q==="x"?T.box(be,be+fe.w,se,ge,Math.min(K,K+me*fe.d),Math.max(K,K+me*fe.d),b):T.box(Math.min(K,K+me*fe.d),Math.max(K,K+me*fe.d),se,ge,be,be+fe.w,b);let xe=be=>Q==="x"?T.box(he,q,be,be+.04,Math.min(K,K+me*.03),Math.max(K,K+me*.03),b):T.box(Math.min(K,K+me*.03),Math.max(K,K+me*.03),be,be+.04,he,q,b);xe(se),xe(ge-.04)};G("x",d+l,1,2.3,h-.15,.15,M-.05);let W=s.z1-s.landing-(s.risers-1)*s.tread-s.rest-s.wall;G("x",W,-1,s.x0+.3,s.x1-.3,n.ground+1.8,1.05);let V=new Qe;V.name="building";let ne=new qe(T.build(),e);return ne.userData.static=!0,V.add(ne),{object3d:V,lamps:C}}var Wp=Nt.metal,i3=6245433,s3=7231812,r3=8021584,o3=6969414,Xp=9073752,a3=9140320,qp=5062707,Yp=5523002;function Zp({xs:i,zs:e,index:t,rings:n,segments:s,r0:r,radius:o,y:a,depth:l}){let c=Math.log(o/r)/(n-1),u=(h,f,d,p,v)=>{let m=i[h],g=e[h],y=(e[f]-e[d])*(m-i[d])+(i[d]-i[f])*(g-e[d]);if(Math.abs(y)<1e-12)return null;let M=((e[f]-e[d])*(p-i[d])+(i[d]-i[f])*(v-e[d]))/y,S=((e[d]-g)*(p-i[d])+(m-i[d])*(v-e[d]))/y,b=1-M-S;return M<-1e-6||S<-1e-6||b<-1e-6?null:{y:M*a(h)+S*a(f)+b*a(d),depth:M*l(h)+S*l(f)+b*l(d)}};return(h,f)=>{let d=Math.hypot(h,f),v=(Math.atan2(f,h)/(Math.PI*2)%1+1)%1;if(d<r){let g=Math.floor(v*s);for(let y of[g,g-1,g+1]){let M=(y%s+s)%s,S=u(0,1+(M+1)%s,1+M,h,f);if(S)return S}return null}let m=Math.floor(Math.log(d/r)/c);for(let g of[m,m-1,m+1]){if(g<0||g>=n-1)continue;let y=1+g*s,M=y+s,S=Math.floor(v*s-g%2*.5);for(let b of[S,S-1,S+1]){let w=(b%s+s)%s,x=(w+1)%s,_=u(y+w,y+x,M+w,h,f)||u(y+x,M+x,M+w,h,f);if(_)return _}}return null}}function Kp(i,{material:e,terrainAt:t,waterAt:n,wetAt:s,read:r}){let o=i.layout.OUTSIDE.ferry;if(!o)return null;let a=o.width,l=o.x-a/2,c=o.x+a/2,u=o.root,h=o.root+o.length,f=-1/0;for(let q of[l,o.x,c])f=Math.max(f,t(q,u)+.04);let d=n(o.x,h);f=Math.max(f,d+.5);let p=Ei(),v=q=>Lt(Wp,q),m=(q,se)=>s(q,se)?n(q,se)-1.6:t(q,se)-.3,g=[];for(let q=u+.3;q<=h-.1;q+=o.postEvery)g.push(q);g.push(h-.12),g.forEach((q,se)=>{let ge=se===g.length-1;for(let xe of[l+.08,c-.08])p.box(xe-.07,xe+.07,m(xe,q),f+(ge?.5:-.05),q-.07,q+.07,v(qp));p.box(l,c,f-.24,f-.1,q-.07,q+.07,v(Yp))});for(let q of[l+.22,c-.22])p.box(q-.05,q+.05,f-.18,f-.04,u,h,v(Yp));for(let q=u+.02,se=0;q+.2<=h+1e-6;q+=.225,se++){let ge=.88+.24*(Math.sin(se*12.9898)*43758.5453%1+1)%1,xe=Lt(Wp,a3);xe.color.multiplyScalar(ge),p.box(l-.02,c+.02,f-.04,f,q,q+.2,xe)}let y=new qe(p.build(),e);y.name="outside-ferry-pier",y.userData.static=!0;let M=o.boat,S=ju(M.length,M.beam,M.depth),b=-M.sink,w=Ei(),x=new et().makeTranslation(0,b,0);w.geo(S.geometry,x,v(i3));for(let q=0;q<S.sec.length-1;q++)for(let se of[0,3]){let ge=new L(...S.sec[q][se]).setY(S.sec[q][se][1]+b+.02),xe=new L(...S.sec[q+1][se]).setY(S.sec[q+1][se][1]+b+.02);w.bar(ge,xe,.07,.05,v(s3))}let _=q=>M.beam/2*(1-.42*Math.abs(q)**3),P=M.depth-.16+b;for(let q of[o.seat.t,.45]){let se=_(q)-.04,ge=q*M.length/2;w.box(ge-.13,ge+.13,P-.04,P,-se,se,v(r3))}{let q=_(.62)*.72*.95;w.box(-.62*M.length/2,.62*M.length/2,.02,.05,-q,q,v(o3))}let T=o.seat.t+.12,C=T*M.length/2,E=M.depth+b+.05;for(let q of[-1,1])w.box(C-.04,C+.04,E-.05,E+.07,q*_(T)-.04,q*_(T)+.04,v(qp));let U=new qe(w.build(),e),N=[-1,1].map(q=>{let se=Ei();se.bar(new L(0,.12,-q*.55),new L(0,-.5,q*1.5),.045,.045,v(Xp)),se.bar(new L(0,-.36,q*1.08),new L(0,-.55,q*1.62),.15,.022,v(Xp));let ge=new qe(se.build(),e),xe=new Qe;return xe.position.set(C,E+.06,q*_(T)),xe.add(ge),{s:q,pivot:xe}}),B=new Qe;B.name="outside-ferry-boat",B.add(U,...N.map(q=>q.pivot)),B.userData.skipGI=!0,B.userData.noAO=!0;let I={x:M.side>=0?c+.12+M.beam/2:l-.12-M.beam/2,z:M.at,heading:Math.PI,v:0,w:0,t:0,phase:0,row:0,bob:0,roll:0,pitch:0,riding:!1,stow:1},k={x:I.x,z:I.z,heading:I.heading},j=q=>[-Math.sin(q),-Math.cos(q)],O=q=>[Math.cos(q),-Math.sin(q)],z=(q,se)=>{if(Math.hypot(q-o.x,se-u)>o.range||q>l-.06&&q<c+.06&&se>u-.5&&se<h+.06||!s(q,se))return!1;let ge=r(q,se);return!!ge&&ge.depth<-o.minDepth},Y=(q,se,ge)=>{let[xe,be]=j(ge),[Ge,ce]=O(ge),Se=M.length/2-.15,Te=M.beam/2;for(let[Ie,Z]of[[0,0],[Se,0],[-Se,0],[0,Te],[0,-Te],[Se*.6,Te*.8],[Se*.6,-Te*.8],[-Se*.6,Te*.8],[-Se*.6,-Te*.8]])if(!z(q+xe*Ie+Ge*Z,se+be*Ie+ce*Z))return!1;return!0},te=i.layout.PLAYER.radius;function J(q){let se=[],ge=i.collision;if(!ge?.canStand)return se;let[xe,be]=j(I.heading),[Ge,ce]=O(I.heading),Se=n(I.x,I.z);for(let Te of[0,.35,-.35,.7,-.7])for(let Ie of[1,-1])for(let Z=M.beam/2+.3;Z<=M.beam/2+o.leave;Z+=.15){let Ze=Te*M.length/2,De=I.x+xe*Ze+Ge*Ie*Z,pe=I.z+be*Ze+ce*Ie*Z;if(!ge.canStand(De,pe)||!ge.isFree(De,pe,te))continue;let re=ge.groundAt(De,pe,1/0);if(!(re<Se+1.4))continue;let Ne=Math.atan2(-(De-I.x),-(pe-I.z)),Ae=Math.abs(Math.atan2(Math.sin(Ne-q),Math.cos(Ne-q)));se.push({x:De,z:pe,y:re,off:Ae});break}for(let Te=M.length/2+.2;Te<=M.length/2+o.leave;Te+=.15){let Ie=I.x+xe*Te,Z=I.z+be*Te;if(!ge.canStand(Ie,Z)||!ge.isFree(Ie,Z,te))continue;let Ze=ge.groundAt(Ie,Z,1/0);Ze<Se+1.4&&se.push({x:Ie,z:Z,y:Ze,off:Math.abs(Math.atan2(Math.sin(I.heading-q),Math.cos(I.heading-q)))});break}return se.sort((Te,Ie)=>Te.off-Ie.off)}let ee=()=>o.seat.t*M.length/2,fe=()=>{let[q,se]=j(I.heading),ge=ee();return{x:I.x+q*ge,z:I.z+se*ge}},G=()=>n(I.x,I.z)+I.bob+P+o.seat.eye,W=0,V=!1;function ne(q,se,ge,xe){let be=se>0?se*o.speed:se*o.back;I.v+=(be-I.v)*(1-Math.exp(-q*(se?.9:.6))),!se&&Math.abs(I.v)<.01&&(I.v=0);let Ge=-ge*o.turn;I.w+=(Ge-I.w)*(1-Math.exp(-q*(ge?2.2:3.5))),!ge&&Math.abs(I.w)<.001&&(I.w=0);let ce=0,Se=Math.abs(I.v*q),Te=Math.max(1,Math.ceil(Se/.1));for(let De=0;De<Te;De++){let pe=I.heading+I.w*q/Te,[re,Ne]=j(pe),Ae=I.x+re*I.v*q/Te,ze=I.z+Ne*I.v*q/Te;if(Y(Ae,ze,pe))ce+=pe-I.heading,I.x=Ae,I.z=ze,I.heading=pe;else if(Y(I.x,I.z,pe))ce+=pe-I.heading,I.heading=pe,I.v*=.3;else{let D=Math.max(.006,Math.abs(I.w)*q*2.4/Te),[A,$]=O(pe),Me=!1;for(let[de,we]of[[A,$],[-A,-$],[-re,-Ne],[re,Ne]]){let Ce=I.x+de*D,F=I.z+we*D;if(ge&&Y(Ce,F,pe)){ce+=pe-I.heading,I.x=Ce,I.z=F,I.heading=pe,I.v*=.3,Me=!0;break}}if(!Me){I.v=0,I.w=0;break}}}W-=q,W<=0&&(W=.25,V=J(xe).length>0);let Ie=fe(),Z=xe+ce-I.heading,Ze=Math.max(-1.4,Math.min(1.4,Math.atan2(Math.sin(Z),Math.cos(Z))));return{x:Ie.x,z:Ie.z,eyeY:G(),roll:I.roll*.7,bodyYaw:I.heading+Ze,dYaw:ce,canStand:V}}function Q(){let q=i.player;if(!q||q.resting)return;I.riding=!0,I.v=I.w=0,V=J(q.getPose().yaw).length>0;let se=fe();q.sit({x:se.x,z:se.z,eyeY:G(),bodyYaw:I.heading,canStand:V,standText:"\uB0B4\uB9AC\uAE30",moveText:"\uB178 \uC813\uAE30",drive:ne,standAt:ge=>J(ge),onStand(){I.riding=!1,I.v=I.w=0}})}i.interact?.add(B,{id:"ferry-boat",label:()=>i.player?.resting?null:"\uBC30\uC5D0 \uD0C0\uAE30",onUse:Q});function K(){B.position.set(I.x,n(I.x,I.z)+I.bob,I.z),B.rotation.set(I.roll,I.heading+Math.PI/2,I.pitch,"YXZ")}function me(q){I.t+=q;let se=I.t;I.bob=Math.sin(se*1.3)*.02+Math.sin(se*.47+1)*.012,I.roll=Math.sin(se*1.1)*.022+Math.sin(se*2.3+1)*.008,I.pitch=Math.sin(se*.8+.5)*.012-I.v*.006;let ge=I.riding?Math.min(1,Math.abs(I.v)/o.speed+Math.abs(I.w)/o.turn):0;I.row+=(ge-I.row)*(1-Math.exp(-q*3)),I.phase+=q*Math.PI*2*.55*I.row,I.stow+=((I.riding?0:1)-I.stow)*(1-Math.exp(-q*2.5));let xe=I.stow;for(let be of N){let Ge=.45*Math.sin(I.phase)*I.row,ce=.1*(1-I.row)+(.22*Math.max(0,Math.cos(I.phase))-.03)*I.row,Se=I.w!==0&&Math.abs(I.v)<.3?Math.sign(I.w)*be.s:1;be.pivot.rotation.set(-be.s*(ce*(1-xe)+.3*xe),Ge*Se*(1-xe)+be.s*(Math.PI/2+.2)*xe,0,"YXZ")}K()}me(0);let he={state:()=>({x:I.x,z:I.z,heading:I.heading,v:I.v,riding:I.riding,canLeave:V}),home:k,deckTop:f,moveTo(q,se,ge=I.heading){return Y(q,se,ge)?(I.x=q,I.z=se,I.heading=ge,I.v=I.w=0,K(),!0):!1}};return{pier:y,boat:B,update:me,surfaces:[{x0:l,x1:c,z0:u,z1:u+1,h:(q,se)=>t(q,u)+(f-t(q,u))*Math.min(1,Math.max(0,se-u))},{x0:l,x1:c,z0:u+1,z1:h,y:f}],solids:[{x0:l,x1:c,z0:u,z1:h}],api:he}}function jp(i,e,t){let n=e.riverInFront,s=n&&t.WINDOWS.find(h=>h.id===n.window),r=s&&t.WALLS.find(h=>h.id===s.wall);if(!r)return i;let o=(s.a0+s.a1)/2,[a,,l]=s.facing,c=r.along==="x"?o:a>0?r.x1:r.x0,u=r.along==="x"?l>0?r.z1:r.z0:o;return xp(i,gp(i,c,u,a,l,n.gap))}function l3(i){let e=i.layout.OUTSIDE,t=new Qe;t.name="outside",t.userData.skipGI=!0,t.userData.noRaycast=!0,t.userData.noAO=!0;let n=jp(pp(e,en),e,i.layout),s=-e.floorAboveGround,r=n.sample(0,0).h,o=mp(e.rings,e.segments,6,e.radius),a=o.xs.length,l=new Float32Array(a*3),c=new Float32Array(a*6),u=new Float32Array(a*2),h=zp(e.hazeDistance);for(let z=0;z<a;z++){let Y=o.xs[z],te=o.zs[z],J=n.sample(Y,te),ee=Math.hypot(Y,te);l[z*3]=Y,l[z*3+1]=s+(J.surface-r)-Wi(ee),l[z*3+2]=te,c[z*6]=Math.max(-5,Math.min(5,J.depth)),c[z*6+1]=J.sand,c[z*6+2]=J.rock,c[z*6+5]=J.beach||0,u[z*2]=J.flowX||0,u[z*2+1]=J.flowZ||0,c[z*6+3]=tn(Y/160,te/160,3),c[z*6+4]=tn(Y/260+31,te/260,3)*.7+tn(Y/900,te/900+7,2)*.3}let f=new Rt;f.setAttribute("position",new Vt(l,3)),f.setIndex(o.index),f.computeVertexNormals();let d=new Float32Array(a*3);f.setAttribute("color",new Vt(d,3));let p=f.getAttribute("normal").array,v=new Float32Array(a*3),m=new Float32Array(a),g=new Float32Array(a);for(let z=0;z<a;z++){let Y=c[z*6+1],te=c[z*6+2],J=c[z*6+3],ee=c[z*6+4],fe=c[z*6+5],G=l[z*3+1]-s+r+Wi(Math.hypot(l[z*3],l[z*3+2])),W=1-p[z*3+1],V=Math.min(1,Math.max(0,(G-18)/25+W*6+(J-.5)*.8))*(1-Y*.9);m[z]=V,g[z]=Math.min(1,Math.max(0,(ee-.4)*4+.3+W*1.5)),v[z*3]=c[z*6],v[z*3+1]=V*(1-te),v[z*3+2]=(1-V)*(1-te)*(1-fe*.9)}f.setAttribute("aInfo",new Vt(v,3)),f.setAttribute("aFlow",new Vt(u,2));let y=Op(e,en,n.shift),M=e.roads&&Fp(y,e.roads.width);if(M){let z=h.terrain.uniforms;z.uRoadMap.value=M.texture,z.uRoadMin.value.copy(M.min),z.uRoadSize.value.copy(M.size),z.uRoadReach.value=M.reach,z.uRoadHalf.value=M.half,z.uRoadOn.value=1}let S=new qe(f,h.terrain);S.name="outside-ground",S.frustumCulled=!1,t.add(S);let b=new Le,w=new Le;function x(z){for(let Y=0;Y<a;Y++){let te=c[Y*6+1],J=c[Y*6+2],ee=c[Y*6+3],fe=c[Y*6+5],G=m[Y];w.copy(z.decid).lerp(z.pine,g[Y]),b.copy(z.grass).lerp(w,G),b.lerp(z.reed,te*.6),b.lerp(z.sand,fe*.85*(1-G)),b.lerp(z.rock,J),b.multiplyScalar(.86+.28*ee),d[Y*3]=b.r,d[Y*3+1]=b.g,d[Y*3+2]=b.b}f.getAttribute("color").needsUpdate=!0}let _=(z,Y)=>{let te=n.sample(z,Y);return s+(te.surface-r)-Wi(Math.hypot(z,Y))},P=(z,Y)=>n.sample(z,Y).water<.5,T=null;try{T=Vp(i,{material:h.facade,terrainAt:(z,Y)=>P(z,Y)?_(z,Y):NaN}),t.add(T.object3d)}catch(z){console.warn("\uACC4\uB2E8\uC2E4\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",z)}let C=null;try{let z=Zp({xs:o.xs,zs:o.zs,index:o.index,rings:e.rings,segments:e.segments,r0:6,radius:e.radius,y:te=>l[te*3+1],depth:te=>c[te*6]}),Y=(te,J)=>s+(n.sample(te,J).surface-r)-Wi(Math.hypot(te,J));C=Kp(i,{material:h.facade,terrainAt:_,waterAt:Y,wetAt:(te,J)=>!P(te,J),read:z}),C&&(t.add(C.pier),i.scene.add(C.boat),i.boat=C.api)}catch(z){console.warn("\uC794\uAD50\uC640 \uBC30\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",z)}i.collision?.setOutside?.({terrain:_,dry:(z,Y)=>Math.hypot(z,Y)<=e.walkRadius&&P(z,Y),surfaces:[...T?.surfaces??[],...C?.surfaces??[]],solids:[...T?[T.solid]:[],...C?.solids??[]]});let E=null;try{E=Hp(i,{material:h.facade}),t.add(E.object3d)}catch(z){console.warn("\uAC74\uBB3C \uAC89\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",z)}{let z=[...T?.lamps??[],...E?.lamps??[]].slice(0,Go),Y=h.facade.uniforms;z.forEach((te,J)=>{Y.uLampPos.value[J].set(te.x,te.y,te.z,te.radius),Y.uLampCol.value[J].set(te.color[0],te.color[1],te.color[2],te.inside?1:0)})}let U=null;try{U=Ip(i,{model:n,groundY:s,siteH:r,shading:h}),U&&t.add(U.object3d)}catch(z){console.warn("\uB098\uBB34\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",z)}let N=null;try{let z={xs:o.xs,zs:o.zs,index:o.index,y:Y=>l[Y*3+1],depth:Y=>c[Y*6]};N=Bp(i,{model:n,groundY:s,siteH:r,shading:h,mesh:z}),N&&t.add(N.object3d)}catch(z){console.warn("\uC120\uCC29\uC7A5\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",z)}let B=new qe(new ws(1e3,32,16),h.sky);B.name="outside-sky",B.frustumCulled=!1,B.renderOrder=-1,t.add(B);let I=-1;function k(){let z=_i(i.time.now()),Y=_p(z.year,z.month,z.day);if(Y===I)return;I=Y;let te=Sp(Y);x(te),h.terrain.uniforms.uWater.value.copy(te.water),U?.paint(te,Y)}k();let j=0;function O(z){h.update(i,z),N?.update(z),T?.update(z),C?.update(z),B.position.copy(i.camera.position),j+=z,j>2&&(j=0,k())}return{object3d:t,update:O}}var Jp=[mu,gu,xu,vu,yu,Mu,_u,Su,bu,wu,Gu,Vu,Ju,Uu];var bc={};mn(bc,{create:()=>d3});function Qp(){let i=()=>{let h=document.createElement("canvas");return h.width=h.height=1024,h},e=i(),t=i(),n=i(),s=e.getContext("2d"),r=t.getContext("2d"),o=n.getContext("2d"),a=7,l=()=>(a=a*16807%2147483647)/2147483647,c=64;r.fillStyle="#b4b4b4",r.fillRect(0,0,1024,1024);for(let h=0;h<16;h++){let f=-l()*400;for(;f<1024;){let d=420+l()*260;s.fillStyle=`hsl(${33+l()*4} ${30+l()*7}% ${71+l()*6}%)`,s.fillRect(h*c,f,c,d);let p=170+l()*20,v=100+l()*36;r.fillStyle=`rgb(${p},${p},${p})`,r.fillRect(h*c,f,c,d),o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(h*c,f,c,d);for(let m=0;m<16;m++){let g=h*c+l()*c,y=1+l()*2,M=.02+l()*.03;s.fillStyle=`rgba(120,80,40,${M})`,s.fillRect(g,f,y,d),r.fillStyle=`rgba(0,0,0,${M*2.2})`,r.fillRect(g,f,y,d)}s.fillStyle="rgba(70,45,20,0.28)",s.fillRect(h*c,f+d-1.5,c,1.5),r.fillStyle="rgb(40,40,40)",r.fillRect(h*c,f+d-2,c,2.5),o.fillStyle="rgb(215,215,215)",o.fillRect(h*c,f+d-2,c,2.5),f+=d}s.fillStyle="rgba(70,45,20,0.24)",s.fillRect(h*c,0,1.3,1024),r.fillStyle="rgb(40,40,40)",r.fillRect(h*c-.8,0,2.2,1024),o.fillStyle="rgb(215,215,215)",o.fillRect(h*c-.8,0,2.2,1024)}let u=(h,f)=>{let d=new Pn(h);return d.wrapS=d.wrapT=An,f&&(d.colorSpace=Gt),d.anisotropy=8,d};return{map:u(e,!0),bump:u(t,!1),roughness:u(n,!1)}}function $p(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=7,n=()=>(t=t*16807%2147483647)/2147483647,s=64;for(let o=0;o<16;o++){let a=-n()*400;for(;a<1024;){let l=420+n()*260;e.fillStyle=`hsl(${33+n()*4} ${30+n()*7}% ${71+n()*6}%)`,e.fillRect(o*s,a,s,l);for(let c=0;c<16;c++)e.fillStyle=`rgba(120,80,40,${.02+n()*.03})`,e.fillRect(o*s+n()*s,a,1+n()*2,l);e.fillStyle="rgba(70,45,20,0.28)",e.fillRect(o*s,a+l-1.5,s,1.5),a+=l}e.fillStyle="rgba(70,45,20,0.24)",e.fillRect(o*s,0,1.3,1024)}let r=new Pn(i);return r.wrapS=r.wrapT=An,r.colorSpace=Gt,r.anisotropy=8,r}var Sc=.07,c3=.012,h3=.05,u3=.015;function d3(i){let e=i.layout,t=e.CEILING_H,n=new Qe;n.name="\uAECD\uB370\uAE30";let s=i.materials.get("wall"),r=i.materials.get("floor");!r.map&&typeof document<"u"&&(r.map=$p(),r.color.set(16777215),r.needsUpdate=!0);let o=(b,w,x,_,P)=>{let T=new Sn(w-b,_-x),C=(b+w)/2,E=(x+_)/2,U=T.attributes.position,N=T.attributes.uv;for(let I=0;I<U.count;I++)N.setXY(I,(C+U.getX(I))/2,(E-U.getY(I))/2);let B=new qe(T,r);B.rotation.x=-Math.PI/2,B.position.set(C,0,E),B.receiveShadow=!0,B.name=P,B.userData.static=!0,n.add(B)};for(let b of Object.values(e.ROOMS))o(b.x0,b.x1,b.z0,b.z1,`${b.name} \uBC14\uB2E5`);for(let b of e.DOORS){let w=e.WALLS.find(x=>x.id===b.wall);w.exterior||(w.along==="z"?o(w.x0,w.x1,b.a0,b.a1,`${b.name} \uC544\uB798 \uBC14\uB2E5`):o(b.a0,b.a1,w.z0,w.z1,`${b.name} \uC544\uB798 \uBC14\uB2E5`))}let a=i.materials.get("exterior"),l={x1:0,x0:1,z1:4,z0:5},c=b=>{if(!b.exterior)return s;let w=new Set((b.faces??[]).map(_=>_.side)),x=Array(6).fill(s);for(let _ of b.along==="x"?["z0","z1"]:["x0","x1"])w.has(_)||(x[l[_]]=a);return x};for(let b of e.WALLS){let w=b.along==="x",x=c(b),_=(T,C,E,U)=>{C-T<1e-4||U-E<1e-4||(w?Xe(n,T,C,E,U,b.z0,b.z1,x,{name:b.id}):Xe(n,b.x0,b.x1,E,U,T,C,x,{name:b.id}))},P=w?b.x0:b.z0;for(let T of z0(e,b.id))_(P,T.a0,0,t),_(T.a0,T.a1,0,T.y0),_(T.a0,T.a1,T.y1,t),P=T.a1;_(P,w?b.x1:b.z1,0,t);for(let T of b.faces??[]){let C=e.DOORS.filter(z=>z.wall===b.id).sort((z,Y)=>z.a0-Y.a0),E=T.a0,U=(z,Y)=>{if(Y-z<.02)return;let te=c3,J=i.materials.get("baseboard"),ee;T.side==="z1"?ee=Xe(n,z,Y,0,Sc,b.z1,b.z1+te,J,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):T.side==="z0"?ee=Xe(n,z,Y,0,Sc,b.z0-te,b.z0,J,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):T.side==="x1"?ee=Xe(n,b.x1,b.x1+te,0,Sc,z,Y,J,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):ee=Xe(n,b.x0-te,b.x0,0,Sc,z,Y,J,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}),ee.userData.noAO=!0},N=z=>z.kind==="entrance"?0:e.DOOR_SPEC.casing??0;for(let z of C)z.a1<=T.a0||z.a0>=T.a1||(U(E,z.a0-N(z)),E=z.a1+N(z));U(E,T.a1);let B=u3,I=i.materials.get("moulding"),k=t-h3,j={cast:!1,name:"\uCC9C\uC7A5 \uBAB0\uB529"},O;T.side==="z1"?O=Xe(n,T.a0,T.a1,k,t,b.z1,b.z1+B,I,j):T.side==="z0"?O=Xe(n,T.a0,T.a1,k,t,b.z0-B,b.z0,I,j):T.side==="x1"?O=Xe(n,b.x1,b.x1+B,k,t,T.a0,T.a1,I,j):O=Xe(n,b.x0-B,b.x0,k,t,T.a0,T.a1,I,j),O.userData.noAO=!0}}let u=e.WALLS.flatMap(b=>[b.x0,b.x1]),h=e.WALLS.flatMap(b=>[b.z0,b.z1]),f=Math.min(...u),d=Math.max(...u),p=Math.min(...h),v=Math.max(...h),m=e.ROOMS.desk,g=e.ROOMS.bed,y=m.z1+e.T_EXT,M=g.x1+e.T_EXT,S=g.z1>m.z1&&g.x1<m.x0+1e-6?[[f,d,p,y],[f,M,y,v]]:[[f,d,p,v]];for(let[b,w,x,_]of S)Xe(n,b,w,t,t+e.T_SLAB,x,_,i.materials.get("ceiling"),{name:"\uCC9C\uC7A5"}),Xe(n,b,w,-e.T_SLAB,-.002,x,_,s,{name:"\uBC14\uB2E5 \uC544\uB798 \uD310",recv:!1});return{object3d:n}}var Ec={};mn(Ec,{create:()=>O3});var wc=class extends Bi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Mt;e.deleteAttribute("uv");let t=new Fn({side:jt}),n=new Fn,s=new Ts(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Cn(e,n,6),a=new Ht;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new qe(e,Ir(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new qe(e,Ir(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new qe(e,Ir(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new qe(e,Ir(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new qe(e,Ir(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new qe(e,Ir(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ir(i){return new co({color:0,emissive:16777215,emissiveIntensity:i})}var Qu=new _n,$u=new Kn,em=new L,tm=new WeakMap;function nm(i){let e=[];if(i.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&e.push(r)}),e.length===0)return null;Qu.makeEmpty(),i.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&Qu.expandByObject(r)}),Qu.getBoundingSphere($u);let t=$u.center,n=Math.max($u.radius,1),s=[];for(let r of e){let o=tm.get(r);o===void 0&&(o=new As,o.castShadow=!0,tm.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);let a=o.shadow.camera;a.left=-n,a.right=n,a.top=n,a.bottom=-n,a.near=n*.5,a.far=n*3.5,a.updateProjectionMatrix(),em.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(t),o.position.copy(t).addScaledVector(em,n*2),i.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function im(i,e){for(let{sunLight:t,bakeLight:n}of e)i.remove(n,n.target),t.visible=!0}var Os=null,Vo=null,Ho=null,Wo=null,sm=0,Xo=null,Lr=null,td=null,rm=0,om=0,am=0,Fs=null,lm=0,cm=new L,hm=new L,ed=new _n,zs=null,Tc=1,qo=class extends gi{constructor(e=1,t=1,n=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=e,this.height=t,this.depth=n,this.resolution=new L(s!==void 0?s:Math.max(1,Math.round(e)),r!==void 0?r:Math.max(1,Math.round(t)),o!==void 0?o:Math.max(1,Math.round(n))),this.boundingBox=new _n,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(e,t,n,s){let r=this.position,o=this.resolution,a=this.width,l=this.height,c=this.depth;return s.set(r.x-a/2+(e+.5)*a/o.x,r.y-l/2+(t+.5)*l/o.y,r.z-c/2+(n+.5)*c/o.z),s}updateBoundingBox(){hm.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,hm)}bake(e,t,n={}){let s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:a=0,count:l=r-a,pass:c=0}=n,u=a+l;if(!Number.isInteger(a)||!Number.isInteger(l)||a<0||l<0||u>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&l!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(l===0)return;if(c>0&&a>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),m3(n),g3(r),p3();let h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.autoClear,v=e.xr.enabled,m=e.shadowMap.autoUpdate,g=t.matrixWorldAutoUpdate,y=this.visible,M=this.texture,S=this._renderTarget,b=S.viewport.clone(),w=null;try{this.visible=!0,g===!0&&(t.updateMatrixWorld(!0),t.matrixWorldAutoUpdate=!1),w=nm(t),e.shadowMap.autoUpdate=!1,n.updateShadows!==!1&&(e.shadowMap.needsUpdate=!0);for(let x=c;x<=c+o;x++)this._updateBakeTexture(e,x,a),this._captureProbes(e,t,a,u),this._repackProbes(e,a,u)}finally{S.viewport.copy(b),e.setRenderTarget(h,f,d),e.autoClear=p,e.xr.enabled=v,e.shadowMap.autoUpdate=m,w!==null&&im(t,w),t.matrixWorldAutoUpdate=g,this.visible=y,this.texture=M}}_updateBakeTexture(e,t,n){if(t===0){this.texture=zs,n===0&&(this._bouncePass=-1);return}if(n===0){let s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),e.initRenderTarget(s),e.initRenderTarget(this._bounceTarget),ed.min.set(0,0,0),ed.max.set(s.width,s.height,s.depth),e.copyTextureToTexture(s.texture,this._bounceTarget.texture,ed),this._bouncePass=t}this.texture=this._bounceTarget.texture}_captureProbes(e,t,n,s){let{x:r,y:o,z:a}=this.resolution,l=r*a;Ho.material=Wo,Wo.uniforms.envMap.value=Lr.texture;for(let c=n;c<s;c++){let u=c%r,h=Math.floor(c/l),f=Math.floor(c/r)%a;this.getProbePosition(u,h,f,cm),td.position.copy(cm),e.autoClear=!0,td.update(e,t);let d=u+h*r+f*r*o;e.autoClear=!1,Fs.viewport.set(0,d,9,1),e.setRenderTarget(Fs),e.render(Os,Vo)}}_repackProbes(e,t,n){let{x:s,y:r,z:o}=this.resolution,a=s*o,l=Math.floor(t/a),c=Math.floor(n/a),u=o+2*Tc,h=this._renderTarget;for(let f of Xo)f.uniforms.batchTexture.value=Fs.texture,f.uniforms.resolution.value.copy(this.resolution);for(let f=0;f<o;f++){let d=l*s+kn.clamp(t%a-f*s,0,s),p=c*s+kn.clamp(n%a-f*s,0,s);for(let v=d;v<p;){let m=v%s,g=Math.floor(v/s),y=Math.min(s-m,p-v),M=1;y===s&&(M=Math.min(r-g,Math.floor((p-v)/s))),h.viewport.set(m,g,y,M);for(let S=0;S<7;S++){Ho.material=Xo[S],Ho.material.uniforms.sliceZ.value=f;let b=S*u;e.setRenderTarget(h,b+Tc+f),e.render(Os,Vo),f===0&&(e.setRenderTarget(h,b),e.render(Os,Vo)),f===o-1&&(e.setRenderTarget(h,b+Tc+o),e.render(Os,Vo))}v+=y*M}}}_ensureTextures(){if(this._renderTarget!==null)return;let e=this.resolution,t=e.x,n=e.y,r=7*(e.z+2*Tc),o=new $r(t,n,r,{format:un,type:globalThis.__ROOM_GI_HALF?_t:hn,minFilter:zt,magFilter:zt,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}};function um(){Os===null&&(Vo=new Gi(-1,1,1,-1,0,1),Ho=new qe(new Sn(2,2)),Os=new Bi,Os.add(Ho))}function f3(i){um(),i!==sm&&(Wo!==null&&Wo.dispose(),Wo=new vt({precision:"highp",defines:{CUBEMAP_SIZE:i},uniforms:{envMap:{value:null}},vertexShader:`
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
			`}),sm=i)}function p3(){if(Xo!==null)return;um();let i=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;Xo=[];for(let e=0;e<7;e++)Xo[e]=new vt({precision:"highp",defines:{TEXTURE_INDEX:e},uniforms:{batchTexture:{value:null},resolution:{value:new L},sliceZ:{value:0}},vertexShader:i,fragmentShader:`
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
			`})}function m3(i){zs===null&&(zs=new Fi(new Uint16Array(4),1,1,1),zs.type=_t,zs.minFilter=zt,zs.magFilter=zt,zs.needsUpdate=!0);let{cubemapSize:e=8,near:t=.1,far:n=100}=i;(Lr===null||e!==rm||t!==om||n!==am)&&(Lr!==null&&Lr.dispose(),Lr=new Ns(e,{type:_t}),td=new os(t,n,Lr),rm=e,om=t,am=n),f3(e)}function g3(i){(Fs===null||lm!==i)&&(Fs!==null&&Fs.dispose(),Fs=new Tt(9,i,{type:globalThis.__ROOM_GI_HALF?_t:hn,minFilter:Dt,magFilter:Dt,depthBuffer:!1}),lm=i)}var x3=new Le(.82,.9,1),v3=.47,y3=16,M3=1,nd=6,dm=5,_3=2,S3=6,b3=5,w3=10;function fm(i){let e=i.view.gl,t=!!e.getExtension("EXT_color_buffer_float")&&!!e.getExtension("OES_texture_float_linear"),n=!!e.getExtension("EXT_color_buffer_half_float")||!!e.getExtension("EXT_color_buffer_float");if(!t&&!n)return null;t||(globalThis.__ROOM_GI_HALF=!0);let s=i.layout,r=s.CEILING_H,o=i.renderer,a=i.scene,l={cubemapSize:y3,near:.04,far:80,updateShadows:!1},c=0,u=Object.values(s.ROOMS).map(G=>{let V=G.x1-G.x0+.14,ne=G.z1-G.z0+2*.07,Q=se=>Math.max(3,Math.round(se/v3)),K=()=>{let se=new qo(V,r,ne,Q(V),Q(r),Q(ne));return se.position.set((G.x0+G.x1)/2,r/2,(G.z0+G.z1)/2),se.updateBoundingBox(),se.name=`${G.name} \uBC18\uC0AC\uAD11`,se._ensureTextures(),a.add(se),se},me=K(),he=K();me.priority=++c,he.priority=0;let q=me.resolution.x*me.resolution.y*me.resolution.z;return{room:G,front:me,back:he,total:q}}),h=s.WALLS.flatMap(G=>[G.x0,G.x1]),f=s.WALLS.flatMap(G=>[G.z0,G.z1]),d=Math.min(...h)-.3,p=Math.max(...h)+.3,v=Math.min(...f)-.3,m=Math.max(...f)+.3,g=new qo(p-d,r+.4,m-v,Math.round((p-d)/.6),4,Math.round((m-v)/.6));g.position.set((d+p)/2,r/2,(v+m)/2),g.updateBoundingBox(),g.name="\uD2C8\uC0C8 \uBC18\uC0AC\uAD11",g.priority=-1,g._ensureTextures(),a.add(g);let y=g.resolution.x*g.resolution.y*g.resolution.z,M=-1,S=[],b=i.materials.get("floor"),w=b.color.clone(),x=G=>{S.length=0,a.traverse(W=>{W.userData.skipGI&&W.visible&&(W.visible=!1,S.push(W))}),i.sun.isUp||b.color.copy(w).multiply(x3);try{G()}finally{for(let W of S)W.visible=!0;b.color.copy(w)}},_=new Fi(new Uint16Array(4),1,1,1);_.format=un,_.type=_t,_.needsUpdate=!0;let P=G=>G._renderTarget.texture,T=()=>[g,...u.flatMap(G=>[G.front,G.back])],C=[],E=G=>{let W=T();C.length=0;for(let V of W)C.push(V.texture),V.texture=_;try{G()}finally{W.forEach((V,ne)=>{V.texture=C[ne]})}},U=G=>{G.back.priority=++c;let W=G.front;G.front=G.back,G.back=W,G.front.texture=P(G.front),G.back.texture=P(G.back)};function N(G,W,V,ne,Q){let K=()=>G.back.bake(o,a,{...l,...Q,start:W,count:V,pass:0});ne?E(K):K(),W+V>=G.total&&U(G)}let B=[],I=0,k=6,j=!1,O=i.versions.gi;function z(G){let W;if(G)W=(u.indexOf(G)+1)%u.length;else{let V=i.camera.position;W=u.findIndex(({room:ne})=>V.x>=ne.x0&&V.x<=ne.x1&&V.z>=ne.z0&&V.z<=ne.z1)}return W>0?[...u.slice(W),...u.slice(0,W)]:u}let Y=(G,W,V=dm)=>{let ne=[];for(let Q=0;Q<V;Q++)for(let K of G)ne.push({r:K,dark:!1,urgent:W&&Q===0});return ne.push({dark:!1,urgent:!1}),ne};function te(G){if(G){for(let V of u)V.front.texture=_;g.texture=_}let W=z();B=W.map(V=>({r:V,dark:!0,urgent:!0})),g.texture===_&&B.push({dark:!0,urgent:!0}),B.push(...Y(W,!0)),I=0}function J(G=dm){let W=B.slice(0,1),V=B.slice(1).filter(K=>K.dark),ne=[...W,...V].filter(K=>K.r).pop(),Q=B.filter(K=>K.r&&!K.dark).length/u.length;B=[...W,...V,...Y(z(ne&&ne.r),!1,Math.max(G,Math.ceil(Q)))]}function ee(G){for(let W of T())W.texture=P(W);B=[],I=0,o.shadowMap.needsUpdate=!0,x(()=>{u.forEach((W,V)=>N(W,0,W.total,!0,{updateShadows:V===0}));for(let W=0;W<G;W++)for(let V of u)N(V,0,V.total,!1);g.bake(o,a,{...l,bounces:0})})}function fe(){let G=B[0];if(!G)return;let W=G.r?G.r.total:y,V=Math.min(k,W-I),ne=performance.now();x(()=>{if(G.r)N(G.r,I,V,G.dark);else{let me=()=>g.bake(o,a,{...l,start:I,count:V,pass:0});G.dark?E(me):me()}});let Q=performance.now()-ne,K=G.urgent?w3:b3;Q>K*1.3&&k>1?k--:Q<K*.6&&k<48&&k++,I+=V,I>=W&&(I=0,G.r||(g.texture=P(g)),B.shift())}return{half:!t,get busy(){return B.length>0},get pending(){return B.length},probes:u.reduce((G,W)=>G+W.total,0)+y,refresh(G=!1,W=!1){G?te(W):J(_3)},rebake(G=nd){ee(G)},finish(){for(let G=0;G<1e5&&B.length>0;G++)fe()},update(G=!1){if(!j){j=!0;let W=i.busy("\uBC18\uC0AC\uAD11 \uACC4\uC0B0");ee(i.params.capture?nd:M3),i.params.capture||J(),W(),O=i.versions.gi;return}if(i.versions.gi!==O&&(O=i.versions.gi,J(S3)),i.params.capture){B.length>0&&ee(nd);return}G||fe()}}}var Xn=24,T3=.4,A3=.04,E3=5,R3=1.6,C3=.1,P3=.4,pm=.05,Ac=[{dir:[1,0,0],up:[0,1,0]},{dir:[-1,0,0],up:[0,1,0]},{dir:[0,1,0],up:[0,0,1]},{dir:[0,-1,0],up:[0,0,-1]},{dir:[0,0,1],up:[0,1,0]},{dir:[0,0,-1],up:[0,1,0]}];function mm(i){let e=i.renderer,t=!!i.view.gl.getExtension("EXT_color_buffer_float"),n=new Tt(Xn,Xn,{type:t?hn:_t}),s=t?new Float32Array(Xn*Xn*4):new Uint16Array(Xn*Xn*4),r=Xn*Xn,o=new Float32Array(r*Ac.length),a=new Float32Array(o.length),l=new Kt(90,1,.05,100),c=new L,u=new L,h=e.toneMappingExposure,f=!1,d=0,p=new L,v=!0,m=0;function g(w){let x=Ac[w];i.camera.getWorldPosition(c),l.position.copy(c),l.up.set(...x.up),l.lookAt(u.set(...x.dir).add(c)),l.far=i.camera.far,l.updateProjectionMatrix();let _=e.getRenderTarget();i.metering=!0,e.setRenderTarget(n),e.render(i.scene,l),e.setRenderTarget(_),i.metering=!1}function y(w){let x=w*r;for(let _=0;_<r;_++){let P=s[_*4],T=s[_*4+1],C=s[_*4+2];t||(P=_s.fromHalfFloat(P),T=_s.fromHalfFloat(T),C=_s.fromHalfFloat(C)),o[x+_]=Math.max(0,.2126*P+.7152*T+.0722*C)||0}}function M(){a.set(o),a.sort();let w=a.length,x=Math.floor(w*.5),_=Math.floor(w*.9),P=0;for(let E=x;E<_;E++)P+=Math.log(Math.max(a[E],1e-5));let T=Math.exp(P/(_-x)),C=Math.max(a[Math.floor(w*.97)],1e-5);h=Math.min(b.max,R3/C,Math.max(A3,b.key/T))}function S(){for(let w=0;w<Ac.length;w++)g(w),e.readRenderTargetPixels(n,0,0,Xn,Xn,s),y(w);M()}let b={key:T3,max:E3,get wanted(){return h},get samples(){return o},size:Xn,update(w,x=!1){if(v||i.params.capture){v=!1,S(),e.toneMappingExposure=h;return}d-=w;let _=i.camera.position,P=x&&_.distanceToSquared(p)<pm*pm;if(P||p.copy(_),d<=0&&!f){d=P?P3:C3,f=!0;let C=m;m=(m+1)%Ac.length,g(C),e.readRenderTargetPixelsAsync(n,0,0,Xn,Xn,s).then(()=>{y(C),M(),f=!1},()=>{f=!1})}let T=h<e.toneMappingExposure?3.5:1.6;e.toneMappingExposure+=(h-e.toneMappingExposure)*(1-Math.exp(-w*T))}};return b}var{clamp:us,smoothstep:Yo,lerp:id}=kn,I3=.15,L3=.008,D3=5,N3=2.5,U3=.15,z3=-8;function O3(i){let e=i.layout,t=e.CEILING_H,n=new Qe;n.name="\uC870\uBA85";let s=e.WALLS.flatMap(E=>[E.x0,E.x1]),r=e.WALLS.flatMap(E=>[E.z0,E.z1]),o=new L((Math.min(...s)+Math.max(...s))/2,0,(Math.min(...r)+Math.max(...r))/2),a=Math.hypot(Math.max(...s)-Math.min(...s),Math.max(...r)-Math.min(...r))/2+1.5,l=new As(16777215,0);l.name="\uD587\uBE5B",l.castShadow=!0,l.shadow.mapSize.set(i.quality.sunShadowSize,i.quality.sunShadowSize),Object.assign(l.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:60}),l.shadow.bias=-3e-4,l.shadow.normalBias=.015,l.shadow.radius=2.5,l.target.position.copy(o),n.add(l,l.target);let c=new uo(14937343,15130579,0),u=new po(16777215,0),h=new Ts(16769725,0,0,2);n.add(u);let f=[];for(let E of e.LIGHTS)if(E.kind==="ceiling"){let U=new vr(new Le(1,.96,.91),0,0,1.36,.85,2);U.position.set(E.x,t-.06,E.z),U.target.position.set(E.x,0,E.z),U.castShadow=!0,U.shadow.mapSize.set(i.quality.lampShadowSize,i.quality.lampShadowSize),U.shadow.camera.near=.05,U.shadow.camera.far=9,U.shadow.bias=-6e-4,U.shadow.radius=4,U.name=E.name,n.add(U,U.target),f.push({def:E,light:U,full:11})}else{let U=e.FURNITURE.desk.h,N=new vr(new Le(1,.83,.62),0,0,1,.7,2);N.position.set(E.x-.2,U+.37,E.z),N.target.position.set(E.x-.36,U,E.z),N.name=E.name,n.add(N,N.target),f.push({def:E,light:N,full:1.3})}let d=new Tr(i.renderer);i.scene.environment=d.fromScene(new wc,.04).texture,d.dispose();let p=new Le(12375018);i.scene.background=p;let v=new Le(14674162),m=new Le().setRGB(.012,.018,.034),g=new Le(15769712),y=mm(i);i.exposure=y;let M=null;try{M=i.params.gi===!1?null:fm(i)}catch(E){console.warn("\uBC18\uC0AC\uAD11\uC744 \uCF1C\uC9C0 \uBABB\uD588\uC5B4\uC694:",E)}i.gi=M,M||n.add(c,h);let S=new L(0,-1,0),b=new L,w=new L(0,-1,0),x=-1,_=new L,P=new Le,T=0;function C(E,U=!1){U||T++;let N=T>=2,B=tc(i.time.now());b.set(...nc(B.azimuth,B.elevation));let I=B.elevation,k=Yo(I,-6,6),j=us(1-I/30,0,1),O=i.weather,z=O?Yo(us(O.low*.9+O.mid*.6+O.high*.12,0,1),.35,1):0,Y=5.5*Yo(I,-1,8)*(.5+.5*Yo(I,0,30))*(1-.88*z);l.color.setRGB(1,.94-.2*j,.86-.42*j),l.intensity=Y;let te=Math.max(b.y,.03);l.position.copy(o).add(_.set(b.x,te,b.z).normalize().multiplyScalar(30));let J=0,ee=!1,fe=!1,G=1-Math.exp(-E*14);for(let Q of f){let K=!!i.state.get(`light.${Q.def.id}.on`),me=K?Q.full:0,he=id(Q.light.intensity,me,E>0?G:1);Math.abs(he-me)<Q.full*.003?he=me:(ee=!0,K||(fe=!0)),Q.light.intensity=he,J+=he/Q.full}let W=Math.max(k,Math.min(1,J));if(c.intensity=M?0:L3+.04*W+.5*k,u.intensity=M?0:.02*W+.1*k,h.intensity=0,!M&&Y>.2&&b.y>.03){let Q=null,K=.15;for(let me of e.WINDOWS){let he=me.facing[0]*b.x+me.facing[2]*b.z;he>K&&(Q=me,K=he)}if(Q){let me=e.WALLS.find(se=>se.id===Q.wall),he=(Q.a0+Q.a1)/2;me.along==="x"?_.set(he,Q.sill+.3,Q.facing[2]>0?me.z0:me.z1):_.set(Q.facing[0]>0?me.x0:me.x1,Q.sill+.3,he),_.addScaledVector(b,-_.y/b.y);let q=e.ROOMS[Q.room];h.position.set(us(_.x,q.x0+.4,q.x1-.4),.45,us(_.z,q.z0+.4,q.z1-.4)),h.color.copy(l.color),h.intensity=.9*Y*K}}if(i.scene.environmentIntensity=M?.1*k:.03*W+.16*k+.07*J,p.copy(m).lerp(v,k).lerp(g,.55*us(1-Math.abs(I-1)/9,0,1)*Yo(I,-8,-2)*(1-.7*z)),z>0){let Q=p.r*.3+p.g*.59+p.b*.11;p.lerp(P.setRGB(Q,Q,Q*1.03),.75*z).multiplyScalar(1-.22*z)}let V=i.sun;if(V.azimuth=B.azimuth,V.elevation=I,V.dir.copy(b),V.illuminance=Y,V.color.copy(l.color),V.isUp=I>0,(Math.acos(us(w.dot(b),-1,1))*kn.RAD2DEG>I3||i.versions.shadows!==x)&&(w.copy(b),x=i.versions.shadows,i.view.requestShadowUpdate()),M&&N){let Q=Math.acos(us(S.dot(b),-1,1))*kn.RAD2DEG;ee?M.refresh(!0,fe&&k<U3):Q>(I>10?2:.5)&&(S.copy(b),(Q>5||I>z3)&&M.refresh(Q>5)),M.update(ee)}if(N){let Q=.65+.35*us((I-2)/18,0,1);y.key=(.3+.13*k)*id(1,Q,k),y.max=id(N3,D3,k),y.update(E,!ee&&!(M&&M.busy))}}return C(0,!0),{object3d:n,update:C}}var Ri={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},F3=new Gi(-1,1,1,-1,0,1),sd=class extends Rt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},B3=new sd,$n=class{constructor(e){this._mesh=new qe(B3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,F3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Rc=class extends xn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xt.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $n(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zo=class extends xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Cc=class extends xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Be);this._width=n.width,this._height=n.height,t=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_t}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rc(Ri),this.copyPass.material.blending=ln,this.timer=new mo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zo!==void 0&&(o instanceof Zo?n=!0:o instanceof Cc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ic=class extends xn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ko={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Be},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new et},cameraProjectionMatrixInverse:{value:new et},cameraWorldMatrix:{value:new et},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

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

		}`},Lc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function gm(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=k3(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new L(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Dn(s,e,e);return r.wrapS=An,r.wrapT=An,r.needsUpdate=!0,r}function k3(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Jo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:rd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Be},cameraProjectionMatrixInverse:{value:new et},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function rd(i,e,t){let n=G3(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function G3(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new L(Math.cos(r),Math.sin(r),o))}return n}var Dc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,d=c-h,p=e-f,v=t-d,m,g;p>v?(m=1,g=0):(m=0,g=1);let y=p-m+u,M=v-g+u,S=p-1+2*u,b=v-1+2*u,w=l&255,x=c&255,_=this.perm[w+this.perm[x]]%12,P=this.perm[w+m+this.perm[x+g]]%12,T=this.perm[w+1+this.perm[x+1]]%12,C=.5-p*p-v*v;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[_],p,v));let E=.5-y*y-M*M;E<0?s=0:(E*=E,s=E*E*this._dot(this.grad3[P],y,M));let U=.5-S*S-b*b;return U<0?r=0:(U*=U,r=U*U*this._dot(this.grad3[T],S,b)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(n+c),d=1/6,p=(u+h+f)*d,v=u-p,m=h-p,g=f-p,y=e-v,M=t-m,S=n-g,b,w,x,_,P,T;y>=M?M>=S?(b=1,w=0,x=0,_=1,P=1,T=0):y>=S?(b=1,w=0,x=0,_=1,P=0,T=1):(b=0,w=0,x=1,_=1,P=0,T=1):M<S?(b=0,w=0,x=1,_=0,P=1,T=1):y<S?(b=0,w=1,x=0,_=0,P=1,T=1):(b=0,w=1,x=0,_=1,P=1,T=0);let C=y-b+d,E=M-w+d,U=S-x+d,N=y-_+2*d,B=M-P+2*d,I=S-T+2*d,k=y-1+3*d,j=M-1+3*d,O=S-1+3*d,z=u&255,Y=h&255,te=f&255,J=this.perm[z+this.perm[Y+this.perm[te]]]%12,ee=this.perm[z+b+this.perm[Y+w+this.perm[te+x]]]%12,fe=this.perm[z+_+this.perm[Y+P+this.perm[te+T]]]%12,G=this.perm[z+1+this.perm[Y+1+this.perm[te+1]]]%12,W=.6-y*y-M*M-S*S;W<0?s=0:(W*=W,s=W*W*this._dot3(this.grad3[J],y,M,S));let V=.6-C*C-E*E-U*U;V<0?r=0:(V*=V,r=V*V*this._dot3(this.grad3[ee],C,E,U));let ne=.6-N*N-B*B-I*I;ne<0?o=0:(ne*=ne,o=ne*ne*this._dot3(this.grad3[fe],N,B,I));let Q=.6-k*k-j*j-O*O;return Q<0?a=0:(Q*=Q,a=Q*Q*this._dot3(this.grad3[G],k,j,O)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,h,f,d,p,v=(e+t+n+s)*l,m=Math.floor(e+v),g=Math.floor(t+v),y=Math.floor(n+v),M=Math.floor(s+v),S=(m+g+y+M)*c,b=m-S,w=g-S,x=y-S,_=M-S,P=e-b,T=t-w,C=n-x,E=s-_,U=P>T?32:0,N=P>C?16:0,B=T>C?8:0,I=P>E?4:0,k=T>E?2:0,j=C>E?1:0,O=U+N+B+I+k+j,z=o[O][0]>=3?1:0,Y=o[O][1]>=3?1:0,te=o[O][2]>=3?1:0,J=o[O][3]>=3?1:0,ee=o[O][0]>=2?1:0,fe=o[O][1]>=2?1:0,G=o[O][2]>=2?1:0,W=o[O][3]>=2?1:0,V=o[O][0]>=1?1:0,ne=o[O][1]>=1?1:0,Q=o[O][2]>=1?1:0,K=o[O][3]>=1?1:0,me=P-z+c,he=T-Y+c,q=C-te+c,se=E-J+c,ge=P-ee+2*c,xe=T-fe+2*c,be=C-G+2*c,Ge=E-W+2*c,ce=P-V+3*c,Se=T-ne+3*c,Te=C-Q+3*c,Ie=E-K+3*c,Z=P-1+4*c,Ze=T-1+4*c,De=C-1+4*c,pe=E-1+4*c,re=m&255,Ne=g&255,Ae=y&255,ze=M&255,D=a[re+a[Ne+a[Ae+a[ze]]]]%32,A=a[re+z+a[Ne+Y+a[Ae+te+a[ze+J]]]]%32,$=a[re+ee+a[Ne+fe+a[Ae+G+a[ze+W]]]]%32,Me=a[re+V+a[Ne+ne+a[Ae+Q+a[ze+K]]]]%32,de=a[re+1+a[Ne+1+a[Ae+1+a[ze+1]]]]%32,we=.6-P*P-T*T-C*C-E*E;we<0?u=0:(we*=we,u=we*we*this._dot4(r[D],P,T,C,E));let Ce=.6-me*me-he*he-q*q-se*se;Ce<0?h=0:(Ce*=Ce,h=Ce*Ce*this._dot4(r[A],me,he,q,se));let F=.6-ge*ge-xe*xe-be*be-Ge*Ge;F<0?f=0:(F*=F,f=F*F*this._dot4(r[$],ge,xe,be,Ge));let ie=.6-ce*ce-Se*Se-Te*Te-Ie*Ie;ie<0?d=0:(ie*=ie,d=ie*ie*this._dot4(r[Me],ce,Se,Te,Ie));let ve=.6-Z*Z-Ze*Ze-De*De-pe*pe;return ve<0?p=0:(ve*=ve,p=ve*ve*this._dot4(r[de],Z,Ze,De,pe)),27*(u+h+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Qo=class i extends xn{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=gm(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Tt(this.width,this.height,{type:_t,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new vt({defines:Object.assign({},Ko.defines),uniforms:Xt.clone(Ko.uniforms),vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader,blending:ln,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new lo,this.normalMaterial.blending=ln,this.pdMaterial=new vt({defines:Object.assign({},Jo.defines),uniforms:Xt.clone(Jo.uniforms),vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new vt({defines:Object.assign({},jo.defines),uniforms:Xt.clone(jo.uniforms),vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader,blending:ln}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new vt({uniforms:Xt.clone(Ri.uniforms),vertexShader:Ri.vertexShader,fragmentShader:Ri.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:vo,blendDst:Cs,blendEquation:Jn,blendSrcAlpha:xo,blendDstAlpha:Cs,blendEquationAlpha:Jn}),this.blendMaterial=new vt({uniforms:Xt.clone(Lc.uniforms),vertexShader:Lc.vertexShader,fragmentShader:Lc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:cl,blendSrc:vo,blendDst:Cs,blendEquation:Jn,blendSrcAlpha:xo,blendDstAlpha:Cs,blendEquationAlpha:Jn}),this._fsQuad=new $n(null),this._originalClearColor=new Le,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new ri;s.format=li,s.type=Vi,this.normalRenderTarget=new Tt(this.width,this.height,{minFilter:Dt,magFilter:Dt,type:_t,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=rd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Dc,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Dn(s,e,e,un,cn);return r.wrapS=An,r.wrapT=An,r.needsUpdate=!0,r}};Qo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var xm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Dr=class i extends xn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Be(e.x,e.y):new Be(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Tt(r,o,{type:_t,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Tt(r,o,{type:_t,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Tt(r,o,{type:_t,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=xm;this.highPassUniforms=Xt.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Be(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xt.clone(Ri.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:Ri.vertexShader,fragmentShader:Ri.fragmentShader,premultipliedAlpha:!0,blending:go,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new Rn,this._fsQuad=new $n(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new vt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Dr.BlurDirectionX=new Be(1,0);Dr.BlurDirectionY=new Be(0,1);var $o={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Nc=class extends xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xt.clone($o.uniforms),this.material=new gr({name:$o.name,uniforms:this.uniforms,vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader}),this._fsQuad=new $n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===So&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ea={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Be(1/1024,1/512)}},vertexShader:`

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

		}`},ta={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Be(1/1024,1/512)}},vertexShader:`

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

		}`},Uc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Be(1/1024,1/512)}},vertexShader:`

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

		}`};var zc=class extends xn{constructor(){super(),this._edgesRT=new Tt(1,1,{depthBuffer:!1,type:_t}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Tt(1,1,{depthBuffer:!1,type:_t}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new on,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=zt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new on,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Dt,this._searchTexture.minFilter=Dt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Xt.clone(ea.uniforms),this._materialEdges=new vt({defines:Object.assign({},ea.defines),uniforms:this._uniformsEdges,vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader}),this._uniformsWeights=Xt.clone(ta.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new vt({defines:Object.assign({},ta.defines),uniforms:this._uniformsWeights,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader}),this._uniformsBlend=Xt.clone(Uc.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new vt({uniforms:this._uniformsBlend,vertexShader:Uc.vertexShader,fragmentShader:Uc.fragmentShader}),this._fsQuad=new $n(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};function V3(i){let e=i.getExtension("WEBGL_debug_renderer_info"),t=e?String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)):"";return/apple/i.test(t)?!0:/iPad|iPhone/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1}function vm(i){if(i.params.post===!1||i.quality.tier==="low")return null;let e=i.renderer,t=i.view,n=new Pc(e);n.addPass(new Ic(i.scene,i.camera));let s=i.params.ao??!V3(t.gl),r=null;if(s){r=new Qo(i.scene,i.camera,4,4,void 0,{radius:.5,distanceExponent:1.5,thickness:1.2,scale:1.2,samples:12,distanceFallOff:1,screenSpaceRadius:!1},{lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:8}),n.addPass(r);let u=r._renderOverride.bind(r),h=[];r._renderOverride=(...f)=>{h.length=0,i.scene.traverse(d=>{d.userData.noAO&&d.visible&&(d.visible=!1,h.push(d))});try{u(...f)}finally{for(let d of h)d.visible=!0}}}let o=new Dr(new Be(4,4),.15,.6,1);n.addPass(o),n.addPass(new Nc),n.addPass(new zc),e.info.autoReset=!1;let a=0,l=0,c=0;return t.render=(u,h)=>{if(t.contextLost)return;e.info.reset(),t.resize();let f=t.cssSize;(f.width!==a||f.height!==l||t.pixelRatio!==c)&&(a=f.width,l=f.height,c=t.pixelRatio,n.setPixelRatio(c),n.setSize(a,l));let d=a/l;h.isPerspectiveCamera&&Math.abs(h.aspect-d)>1e-6&&(h.aspect=d,h.updateProjectionMatrix()),o.threshold=1/Math.max(.02,e.toneMappingExposure),n.render()},{composer:n,gtao:r,bloom:o}}function ym(){let i="return normalize( abs( fDet ) * surf_norm - vGrad );",e=["vec3 bumped = abs( fDet ) * surf_norm - vGrad;","		float bumpedLengthSq = dot( bumped, bumped );","		return ( bumpedLengthSq > 1e-12 && bumpedLengthSq < 1e12 ) ? bumped * inversesqrt( bumpedLengthSq ) : surf_norm;"].join(`
`),t=ct.bumpmap_pars_fragment;if(!t.includes(e)){if(!t.includes(i))throw new Error("three\uC758 bumpmap_pars_fragment \uBAA8\uC591\uC774 \uBC14\uB00C\uC5B4\uC11C \uACE0\uCE60 \uC790\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694.");ct.bumpmap_pars_fragment=t.replace(i,e)}}function H3(i){let e=i>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function W3(i,e,t){let n=H3(t),s=new Float32Array(e*e);for(let a=0;a<s.length;a++)s[a]=n();let r=new Float32Array(i*i),o=a=>a*a*(3-2*a);for(let a=0;a<i;a++){let l=a/i*e,c=Math.floor(l),u=o(l-c),h=(c+1)%e;for(let f=0;f<i;f++){let d=f/i*e,p=Math.floor(d),v=o(d-p),m=(p+1)%e,g=s[c*e+p],y=s[c*e+m],M=s[h*e+p],S=s[h*e+m];r[a*i+f]=g+(y-g)*v+(M-g)*u+(g-y-M+S)*v*u}}return r}function Oc(i,e,t,n){let s=new Float32Array(i*i),r=.5,o=0;for(let a=0;a<t;a++){let l=W3(i,e<<a,n+a*17);for(let c=0;c<s.length;c++)s[c]+=l[c]*r;o+=r,r*=.5}for(let a=0;a<s.length;a++)s[a]/=o;return s}function od(i,e,t){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d"),r=s.createImageData(i,i);for(let a=0;a<i*i;a++){let l=Math.max(0,Math.min(255,Math.round(e(a)*255)));r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=l,r.data[a*4+3]=255}s.putImageData(r,0,0);let o=new Pn(n);return o.wrapS=o.wrapT=An,o.colorSpace=ci,o.anisotropy=4,o.repeat.set(1/t,1/t),o}function Mm(i){if(typeof document>"u")return;let e=(d,p)=>{let v=i.get(d);Object.assign(v,p),v.needsUpdate=!0},t=Oc(512,96,2,11),n=Oc(512,8,2,12),s=od(512,d=>.5+(t[d]-.5)*.9+(n[d]-.5)*.25,.5);e("wall",{bumpMap:s,bumpScale:.5}),e("ceiling",{bumpMap:s,bumpScale:.18});let r=Oc(256,40,2,21),o=od(256,d=>.5+(r[d]-.5)*.6,.3);for(let d of["doorLeaf","doorFrame","baseboard","moulding"])e(d,{bumpMap:o,bumpScale:.35});e("furnitureWhite",{bumpMap:o,bumpScale:.15});let a=1024,l=160,c=Oc(a,3,3,31),u=od(a,d=>{let p=d%a,v=d/a|0,m=Math.sin(p/a*Math.PI*2*l)*Math.sin(v/a*Math.PI*2*l);return .5+(c[d]-.5)*.85+m*.07},1);e("bedding",{bumpMap:u,bumpScale:5,roughness:.96}),e("pillow",{bumpMap:u,bumpScale:4,roughness:.96}),e("mattress",{bumpMap:u,bumpScale:1.5}),e("chairFabric",{bumpMap:u,bumpScale:1.5});let h=Qp();i.get("floor").color.set(16777215),e("floor",{map:h.map,bumpMap:h.bump,bumpScale:1.2,roughnessMap:h.roughness,roughness:1})}var na=window.__errors=[];window.addEventListener("error",i=>na.push(String(i.message||i.error)));window.addEventListener("unhandledrejection",i=>na.push(String(i.reason)));var ds=document.getElementById("boot");function X3(){let i=c0(l0(location.search,location.hash)),e=document.getElementById("view");ym();let t=U0({canvas:e,params:i});Mm(t.materials),t.post=vm(t),(i.debug||i.capture)&&(window.__room=t);let n=[];for(let d of[Ec,bc,...Jp]){let p;try{p=d.create(t)}catch(v){if(d===Ec||d===bc)throw v;na.push("\uBB3C\uAC74 \uD558\uB098\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694: "+String(v&&v.stack?v.stack:v));continue}p&&(p.object3d&&t.scene.add(p.object3d),n.push(p))}let s=i.cam?t.layout.CAPTURE_SPOTS.find(d=>d.id===i.cam):null;if(s){let d=new L(s.look[0]-s.pos[0],s.look[1]-s.pos[1],s.look[2]-s.pos[2]).normalize(),p={x:s.pos[0],z:s.pos[2],yaw:Math.atan2(-d.x,-d.z),pitch:Math.asin(d.y)};t.player.setPose(p),i.capture&&(t.camera.position.set(...s.pos),t.camera.fov=s.fov??fu,t.camera.updateProjectionMatrix())}let r=[...i.warnings];i.cam&&!s&&r.push(`cam=${i.cam} \uC790\uB9AC\uB97C \uBAB0\uB77C\uC694(${t.layout.CAPTURE_SPOTS.map(d=>d.id).join(", ")} \uAC00\uC6B4\uB370 \uD558\uB098).`),r.length&&t.hud.toast(r.join(`
`),6e3),window.addEventListener("hashchange",()=>location.reload());let o=i.debug?q3(t):null,a=performance.now(),l=0,c=a;function u(d){requestAnimationFrame(u);let p=Math.min(.1,Math.max(0,(d-a)/1e3)),v=d-a;a=d;try{t.time.update(p),t.weather.update(p);for(let m of n)m.update?.(p);t.player.update(p),s&&i.capture&&t.camera.position.set(...s.pos);for(let m of n)m.afterPlayer?.(p);t.runUpdaters(p),t.interact.update?.(p),t.hud.update(p)}catch(m){f(m)}try{t.view.render(t.scene,t.camera)}catch(m){f(m)}t.gi?.busy||t.view.adapt(v),o?.(v),l++,l===2&&ds&&(ds.classList.add("done"),setTimeout(()=>ds.remove(),600)),i.capture&&!window.__captureReady&&l>=6&&t.busyCount===0&&(window.__captureInfo={spot:i.cam,time:g0(t.time.now()),sun:{azimuth:t.sun.azimuth,elevation:t.sun.elevation},...t.view.stats(),settleMs:Math.round(d-c)},window.__captureReady=!0)}let h=0;function f(d){h++,h<=3&&na.push(String(d&&d.stack?d.stack:d)),ds&&!ds.classList.contains("done")&&(ds.textContent=`\uBC29\uC744 \uADF8\uB9AC\uB294 \uB370 \uBB38\uC81C\uAC00 \uC0DD\uACBC\uC5B4\uC694.
`+String(d&&d.message?d.message:d))}requestAnimationFrame(u)}function q3(i){let e=document.createElement("pre");e.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(76px + env(safe-area-inset-top,0px));margin:0;padding:8px 10px;background:rgba(0,0,0,0.6);color:#e8f0e8;font:11px/1.45 ui-monospace,Menlo,monospace;border-radius:8px;pointer-events:none;z-index:9;white-space:pre-wrap;max-width:70vw",document.body.appendChild(e);let t=i.view.gl,n=t.getExtension("WEBGL_debug_renderer_info"),s=n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),r=c=>t.getExtension(c)?"\uB428":"\uC548 \uB428",o=0,a=0,l=0;return c=>{if(o+=c,a++,o<500)return;let u=o/a;o=0,a=0;let h=i.view.stats(),f=i.player.getPose();e.textContent=[`\uADF8\uB9AC\uB294 \uC7A5\uCE58: ${s}`,`\uD55C \uC7A5 ${u.toFixed(1)} ms (\uCD08\uB2F9 ${(1e3/u).toFixed(0)}\uC7A5) \xB7 \uD654\uC18C \uBC30\uC728 ${i.view.pixelRatio.toFixed(2)} \xB7 \uD488\uC9C8 ${i.quality.tier}`,`\uADF8\uB9AC\uAE30 ${h.calls}\uBC88 \xB7 \uC0BC\uAC01\uD615 ${h.triangles} \xB7 \uC9C8\uAC10 ${h.textures} \xB7 \uC170\uC774\uB354 ${h.programs}`,`\uC2DC\uAC01 ${m0(i.time.now(),!0)} \xB7 \uD574 \uBC29\uC704\uAC01 ${i.sun.azimuth.toFixed(1)}\xB0 \uACE0\uB3C4 ${i.sun.elevation.toFixed(1)}\xB0`,`\uAD6C\uB984 ${Math.round(i.weather.cover*100)}% (\uB0AE\uC740 ${Math.round(i.weather.low*100)} \xB7 \uC911\uAC04 ${Math.round(i.weather.mid*100)} \xB7 \uB192\uC740 ${Math.round(i.weather.high*100)}) \xB7 \uBC14\uB78C ${i.weather.windSpeed.toFixed(1)} m/s ${Math.round(i.weather.windDir)}\xB0 \xB7 ${{live:"\uC2E4\uC81C \uB0A0\uC528",param:"\uC8FC\uC18C \uAC12",default:"\uBC1B\uC544 \uC624\uC9C0 \uBABB\uD568(\uAE30\uBCF8\uAC12)"}[i.weather.source]}`,`\uC790\uB9AC x ${f.x.toFixed(2)} z ${f.z.toFixed(2)} \xB7 \uBC29\uD5A5 ${(f.yaw*180/Math.PI).toFixed(0)}\xB0`,`float \uADF8\uB9AC\uAE30 ${r("EXT_color_buffer_float")} \xB7 half float \uADF8\uB9AC\uAE30 ${r("EXT_color_buffer_half_float")} \xB7 float \uBD80\uB4DC\uB7FD\uAC8C ${r("OES_texture_float_linear")}`,`\uBC18\uC0AC\uAD11 ${i.gi?(i.gi.half?"\uCF2C(half float)":"\uCF2C")+" \xB7 \uCE21\uC815\uC810 "+i.gi.probes+(i.gi.pending?" \xB7 \uACC4\uC0B0 \uC911(\uB0A8\uC740 \uC77C "+i.gi.pending+")":""):"\uB054"} \xB7 \uD6C4\uCC98\uB9AC ${i.post?"\uCF2C"+(i.post.gtao?"":"(\uAD6C\uC11D \uADF8\uB298 \uB054)"):"\uB054"} \xB7 \uB178\uCD9C ${i.renderer.toneMappingExposure.toFixed(2)}`,`\uC624\uB958 ${window.__errors.length}\uAC74${window.__errors.length?": "+window.__errors[window.__errors.length-1]:""}`].join(`
`),l++}}try{X3()}catch(i){na.push(String(i&&i.stack?i.stack:i));let e=String(i&&i.message?i.message:i);throw ds&&(ds.textContent=/webgl/i.test(e)?`\uC774 \uAE30\uAE30\uC5D0\uC11C 3D \uADF8\uB9AC\uAE30(WebGL)\uB97C \uCF24 \uC218 \uC5C6\uC5B4\uC694.
\uC0AC\uD30C\uB9AC\uB97C \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uBCF4\uC138\uC694.`:`\uBC29\uC744 \uC5EC\uB294 \uB370 \uBB38\uC81C\uAC00 \uC0DD\uACBC\uC5B4\uC694.
`+e),i}
