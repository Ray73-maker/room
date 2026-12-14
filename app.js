var X0=Object.defineProperty;var an=(i,e)=>{for(var t in e)X0(i,t,{get:e[t],enumerable:!0})};var wd=0,Qc=1,Td=2;var ds=1,Ad=2,er=3,li=0,Yt=1,tn=2,nn=0,tr=1,Kr=2,$c=3,eh=4,Ha=5;var Gn=100,Ed=101,Rd=102,Cd=103,Pd=104,fs=200,Id=201,Ld=202,Dd=203,th=204,nh=205,jr=206,Nd=207,Jr=208,Ud=209,Od=210,Fd=211,zd=212,Bd=213,kd=214,ca=0,ha=1,ua=2,zs=3,da=4,fa=5,pa=6,ma=7,Wa=0,Gd=1,Vd=2,ci=0,Qr=1,$r=2,eo=3,ps=4,to=5,no=6,io=7,Gc="attached",Hd="detached",ih=300,ms=301,nr=302,Xa=303,qa=304,yn=1e3,ti=1001,ga=1002,Rt=1003,Wd=1004;var so=1005;var Dt=1006,Ya=1007;var Li=1008;var mn=1009,sh=1010,rh=1011,ir=1012,Za=1013,Kn=1014,sn=1015,vt=1016,Ka=1017,ja=1018,Di=1020,oh=35902,ah=35899,lh=1021,ch=1022,rn=1023,Ei=1026,jn=1027,Ja=1028,Qa=1029,Zi=1030,$a=1031;var el=1033,ro=33776,oo=33777,ao=33778,lo=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37488,cl=37489,co=37490,hl=37491,ul=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,xl=37814,vl=37815,yl=37816,_l=37817,Ml=37818,Sl=37819,bl=37820,wl=37821,Tl=36492,Al=36494,El=36495,Rl=36283,Cl=36284,ho=36285,Pl=36286;var Cr=2300,xa=2301,aa=2302,Vc=2303,Hc=2400,Wc=2401,Xc=2402;var Xd=3200;var sr=0,qd=1,Jn="",Ot="srgb",Pr="srgb-linear",Ir="linear",St="srgb";var la=7680;var Yd=519,Zd=512,Kd=513,jd=514,hh=515,Jd=516,Qd=517,uh=518,dh=519,$d=35044;var fh="300 es",zn=2e3,Bs=2001;function q0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=Lr("canvas");return i.style.display="block",i}var Vu={},ks=null;function ph(...i){let e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function tf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=tf(i);let e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=tf(i);let e="THREE."+i.shift();if(ks)ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wr(...i){let e=i.join(" ");e in Vu||(Vu[e]=!0,$e(...i))}function nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sf={[ca]:ca,[ua]:pa,[da]:da,[zs]:fa,[ha]:ha,[pa]:ua,[ma]:ma,[fa]:zs},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hu=1234567,Tr=Math.PI/180,rs=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function mh(i,e){return(i%e+e)%e}function Z0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function K0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ar(i,e,t){return(1-t)*i+t*e}function j0(i,e,t,n){return Ar(i,e,1-Math.exp(-t*n))}function J0(i,e=1){return e-Math.abs(mh(i,e*2)-e)}function Q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tm(i,e){return i+Math.random()*(e-i)}function nm(i){return i*(.5-Math.random())}function im(i){i!==void 0&&(Hu=i);let e=Hu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sm(i){return i*Tr}function rm(i){return i*rs}function om(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function am(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*u,a*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(i,e){if(e.constructor===Float32Array)return i;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function of(i,e){if(e.constructor===Float32Array)return i;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wn={DEG2RAD:Tr,RAD2DEG:rs,generateUUID:gs,clamp:ut,euclideanModulo:mh,mapLinear:Z0,inverseLerp:K0,lerp:Ar,damp:j0,pingpong:J0,smoothstep:Q0,smootherstep:$0,randInt:em,randFloat:tm,randFloatSpread:nm,seededRandom:im,degToRad:sm,radToDeg:rm,isPowerOfTwo:om,ceilPowerOfTwo:am,floorPowerOfTwo:gh,setQuaternionFromProperEuler:lm,normalize:of,denormalize:rf},bh=class bh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bh.prototype.isVector2=!0;var Pe=bh,Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],M=r[o+3];if(h!==M||l!==f||c!==d||u!==m){let p=l*f+c*d+u*m+h*M;p<0&&(f=-f,d=-d,m=-m,M=-M,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+M*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+M*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wh=class wh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wh.prototype.isVector3=!0;var O=wh,gc=new O,Wu=new Nt,Th=class Th{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],M=s[0],p=s[3],g=s[6],y=s[1],v=s[4],_=s[7],S=s[2],w=s[5],x=s[8];return r[0]=o*M+a*y+l*S,r[3]=o*p+a*v+l*w,r[6]=o*g+a*_+l*x,r[1]=c*M+u*y+h*S,r[4]=c*p+u*v+h*w,r[7]=c*g+u*_+h*x,r[2]=f*M+d*y+m*S,r[5]=f*p+d*v+m*w,r[8]=f*g+d*_+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=h*M,e[1]=(s*c-u*n)*M,e[2]=(a*n-s*o)*M,e[3]=f*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(e,t)),this}rotate(e){return wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-e)),this}translate(e,t){return wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Th.prototype.isMatrix3=!0;var rt=Th,xc=new rt,Xu=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:e,whitePoint:n,transfer:Ir,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var dt=cm();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=Lr("canvas")),bs.width=e.width,bs.height=e.height;let s=bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hm=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vc(s[o].image)):r.push(vc(s[o]))}else r=vc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var um=0,yc=new O,en=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=Dt,o=Li,a=rn,l=mn,c=i.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=gs(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ih;en.DEFAULT_ANISOTROPY=1;var Ah=class Ah{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],M=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(d+1)/2,S=(g+1)/2,w=(u+f)/4,x=(h+M)/4,b=(m+p)/4;return v>_&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=x/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(h-M)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ah.prototype.isVector4=!0;var xt=Ah,ya=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bt=class extends ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ri=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Nr=class extends bt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ri(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Va=class Va{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,m,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,m,M,p)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,m,M,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,M=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,M=c*h;t[0]=f+M*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,M=c*h;t[0]=f-M*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,M=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,M=a*c;t[0]=l*u,t[4]=M-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-M*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,M=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dm,e,fm)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Fi.crossVectors(n,An),Fi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Fi.crossVectors(n,An)),Fi.normalize(),Bo.crossVectors(An,Fi),s[0]=Fi.x,s[4]=Bo.x,s[8]=An.x,s[1]=Fi.y,s[5]=Bo.y,s[9]=An.y,s[2]=Fi.z,s[6]=Bo.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],M=n[6],p=n[10],g=n[14],y=n[3],v=n[7],_=n[11],S=n[15],w=s[0],x=s[4],b=s[8],A=s[12],E=s[1],C=s[5],I=s[9],D=s[13],L=s[2],k=s[6],V=s[10],z=s[14],Y=s[3],R=s[7],N=s[11],W=s[15];return r[0]=o*w+a*E+l*L+c*Y,r[4]=o*x+a*C+l*k+c*R,r[8]=o*b+a*I+l*V+c*N,r[12]=o*A+a*D+l*z+c*W,r[1]=u*w+h*E+f*L+d*Y,r[5]=u*x+h*C+f*k+d*R,r[9]=u*b+h*I+f*V+d*N,r[13]=u*A+h*D+f*z+d*W,r[2]=m*w+M*E+p*L+g*Y,r[6]=m*x+M*C+p*k+g*R,r[10]=m*b+M*I+p*V+g*N,r[14]=m*A+M*D+p*z+g*W,r[3]=y*w+v*E+_*L+S*Y,r[7]=y*x+v*C+_*k+S*R,r[11]=y*b+v*I+_*V+S*N,r[15]=y*A+v*D+_*z+S*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],M=e[7],p=e[11],g=e[15],y=l*d-c*f,v=a*d-c*h,_=a*f-l*h,S=o*d-c*u,w=o*f-l*u,x=o*h-a*u;return t*(M*y-p*v+g*_)-n*(m*y-p*S+g*w)+s*(m*v-M*S+g*x)-r*(m*_-M*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],M=e[13],p=e[14],g=e[15],y=t*a-n*o,v=t*l-s*o,_=t*c-r*o,S=n*l-s*a,w=n*c-r*a,x=s*c-r*l,b=u*M-h*m,A=u*p-f*m,E=u*g-d*m,C=h*p-f*M,I=h*g-d*M,D=f*g-d*p,L=y*D-v*I+_*C+S*E-w*A+x*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return e[0]=(a*D-l*I+c*C)*k,e[1]=(s*I-n*D-r*C)*k,e[2]=(M*x-p*w+g*S)*k,e[3]=(f*w-h*x-d*S)*k,e[4]=(l*E-o*D-c*A)*k,e[5]=(t*D-s*E+r*A)*k,e[6]=(p*_-m*x-g*v)*k,e[7]=(u*x-f*_+d*v)*k,e[8]=(o*I-a*E+c*b)*k,e[9]=(n*E-t*I-r*b)*k,e[10]=(m*w-M*_+g*y)*k,e[11]=(h*_-u*w-d*y)*k,e[12]=(a*A-o*C-l*b)*k,e[13]=(t*C-n*A+s*b)*k,e[14]=(M*v-m*S-p*y)*k,e[15]=(u*S-h*v+f*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,M=o*u,p=o*h,g=a*h,y=l*c,v=l*u,_=l*h,S=n.x,w=n.y,x=n.z;return s[0]=(1-(M+g))*S,s[1]=(d+_)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+g))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(m+v)*x,s[9]=(p-y)*x,s[10]=(1-(f+M))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,u=1/a,h=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,M;if(l)m=r/(o-r),M=o*r/(o-r);else if(a===zn)m=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Bs)m=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,M;if(l)m=1/(o-r),M=o/(o-r);else if(a===zn)m=-2/(o-r),M=-(o+r)/(o-r);else if(a===Bs)m=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Va.prototype.isMatrix4=!0;var et=Va,ws=new O,Xn=new et,dm=new O(0,0,0),fm=new O(1,1,1),Fi=new O,Bo=new O,An=new O,Yu=new et,Zu=new Nt,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pm=0,Ku=new O,Ts=new Nt,_i=new et,ko=new O,xr=new O,mm=new O,gm=new Nt,ju=new O(1,0,0),Ju=new O(0,1,0),Qu=new O(0,0,1),$u={type:"added"},xm={type:"removed"},As={type:"childadded",child:null},_c={type:"childremoved",child:null},Ft=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Sn,n=new Nt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new rt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(xr,ko,this.up):_i.lookAt(ko,xr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(_i),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($u),As.child=e,this.dispatchEvent(As),As.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xm),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($u),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ft.DEFAULT_UP=new O(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},vm={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),g=this._getHandJoint(c,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=mh(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Mc(o,r,e+1/3),this.g=Mc(o,r,e),this.b=Mc(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return dt.workingToColorSpace(fn.copy(this),e),Math.round(ut(fn.r*255,0,255))*65536+Math.round(ut(fn.g*255,0,255))*256+Math.round(ut(fn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Ot){dt.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Go);let n=Ar(zi.h,Go.h,t),s=Ar(zi.s,Go.s,t),r=Ar(zi.l,Go.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Te;Te.NAMES=af;var Ci=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new O,Mi=new O,Sc=new O,Si=new O,Es=new O,Rs=new O,ed=new O,bc=new O,wc=new O,Tc=new O,Ac=new xt,Ec=new xt,Rc=new xt,Vi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),Mi.subVectors(n,t),Sc.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(Mi),l=qn.dot(Sc),c=Mi.dot(Mi),u=Mi.dot(Sc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ac.setScalar(0),Ec.setScalar(0),Rc.setScalar(0),Ac.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),Mi.subVectors(e,t),qn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),qn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),Rs.subVectors(r,n),bc.subVectors(e,n);let l=Es.dot(bc),c=Rs.dot(bc);if(l<=0&&c<=0)return t.copy(n);wc.subVectors(e,s);let u=Es.dot(wc),h=Rs.dot(wc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Es,o);Tc.subVectors(e,r);let d=Es.dot(Tc),m=Rs.dot(Tc);if(m>=0&&d<=m)return t.copy(r);let M=d*c-l*m;if(M<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Rs,a);let p=u*m-d*h;if(p<=0&&h-u>=0&&d-m>=0)return ed.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(ed,a);let g=1/(p+M+f);return o=M*g,a=f*g,t.copy(n).addScaledVector(Es,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),Ho.subVectors(this.max,vr),Cs.subVectors(e.a,vr),Ps.subVectors(e.b,vr),Is.subVectors(e.c,vr),Bi.subVectors(Ps,Cs),ki.subVectors(Is,Ps),ts.subVectors(Cs,Is);let t=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-ts.z,ts.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,ts.z,0,-ts.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-ts.y,ts.x,0];return!Cc(t,Cs,Ps,Is,Ho)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,Cs,Ps,Is,Ho))?!1:(Wo.crossVectors(Bi,ki),t=[Wo.x,Wo.y,Wo.z],Cc(t,Cs,Ps,Is,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,Vo=new pn,Cs=new O,Ps=new O,Is=new O,Bi=new O,ki=new O,ts=new O,vr=new O,Ho=new O,Wo=new O,ns=new O;function Cc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ti=ym();function ym(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function _m(i){Math.abs(i)>65504&&$e("DataUtils.toHalfFloat(): Value out of range."),i=ut(i,-65504,65504),Ti.floatView[0]=i;let e=Ti.uint32View[0],t=e>>23&511;return Ti.baseTable[t]+((e&8388607)>>Ti.shiftTable[t])}function Mm(i){let e=i>>10;return Ti.uint32View[0]=Ti.mantissaTable[Ti.offsetTable[e]+(i&1023)]+Ti.exponentTable[e],Ti.floatView[0]}var os=class{static toHalfFloat(e){return _m(e)}static fromHalfFloat(e){return Mm(e)}},Ht=new O,Xo=new Pe,Sm=0,Wt=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$d,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?xh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}};var Pi=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var as=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},bm=new pn,yr=new O,Pc=new O,Bn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Pc)),this.expandByPoint(yr.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wm=0,Fn=new et,Ic=new Ft,Ls=new O,En=new pn,_r=new pn,$t=new O,Ct=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(q0(e)?as:Pi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(En.min,_r.min),En.expandByPoint($t),$t.addVectors(En.max,_r.max),En.expandByPoint($t)):(En.expandByPoint(_r.min),En.expandByPoint(_r.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$t.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(e,c),$t.add(Ls)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new O,l[A]=new O;let u=new O,h=new O,f=new O,d=new Pe,m=new Pe,M=new Pe,p=new O,g=new O;function y(A,E,C){c[A]=c[E]=c[C]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,E),M.fromBufferAttribute(r,C),h.sub(u),f.sub(u),m.sub(d),M.sub(d);let I=1/(m.x*M.y-M.x*m.y);isFinite(I)&&(p.copy(h).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(I),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(I),a[A].add(p),a[E].add(p),a[C].add(p),l[A].add(g),l[E].add(g),l[C].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,E=v.length;A<E;++A){let C=v[A],I=C.start,D=C.count;for(let L=I,k=I+D;L<k;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new O,S=new O,w=new O,x=new O;function b(A){w.fromBufferAttribute(s,A),x.copy(w);let E=a[A];_.copy(E),_.sub(w.multiplyScalar(w.dot(E))).normalize(),S.crossVectors(x,E);let I=S.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,I)}for(let A=0,E=n.count;A<E;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let M=0,p=l.length;M<p;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new Wt(f,u,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new O,Tm=new O,Am=new rt,Rn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lc.subVectors(n,t).cross(Tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Am.getNormalMatrix(e),s=this.coplanarPoint(Lc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Em=0,ii=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=tr,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=nh,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wi=new O,Dc=new O,qo=new O,Yo=new O,Ws=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dc.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(Dc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qo),a=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let M=1/u;h*=M,f*=M,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Dc).addScaledVector(qo,f),d}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,M=t.y-o.y,p=t.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,_=Math.abs(l),S=Math.abs(c),w=Math.abs(u),x,b,A,E,C,I,D,L,k,V,z,Y;if(_>=S&&_>=w?(A=l,I=h,k=m,Y=g,l>=0?(x=c,b=u,E=f,C=d,D=M,L=p,V=y,z=v):(x=u,b=c,E=d,C=f,D=p,L=M,V=v,z=y)):S>=w?(A=c,I=f,k=M,Y=y,c>=0?(x=u,b=l,E=d,C=h,D=p,L=m,V=v,z=g):(x=l,b=u,E=h,C=d,D=m,L=p,V=g,z=v)):(A=u,I=d,k=p,Y=v,u>=0?(x=l,b=c,E=h,C=f,D=m,L=M,V=g,z=y):(x=c,b=l,E=f,C=h,D=M,L=m,V=y,z=g)),A===0)return null;let R=x/A,N=b/A,W=1/A,re=E-R*I,fe=C-N*I,q=D-R*k,te=L-N*k,G=V-R*Y,B=z-N*Y,X=G*te-B*q,oe=re*B-fe*G,le=q*fe-te*re;if(s){if(X<0||oe<0||le<0)return null}else if((X<0||oe<0||le<0)&&(X>0||oe>0||le>0))return null;let ee=X+oe+le;if(ee===0)return null;let ve=W*(X*I+oe*k+le*Y);return(ee>0?ve<0:ve>0)?null:this.at(ve/ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},td=new et,is=new Ws,Zo=new Bn,nd=new O,Ko=new O,jo=new O,Jo=new O,Nc=new O,Qo=new O,id=new O,$o=new O,je=class extends Ft{constructor(e=new Ct,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Nc.fromBufferAttribute(h,e),o?Qo.addScaledVector(Nc,u):Qo.addScaledVector(Nc.sub(t),u))}t.add(Qo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Zo.containsPoint(is.origin)===!1&&(is.intersectSphere(Zo,nd)===null||is.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(r).invert(),is.copy(e.ray).applyMatrix4(td),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,S=v;_<S;_+=3){let w=a.getX(_),x=a.getX(_+1),b=a.getX(_+2);s=ea(this,g,e,n,c,u,h,w,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let p=m,g=M;p<g;p+=3){let y=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);s=ea(this,o,e,n,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,S=v;_<S;_+=3){let w=_,x=_+1,b=_+2;s=ea(this,g,e,n,c,u,h,w,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=m,g=M;p<g;p+=3){let y=p,v=p+1,_=p+2;s=ea(this,o,e,n,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Rm(i,e,t,n,s,r,o,a){let l;if(e.side===Yt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===li,a),l===null)return null;$o.copy(a),$o.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:i}}function ea(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ko),i.getVertexPosition(l,jo),i.getVertexPosition(c,Jo);let u=Rm(i,e,t,n,Ko,jo,Jo,id);if(u){let h=new O;Vi.getBarycoord(id,Ko,jo,Jo,h),s&&(u.uv=Vi.getInterpolatedAttribute(s,a,l,c,h,new Pe)),r&&(u.uv1=Vi.getInterpolatedAttribute(r,a,l,c,h,new Pe)),o&&(u.normal=Vi.getInterpolatedAttribute(o,a,l,c,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Vi.getNormal(Ko,jo,Jo,f.normal),u.face=f,u.barycoord=h}return u}var Mr=new xt,sd=new xt,rd=new xt,Cm=new xt,od=new et,ta=new O,Uc=new Bn,ad=new et,Oc=new Ws,Xs=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gc,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingBox.expandByPoint(ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingSphere.expandByPoint(ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(s),e.ray.intersectsSphere(Uc)!==!1&&(ad.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(ad),!(this.boundingBox!==null&&Oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;sd.fromBufferAttribute(s.attributes.skinIndex,e),rd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mr.copy(t),t.set(0,0,0,0)):(Mr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=rd.getComponent(r);if(o!==0){let a=sd.getComponent(r);od.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cm.copy(Mr).applyMatrix4(od),o)}}return t.isVector4&&(t.w=Mr.w),t.applyMatrix4(this.bindMatrixInverse)}},qs=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends en{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Rt,u=Rt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ld=new et,Pm=new et,Ys=class i{constructor(e=[],t=[]){this.uuid=gs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Pm;ld.multiplyMatrices(a,t[r]),ld.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ri(t,e,e,rn,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&($e("Skeleton: No bone found with UUID:",r),o=new qs),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Zs=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ds=new et,cd=new et,na=[],hd=new pn,Im=new et,Sr=new je,br=new Bn,bn=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),hd.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),br.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),e.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),cd.multiplyMatrices(n,Ds),Sr.matrixWorld=cd,Sr.raycast(e,na);for(let o=0,a=na.length;o<a;o++){let l=na[o];l.instanceId=r,l.object=this,t.push(l)}na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,Ja,sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ss=new Bn,Lm=new Pe(.5,.5),ia=new O,Hi=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],M=r[9],p=r[10],g=r[11],y=r[12],v=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,g-m,S-y).normalize(),s[1].setComponents(c+o,d+u,g+m,S+y).normalize(),s[2].setComponents(c+a,d+h,g+M,S+v).normalize(),s[3].setComponents(c-a,d-h,g-M,S-v).normalize(),n)s[4].setComponents(l,f,p,_).normalize(),s[5].setComponents(c-l,d-f,g-p,S-_).normalize();else if(s[4].setComponents(c-l,d-f,g-p,S-_).normalize(),t===zn)s[5].setComponents(c+l,d+f,g+p,S+_).normalize();else if(t===Bs)s[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=Lm.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new et,_a=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ur=class extends en{constructor(e=[],t=ms,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cn=class extends en{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends en{constructor(e,t,n=Kn,s,r,o,a=Rt,l=Rt,c,u=Ei,h=1){if(u!==Ei&&u!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Or=class extends Zn{constructor(e,t=Kn,n=ms,s,r,o=Rt,a=Rt,l,c=Ei){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zt=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function m(M,p,g,y,v,_,S,w,x,b,A){let E=_/x,C=S/b,I=_/2,D=S/2,L=w/2,k=x+1,V=b+1,z=0,Y=0,R=new O;for(let N=0;N<V;N++){let W=N*C-D;for(let re=0;re<k;re++){let fe=re*E-I;R[M]=fe*y,R[p]=W*v,R[g]=L,c.push(R.x,R.y,R.z),R[M]=0,R[p]=0,R[g]=w>0?1:-1,u.push(R.x,R.y,R.z),h.push(re/x),h.push(1-N/b),z+=1}}for(let N=0;N<b;N++)for(let W=0;W<x;W++){let re=f+W+k*N,fe=f+W+k*(N+1),q=f+(W+1)+k*(N+1),te=f+(W+1)+k*N;l.push(re,fe,te),l.push(fe,q,te),Y+=6}a.addGroup(d,Y,A),d+=Y,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oi=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,M=[],p=n/2,g=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function y(){let _=new O,S=new O,w=0,x=(t-e)/n;for(let b=0;b<=r;b++){let A=[],E=b/r,C=E*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,L=D*l+a,k=Math.sin(L),V=Math.cos(L);S.x=C*k,S.y=-E*n+p,S.z=C*V,h.push(S.x,S.y,S.z),_.set(k,x,V).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-E),A.push(m++)}M.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let E=M[A][b],C=M[A+1][b],I=M[A+1][b+1],D=M[A][b+1];(e>0||A!==0)&&(u.push(E,C,D),w+=3),(t>0||A!==r-1)&&(u.push(C,I,D),w+=3)}c.addGroup(g,w,0),g+=w}function v(_){let S=m,w=new Pe,x=new O,b=0,A=_===!0?e:t,E=_===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,p*E,0),f.push(0,E,0),d.push(.5,.5),m++;let C=m;for(let I=0;I<=s;I++){let L=I/s*l+a,k=Math.cos(L),V=Math.sin(L);x.x=A*V,x.y=p*E,x.z=A*k,h.push(x.x,x.y,x.z),f.push(0,E,0),w.x=k*.5+.5,w.y=V*.5*E+.5,d.push(w.x,w.y),m++}for(let I=0;I<s;I++){let D=S+I,L=C+I;_===!0?u.push(L,L+1,D):u.push(L+1,L,D),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ks=class i extends oi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ma=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new O,_=new O,S=new O;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],_),d(t[w+2],S),l(v,_,S,y)}function l(y,v,_,S){let w=S+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let A=y.clone().lerp(_,b/w),E=v.clone().lerp(_,b/w),C=w-b;for(let I=0;I<=C;I++)I===0&&b===w?x[b][I]=A:x[b][I]=A.clone().lerp(E,I/C)}for(let b=0;b<w;b++)for(let A=0;A<2*(w-b)-1;A++){let E=Math.floor(A/2);A%2===0?(f(x[b][E+1]),f(x[b+1][E]),f(x[b][E])):(f(x[b][E+1]),f(x[b+1][E+1]),f(x[b+1][E]))}}function c(y){let v=new O;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new O;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=p(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;o.push(_,1-S)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],S=o[y+4],w=Math.max(v,_,S),x=Math.min(v,_,S);w>.9&&x<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let y=new O,v=new O,_=new O,S=new O,w=new Pe,x=new Pe,b=new Pe;for(let A=0,E=0;A<r.length;A+=9,E+=6){y.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),w.set(o[E+0],o[E+1]),x.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),S.copy(y).add(v).add(_).divideScalar(3);let C=p(S);M(w,E+0,y,C),M(x,E+2,v,C),M(b,E+4,_,C)}}function M(y,v,_,S){S<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=S/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Pe:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new et;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sa=class extends zr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var dd=new O,fd=new O,Fc=new vh,zc=new vh,Bc=new vh,js=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(fd.subVectors(s[0],s[1]).add(s[0]),c=fd);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(dd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=dd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),m<1e-4&&(m=M),p<1e-4&&(p=M),Fc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,M,p),zc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,M,p),Bc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,M,p)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),zc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Bc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Fc.calc(l),zc.calc(l),Bc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Dm(i,e){let t=1-i;return t*t*e}function Nm(i,e){return 2*(1-i)*i*e}function Um(i,e){return i*i*e}function Er(i,e,t,n){return Dm(i,e)+Nm(i,t)+Um(i,n)}function Om(i,e){let t=1-i;return t*t*t*e}function Fm(i,e){let t=1-i;return 3*t*t*i*e}function zm(i,e){return 3*(1-i)*i*i*e}function Bm(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return Om(i,e)+Fm(i,t)+zm(i,n)+Bm(i,s)}var ba=class extends kn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends kn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends kn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends kn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends kn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends kn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y),Er(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(pd(a,l.x,c.x,u.x,h.x),pd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},km=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:js,CubicBezierCurve:ba,CubicBezierCurve3:wa,EllipseCurve:zr,LineCurve:Ta,LineCurve3:Aa,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Br,SplineCurve:Ra});var kr=class i extends Ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var _n=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],M=[],p=[];for(let g=0;g<u;g++){let y=g*f-o;for(let v=0;v<c;v++){let _=v*h-r;m.push(_,-y,0),M.push(0,0,1),p.push(v/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,_=y+c*(g+1),S=y+1+c*(g+1),w=y+1+c*g;d.push(v,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(M,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ls=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,f=new O,d=[],m=[],M=[],p=[];for(let g=0;g<=n;g++){let y=[],v=g/n,_=o+v*a,S=e*Math.cos(_),w=Math.sqrt(e*e-S*S),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let A=b/t,E=s+A*r;h.x=-w*Math.cos(E),h.y=S,h.z=w*Math.sin(E),m.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),p.push(A+x,1-v),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let v=u[g][y+1],_=u[g][y],S=u[g+1][y],w=u[g+1][y+1];(g!==0||o>0)&&d.push(v,_,w),(g!==n-1||l<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(M,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gr=class i extends Ct{constructor(e=new Br(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Pe,u=new O,h=[],f=[],d=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function M(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),y(),g()}function p(v){u=e.getPointAt(v/t,u);let _=o.normals[v],S=o.binormals[v];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,b=Math.sin(x),A=-Math.cos(x);l.x=A*_.x+b*S.x,l.y=A*_.y+b*S.y,l.z=A*_.z+b*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let S=(s+1)*(v-1)+(_-1),w=(s+1)*v+(_-1),x=(s+1)*v+_,b=(s+1)*(v-1)+_;m.push(S,w,b),m.push(w,x,b)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)c.x=v/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new km[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(md(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(md(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Gt={clone:xs,merge:gn},Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Js=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Vr=class extends ii{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Hr=class extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ca=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pa=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wc:r=e,a=2*t-n;break;case Xc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:o=e,l=2*n-t;break;case Xc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),M=m*m,p=M*m,g=-f*p+2*f*M-f*m,y=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*m+1,v=(-1-d)*p+(1.5+d)*M+.5*m,_=d*p-d*M;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+y*o[c+S]+v*o[l+S]+_*o[h+S];return r}},La=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Da=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends Wi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),M=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*M+o[l+p]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let M=o[c+m],p=o[l+m],g=d*f+m*2,y=h[g],v=h[g+1],_=e*f+m*2,S=u[_],w=u[_+1],x=Xm(n,t,y,S,s);r[m]=lf(x,M,v,w,p)}return r}};function lf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=lf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Wm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),sa(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case xa:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break;case Vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;sa(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;sa(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){it("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Y0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let M=t[h+m];if(M!==t[f+m]||M!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=xa;var Xi=class extends In{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Cr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";var Oa=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="number";var Fa=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Nt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wr=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends In{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Cr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="vector";var Ba=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new Ba,ka=class{constructor(e){this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xr=class extends ai{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kc=new et,vd=new O,yd=new O,Qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(vd),yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Bs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ra=new O,oa=new Nt,ei=new O,qr=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ra,oa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ra,oa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new O,_d=new Pe,Md=new Pe,qt=class extends qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,_d,Md),t.subVectors(Md,_d)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qc=class extends Qs{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},$s=class extends ai{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Yc=class extends Qs{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},cs=class extends ai{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ii=class extends qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zc=class extends Qs{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends ai{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Yr=class extends ai{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Us=-90,Os=1,Yi=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Us,Os,e,t);s.layers=this.layers,this.add(s);let r=new qt(Us,Os,e,t);r.layers=this.layers,this.add(r);let o=new qt(Us,Os,e,t);o.layers=this.layers,this.add(o);let a=new qt(Us,Os,e,t);a.layers=this.layers,this.add(a);let l=new qt(Us,Os,e,t);l.layers=this.layers,this.add(l);let c=new qt(Us,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ga=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Zr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=qm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qm(){this._document.hidden===!1&&this.reset()}var _h="\\[\\]\\.:\\/",Ym=new RegExp("["+_h+"]","g"),Mh="[^"+_h+"]",Zm="[^"+_h.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",Mh),jm=/(WCOD+)?/.source.replace("WCOD",Zm),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),$m=new RegExp("^"+Km+jm+Jm+Qm+"$"),eg=["material","materials","bones","map"],Kc=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){let t=$m.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Kc;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $S=new Float32Array(1);var Sd=new et,us=class{constructor(e,t,n=0,s=1/0){this.ray=new Ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sd),this}intersectObject(e,t=!0,n=[]){return jc(e,this,n,t),n.sort(bd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)jc(e[s],this,n,t);return n.sort(bd),n}};function bd(i,e){return i.distance-e.distance}function jc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)jc(r[o],e,t,!0)}}var Eh=class Eh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Eh.prototype.isMatrix2=!0;var Jc=Eh;function Sh(i,e,t,n){let s=tg(n);switch(t){case lh:return i*e;case Ja:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case $a:return i*e*2/s.components*s.byteLength;case ch:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case el:return i*e*4/s.components*s.byteLength;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case rl:case ol:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:case co:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ho:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tg(i){switch(i){case mn:case sh:return{byteLength:1,components:1};case ir:case rh:case vt:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case Kn:case Za:case sn:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function If(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],M=h[d];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,h[f]=M)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let M=h[d];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rx=`PhysicalMaterial material;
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
#endif`,ox=`uniform sampler2D dfgLUT;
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
}`,ax=`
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vx=`#if defined( USE_POINTS_UV )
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
#endif`,yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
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
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yx=`float getShadowMask() {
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
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ev=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform float backgroundBlurriness;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`#include <common>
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
}`,mv=`#if DEPTH_PACKING == 3200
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
}`,gv=`#define DISTANCE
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
}`,xv=`#define DISTANCE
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,bv=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,Tv=`#define LAMBERT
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
}`,Av=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define NORMAL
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define PHONG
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define STANDARD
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
}`,Nv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,Ov=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,kv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:cg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:dg,alphatest_fragment:fg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:xg,batching_vertex:vg,begin_vertex:yg,beginnormal_vertex:_g,bsdfs:Mg,iridescence_fragment:Sg,bumpmap_pars_fragment:bg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Eg,color_fragment:Rg,color_pars_fragment:Cg,color_pars_vertex:Pg,color_vertex:Ig,common:Lg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Ug,emissivemap_fragment:Og,emissivemap_pars_fragment:Fg,colorspace_fragment:zg,colorspace_pars_fragment:Bg,envmap_fragment:kg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Vg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:ex,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:Yg,fog_pars_fragment:Zg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:jg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:Qg,lights_pars_begin:$g,lights_toon_fragment:tx,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:sx,lights_physical_fragment:rx,lights_physical_pars_fragment:ox,lights_fragment_begin:ax,lights_fragment_maps:lx,lights_fragment_end:cx,lightprobes_pars_fragment:hx,logdepthbuf_fragment:ux,logdepthbuf_pars_fragment:dx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:gx,map_particle_fragment:xx,map_particle_pars_fragment:vx,metalnessmap_fragment:yx,metalnessmap_pars_fragment:_x,morphinstance_vertex:Mx,morphcolor_vertex:Sx,morphnormal_vertex:bx,morphtarget_pars_vertex:wx,morphtarget_vertex:Tx,normal_fragment_begin:Ax,normal_fragment_maps:Ex,normal_pars_fragment:Rx,normal_pars_vertex:Cx,normal_vertex:Px,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Lx,clearcoat_normal_fragment_maps:Dx,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Ux,opaque_fragment:Ox,packing:Fx,premultiplied_alpha_fragment:zx,project_vertex:Bx,dithering_fragment:kx,dithering_pars_fragment:Gx,roughnessmap_fragment:Vx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:Xx,shadowmap_vertex:qx,shadowmask_pars_fragment:Yx,skinbase_vertex:Zx,skinning_pars_vertex:Kx,skinning_vertex:jx,skinnormal_vertex:Jx,specularmap_fragment:Qx,specularmap_pars_fragment:$x,tonemapping_fragment:ev,tonemapping_pars_fragment:tv,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:sv,uv_pars_vertex:rv,uv_vertex:ov,worldpos_vertex:av,background_vert:lv,background_frag:cv,backgroundCube_vert:hv,backgroundCube_frag:uv,cube_vert:dv,cube_frag:fv,depth_vert:pv,depth_frag:mv,distance_vert:gv,distance_frag:xv,equirect_vert:vv,equirect_frag:yv,linedashed_vert:_v,linedashed_frag:Mv,meshbasic_vert:Sv,meshbasic_frag:bv,meshlambert_vert:wv,meshlambert_frag:Tv,meshmatcap_vert:Av,meshmatcap_frag:Ev,meshnormal_vert:Rv,meshnormal_frag:Cv,meshphong_vert:Pv,meshphong_frag:Iv,meshphysical_vert:Lv,meshphysical_frag:Dv,meshtoon_vert:Nv,meshtoon_frag:Uv,points_vert:Ov,points_frag:Fv,shadow_vert:zv,shadow_frag:Bv,sprite_vert:kv,sprite_frag:Gv},ze={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ui={basic:{uniforms:gn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:gn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:gn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:gn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:gn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Te(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:gn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:gn([ze.points,ze.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:gn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:gn([ze.common,ze.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:gn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:gn([ze.sprite,ze.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:gn([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:gn([ze.lights,ze.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ui.physical={uniforms:gn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Il={r:0,b:0,g:0},Vv=new et,Lf=new rt;Lf.set(-1,0,0,0,1,0,0,0,1);function Hv(i,e,t,n,s,r){let o=new Te(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let _=y.backgroundBlurriness>0;v=e.get(v,_)}return v}function m(y){let v=!1,_=d(y);_===null?p(o,a):_&&_.isColor&&(p(_,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,v){let _=d(v);_&&_.isCubeTexture?(c===void 0&&(c=new je(new zt(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:xs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lf),c.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,(u!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new je(new _n(2,2),new gt({name:"BackgroundMaterial",uniforms:xs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Il,yh(i)),t.buffers.color.setClear(Il.r,Il.g,Il.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:M,dispose:g}}function Wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,I,D,L,k){let V=!1,z=h(C,L,D,I);r!==z&&(r=z,c(r.object)),V=d(C,L,D,k),V&&m(C,L,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(C,I,D,L),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,I,D,L){let k=L.wireframe===!0,V=n[I.id];V===void 0&&(V={},n[I.id]=V);let z=C.isInstancedMesh===!0?C.id:0,Y=V[z];Y===void 0&&(Y={},V[z]=Y);let R=Y[D.id];R===void 0&&(R={},Y[D.id]=R);let N=R[k];return N===void 0&&(N=f(l()),R[k]=N),N}function f(C){let I=[],D=[],L=[];for(let k=0;k<t;k++)I[k]=0,D[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:L,object:C,attributes:{},index:null}}function d(C,I,D,L){let k=r.attributes,V=I.attributes,z=0,Y=D.getAttributes();for(let R in Y)if(Y[R].location>=0){let W=k[R],re=V[R];if(re===void 0&&(R==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),R==="instanceColor"&&C.instanceColor&&(re=C.instanceColor)),W===void 0||W.attribute!==re||re&&W.data!==re.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function m(C,I,D,L){let k={},V=I.attributes,z=0,Y=D.getAttributes();for(let R in Y)if(Y[R].location>=0){let W=V[R];W===void 0&&(R==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),R==="instanceColor"&&C.instanceColor&&(W=C.instanceColor));let re={};re.attribute=W,W&&W.data&&(re.data=W.data),k[R]=re,z++}r.attributes=k,r.attributesNum=z,r.index=L}function M(){let C=r.newAttributes;for(let I=0,D=C.length;I<D;I++)C[I]=0}function p(C){g(C,0)}function g(C,I){let D=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;D[C]=1,L[C]===0&&(i.enableVertexAttribArray(C),L[C]=1),k[C]!==I&&(i.vertexAttribDivisor(C,I),k[C]=I)}function y(){let C=r.newAttributes,I=r.enabledAttributes;for(let D=0,L=I.length;D<L;D++)I[D]!==C[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function v(C,I,D,L,k,V,z){z===!0?i.vertexAttribIPointer(C,I,D,k,V):i.vertexAttribPointer(C,I,D,L,k,V)}function _(C,I,D,L){M();let k=L.attributes,V=D.getAttributes(),z=I.defaultAttributeValues;for(let Y in V){let R=V[Y];if(R.location>=0){let N=k[Y];if(N===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(N=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(N=C.instanceColor)),N!==void 0){let W=N.normalized,re=N.itemSize,fe=e.get(N);if(fe===void 0)continue;let q=fe.buffer,te=fe.type,G=fe.bytesPerElement,B=te===i.INT||te===i.UNSIGNED_INT||N.gpuType===Za;if(N.isInterleavedBufferAttribute){let X=N.data,oe=X.isInterleavedBuffer===!0?X.stride:X.itemSize,le=N.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let ee=0;ee<R.locationSize;ee++)g(R.location+ee,X.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ee=0;ee<R.locationSize;ee++)p(R.location+ee);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ee=0;ee<R.locationSize;ee++)v(R.location+ee,re/R.locationSize,te,W,oe*G,(le+re/R.locationSize*ee)*G,B)}else{if(N.isInstancedBufferAttribute){for(let X=0;X<R.locationSize;X++)g(R.location+X,N.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let X=0;X<R.locationSize;X++)p(R.location+X);i.bindBuffer(i.ARRAY_BUFFER,q);for(let X=0;X<R.locationSize;X++)v(R.location+X,re/R.locationSize,te,W,re*G,re/R.locationSize*X*G,B)}}else if(z!==void 0){let W=z[Y];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(R.location,W);break;case 3:i.vertexAttrib3fv(R.location,W);break;case 4:i.vertexAttrib4fv(R.location,W);break;default:i.vertexAttrib1fv(R.location,W)}}}}y()}function S(){A();for(let C in n){let I=n[C];for(let D in I){let L=I[D];for(let k in L){let V=L[k];for(let z in V)u(V[z].object),delete V[z];delete L[k]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let D in I){let L=I[D];for(let k in L){let V=L[k];for(let z in V)u(V[z].object),delete V[z];delete L[k]}}delete n[C.id]}function x(C){for(let I in n){let D=n[I];for(let L in D){let k=D[L];if(k[C.id]===void 0)continue;let V=k[C.id];for(let z in V)u(V[z].object),delete V[z];delete k[C.id]}}}function b(C){for(let I in n){let D=n[I],L=C.isInstancedMesh===!0?C.id:0,k=D[L];if(k!==void 0){for(let V in k){let z=k[V];for(let Y in z)u(z[Y].object),delete z[Y];delete k[V]}delete D[L],Object.keys(D).length===0&&delete n[I]}}}function A(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:p,disableUnusedAttributes:y}}function Xv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==rn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==mn&&x!==sn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,maxSamples:S,samples:w}}function Yv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Rn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,M=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,v=y*4,_=g.clippingState||null;l.value=_,_=u(m,f,v,d);for(let S=0;S!==v;++S)_[S]=t[S];g.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let M=h!==null?h.length:0,p=null;if(M!==0){if(p=l.value,m!==!0||p===null){let g=d+M*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,_=d;v!==M;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var vs=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:nn});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=Dt),new Yi(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},hf=256,Zv=3,Kv=20,Df=256,Nf=16,jv=3,Jv=new O,Qv=new Te,or=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yi(1,10,null),this._boxMesh=new je(new zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Jv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Qv));let p=new Yi(n,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hf,gh(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===nr?this._setSize(e.image.length===0?hf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uf(e,!1,!1),n=Math.log2(e)-Zv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$v(),this._integrationMaterial=ey());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ty());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function uf(i,e,t){return new vs(i,{minFilter:Li,generateMipmaps:e,type:vt,colorSpace:Pr,depthBuffer:t})}function po(i,e,t){return new gt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Yt,blending:nn,depthTest:!1,depthWrite:!1})}function $v(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function ey(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function ty(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kv}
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
	`)}function df(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ff(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ny(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Xa||d===qa)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let M=new vs(m.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Xa||d===qa,M=d===ms||d===nr;if(m||M){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new or(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new or(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===Xa?f.mapping=ms:d===qa&&(f.mapping=nr),f}function l(f){let d=0,m=6;for(let M=0;M<m;M++)f[M]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function iy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wr("WebGLRenderer: "+n+" extension not supported."),s}}}function sy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let M=r.get(m);M&&(e.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(m){let M=m.attributes;for(let p in M)e.update(M[p],i.ARRAY_BUFFER)}function h(m){let M=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=M!==null?M.array.length:p.array.length/3-1,v=p.count>=65535?as:Pi,_=new v(Math.ceil(y/3)*6,1),S=_.array;if(M!==null){let x=M.array;g=M.version;for(let b=0,A=0;b<y;b+=3){let E=x[b+0],C=x[b+1],I=x[b+2];S[A++]=E,S[A++]=C,S[A++]=C,S[A++]=I,S[A++]=I,S[A++]=E}}else{g=p.version;for(let x=0,b=0;x<y;x+=3){let A=x+0,E=x+1,C=x+2;S[b++]=A,S[b++]=E,S[b++]=E,S[b++]=C,S[b++]=C,S[b++]=A}}_.version=g;let w=r.get(m);w&&e.remove(w),r.set(m,_)}function f(m){let M=r.get(m);if(M){let p=m.index;p!==null&&M.version<p.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function ry(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let M=0;for(let p=0;p<d;p++)M+=f[p];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function oy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ay(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),M===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*h),x=new Dr(w,_,S,h);x.type=sn,x.needsUpdate=!0;let b=v*4;for(let E=0;E<h;E++){let C=p[E],I=g[E],D=y[E],L=_*S*4*E;for(let k=0;k<C.count;k++){let V=k*b;d===!0&&(s.fromBufferAttribute(C,k),w[L+V+0]=s.x,w[L+V+1]=s.y,w[L+V+2]=s.z,w[L+V+3]=0),m===!0&&(s.fromBufferAttribute(I,k),w[L+V+4]=s.x,w[L+V+5]=s.y,w[L+V+6]=s.z,w[L+V+7]=0),M===!0&&(s.fromBufferAttribute(D,k),w[L+V+8]=s.x,w[L+V+9]=s.y,w[L+V+10]=s.z,w[L+V+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Pe(_,S)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ly(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var cy={[Qr]:"LINEAR_TONE_MAPPING",[$r]:"REINHARD_TONE_MAPPING",[eo]:"CINEON_TONE_MAPPING",[ps]:"ACES_FILMIC_TONE_MAPPING",[no]:"AGX_TONE_MAPPING",[io]:"NEUTRAL_TONE_MAPPING",[to]:"CUSTOM_TONE_MAPPING"};function hy(i,e,t,n,s,r){let o=new bt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ct;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new Js({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new je(u,h),d=new Ii(-1,1,1,-1,0,1),m=null,M=null,p=!1,g,y=null,v=[],_=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),l!==null&&l.setSize(S,w);for(let x=0;x<v.length;x++){let b=v[x];b.setSize&&b.setSize(S,w)}},this.setEffects=function(S){v=S,_=v.length>0&&v[0].isRenderPass===!0;let w=o.width,x=o.height;v.length>0&&a===null&&(a=new bt(w,x,{type:vt,depthBuffer:!1,stencilBuffer:!1}),l=new bt(w,x,{type:vt,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(A=>A.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Zn(w,x),r===!0&&(c.format=jn,c.type=Di)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let A=0;A<v.length;A++){let E=v[A];E.setSize&&E.setSize(w,x),b&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,w){if(p||S.toneMapping===ci&&v.length===0)return!1;if(y=w,w!==null){let x=w.width,b=w.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return _===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ci,!0},this.hasRenderPass=function(){return _},this.end=function(S,w){S.toneMapping=g,p=!0;let x=o,b=a;for(let A=0;A<v.length;A++){let E=v[A];E.enabled!==!1&&(E.render(S,b,x,w),E.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(m!==S.outputColorSpace||M!==S.toneMapping){m=S.outputColorSpace,M=S.toneMapping,h.defines={},dt.getTransfer(m)===St&&(h.defines.SRGB_TRANSFER="");let A=cy[M];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(y),S.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Uf=new en,Of=new Zn(1,1),Ff=new Or(1),zf=new Dr,Bf=new Ri,kf=new Ur,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),vf=new Float32Array(4);function ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nl(i,e){let t=mf[e];t===void 0&&(t=new Int32Array(e),mf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),Kt(t,n)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),Kt(t,n)}}function xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),Kt(t,n)}}function vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Ul(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(Of):r=Uf,t.setTexture2D(e||r,s)}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(Ff):r=kf,t.setTextureCube(e||r,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function Py(i){switch(i){case 5126:return uy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return vy;case 35667:case 35671:return yy;case 35668:case 35672:return _y;case 35669:case 35673:return My;case 5125:return Sy;case 36294:return by;case 36295:return wy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Iy(i,e){i.uniform1fv(this.addr,e)}function Ly(i,e){let t=ar(e,this.size,2);i.uniform2fv(this.addr,t)}function Dy(i,e){let t=ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Ny(i,e){let t=ar(e,this.size,4);i.uniform4fv(this.addr,t)}function Uy(i,e){let t=ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Oy(i,e){let t=ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fy(i,e){let t=ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zy(i,e){i.uniform1iv(this.addr,e)}function By(i,e){i.uniform2iv(this.addr,e)}function ky(i,e){i.uniform3iv(this.addr,e)}function Gy(i,e){i.uniform4iv(this.addr,e)}function Vy(i,e){i.uniform1uiv(this.addr,e)}function Hy(i,e){i.uniform2uiv(this.addr,e)}function Wy(i,e){i.uniform3uiv(this.addr,e)}function Xy(i,e){i.uniform4uiv(this.addr,e)}function qy(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ul(Of):o=Uf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Yy(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bf,r[o])}function Zy(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ul(Ff):o=kf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ky(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zf,r[o])}function jy(i){switch(i){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Ny;case 35674:return Uy;case 35675:return Oy;case 35676:return Fy;case 5124:case 35670:return zy;case 35667:case 35671:return By;case 35668:case 35672:return ky;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Hy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Ky}}var Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Py(t.type)}},Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function yf(i,e){i.seq.push(e),i.map[e.id]=e}function Jy(i,e,t){let n=i.name,s=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),o=Rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yf(t,c===void 0?new Ph(a,i,e):new Ih(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Lh(a),yf(t,h)),t=h}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Jy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _f(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qy=37297,$y=0;function e1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Mf=new rt;function t1(i){dt._getMatrix(Mf,dt.workingColorSpace,i);let e=`mat3( ${Mf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Ir:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+e1(i.getShaderSource(e),a)}else return r}function n1(i,e){let t=t1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[Qr]:"Linear",[$r]:"Reinhard",[eo]:"Cineon",[ps]:"ACESFilmic",[no]:"AgX",[io]:"Neutral",[to]:"Custom"};function s1(i,e){let t=i1[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ll=new O;function r1(){dt.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),e=Ll.y.toFixed(4),t=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function a1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function fo(i){return i!==""}function bf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(i){return i.replace(c1,h1)}function h1(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dh(t)}var u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(u1,d1)}function d1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var f1={[ds]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function p1(i){return f1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m1={[nr]:"ENVMAP_MODE_REFRACTION"};function g1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x1={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function v1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x1[i.combine]||"ENVMAP_BLENDING_NONE"}function y1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=p1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=g1(t),h=v1(t),f=o1(t),d=a1(r),m=s.createProgram(),M,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fo).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(M=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?lt.tonemapping_pars_fragment:"",t.toneMapping!==ci?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,n1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=Dh(o),o=bf(o,t),o=wf(o,t),a=Dh(a),a=bf(a,t),a=wf(a,t),o=Tf(o),a=Tf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+M+o,v=g+p+a,_=_f(s,s.VERTEX_SHADER,y),S=_f(s,s.FRAGMENT_SHADER,v);s.attachShader(m,_),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(S)||"",L=C.trim(),k=I.trim(),V=D.trim(),z=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,S);else{let R=Sf(s,_,"vertex"),N=Sf(s,S,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+R+`
`+N)}else L!==""?$e("WebGLProgram: Program Info Log:",L):(k===""||V==="")&&(Y=!1);Y&&(E.diagnostics={runnable:z,programLog:L,vertexShader:{log:k,prefix:M},fragmentShader:{log:V,prefix:p}})}s.deleteShader(_),s.deleteShader(S),x=new rr(s,m),b=l1(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,Qy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$y++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=S,this}var _1=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uh(e),t.set(e,n)),n}},Uh=class{constructor(e){this.id=_1++,this.code=e,this.usedTimes=0}};function M1(i){return i===Zi||i===co||i===ho}function S1(i,e,t,n,s,r){let o=new Vs,a=new Nh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,A,E,C,I){let D=E.fog,L=C.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||k,V),Y=f[x.type],R=n.precision;x.precision!==null&&(R=n.getMaxPrecision(x.precision),R!==x.precision&&$e("WebGLProgram.getParameters:",x.precision,"not supported, using",R,"instead."));let N=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=N!==void 0?N.length:0,re=0;L.morphAttributes.position!==void 0&&(re=1),L.morphAttributes.normal!==void 0&&(re=2),L.morphAttributes.color!==void 0&&(re=3);let fe,q,te,G;if(Y){let we=ui[Y];fe=we.vertexShader,q=we.fragmentShader}else{fe=x.vertexShader,q=x.fragmentShader;let we=a.getVertexShaderStage(x),Mt=a.getFragmentShaderStage(x);a.update(x,we,Mt),te=we.id,G=Mt.id}let B=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),oe=C.isInstancedMesh===!0,le=C.isBatchedMesh===!0,ee=!!x.map,ve=!!x.matcap,ye=!!z,ge=ye&&z.isPMREMTexture===!0,Oe=!!x.aoMap,ke=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,Le=!!x.normalMap,Xe=!!x.displacementMap,Ge=!!x.emissiveMap,tt=!!x.metalnessMap,ct=!!x.roughnessMap,ft=x.anisotropy>0,Z=x.clearcoat>0,ht=x.diffuseRoughness>0,De=x.dispersion>0,me=x.retroreflectivity>0,Q=x.iridescence>0,Ie=x.sheen>0,_e=x.transmission>0,Re=ft&&!!x.anisotropyMap,F=Z&&!!x.clearcoatMap,T=Z&&!!x.clearcoatNormalMap,K=Z&&!!x.clearcoatRoughnessMap,pe=ht&&!!x.diffuseRoughnessMap,U=Q&&!!x.iridescenceMap,$=Q&&!!x.iridescenceThicknessMap,he=Ie&&!!x.sheenColorMap,J=Ie&&!!x.sheenRoughnessMap,se=!!x.specularMap,xe=!!x.specularColorMap,H=!!x.specularIntensityMap,de=_e&&!!x.transmissionMap,ce=_e&&!!x.thicknessMap,Ee=!!x.gradientMap,Se=!!x.alphaMap,be=x.alphaTest>0,He=!!x.alphaHash,nt=!!x.extensions,Me=ci;x.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Ze=ge?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,st={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:fe,fragmentShader:q,defines:x.defines,customVertexShaderID:te,customFragmentShaderID:G,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:R,batching:le,batchingColor:le&&C._colorsTexture!==null,instancing:oe,instancingColor:oe&&C.instanceColor!==null,instancingMorph:oe&&C.morphTexture!==null,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ee,matcap:ve,envMap:ye,envMapMode:ye&&z.mapping,envMapPMREM:ge,envMapMaxLod:ge?Ze.length-1:null,envMapSize:ge?Ze[0].width:null,aoMap:Oe,lightMap:ke,bumpMap:Ce,normalMap:Le,displacementMap:Xe,emissiveMap:Ge,normalMapObjectSpace:Le&&x.normalMapType===qd,normalMapTangentSpace:Le&&x.normalMapType===sr,packedNormalMap:Le&&x.normalMapType===sr&&M1(x.normalMap.format),metalnessMap:tt,roughnessMap:ct,anisotropy:ft,anisotropyMap:Re,clearcoat:Z,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:ht,diffuseRoughnessMap:pe,dispersion:De,retroreflection:me,iridescence:Q,iridescenceMap:U,iridescenceThicknessMap:$,sheen:Ie,sheenColorMap:he,sheenRoughnessMap:J,specularMap:se,specularColorMap:xe,specularIntensityMap:H,transmission:_e,transmissionMap:de,thicknessMap:ce,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===tr&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:be,alphaHash:He,combine:x.combine,mapUv:ee&&d(x.map.channel),aoMapUv:Oe&&d(x.aoMap.channel),lightMapUv:ke&&d(x.lightMap.channel),bumpMapUv:Ce&&d(x.bumpMap.channel),normalMapUv:Le&&d(x.normalMap.channel),displacementMapUv:Xe&&d(x.displacementMap.channel),emissiveMapUv:Ge&&d(x.emissiveMap.channel),metalnessMapUv:tt&&d(x.metalnessMap.channel),roughnessMapUv:ct&&d(x.roughnessMap.channel),anisotropyMapUv:Re&&d(x.anisotropyMap.channel),clearcoatMapUv:F&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:U&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:$&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:se&&d(x.specularMap.channel),specularColorMapUv:xe&&d(x.specularColorMap.channel),specularIntensityMapUv:H&&d(x.specularIntensityMap.channel),transmissionMapUv:de&&d(x.transmissionMap.channel),thicknessMapUv:ce&&d(x.thicknessMap.channel),alphaMapUv:Se&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Le||ft),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(ee||Se),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:ee&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===tn,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function M(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)b.push(A),b.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(p(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=f[x.type],A;if(b){let E=ui[b];A=Gt.clone(E.uniforms)}else A=x.uniforms;return A}function v(x,b){let A=u.get(b);return A!==void 0?++A.usedTimes:(A=new y1(i,b,x,s),c.push(A),u.set(b,A)),A}function _(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:y,acquireProgram:v,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:w}}function b1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,M,p,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=M,y.renderOrder=f.renderOrder,y.z=p,y.group=g),e++,y}function l(f,d,m,M,p,g,y){y.reversedDepth===!0&&(p=-p);let v=a(f,d,m,M,p,g);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):t.push(v)}function c(f,d,m,M,p,g){let y=a(f,d,m,M,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||w1),n.length>1&&n.sort(d||Ef),s.length>1&&s.sort(d||Ef)}function h(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function T1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Rf,i.set(n,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function A1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Te};break;case"SpotLight":t={position:new O,direction:new O,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function E1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R1=0;function C1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P1(i){let e=new A1,t=E1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new et,o=new et;function a(c){let u=0,h=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,m=0,M=0,p=0,g=0,y=0,v=0,_=0,S=0,w=0,x=0,b=0,A=0,E=0;c.sort(C1);for(let I=0,D=c.length;I<D;I++){let L=c[I],k=L.color,V=L.intensity,z=L.distance,Y=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Zi?Y=L.shadow.map.texture:Y=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=k.r*V,h+=k.g*V,f+=k.b*V;else if(L.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(L.sh.coefficients[R],V);E++}else if(L.isSunLight){let R=e.get(L);if(R.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let N=L.shadow,W=t.get(L);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=Y;let re=N.getViewportCount();for(let fe=0;fe<re;fe++)n.sunShadowMatrix[M+fe]=N.getMatrix(fe),n.sunShadowCascade[M+fe]=N._cascadeData[fe];M+=re,m++}n.sun[d]=R,d++}else if(L.isDirectionalLight){let R=e.get(L);if(R.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let N=L.shadow,W=t.get(L);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=L.shadow.matrix,S++}n.directional[p]=R,p++}else if(L.isSpotLight){let R=e.get(L);R.position.setFromMatrixPosition(L.matrixWorld),R.color.copy(k).multiplyScalar(V),R.distance=z,R.coneCos=Math.cos(L.angle),R.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),R.decay=L.decay,n.spot[y]=R;let N=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,N.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[y]=N.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=Y,x++}y++}else if(L.isRectAreaLight){let R=e.get(L);R.color.copy(k).multiplyScalar(V),R.halfWidth.set(L.width*.5,0,0),R.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=R,v++}else if(L.isPointLight){let R=e.get(L);if(R.color.copy(L.color).multiplyScalar(L.intensity),R.distance=L.distance,R.decay=L.decay,L.castShadow){let N=L.shadow,W=t.get(L);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,W.shadowCameraNear=N.camera.near,W.shadowCameraFar=N.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=R,g++}else if(L.isHemisphereLight){let R=e.get(L);R.skyColor.copy(L.color).multiplyScalar(V),R.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[_]=R,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==v||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==b||C.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.sunLength=d,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=v,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=b,C.numLightProbes=E,n.version=R1++)}function l(c,u){let h=0,f=0,d=0,m=0,M=0,p=0,g=u.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let _=c[y];if(_.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),h++}else if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(_.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let S=n.rectArea[M];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Cf(i){let e=new P1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function I1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cf(i),e.set(s,[a])):r>=o.length?(a=new Cf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`,N1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],U1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Pf=new et,uo=new O,Ch=new O;function O1(i,e,t){let n=new Hi,s=new Pe,r=new Pe,o=new xt,a=new Ca,l=new Pa,c={},u=t.maxTextureSize,h={[li]:Yt,[Yt]:li,[tn]:tn},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new je(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let g=this.type;this.render=function(w,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Ad&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(nn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=w.length;L<k;L++){let V=w[L],z=V.shadow;if(z===void 0){$e("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=R,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===er){if(V.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new bt(s.x,s.y,{format:Zi,type:vt,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Zn(s.x,s.y,sn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=Ei,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Rt,z.map.depthTexture.magFilter=Rt}else V.isPointLight?(z.map=new vs(s.x),z.map.depthTexture=new Or(s.x,Kn)):(z.map=new bt(s.x,s.y),z.map.depthTexture=new Zn(s.x,s.y,Kn)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=Ei,this.type===ds?(z.map.depthTexture.compareFunction=R?uh:hh,z.map.depthTexture.minFilter=Dt,z.map.depthTexture.magFilter=Dt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Rt,z.map.depthTexture.magFilter=Rt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let N=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,b);let W=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let re=0;re<N;re++){let fe=z.getCamera(re);if(V.isPointLight){let q=z.camera,te=z.matrix,G=V.distance||q.far;G!==q.far&&(q.far=G,q.updateProjectionMatrix()),uo.setFromMatrixPosition(V.matrixWorld),q.position.copy(uo),Ch.copy(q.position),Ch.add(N1[re]),q.up.copy(U1[re]),q.lookAt(Ch),q.updateMatrixWorld(),te.makeTranslation(-uo.x,-uo.y,-uo.z),Pf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Pf,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,re),i.clear();else{re===0&&(i.setRenderTarget(z.map),i.clear());let q=z.getViewport(re);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(o)}n=z.getFrustum(re),_(x,b,fe,V,W,this.type)}z.isPointLightShadow!==!0&&this.type===er&&y(z,b),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(A,E,C)};function y(w,x){let b=e.update(M);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new bt(s.x,s.y,{format:Zi,type:vt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,M,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,d,M,null)}function v(w,x,b,A){let E=null,C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)E=C;else if(E=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=E.uuid,D=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let k=L[D];k===void 0&&(k=E.clone(),L[D]=k,x.addEventListener("dispose",S)),E=k}if(E.visible=x.visible,E.wireframe=x.wireframe,A===er?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:h[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=i.properties.get(E);I.light=b}return E}function _(w,x,b,A,E,C){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===er)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let L=e.update(w),k=w.material;if(Array.isArray(k)){let V=L.groups;for(let z=0,Y=V.length;z<Y;z++){let R=V[z],N=k[R.materialIndex];if(N&&N.visible){let W=v(w,N,A,C);w.onBeforeShadow(i,w,x,b,L,W,R),i.renderBufferDirect(b,null,L,W,w,R),w.onAfterShadow(i,w,x,b,L,W,R)}}}else if(k.visible){let V=v(w,k,A,C);w.onBeforeShadow(i,w,x,b,L,V,null),i.renderBufferDirect(b,null,L,V,w,null),w.onAfterShadow(i,w,x,b,L,V,null)}}let D=w.children;for(let L=0,k=D.length;L<k;L++)_(D[L],x,b,A,E,C)}function S(w){w.target.removeEventListener("dispose",S);for(let b in c){let A=c[b],E=w.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function F1(i,e){function t(){let H=!1,de=new xt,ce=null,Ee=new xt(0,0,0,0);return{setMask:function(Se){ce!==Se&&!H&&(i.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){H=Se},setClear:function(Se,be,He,nt,Me){Me===!0&&(Se*=nt,be*=nt,He*=nt),de.set(Se,be,He,nt),Ee.equals(de)===!1&&(i.clearColor(Se,be,He,nt),Ee.copy(de))},reset:function(){H=!1,ce=null,Ee.set(-1,0,0,0)}}}function n(){let H=!1,de=!1,ce=null,Ee=null,Se=null;return{setReversed:function(be){if(de!==be){let He=e.get("EXT_clip_control");be?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),de=be;let nt=Se;Se=null,this.setClear(nt)}},getReversed:function(){return de},setTest:function(be){be?X(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(be){ce!==be&&!H&&(i.depthMask(be),ce=be)},setFunc:function(be){if(de&&(be=sf[be]),Ee!==be){switch(be){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=be}},setLocked:function(be){H=be},setClear:function(be){Se!==be&&(Se=be,de&&(be=1-be),i.clearDepth(be))},reset:function(){H=!1,ce=null,Ee=null,Se=null,de=!1}}}function s(){let H=!1,de=null,ce=null,Ee=null,Se=null,be=null,He=null,nt=null,Me=null;return{setTest:function(Ze){H||(Ze?X(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ze){de!==Ze&&!H&&(i.stencilMask(Ze),de=Ze)},setFunc:function(Ze,st,we){(ce!==Ze||Ee!==st||Se!==we)&&(i.stencilFunc(Ze,st,we),ce=Ze,Ee=st,Se=we)},setOp:function(Ze,st,we){(be!==Ze||He!==st||nt!==we)&&(i.stencilOp(Ze,st,we),be=Ze,He=st,nt=we)},setLocked:function(Ze){H=Ze},setClear:function(Ze){Me!==Ze&&(i.clearStencil(Ze),Me=Ze)},reset:function(){H=!1,de=null,ce=null,Ee=null,Se=null,be=null,He=null,nt=null,Me=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],M=null,p=!1,g=null,y=null,v=null,_=null,S=null,w=null,x=null,b=new Te(0,0,0),A=0,E=!1,C=null,I=null,D=null,L=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(R)[1]),z=Y>=1):R.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),z=Y>=2);let N=null,W={},re=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),q=new xt().fromArray(re),te=new xt().fromArray(fe);function G(H,de,ce,Ee){let Se=new Uint8Array(4),be=i.createTexture();i.bindTexture(H,be),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ce;He++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(de+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return be}let B={};B[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(zs),Ce(!1),Le(Qc),X(i.CULL_FACE),Oe(nn);function X(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function oe(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function le(H,de){return f[H]!==de?(i.bindFramebuffer(H,de),f[H]=de,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=de),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ee(H,de){let ce=m,Ee=!1;if(H){ce=d.get(de),ce===void 0&&(ce=[],d.set(de,ce));let Se=H.textures;if(ce.length!==Se.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let be=0,He=Se.length;be<He;be++)ce[be]=i.COLOR_ATTACHMENT0+be;ce.length=Se.length,Ee=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ce)}function ve(H){return M!==H?(i.useProgram(H),M=H,!0):!1}let ye={[Gn]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};ye[Cd]=i.MIN,ye[Pd]=i.MAX;let ge={[fs]:i.ZERO,[Id]:i.ONE,[Ld]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Jr]:i.DST_COLOR,[jr]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[nh]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Nd]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[kd]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(H,de,ce,Ee,Se,be,He,nt,Me,Ze){if(H===nn){p===!0&&(oe(i.BLEND),p=!1);return}if(p===!1&&(X(i.BLEND),p=!0),H!==Ha){if(H!==g||Ze!==E){if((y!==Gn||S!==Gn)&&(i.blendEquation(i.FUNC_ADD),y=Gn,S=Gn),Ze)switch(H){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",H);break}else switch(H){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",H);break}v=null,_=null,w=null,x=null,b.set(0,0,0),A=0,g=H,E=Ze}return}Se=Se||de,be=be||ce,He=He||Ee,(de!==y||Se!==S)&&(i.blendEquationSeparate(ye[de],ye[Se]),y=de,S=Se),(ce!==v||Ee!==_||be!==w||He!==x)&&(i.blendFuncSeparate(ge[ce],ge[Ee],ge[be],ge[He]),v=ce,_=Ee,w=be,x=He),(nt.equals(b)===!1||Me!==A)&&(i.blendColor(nt.r,nt.g,nt.b,Me),b.copy(nt),A=Me),g=H,E=!1}function ke(H,de){H.side===tn?oe(i.CULL_FACE):X(i.CULL_FACE);let ce=H.side===Yt;de&&(ce=!ce),Ce(ce),H.blending===tr&&H.transparent===!1?Oe(nn):Oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ee=H.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ge(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(H){C!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),C=H)}function Le(H){H!==wd?(X(i.CULL_FACE),H!==I&&(H===Qc?i.cullFace(i.BACK):H===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),I=H}function Xe(H){H!==D&&(z&&i.lineWidth(H),D=H)}function Ge(H,de,ce){H?(X(i.POLYGON_OFFSET_FILL),(L!==de||k!==ce)&&(L=de,k=ce,o.getReversed()&&(de=-de,ce=-ce),i.polygonOffset(de,ce))):oe(i.POLYGON_OFFSET_FILL)}function tt(H){H?X(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function ct(H){H===void 0&&(H=i.TEXTURE0+V-1),N!==H&&(i.activeTexture(H),N=H)}function ft(H,de,ce){ce===void 0&&(N===null?ce=i.TEXTURE0+V-1:ce=N);let Ee=W[ce];Ee===void 0&&(Ee={type:void 0,texture:void 0},W[ce]=Ee),(Ee.type!==H||Ee.texture!==de)&&(N!==ce&&(i.activeTexture(ce),N=ce),i.bindTexture(H,de||B[H]),Ee.type=H,Ee.texture=de)}function Z(){let H=W[N];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(H){it("WebGLState:",H)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(H){it("WebGLState:",H)}}function me(){try{i.texSubImage2D(...arguments)}catch(H){it("WebGLState:",H)}}function Q(){try{i.texSubImage3D(...arguments)}catch(H){it("WebGLState:",H)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(H){it("WebGLState:",H)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(H){it("WebGLState:",H)}}function Re(){try{i.texStorage2D(...arguments)}catch(H){it("WebGLState:",H)}}function F(){try{i.texStorage3D(...arguments)}catch(H){it("WebGLState:",H)}}function T(){try{i.texImage2D(...arguments)}catch(H){it("WebGLState:",H)}}function K(){try{i.texImage3D(...arguments)}catch(H){it("WebGLState:",H)}}function pe(H){return h[H]!==void 0?h[H]:i.getParameter(H)}function U(H,de){h[H]!==de&&(i.pixelStorei(H,de),h[H]=de)}function $(H){q.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),q.copy(H))}function he(H){te.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),te.copy(H))}function J(H,de){let ce=c.get(de);ce===void 0&&(ce=new WeakMap,c.set(de,ce));let Ee=ce.get(H);Ee===void 0&&(Ee=i.getUniformBlockIndex(de,H.name),i.uniformBlockBinding(de,Ee,Ee),ce.set(H,Ee))}function se(H,de,ce){let Se=c.get(de).get(H);l[Se]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,ce),l[Se]=ce)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},N=null,W={},f={},l={},d=new WeakMap,m=[],M=null,p=!1,g=null,y=null,v=null,_=null,S=null,w=null,x=null,b=new Te(0,0,0),A=0,E=!1,C=null,I=null,D=null,L=null,k=null,q.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:oe,bindFramebuffer:le,drawBuffers:ee,useProgram:ve,setBlending:Oe,setMaterial:ke,setFlipSided:Ce,setCullFace:Le,setLineWidth:Xe,setPolygonOffset:Ge,setScissorTest:tt,activeTexture:ct,bindTexture:ft,unbindTexture:Z,compressedTexImage2D:ht,compressedTexImage3D:De,texImage2D:T,texImage3D:K,pixelStorei:U,getParameter:pe,updateUBOMapping:J,uniformBlockBinding:se,texStorage2D:Re,texStorage3D:F,texSubImage2D:me,texSubImage3D:Q,compressedTexSubImage2D:Ie,compressedTexSubImage3D:_e,scissor:$,viewport:he,reset:xe}}function z1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,M=new FinalizationRegistry(F=>m.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,T){return p?new OffscreenCanvas(F,T):Lr("canvas")}function y(F,T,K){let pe=1,U=Re(F);if((U.width>K||U.height>K)&&(pe=K/Math.max(U.width,U.height)),pe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let $=Math.floor(pe*U.width),he=Math.floor(pe*U.height);f===void 0&&(f=g($,he));let J=T?g($,he):f;return J.width=$,J.height=he,J.getContext("2d").drawImage(F,0,0,$,he),$e("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+$+"x"+he+")."),J}else return"data"in F&&$e("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),F;return F}function v(F){return F.generateMipmaps}function _(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,T,K,pe,U,$=!1){if(F!==null){if(i[F]!==void 0)return i[F];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let he;pe&&(he=e.get("EXT_texture_norm16"),he||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(K===i.FLOAT&&(J=i.R32F),K===i.HALF_FLOAT&&(J=i.R16F),K===i.UNSIGNED_BYTE&&(J=i.R8),K===i.UNSIGNED_SHORT&&he&&(J=he.R16_EXT),K===i.SHORT&&he&&(J=he.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(J=i.R8UI),K===i.UNSIGNED_SHORT&&(J=i.R16UI),K===i.UNSIGNED_INT&&(J=i.R32UI),K===i.BYTE&&(J=i.R8I),K===i.SHORT&&(J=i.R16I),K===i.INT&&(J=i.R32I)),T===i.RG&&(K===i.FLOAT&&(J=i.RG32F),K===i.HALF_FLOAT&&(J=i.RG16F),K===i.UNSIGNED_BYTE&&(J=i.RG8),K===i.UNSIGNED_SHORT&&he&&(J=he.RG16_EXT),K===i.SHORT&&he&&(J=he.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(J=i.RG8UI),K===i.UNSIGNED_SHORT&&(J=i.RG16UI),K===i.UNSIGNED_INT&&(J=i.RG32UI),K===i.BYTE&&(J=i.RG8I),K===i.SHORT&&(J=i.RG16I),K===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(J=i.RGB8UI),K===i.UNSIGNED_SHORT&&(J=i.RGB16UI),K===i.UNSIGNED_INT&&(J=i.RGB32UI),K===i.BYTE&&(J=i.RGB8I),K===i.SHORT&&(J=i.RGB16I),K===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),K===i.UNSIGNED_INT&&(J=i.RGBA32UI),K===i.BYTE&&(J=i.RGBA8I),K===i.SHORT&&(J=i.RGBA16I),K===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&he&&(J=he.RGB16_EXT),K===i.SHORT&&he&&(J=he.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let se=$?Ir:dt.getTransfer(U);K===i.FLOAT&&(J=i.RGBA32F),K===i.HALF_FLOAT&&(J=i.RGBA16F),K===i.UNSIGNED_BYTE&&(J=se===St?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&he&&(J=he.RGBA16_EXT),K===i.SHORT&&he&&(J=he.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(F,T){let K;return F?T===null||T===Kn||T===Di?K=i.DEPTH24_STENCIL8:T===sn?K=i.DEPTH32F_STENCIL8:T===ir&&(K=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===Di?K=i.DEPTH_COMPONENT24:T===sn?K=i.DEPTH_COMPONENT32F:T===ir&&(K=i.DEPTH_COMPONENT16),K}function b(F,T){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==Rt&&F.minFilter!==Dt?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function A(F){let T=new WeakRef(F);n.get(F).__ref=T,m.add(T),M.register(F,T,T)}function E(F){let T=n.get(F).__ref;T!==void 0&&(m.delete(T),M.unregister(T))}function C(F){D(F.target)}function I(F){L(F.target)}function D(F){F.removeEventListener("dispose",C),E(F),V(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function L(F){F.removeEventListener("dispose",I),E(F),Y(F)}function k(){for(let F of m){let T=F.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):D(T))}m.clear(),h.clear()}function V(F){let T=n.get(F);if(T.__webglInit===void 0)return;let K=F.source,pe=d.get(K);if(pe){let U=pe[T.__cacheKey];U.usedTimes--,U.usedTimes===0&&z(F),Object.keys(pe).length===0&&d.delete(K)}n.remove(F)}function z(F){let T=n.get(F);i.deleteTexture(T.__webglTexture);let K=F.source,pe=d.get(K);delete pe[T.__cacheKey],o.memory.textures--}function Y(F){let T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=F.depthTexture;if(K&&K.renderTarget===F&&D(K),F.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(T.__webglFramebuffer[U]))for(let $=0;$<T.__webglFramebuffer[U].length;$++)i.deleteFramebuffer(T.__webglFramebuffer[U][$]);else i.deleteFramebuffer(T.__webglFramebuffer[U]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[U])}else{if(Array.isArray(T.__webglFramebuffer))for(let U=0;U<T.__webglFramebuffer.length;U++)i.deleteFramebuffer(T.__webglFramebuffer[U]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let U=0;U<T.__webglColorRenderbuffer.length;U++)T.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[U]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pe=F.textures;for(let U=0,$=pe.length;U<$;U++){let he=n.get(pe[U]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(pe[U])}n.remove(F)}let R=0;function N(){R=0}function W(){return R}function re(F){R=F}function fe(){let F=R;return F>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,F}function q(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function te(F,T){let K=n.get(F);if(F.isVideoTexture&&Ie(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let pe=F.image;if(pe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(K,F,T);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function G(F,T){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){ke(K,F,T);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function B(F,T){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){ke(K,F,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function X(F,T){let K=n.get(F);if(F.version>0&&K.__version!==F.version){Ce(K,F,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let oe={[yn]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},le={[Rt]:i.NEAREST,[Wd]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},ee={[Zd]:i.NEVER,[dh]:i.ALWAYS,[Kd]:i.LESS,[hh]:i.LEQUAL,[jd]:i.EQUAL,[uh]:i.GEQUAL,[Jd]:i.GREATER,[Qd]:i.NOTEQUAL};function ve(F,T){if(T.type===sn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Dt||T.magFilter===Ya||T.magFilter===so||T.magFilter===Li||T.minFilter===Dt||T.minFilter===Ya||T.minFilter===so||T.minFilter===Li)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,oe[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,oe[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,oe[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,le[T.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,le[T.minFilter]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rt||T.minFilter!==so&&T.minFilter!==Li||T.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ye(F,T){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",C),A(T));let pe=T.source,U=d.get(pe);U===void 0&&(U={},d.set(pe,U));let $=q(T);if($!==F.__cacheKey){U[$]===void 0&&(U[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),U[$].usedTimes++;let he=U[F.__cacheKey];he!==void 0&&(U[F.__cacheKey].usedTimes--,he.usedTimes===0&&z(T)),F.__cacheKey=$,F.__webglTexture=U[$].texture}return K}function ge(F,T,K){return Math.floor(Math.floor(F/K)/T)}function Oe(F,T,K,pe){let $=F.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,pe,T.data);else{$.sort((H,de)=>H.start-de.start);let he=0;for(let H=1;H<$.length;H++){let de=$[he],ce=$[H],Ee=de.start+de.count,Se=ge(ce.start,T.width,4),be=ge(de.start,T.width,4);ce.start<=Ee+1&&Se===be&&ge(ce.start+ce.count-1,T.width,4)===Se?de.count=Math.max(de.count,ce.start+ce.count-de.start):(++he,$[he]=ce)}$.length=he+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let H=0,de=$.length;H<de;H++){let ce=$[H],Ee=Math.floor(ce.start/4),Se=Math.ceil(ce.count/4),be=Ee%T.width,He=Math.floor(Ee/T.width),nt=Se,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,be,He,nt,Me,K,pe,T.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function ke(F,T,K){let pe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=i.TEXTURE_3D);let U=ye(F,T),$=T.source;t.bindTexture(pe,F.__webglTexture,i.TEXTURE0+K);let he=n.get($);if($.version!==he.__version||U===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Me=dt.getPrimaries(dt.workingColorSpace),Ze=T.colorSpace===Jn?null:dt.getPrimaries(T.colorSpace),st=T.colorSpace===Jn||Me===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=y(T.image,!1,s.maxTextureSize);se=_e(T,se);let xe=r.convert(T.format,T.colorSpace),H=r.convert(T.type),de=w(T.internalFormat,xe,H,T.normalized,T.colorSpace,T.isVideoTexture);ve(pe,T);let ce,Ee=T.mipmaps,Se=T.isVideoTexture!==!0,be=he.__version===void 0||U===!0,He=$.dataReady,nt=b(T,se);if(T.isDepthTexture)de=x(T.format===jn,T.type),be&&(Se?t.texStorage2D(i.TEXTURE_2D,1,de,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,de,se.width,se.height,0,xe,H,null));else if(T.isDataTexture)if(Ee.length>0){Se&&be&&t.texStorage2D(i.TEXTURE_2D,nt,de,Ee[0].width,Ee[0].height);for(let Me=0,Ze=Ee.length;Me<Ze;Me++)ce=Ee[Me],Se?He&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ce.width,ce.height,xe,H,ce.data):t.texImage2D(i.TEXTURE_2D,Me,de,ce.width,ce.height,0,xe,H,ce.data);T.generateMipmaps=!1}else Se?(be&&t.texStorage2D(i.TEXTURE_2D,nt,de,se.width,se.height),He&&Oe(T,se,xe,H)):t.texImage2D(i.TEXTURE_2D,0,de,se.width,se.height,0,xe,H,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,de,Ee[0].width,Ee[0].height,se.depth);for(let Me=0,Ze=Ee.length;Me<Ze;Me++)if(ce=Ee[Me],T.format!==rn)if(xe!==null)if(Se){if(He)if(T.layerUpdates.size>0){let st=Sh(ce.width,ce.height,T.format,T.type);for(let we of T.layerUpdates){let Mt=ce.data.subarray(we*st/ce.data.BYTES_PER_ELEMENT,(we+1)*st/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,we,ce.width,ce.height,1,xe,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ce.width,ce.height,se.depth,xe,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,de,ce.width,ce.height,se.depth,0,ce.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ce.width,ce.height,se.depth,xe,H,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,de,ce.width,ce.height,se.depth,0,xe,H,ce.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&be&&t.texStorage2D(i.TEXTURE_2D,nt,de,Ee[0].width,Ee[0].height);for(let Me=0,Ze=Ee.length;Me<Ze;Me++)ce=Ee[Me],T.format!==rn?xe!==null?Se?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ce.width,ce.height,xe,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,de,ce.width,ce.height,0,ce.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?He&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ce.width,ce.height,xe,H,ce.data):t.texImage2D(i.TEXTURE_2D,Me,de,ce.width,ce.height,0,xe,H,ce.data)}else if(T.isDataArrayTexture)if(Se){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,de,se.width,se.height,se.depth),He)if(T.layerUpdates.size>0){let Me=Sh(se.width,se.height,T.format,T.type);for(let Ze of T.layerUpdates){let st=se.data.subarray(Ze*Me/se.data.BYTES_PER_ELEMENT,(Ze+1)*Me/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,se.width,se.height,1,xe,H,st)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,xe,H,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,se.width,se.height,se.depth,0,xe,H,se.data);else if(T.isData3DTexture)Se?(be&&t.texStorage3D(i.TEXTURE_3D,nt,de,se.width,se.height,se.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,xe,H,se.data)):t.texImage3D(i.TEXTURE_3D,0,de,se.width,se.height,se.depth,0,xe,H,se.data);else if(T.isFramebufferTexture){if(be)if(Se)t.texStorage2D(i.TEXTURE_2D,nt,de,se.width,se.height);else{let Me=se.width,Ze=se.height;for(let st=0;st<nt;st++)t.texImage2D(i.TEXTURE_2D,st,de,Me,Ze,0,xe,H,null),Me>>=1,Ze>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),se.parentNode!==Me){Me.appendChild(se),h.add(T),Me.onpaint=Ze=>{let st=Ze.changedElements;for(let we of h)st.includes(we.image)&&(we.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let st=i.RGBA,we=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,we,Mt,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Se&&be){let Me=Re(Ee[0]);t.texStorage2D(i.TEXTURE_2D,nt,de,Me.width,Me.height)}for(let Me=0,Ze=Ee.length;Me<Ze;Me++)ce=Ee[Me],Se?He&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,xe,H,ce):t.texImage2D(i.TEXTURE_2D,Me,de,xe,H,ce);T.generateMipmaps=!1}else if(Se){if(be){let Me=Re(se);t.texStorage2D(i.TEXTURE_2D,nt,de,Me.width,Me.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,H,se)}else t.texImage2D(i.TEXTURE_2D,0,de,xe,H,se);v(T)&&T.mipmapsAutoUpdate===!0&&_(pe),he.__version=$.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Ce(F,T,K){if(T.image.length!==6)return;let pe=ye(F,T),U=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+K);let $=n.get(U);if(U.version!==$.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);let he=dt.getPrimaries(dt.workingColorSpace),J=T.colorSpace===Jn?null:dt.getPrimaries(T.colorSpace),se=T.colorSpace===Jn||he===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let xe=T.isCompressedTexture||T.image[0].isCompressedTexture,H=T.image[0]&&T.image[0].isDataTexture,de=[];for(let we=0;we<6;we++)!xe&&!H?de[we]=y(T.image[we],!0,s.maxCubemapSize):de[we]=H?T.image[we].image:T.image[we],de[we]=_e(T,de[we]);let ce=de[0],Ee=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),be=w(T.internalFormat,Ee,Se,T.normalized,T.colorSpace),He=T.isVideoTexture!==!0,nt=$.__version===void 0||pe===!0,Me=U.dataReady,Ze=b(T,ce);ve(i.TEXTURE_CUBE_MAP,T);let st;if(T.isDepthTexture){if(be=x(T.format===jn,T.type),nt)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,ce.width,ce.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,ce.width,ce.height,0,Ee,Se,null)}else if(xe){He&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,be,ce.width,ce.height);for(let we=0;we<6;we++){st=de[we].mipmaps;for(let Mt=0;Mt<st.length;Mt++){let ne=st[Mt];T.format!==rn?Ee!==null?He?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Mt,0,0,ne.width,ne.height,Ee,ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Mt,be,ne.width,ne.height,0,ne.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Mt,0,0,ne.width,ne.height,Ee,Se,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Mt,be,ne.width,ne.height,0,Ee,Se,ne.data)}}}else{if(st=T.mipmaps,He&&nt){st.length>0&&Ze++;let we=Re(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,be,we.width,we.height)}for(let we=0;we<6;we++)if(H){He?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,de[we].width,de[we].height,Ee,Se,de[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,de[we].width,de[we].height,0,Ee,Se,de[we].data);for(let Mt=0;Mt<st.length;Mt++){let Ae=st[Mt].image[we].image;He?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Mt+1,0,0,Ae.width,Ae.height,Ee,Se,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Mt+1,be,Ae.width,Ae.height,0,Ee,Se,Ae.data)}}else{He?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ee,Se,de[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,Ee,Se,de[we]);for(let Mt=0;Mt<st.length;Mt++){let ne=st[Mt];He?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Mt+1,0,0,Ee,Se,ne.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Mt+1,be,Ee,Se,ne.image[we])}}}v(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),$.__version=U.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Le(F,T,K,pe,U,$){let he=r.convert(K.format,K.colorSpace),J=r.convert(K.type),se=w(K.internalFormat,he,J,K.normalized,K.colorSpace),xe=n.get(T),H=n.get(K);if(H.__renderTarget=T,!xe.__hasExternalTextures){let de=Math.max(1,T.width>>$),ce=Math.max(1,T.height>>$);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,$,se,de,ce,T.depth,0,he,J,null):t.texImage2D(U,$,se,de,ce,0,he,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Q(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,U,H.__webglTexture,0,me(T)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,U,H.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(F,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){let pe=T.depthTexture,U=pe&&pe.isDepthTexture?pe.type:null,$=x(T.stencilBuffer,U),he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Q(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(T),$,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(T),$,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,F)}else{let pe=T.textures;for(let U=0;U<pe.length;U++){let $=pe[U],he=r.convert($.format,$.colorSpace),J=r.convert($.type),se=w($.internalFormat,he,J,$.normalized,$.colorSpace);Q(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(T),se,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(F,T,K){let pe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U=n.get(T.depthTexture);U.__renderTarget=T;let $=pe?T.depthTexture.image[0]:T.depthTexture.image;(!U.__webglTexture||$.width!==T.width||$.height!==T.height)&&($.width=T.width,$.height=T.height,T.depthTexture.needsUpdate=!0),pe?X(T.depthTexture,0):te(T.depthTexture,0);let he=U.__webglTexture,J=me(T),se=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,xe=T.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ei)Q(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,se,he,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xe,se,he,0);else if(T.depthTexture.format===jn)Q(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,se,he,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,xe,se,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(F){let T=n.get(F),K=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let pe=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){let U=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",U)};pe.addEventListener("dispose",U),T.__depthDisposeCallback=U}T.__boundDepthTexture=pe}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let pe=0;pe<6;pe++)Ge(T.__webglFramebuffer[pe],F,pe);else F.texture.mipmaps.length>0?Ge(T.__webglFramebuffer[0],F,0):Ge(T.__webglFramebuffer,F,0);else if(K){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=i.createRenderbuffer(),Xe(T.__webglDepthbuffer[pe],F,!1);else{let U=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,$)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Xe(T.__webglDepthbuffer,F,!1);else{let U=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(F,T,K){let pe=n.get(F);T!==void 0&&Le(pe.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&tt(F)}function ft(F){let T=F.texture,K=n.get(F),pe=n.get(T);F.addEventListener("dispose",I),A(F);let U=F.textures,$=F.isWebGLCubeRenderTarget===!0,he=U.length>1;if(he||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=T.version,o.memory.textures++),$){K.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){K.__webglFramebuffer[J]=[];for(let se=0;se<T.mipmaps.length;se++)K.__webglFramebuffer[J][se]=i.createFramebuffer()}else K.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)K.__webglFramebuffer[J]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(he)for(let J=0,se=U.length;J<se;J++){let xe=n.get(U[J]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Q(F)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let J=0;J<U.length;J++){let se=U[J];K.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[J]);let xe=r.convert(se.format,se.colorSpace),H=r.convert(se.type),de=w(se.internalFormat,xe,H,se.normalized,se.colorSpace,F.isXRRenderTarget===!0),ce=me(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,de,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,K.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(K.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),ve(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Le(K.__webglFramebuffer[J][se],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,se);else Le(K.__webglFramebuffer[J],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);v(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(he){for(let J=0,se=U.length;J<se;J++){let xe=U[J],H=n.get(xe),de=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,H.__webglTexture),ve(de,xe),Le(K.__webglFramebuffer,F,xe,i.COLOR_ATTACHMENT0+J,de,0),v(xe)&&_(de)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(J=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,pe.__webglTexture),ve(J,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Le(K.__webglFramebuffer[se],F,T,i.COLOR_ATTACHMENT0,J,se);else Le(K.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,J,0);v(T)?_(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&tt(F)}function Z(F){let T=F.textures;for(let K=0,pe=T.length;K<pe;K++){let U=T[K];if(v(U)&&U.mipmapsAutoUpdate===!0){let $=S(F),he=n.get(U).__webglTexture;t.bindTexture($,he),_($),t.unbindTexture()}}}let ht=[];function De(F){if(F.samples>0){if(Q(F)===!1){let T=F.textures,K=F.width,pe=F.height,U=i.COLOR_BUFFER_BIT,$=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(F),J=T.length>1;if(J)for(let xe=0;xe<T.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[xe]);let H=n.get(T[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,K,pe,0,0,K,pe,U,i.NEAREST),l===!0&&(ht.length=0,ht.push(i.COLOR_ATTACHMENT0+xe),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ht.push($),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let xe=0;xe<T.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,he.__webglColorRenderbuffer[xe]);let H=n.get(T[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function me(F){return Math.min(s.maxSamples,F.samples)}function Q(F){let T=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(F){let T=o.render.frame;u.get(F)!==T&&(u.set(F,T),F.update())}function _e(F,T){let K=F.colorSpace,pe=F.format,U=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==Pr&&K!==Jn&&(dt.getTransfer(K)===St?(pe!==rn||U!==mn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",K)),T}function Re(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=N,this.getTextureUnits=W,this.setTextureUnits=re,this.setTexture2D=te,this.setTexture2DArray=G,this.setTexture3D=B,this.setTextureCube=X,this.rebindTextures=ct,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Q,this.dispose=k}function B1(i,e){function t(n,s=Jn){let r,o=dt.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===vt)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===rn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===lo)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===co||n===hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l||n===Ml||n===Sl||n===bl||n===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===El)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===ho||n===Pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:k1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,M=typeof XRWebGLBinding<"u",p=new Oh,g={},y=t.getContextAttributes(),v=null,_=null,S=[],w=[],x=new Pe,b=null,A=null,E=new qt;E.viewport=new xt;let C=new qt;C.viewport=new xt;let I=[E,C],D=new Ga,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=S[q];return te===void 0&&(te=new Hs,S[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=S[q];return te===void 0&&(te=new Hs,S[q]=te),te.getGripSpace()},this.getHand=function(q){let te=S[q];return te===void 0&&(te=new Hs,S[q]=te),te.getHandSpace()};function V(q){let te=w.indexOf(q.inputSource);if(te===-1)return;let G=S[te];G!==void 0&&(G.update(q.inputSource,q.frame,c||o),G.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<S.length;q++){let te=w[q];te!==null&&(w[q]=null,S[q].disconnect(te))}L=null,k=null,p.reset();for(let q in g)delete g[q];if(e.setRenderTarget(v),d=null,f=null,h=null,s=null,_=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,B=null,X=null;y.depth&&(X=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=y.stencil?jn:Ei,B=y.stencil?Di:Kn);let oe={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new bt(f.textureWidth,f.textureHeight,{format:rn,type:mn,depthTexture:new Zn(f.textureWidth,f.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let G={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new bt(d.framebufferWidth,d.framebufferHeight,{format:rn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(q){for(let te=0;te<q.removed.length;te++){let G=q.removed[te],B=w.indexOf(G);B>=0&&(w[B]=null,S[B].disconnect(G))}for(let te=0;te<q.added.length;te++){let G=q.added[te],B=w.indexOf(G);if(B===-1){for(let oe=0;oe<S.length;oe++)if(oe>=w.length){w.push(G),B=oe;break}else if(w[oe]===null){w[oe]=G,B=oe;break}if(B===-1)break}let X=S[B];X&&X.connect(G)}}function R(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let te=q.near,G=q.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(G=p.depthFar)),D.near=C.near=E.near=te,D.far=C.far=E.far=G,(L!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,k=D.far),D.layers.mask=q.layers.mask|6,E.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let B=q.parent,X=D.cameras;R(D,B);for(let oe=0;oe<X.length;oe++)R(X[oe],B);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),N(q,D,B)};function N(q,te,G){G===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(G.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(q){return g[q]};let W=null;function re(q,te){if(u=te.getViewerPose(c||o),m=te,u!==null){let G=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let B=!1;G.length!==D.cameras.length&&(D.cameras.length=0,B=!0);for(let ee=0;ee<G.length;ee++){let ve=G[ee],ye=null;if(d!==null)ye=d.getViewport(ve);else{let Oe=h.getViewSubImage(f,ve);ye=Oe.viewport,ee===0&&(e.setRenderTargetTextures(_,Oe.colorTexture,Oe.depthStencilTexture),e.setRenderTarget(_))}let ge=I[ee];ge===void 0&&(ge=new qt,ge.layers.enable(ee),ge.viewport=new xt,I[ee]=ge),ge.matrix.fromArray(ve.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(ve.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(ye.x,ye.y,ye.width,ye.height),ee===0&&(D.matrix.copy(ge.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),B===!0&&D.cameras.push(ge)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let ee=h.getDepthInformation(G[0]);ee&&ee.isValid&&ee.texture&&p.init(ee,s.renderState)}if(X&&X.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let ee=0;ee<G.length;ee++){let ve=G[ee].camera;if(ve){let ye=g[ve];ye||(ye=new Fr,g[ve]=ye);let ge=h.getCameraImage(ve);ye.sourceTexture=ge}}}}for(let G=0;G<S.length;G++){let B=w[G],X=S[G];B!==null&&X!==void 0&&X.update(B,te,c||o)}W&&W(q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let fe=new If;fe.setAnimationLoop(re),this.setAnimationLoop=function(q){W=q},this.dispose=function(){}}},V1=new et,Gf=new rt;Gf.set(-1,0,0,0,1,0,0,0,1);function H1(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,yh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,v,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),M(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Yt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Yt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),v=y.envMap,_=y.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=v*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W1(i,e,t,n){let s={},r={};function o(y,v){let _=v.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,v){let _=s[y.id];_===void 0&&(m(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",p));let S=v.program;n.updateUBOMapping(y,S);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let v=i.createBuffer(),_=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],_=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,x=_.length;w<x;w++){let b=_[w];if(Array.isArray(b))for(let A=0,E=b.length;A<E;A++)u(b[A],w,A,S);else u(b,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,_,S){if(f(y,v,_,S)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let A=0;A<x.length;A++){let E=x[A],C=M(E,!0);h(E,y.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,v,_){typeof y=="number"||typeof y=="boolean"?v[_]=y:y.isMatrix3?(v[_]=y.elements[0],v[_+1]=y.elements[1],v[_+2]=y.elements[2],v[_+3]=0,v[_+4]=y.elements[3],v[_+5]=y.elements[4],v[_+6]=y.elements[5],v[_+7]=0,v[_+8]=y.elements[6],v[_+9]=y.elements[7],v[_+10]=y.elements[8],v[_+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-_),_):y.toArray(v,_)}function f(y,v,_,S){let w=y.value,x=v+"_"+_;if(Array.isArray(w)){S[x]===void 0&&(S[x]=[]);let b=S[x],A=!1;for(let E=0;E<w.length;E++)d(w[E],b,E)===!0&&(A=!0);return A}return d(w,S,x)}function d(y,v,_){if(v[_]===void 0)return typeof y=="number"||typeof y=="boolean"?v[_]=y:ArrayBuffer.isView(y)?v[_]=y.slice():v[_]=y.clone(),!0;{let S=v[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return v[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function m(y){let v=y.uniforms,_=0,S=16;for(let x=0,b=v.length;x<b;x++){let A=Array.isArray(v[x])?v[x]:[v[x]];for(let E=0,C=A.length;E<C;E++){let I=A[E],D=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(v[x])||Array.isArray(I.value),k=_;for(let z=0,Y=D.length;z<Y;z++){let R=D[z],N=M(R,L),W=_%S,re=W%N.boundary,fe=W+re;_+=re,fe!==0&&S-fe<N.storage&&(_+=S-fe),z===0&&(k=_),_+=N.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((_-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}let w=_%S;return w>0&&(_+=S-w),y.__size=_,y.__cache={},this}function M(y,v){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let v=y.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function q1(){return hi===null&&(hi=new ri(X1,16,16,Zi,vt),hi.name="DFG_LUT",hi.minFilter=Dt,hi.magFilter=Dt,hi.wrapS=ti,hi.wrapT=ti,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Dl=class{constructor(e={}){let{canvas:t=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=mn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let M=d,p=new Set([el,$a,Qa]),g=new Set([mn,Kn,ir,Di,Ka,ja]),y=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,w=null,x=[],b=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,I=null,D=null,L=null,k=null;this._outputColorSpace=Ot;let V=0,z=0,Y=null,R=-1,N=null,W=new xt,re=new xt,fe=null,q=new Te(0),te=0,G=t.width,B=t.height,X=1,oe=null,le=null,ee=new xt(0,0,G,B),ve=new xt(0,0,G,B),ye=!1,ge=new Hi,Oe=new _a,ke=!1,Ce=!1,Le=new et,Xe=new O,Ge=new xt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function ft(){return Y===null?X:1}let Z=n;function ht(P,j){return t.getContext(P,j)}let De,me,Q,Ie,_e,Re,F,T,K,pe,U,$,he,J,se,xe,H,de,ce,Ee,Se,be,He;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",we,!1),Z===null){let j="webgl2";if(Z=ht(j,P),Z===null)throw ht(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(P){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",we,!1),it("WebGLRenderer: "+P.message),P}function nt(){De=new iy(Z),De.init(),Se=new B1(Z,De),me=new qv(Z,De,e,Se),Q=new F1(Z,De),me.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),D=Z.createFramebuffer(),L=Z.createFramebuffer(),k=Z.createFramebuffer(),Ie=new oy(Z),_e=new b1,Re=new z1(Z,De,Q,_e,me,Se,Ie),F=new ny(E),T=new lg(Z),be=new Wv(Z,T),K=new sy(Z,T,Ie,be),pe=new ly(Z,K,T,be,Ie),de=new ay(Z,me,Re),se=new Yv(_e),U=new S1(E,F,De,me,be,se),$=new H1(E,_e),he=new T1,J=new I1(De),H=new Hv(E,F,Q,pe,m,l),xe=new O1(E,pe,me),He=new W1(Z,Ie,me,Q),ce=new Xv(Z,De,Ie),Ee=new ry(Z,De,Ie),Ie.programs=U.programs,E.capabilities=me,E.extensions=De,E.properties=_e,E.renderLists=he,E.shadowMap=xe,E.state=Q,E.info=Ie}M!==mn&&(A=new hy(M,t.width,t.height,a,s,r));let Me=new Fh(E,Z);this.xr=Me,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let P=De.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=De.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(P){P!==void 0&&(X=P,this.setSize(G,B,!1))},this.getSize=function(P){return P.set(G,B)},this.setSize=function(P,j,ue=!0){if(Me.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}G=P,B=j,t.width=Math.floor(P*X),t.height=Math.floor(j*X),ue===!0&&(t.style.width=P+"px",t.style.height=j+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(G*X,B*X).floor()},this.setDrawingBufferSize=function(P,j,ue){G=P,B=j,X=ue,t.width=Math.floor(P*ue),t.height=Math.floor(j*ue),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(M===mn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(W)},this.getViewport=function(P){return P.copy(ee)},this.setViewport=function(P,j,ue,ie){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,j,ue,ie),Q.viewport(W.copy(ee).multiplyScalar(ft()).round())},this.getScissor=function(P){return P.copy(ve)},this.setScissor=function(P,j,ue,ie){P.isVector4?ve.set(P.x,P.y,P.z,P.w):ve.set(P,j,ue,ie),Q.scissor(re.copy(ve).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(P){Q.setScissorTest(ye=P)},this.setOpaqueSort=function(P){oe=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,ue=!0){let ie=0;if(P){let ae=!1;if(Y!==null){let Ue=Y.texture.format;ae=p.has(Ue)}if(ae){let Ue=Y.texture.type,We=g.has(Ue),Ne=H.getClearColor(),Be=H.getClearAlpha(),Ke=Ne.r,at=Ne.g,pt=Ne.b;We?(y[0]=Ke,y[1]=at,y[2]=pt,y[3]=Be,Z.clearBufferuiv(Z.COLOR,0,y)):(v[0]=Ke,v[1]=at,v[2]=pt,v[3]=Be,Z.clearBufferiv(Z.COLOR,0,v))}else ie|=Z.COLOR_BUFFER_BIT}j&&(ie|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ie|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&Z.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",we,!1),H.dispose(),he.dispose(),J.dispose(),Re.dispose(),_e.dispose(),F.dispose(),pe.dispose(),K.dispose(),be.dispose(),He.dispose(),U.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Lt),Me.removeEventListener("sessionend",Jt),Xt.stop()};function Ze(P){P.preventDefault(),ph("WebGLRenderer: Context Lost."),C=!0}function st(){ph("WebGLRenderer: Context Restored."),C=!1;let P=Ie.autoReset,j=xe.enabled,ue=xe.autoUpdate,ie=xe.needsUpdate,ae=xe.type;nt(),Ie.autoReset=P,xe.enabled=j,xe.autoUpdate=ue,xe.needsUpdate=ie,xe.type=ae}function we(P){it("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Mt(P){let j=P.target;j.removeEventListener("dispose",Mt),ne(j)}function ne(P){Ae(P),_e.remove(P)}function Ae(P){let j=_e.get(P).programs;j!==void 0&&(j.forEach(function(ue){U.releaseProgram(ue)}),P.isShaderMaterial&&U.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,ue,ie,ae,Ue){j===null&&(j=tt);let We=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ne=V0(P,j,ue,ie,ae);Q.setMaterial(ie,We);let Be=ue.index,Ke=1;if(ie.wireframe===!0){if(Be=K.getWireframeAttribute(ue),Be===void 0)return;Ke=2}let at=ue.drawRange,pt=ue.attributes.position,qe=at.start*Ke,mt=(at.start+at.count)*Ke;Ue!==null&&(qe=Math.max(qe,Ue.start*Ke),mt=Math.min(mt,(Ue.start+Ue.count)*Ke)),Be!==null?(qe=Math.max(qe,0),mt=Math.min(mt,Be.count)):pt!=null&&(qe=Math.max(qe,0),mt=Math.min(mt,pt.count));let Vt=mt-qe;if(Vt<0||Vt===1/0)return;be.setup(ae,ie,Ne,ue,Be);let Pt,Et=ce;if(Be!==null&&(Pt=T.get(Be),Et=Ee,Et.setIndex(Pt)),ae.isMesh)ie.wireframe===!0?(Q.setLineWidth(ie.wireframeLinewidth*ft()),Et.setMode(Z.LINES)):Et.setMode(Z.TRIANGLES);else if(ae.isLine){let hn=ie.linewidth;hn===void 0&&(hn=1),Q.setLineWidth(hn*ft()),ae.isLineSegments?Et.setMode(Z.LINES):ae.isLineLoop?Et.setMode(Z.LINE_LOOP):Et.setMode(Z.LINE_STRIP)}else ae.isPoints?Et.setMode(Z.POINTS):ae.isSprite&&Et.setMode(Z.TRIANGLES);if(ae.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Et.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let hn=ae._multiDrawStarts,Ye=ae._multiDrawCounts,vn=ae._multiDrawCount,Tt=Be?T.get(Be).bytesPerElement:1,$i=_e.get(ie).currentProgram.getUniforms();for(let un=0;un<vn;un++)$i.setValue(Z,"_gl_DrawID",un),Et.render(hn[un]/Tt,Ye[un])}else if(ae.isInstancedMesh)Et.renderInstances(qe,Vt,ae.count);else if(ue.isInstancedBufferGeometry){let hn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ye=Math.min(ue.instanceCount,hn);Et.renderInstances(qe,Vt,Ye)}else Et.render(qe,Vt)};function Ve(P,j,ue,ie){I!==null&&P.isNodeMaterial&&I.setObject(ie,P),ke===!0&&se.setState(P,ue,!1),P.transparent===!0&&P.side===tn&&P.forceSinglePass===!1?(P.side=Yt,P.needsUpdate=!0,gr(P,j,ie),P.side=li,P.needsUpdate=!0,gr(P,j,ie),P.side=tn):gr(P,j,ie)}this.compile=function(P,j,ue=null){ue===null&&(ue=P),I!==null&&I.renderStart(P,j,ue),w=J.get(ue),w.init(j),b.push(w),ue.traverseVisible(function(ae){ae.isLight&&ae.layers.test(j.layers)&&(w.pushLight(ae),ae.castShadow&&w.pushShadow(ae))}),P!==ue&&P.traverseVisible(function(ae){ae.isLight&&ae.layers.test(j.layers)&&(w.pushLight(ae),ae.castShadow&&w.pushShadow(ae))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Ce=this.localClippingEnabled,ke=se.init(this.clippingPlanes,Ce),ke===!0&&se.setGlobalState(this.clippingPlanes,j),I!==null&&xe.render(w.state.shadowsArray,ue,j);let ie=new Set;return P.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ue=ae.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let Ne=Ue[We];Ve(Ne,ue,j,ae),ie.add(Ne)}else Ve(Ue,ue,j,ae),ie.add(Ue)}),w=b.pop(),I!==null&&I.renderEnd(),ie},this.compileAsync=function(P,j,ue=null){let ie=this.compile(P,j,ue);return new Promise(ae=>{function Ue(){if(ie.forEach(function(We){let Be=_e.get(We).currentProgram;(Be===void 0||Be.isReady())&&ie.delete(We)}),ie.size===0){ae(P);return}setTimeout(Ue,10)}De.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Je=null;function kt(P){Je&&Je(P)}function Lt(){Xt.stop()}function Jt(){Xt.start()}let Xt=new If;Xt.setAnimationLoop(kt),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(P){Je=P,Me.setAnimationLoop(P),P===null?Xt.stop():Xt.start()},Me.addEventListener("sessionstart",Lt),Me.addEventListener("sessionend",Jt),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(P,j);let ue=Me.enabled===!0&&Me.isPresenting===!0,ie=A!==null&&(Y===null||ue)&&A.begin(E,Y);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(j),j=Me.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,j,Y),w=J.get(P,b.length),w.init(j),w.state.textureUnits=Re.getTextureUnits(),b.push(w),Le.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Oe.setFromArrayCamera(j):ge.setFromProjectionMatrix(Le,zn,j.reversedDepth),Ce=this.localClippingEnabled,ke=se.init(this.clippingPlanes,Ce),S=he.get(P,x.length),S.init(),x.push(S),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let We=E.xr.getDepthSensingMesh();We!==null&&On(We,j,-1/0,E.sortObjects)}On(P,j,0,E.sortObjects),S.finish(),I!==null&&I.updateLights(w.state.lightsArray),E.sortObjects===!0&&S.sort(oe,le),ct=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,ct&&H.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),ke===!0&&se.beginShadows();let ae=w.state.shadowsArray;if(xe.render(ae,P,j),ke===!0&&se.endShadows(),(ie&&A.hasRenderPass())===!1){let We=S.opaque,Ne=S.transmissive;if(w.setupLights(),j.isArrayCamera){let Be=j.cameras;if(Ne.length>0)for(let Ke=0,at=Be.length;Ke<at;Ke++){let pt=Be[Ke];mr(We,Ne,P,pt)}ct&&H.render(P);for(let Ke=0,at=Be.length;Ke<at;Ke++){let pt=Be[Ke];Ui(S,P,pt,pt.viewport)}}else Ne.length>0&&mr(We,Ne,P,j),ct&&H.render(P),Ui(S,P,j)}Y!==null&&z===0&&(Re.updateMultisampleRenderTarget(Y),Re.updateRenderTargetMipmap(Y)),ie&&A.end(E),P.isScene===!0&&P.onAfterRender(E,P,j),be.resetDefaultState(),R=-1,N=null,b.pop(),b.length>0?(w=b[b.length-1],Re.setTextureUnits(w.state.textureUnits),ke===!0&&se.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,I!==null&&I.renderEnd()};function On(P,j,ue,ie){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)ue=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){let We=j.isArrayCamera?Oe:ge;if(!P.frustumCulled||P.intersectsFrustum(We)){ie&&Ge.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Le);let Ne=pe.update(P),Be=P.material;Be.visible&&S.push(P,Ne,Be,ue,Ge.z,null,j)}}else if(P.isMesh||P.isLine||P.isPoints){let We=j.isArrayCamera?Oe:ge;if(!P.frustumCulled||P.intersectsFrustum(We)){let Ne=pe.update(P),Be=P.material;if(ie&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ge.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ge.copy(Ne.boundingSphere.center)),Ge.applyMatrix4(P.matrixWorld).applyMatrix4(Le)),Array.isArray(Be)){let Ke=Ne.groups;for(let at=0,pt=Ke.length;at<pt;at++){let qe=Ke[at],mt=Be[qe.materialIndex];mt&&mt.visible&&S.push(P,Ne,mt,ue,Ge.z,qe,j)}}else Be.visible&&S.push(P,Ne,Be,ue,Ge.z,null,j)}}}let Ue=P.children;for(let We=0,Ne=Ue.length;We<Ne;We++)On(Ue[We],j,ue,ie)}function Ui(P,j,ue,ie){let{opaque:ae,transmissive:Ue,transparent:We}=P;w.setupLightsView(ue),ke===!0&&se.setGlobalState(E.clippingPlanes,ue),ie&&Q.viewport(W.copy(ie)),ae.length>0&&Fo(ae,j,ue),Ue.length>0&&Fo(Ue,j,ue),We.length>0&&Fo(We,j,ue),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function mr(P,j,ue,ie){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ie.id]===void 0){let qe=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ie.id]=new bt(1,1,{generateMipmaps:!0,type:qe?vt:mn,minFilter:Li,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Ue=w.state.transmissionRenderTarget[ie.id],We=ie.viewport||W;Ue.setSize(We.z*E.transmissionResolutionScale,We.w*E.transmissionResolutionScale);let Ne=E.getRenderTarget(),Be=E.getActiveCubeFace(),Ke=E.getActiveMipmapLevel();E.setRenderTarget(Ue),E.getClearColor(q),te=E.getClearAlpha(),te<1&&E.setClearColor(16777215,.5),E.clear(),ct&&H.render(ue);let at=E.toneMapping;E.toneMapping=ci;let pt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),w.setupLightsView(ie),ke===!0&&se.setGlobalState(E.clippingPlanes,ie),Fo(P,ue,ie),Re.updateMultisampleRenderTarget(Ue),Re.updateRenderTargetMipmap(Ue),De.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let mt=0,Vt=j.length;mt<Vt;mt++){let Pt=j[mt],{object:Et,geometry:hn,material:Ye,group:vn}=Pt;if(Ye.side===tn&&Et.layers.test(ie.layers)){let Tt=Ye.side;Ye.side=Yt,Ye.needsUpdate=!0,Ou(Et,ue,ie,hn,Ye,vn),Ye.side=Tt,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(Re.updateMultisampleRenderTarget(Ue),Re.updateRenderTargetMipmap(Ue))}E.setRenderTarget(Ne,Be,Ke),E.setClearColor(q,te),pt!==void 0&&(ie.viewport=pt),E.toneMapping=at}function Fo(P,j,ue){let ie=j.isScene===!0?j.overrideMaterial:null;for(let ae=0,Ue=P.length;ae<Ue;ae++){let We=P[ae],{object:Ne,geometry:Be,group:Ke}=We,at=We.material;at.allowOverride===!0&&ie!==null&&(at=ie),Ne.layers.test(ue.layers)&&Ou(Ne,j,ue,Be,at,Ke)}}function Ou(P,j,ue,ie,ae,Ue){I!==null&&ae.isNodeMaterial&&I.setObject(P,ae),P.onBeforeRender(E,j,ue,ie,ae,Ue),P.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ae.onBeforeRender(E,j,ue,ie,P,Ue),ae.transparent===!0&&ae.side===tn&&ae.forceSinglePass===!1?(ae.side=Yt,ae.needsUpdate=!0,E.renderBufferDirect(ue,j,ie,ae,P,Ue),ae.side=li,ae.needsUpdate=!0,E.renderBufferDirect(ue,j,ie,ae,P,Ue),ae.side=tn):E.renderBufferDirect(ue,j,ie,ae,P,Ue),P.onAfterRender(E,j,ue,ie,ae,Ue)}function Fu(P){let j=0;for(let ue of P)ue.texture!==null&&j++;return j}function gr(P,j,ue){j.isScene!==!0&&(j=tt);let ie=_e.get(P),ae=w.state.lights,Ue=w.state.shadowsArray,We=ae.state.version,Ne=U.getParameters(P,ae.state,Ue,j,ue,w.state.lightProbeGridArray),Be=U.getProgramCacheKey(Ne),Ke=ie.programs;ie.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,ie.fog=j.fog;let at=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ie.envMap=F.get(P.envMap||ie.environment,at),ie.envMapRotation=ie.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",Mt),Ke=new Map,ie.programs=Ke,ie.programVariants=new Map);let pt=Ke.get(Be);if(pt!==void 0){if(ie.currentProgram===pt&&ie.lightsStateVersion===We)return Bu(P,Ne),pt}else Ne.uniforms=U.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,ue,Ne),P.onBeforeCompile(Ne,E),pt=U.acquireProgram(Ne,Be),Ke.set(Be,pt),ie.uniforms=Ne.uniforms;let qe=ie.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qe.clippingPlanes=se.uniform),Bu(P,Ne),ie.needsLights=W0(P),ie.lightsStateVersion=We,ie.needsLights&&(qe.ambientLightColor.value=ae.state.ambient,qe.lightProbe.value=ae.state.probe,qe.sunLights.value=ae.state.sun,qe.sunLightShadows.value=ae.state.sunShadow,qe.directionalLights.value=ae.state.directional,qe.directionalLightShadows.value=ae.state.directionalShadow,qe.spotLights.value=ae.state.spot,qe.spotLightShadows.value=ae.state.spotShadow,qe.rectAreaLights.value=ae.state.rectArea,qe.ltc_1.value=ae.state.rectAreaLTC1,qe.ltc_2.value=ae.state.rectAreaLTC2,qe.pointLights.value=ae.state.point,qe.pointLightShadows.value=ae.state.pointShadow,qe.hemisphereLights.value=ae.state.hemi,qe.sunShadowMatrix.value=ae.state.sunShadowMatrix,qe.sunShadowCascade.value=ae.state.sunShadowCascade,qe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,qe.spotLightMatrix.value=ae.state.spotLightMatrix,qe.spotLightMap.value=ae.state.spotLightMap,qe.pointShadowMatrix.value=ae.state.pointShadowMatrix),ie.numLightProbeGrids=Fu(w.state.lightProbeGridArray),ie.currentProgram=pt,ie.uniformsList=null,pt}function G0(P,j,ue,ie,ae){let Ue=_e.get(P),We=Ue.currentProgram.id+","+ie+","+ae,Ne=Ue.programVariants.get(We);return Ne===void 0?(Ne=gr(P,j,ue),Ue.programVariants.set(We,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=ie,Ue.toneMapping=ae),Ne}function zu(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=rr.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Bu(P,j){let ue=_e.get(P);ue.outputColorSpace=j.outputColorSpace,ue.batching=j.batching,ue.batchingColor=j.batchingColor,ue.instancing=j.instancing,ue.instancingColor=j.instancingColor,ue.instancingMorph=j.instancingMorph,ue.skinning=j.skinning,ue.morphTargets=j.morphTargets,ue.morphNormals=j.morphNormals,ue.morphColors=j.morphColors,ue.morphTargetsCount=j.morphTargetsCount,ue.numClippingPlanes=j.numClippingPlanes,ue.numIntersection=j.numClipIntersection,ue.vertexAlphas=j.vertexAlphas,ue.vertexTangents=j.vertexTangents,ue.toneMapping=j.toneMapping}function V0(P,j,ue,ie,ae){j.isScene!==!0&&(j=tt),Re.resetTextureUnits();let Ue=j.fog,We=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?j.environment:null,Ne=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:dt.workingColorSpace,Be=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Ke=F.get(ie.envMap||We,Be),at=ie.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pt=!!ue.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),qe=!!ue.morphAttributes.position,mt=!!ue.morphAttributes.normal,Vt=!!ue.morphAttributes.color,Pt=ci;ie.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Pt=E.toneMapping);let Et=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,hn=Et!==void 0?Et.length:0,Ye=_e.get(ie),vn=w.state.lights;if(ke===!0&&(Ce===!0||P!==N)){let Ut=P===N&&ie.id===R;se.setState(ie,P,Ut)}let Tt=!1,$i=!1;ie.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==vn.state.version||ae.isBatchedMesh&&Ye.batching===!1||!ae.isBatchedMesh&&Ye.batching===!0||ae.isBatchedMesh&&Ye.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Ye.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Ye.instancing===!1||!ae.isInstancedMesh&&Ye.instancing===!0||ae.isSkinnedMesh&&Ye.skinning===!1||!ae.isSkinnedMesh&&Ye.skinning===!0||ae.isInstancedMesh&&Ye.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ye.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ye.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ye.instancingMorph===!1&&ae.morphTexture!==null||Ye.envMap!==Ke||ie.fog===!0&&Ye.fog!==Ue||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==se.numPlanes||Ye.numIntersection!==se.numIntersection)||Ye.vertexAlphas!==at||Ye.vertexTangents!==pt||Ye.morphTargets!==qe||Ye.morphNormals!==mt||Ye.morphColors!==Vt||Ye.morphTargetsCount!==hn||Ye.numLightProbeGrids!==Fu(w.state.lightProbeGridArray)?Tt=!0:(Ye.outputColorSpace!==Ne||Ye.toneMapping!==Pt)&&($i=!0):(Tt=!0,Ye.__version=ie.version);let un=Ye.currentProgram;(Tt===!0||$i===!0)&&(un=$i===!0?G0(ie,j,ae,Ne,Pt):gr(ie,j,ae),I&&ie.isNodeMaterial&&I.onUpdateProgram(ie,un,Ye));let zo=!1,Oi=!1,es=!1,_t=un.getUniforms(),on=Ye.uniforms;if(Q.useProgram(un.program)&&(zo=!0,Oi=!0,es=!0),ie.id!==R&&(R=ie.id,Oi=!0),zo||N!==P){Q.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),_t.setValue(Z,"projectionMatrix",P.projectionMatrix),_t.setValue(Z,"viewMatrix",P.matrixWorldInverse);let Qt=_t.map.cameraPosition;Qt!==void 0&&Qt.setValue(Z,Xe.setFromMatrixPosition(P.matrixWorld)),me.logarithmicDepthBuffer&&_t.setValue(Z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&_t.setValue(Z,"isOrthographic",P.isOrthographicCamera===!0),N!==P&&(N=P,Oi=!0,es=!0)}if(Ye.needsLights&&(vn.state.sunShadowMap.length>0&&_t.setValue(Z,"sunShadowMap",vn.state.sunShadowMap,Re),vn.state.directionalShadowMap.length>0&&_t.setValue(Z,"directionalShadowMap",vn.state.directionalShadowMap,Re),vn.state.spotShadowMap.length>0&&_t.setValue(Z,"spotShadowMap",vn.state.spotShadowMap,Re),vn.state.pointShadowMap.length>0&&_t.setValue(Z,"pointShadowMap",vn.state.pointShadowMap,Re)),ae.isSkinnedMesh){_t.setOptional(Z,ae,"bindMatrix"),_t.setOptional(Z,ae,"bindMatrixInverse");let Ut=ae.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),_t.setValue(Z,"boneTexture",Ut.boneTexture,Re))}ae.isBatchedMesh&&(_t.setOptional(Z,ae,"batchingTexture"),_t.setValue(Z,"batchingTexture",ae._matricesTexture,Re),_t.setOptional(Z,ae,"batchingIdTexture"),_t.setValue(Z,"batchingIdTexture",ae._indirectTexture,Re),_t.setOptional(Z,ae,"batchingColorTexture"),ae._colorsTexture!==null&&_t.setValue(Z,"batchingColorTexture",ae._colorsTexture,Re));let Wn=ue.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&de.update(ae,ue,un),(Oi||Ye.receiveShadow!==ae.receiveShadow)&&(Ye.receiveShadow=ae.receiveShadow,_t.setValue(Z,"receiveShadow",ae.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&j.environment!==null&&(on.envMapIntensity.value=j.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=q1()),Oi){if(_t.setValue(Z,"toneMappingExposure",E.toneMappingExposure),Ye.needsLights&&H0(on,es),Ue&&ie.fog===!0&&$.refreshFogUniforms(on,Ue),$.refreshMaterialUniforms(on,ie,X,B,w.state.transmissionRenderTarget[P.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Ut=_,Qt=0;for(let yi of w.state.lightProbeGridArray)yi.texture!==null&&(Ut.textures[Qt]=yi.texture,Ut.min[Qt]=yi.boundingBox.min,Ut.max[Qt]=yi.boundingBox.max,Ut.resolution[Qt]=yi.resolution,Qt++);for(let yi in Ut)Ut[yi].length=Qt;on.probesSH.value=Ut.textures,on.probesMin.value=Ut.min,on.probesMax.value=Ut.max,on.probesResolution.value=Ut.resolution}rr.upload(Z,zu(Ye),on,Re)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(rr.upload(Z,zu(Ye),on,Re),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&_t.setValue(Z,"center",ae.center),_t.setValue(Z,"modelViewMatrix",ae.modelViewMatrix),_t.setValue(Z,"normalMatrix",ae.normalMatrix),_t.setValue(Z,"modelMatrix",ae.matrixWorld),ie.uniformsGroups!==void 0){let Ut=ie.uniformsGroups;for(let Qt=0,yi=Ut.length;Qt<yi;Qt++){let Gu=Ut[Qt];He.update(Gu,un),He.bind(Gu,un)}}return un}function H0(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.sunLights.needsUpdate=j,P.sunLightShadows.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function W0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(P,j,ue){let ie=_e.get(P);ie.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),_e.get(P.texture).__webglTexture=j,_e.get(P.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ue,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let ue=_e.get(P);ue.__webglFramebuffer=j,ue.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,ue=0){Y=P,V=j,z=ue;let ie=null,ae=!1,Ue=!1;if(P){let Ne=_e.get(P);if(Ne.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(Z.FRAMEBUFFER,Ne.__webglFramebuffer),W.copy(P.viewport),re.copy(P.scissor),fe=P.scissorTest,Q.viewport(W),Q.scissor(re),Q.setScissorTest(fe),R=-1;return}else if(Ne.__webglFramebuffer===void 0)Re.setupRenderTarget(P);else if(Ne.__hasExternalTextures)Re.rebindTextures(P,_e.get(P.texture).__webglTexture,_e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let at=P.depthTexture;if(Ne.__boundDepthTexture!==at){if(at!==null&&_e.has(at)&&(P.width!==at.image.width||P.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(P)}}let Be=P.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ue=!0);let Ke=_e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ke[j])?ie=Ke[j][ue]:ie=Ke[j],ae=!0):P.samples>0&&Re.useMultisampledRTT(P)===!1?ie=_e.get(P).__webglMultisampledFramebuffer:Array.isArray(Ke)?ie=Ke[ue]:ie=Ke,W.copy(P.viewport),re.copy(P.scissor),fe=P.scissorTest}else W.copy(ee).multiplyScalar(X).floor(),re.copy(ve).multiplyScalar(X).floor(),fe=ye;if(ue!==0&&(ie=D),Q.bindFramebuffer(Z.FRAMEBUFFER,ie)&&Q.drawBuffers(P,ie),Q.viewport(W),Q.scissor(re),Q.setScissorTest(fe),ae){let Ne=_e.get(P.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ne.__webglTexture,ue)}else if(Ue){let Ne=j;for(let Be=0;Be<P.textures.length;Be++){let Ke=_e.get(P.textures[Be]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Be,Ke.__webglTexture,ue,Ne)}}else if(P!==null&&ue!==0){let Ne=_e.get(P.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ne.__webglTexture,ue)}R=-1};function ku(P){let j=_e.get(P);return(j.__readFormat!==P.format||j.__readType!==P.type)&&(j.__readFormat=P.format,j.__readType=P.type,j.__formatReadable=me.textureFormatReadable(P.format),j.__typeReadable=me.textureTypeReadable(P.type)),j}this.readRenderTargetPixels=function(P,j,ue,ie,ae,Ue,We,Ne=0){if(!(P&&P.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We],Array.isArray(Be)&&(Be=Be[0])),Be){Q.bindFramebuffer(Z.FRAMEBUFFER,Be);try{let Ke=P.textures[Ne],at=Ke.format,pt=Ke.type;P.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ne);let qe=ku(Ke);if(qe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-ie&&ue>=0&&ue<=P.height-ae&&Z.readPixels(j,ue,ie,ae,Se.convert(at),Se.convert(pt),Ue)}finally{let Ke=Y!==null?_e.get(Y).__webglFramebuffer:null;Q.bindFramebuffer(Z.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,j,ue,ie,ae,Ue,We,Ne=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We],Array.isArray(Be)&&(Be=Be[0])),Be)if(j>=0&&j<=P.width-ie&&ue>=0&&ue<=P.height-ae){Q.bindFramebuffer(Z.FRAMEBUFFER,Be);let Ke=P.textures[Ne],at=Ke.format,pt=Ke.type;P.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ne);let qe=ku(Ke);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,mt),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ue.byteLength,Z.STREAM_READ),Z.readPixels(j,ue,ie,ae,Se.convert(at),Se.convert(pt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Vt=Y!==null?_e.get(Y).__webglFramebuffer:null;Q.bindFramebuffer(Z.FRAMEBUFFER,Vt);let Pt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await nf(Z,Pt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,mt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ue),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(mt),Z.deleteSync(Pt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,ue=0){let ie=Math.pow(2,-ue),ae=Math.floor(P.image.width*ie),Ue=Math.floor(P.image.height*ie),We=j!==null?j.x:0,Ne=j!==null?j.y:0;Re.setTexture2D(P,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ue,0,0,We,Ne,ae,Ue),Q.unbindTexture()},this.copyTextureToTexture=function(P,j,ue=null,ie=null,ae=0,Ue=0){let We,Ne,Be,Ke,at,pt,qe,mt,Vt,Pt=P.isCompressedTexture?P.mipmaps[Ue]:P.image;if(ue!==null)We=ue.max.x-ue.min.x,Ne=ue.max.y-ue.min.y,Be=ue.isBox3?ue.max.z-ue.min.z:1,Ke=ue.min.x,at=ue.min.y,pt=ue.isBox3?ue.min.z:0;else{let _t=Math.pow(2,-ae);We=Math.floor(Pt.width*_t),Ne=Math.floor(Pt.height*_t),P.isDataArrayTexture?Be=Pt.depth:P.isData3DTexture?Be=Math.floor(Pt.depth*_t):Be=1,Ke=0,at=0,pt=0}ie!==null?(qe=ie.x,mt=ie.y,Vt=ie.z):(qe=0,mt=0,Vt=0);let Et=Se.convert(j.format),hn=Se.convert(j.type),Ye;j.isData3DTexture?(Re.setTexture3D(j,0),Ye=Z.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Re.setTexture2DArray(j,0),Ye=Z.TEXTURE_2D_ARRAY):(Re.setTexture2D(j,0),Ye=Z.TEXTURE_2D),Q.activeTexture(Z.TEXTURE0),Q.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,j.flipY),Q.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Q.pixelStorei(Z.UNPACK_ALIGNMENT,j.unpackAlignment);let vn=Q.getParameter(Z.UNPACK_ROW_LENGTH),Tt=Q.getParameter(Z.UNPACK_IMAGE_HEIGHT),$i=Q.getParameter(Z.UNPACK_SKIP_PIXELS),un=Q.getParameter(Z.UNPACK_SKIP_ROWS),zo=Q.getParameter(Z.UNPACK_SKIP_IMAGES);Q.pixelStorei(Z.UNPACK_ROW_LENGTH,Pt.width),Q.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pt.height),Q.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ke),Q.pixelStorei(Z.UNPACK_SKIP_ROWS,at),Q.pixelStorei(Z.UNPACK_SKIP_IMAGES,pt);let Oi=P.isDataArrayTexture||P.isData3DTexture,es=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let _t=_e.get(P),on=_e.get(j),Wn=_e.get(_t.__renderTarget),Ut=_e.get(on.__renderTarget);Q.bindFramebuffer(Z.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Q.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Qt=0;Qt<Be;Qt++)Oi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,_e.get(P).__webglTexture,ae,pt+Qt),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,_e.get(j).__webglTexture,Ue,Vt+Qt)),Z.blitFramebuffer(Ke,at,Ke+We,at+Ne,qe,mt,qe+We,mt+Ne,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Q.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Q.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ae!==0||P.isRenderTargetTexture||_e.has(P)){let _t=_e.get(P),on=_e.get(j);Q.bindFramebuffer(Z.READ_FRAMEBUFFER,L),Q.bindFramebuffer(Z.DRAW_FRAMEBUFFER,k);for(let Wn=0;Wn<Be;Wn++)Oi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,_t.__webglTexture,ae,pt+Wn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,_t.__webglTexture,ae),es?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,on.__webglTexture,Ue,Vt+Wn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,on.__webglTexture,Ue),ae!==0?Z.blitFramebuffer(Ke,at,Ke+We,at+Ne,qe,mt,qe+We,mt+Ne,Z.COLOR_BUFFER_BIT,Z.NEAREST):es?Z.copyTexSubImage3D(Ye,Ue,qe,mt,Vt+Wn,Ke,at,We,Ne):Z.copyTexSubImage2D(Ye,Ue,qe,mt,Ke,at,We,Ne);Q.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Q.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else es?P.isDataTexture||P.isData3DTexture?Z.texSubImage3D(Ye,Ue,qe,mt,Vt,We,Ne,Be,Et,hn,Pt.data):j.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ye,Ue,qe,mt,Vt,We,Ne,Be,Et,Pt.data):Z.texSubImage3D(Ye,Ue,qe,mt,Vt,We,Ne,Be,Et,hn,Pt):P.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ue,qe,mt,We,Ne,Et,hn,Pt.data):P.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ue,qe,mt,Pt.width,Pt.height,Et,Pt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ue,qe,mt,We,Ne,Et,hn,Pt);Q.pixelStorei(Z.UNPACK_ROW_LENGTH,vn),Q.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Tt),Q.pixelStorei(Z.UNPACK_SKIP_PIXELS,$i),Q.pixelStorei(Z.UNPACK_SKIP_ROWS,un),Q.pixelStorei(Z.UNPACK_SKIP_IMAGES,zo),Ue===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ye),Q.unbindTexture()},this.initRenderTarget=function(P){_e.get(P).__webglFramebuffer===void 0&&Re.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Re.setTextureCube(P,0):P.isData3DTexture?Re.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Re.setTexture2DArray(P,0):Re.setTexture2D(P,0),Q.unbindTexture()},this.resetState=function(){V=0,z=0,Y=null,Q.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var jt=Math.PI/180,mo=180/Math.PI,Ki=Object.freeze({lat:37.53,lon:126.92,tzHours:9}),$T=Object.freeze({lat:37.46,lon:126.95});function Y1(i){return i.getTime()/864e5+24405875e-1}function Z1(i){if(i>85)return 0;let e=Math.tan(i*jt),t;return i>5?t=58.1/e-.07/(e*e*e)+86e-6/(e*e*e*e*e):i>-.575?t=1735+i*(-518.2+i*(103.4+i*(-12.79+i*.711))):t=-20.772/e,t/3600}function Ol(i,e=Ki.lat,t=Ki.lon){let n=Y1(i),s=(n-2451545)/36525,r=((280.46646+s*(36000.76983+s*3032e-7))%360+360)%360,o=357.52911+s*(35999.05029-1537e-7*s),a=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(o*jt)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*o*jt)*(.019993-101e-6*s)+Math.sin(3*o*jt)*289e-6,c=r+l,u=125.04-1934.136*s,h=c-.00569-.00478*Math.sin(u*jt),d=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Math.cos(u*jt),m=Math.asin(Math.sin(d*jt)*Math.sin(h*jt)),M=Math.tan(d/2*jt)**2,p=4*mo*(M*Math.sin(2*r*jt)-2*a*Math.sin(o*jt)+4*a*M*Math.sin(o*jt)*Math.cos(2*r*jt)-.5*M*M*Math.sin(4*r*jt)-1.25*a*a*Math.sin(2*o*jt)),y=((((n+.5)%1+1)%1*1440+p+4*t)%1440+1440)%1440,v=y/4<0?y/4+180:y/4-180,_=e*jt,S=Math.sin(_)*Math.sin(m)+Math.cos(_)*Math.cos(m)*Math.cos(v*jt),w=Math.acos(Math.min(1,Math.max(-1,S))),x=90-w*mo,b=Math.cos(_)*Math.sin(w),A;if(Math.abs(b)<1e-9)A=180;else{let E=Math.acos(Math.min(1,Math.max(-1,(Math.sin(_)*Math.cos(w)-Math.sin(m))/b)));A=v>0?(E*mo+180)%360:(540-E*mo)%360}return{azimuth:A,elevation:x+Z1(x),trueElevation:x,declination:m*mo,eqTime:p}}function Vf(i,e){let t=i*jt,n=e*jt;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]}function zh(i,e,t,n=0,s=0,r=0){return new Date(Date.UTC(i,e-1,t,n-Ki.tzHours,s,r))}function di(i){let e=new Date(i.getTime()+Ki.tzHours*36e5);return{year:e.getUTCFullYear(),month:e.getUTCMonth()+1,day:e.getUTCDate(),hour:e.getUTCHours(),minute:e.getUTCMinutes(),second:e.getUTCSeconds()}}var K1=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/,j1=/^(\d{4})-(\d{1,2})-(\d{1,2})$/;function J1(i,e,t){if(e<1||e>12||t<1||t>31)return!1;let n=di(zh(i,e,t,12));return n.year===i&&n.month===e&&n.day===t}function Q1(i,e=null,t=new Date){if(i==null||i==="")return null;let n=e,s=String(i).trim(),r=s.split(/[T ]/);if(r.length===2)[n,s]=r;else if(r.length!==1)return null;let o=K1.exec(s);if(!o)return null;let a=Number(o[1]),l=Number(o[2]),c=o[3]?Number(o[3]):0;if(a>23||l>59||c>59)return null;let u,h,f;if(n){let d=j1.exec(String(n).trim());if(!d||([u,h,f]=[Number(d[1]),Number(d[2]),Number(d[3])],!J1(u,h,f)))return null}else({year:u,month:h,day:f}=di(t));return zh(u,h,f,a,l,c)}function Fl(i,e){if(i==null)return null;let t=String(i).trim().toLowerCase();return e.includes(t)?t:null}function Bh(i){if(i==null||i==="")return null;let e=Number(i);return Number.isFinite(e)?e:null}function $1(i=""){let e=new URLSearchParams;for(let t of String(i).replace(/^#/,"").split("--")){let n=t.indexOf("-");if(n<=0)continue;let s=t.slice(0,n).toLowerCase(),r=t.slice(n+1);s==="t"&&/^\d{3,4}$/.test(r)&&(r=`${r.slice(0,-2)}:${r.slice(-2)}`),s==="date"&&/^\d{8}$/.test(r)&&(r=`${r.slice(0,4)}-${r.slice(4,6)}-${r.slice(6)}`),e.set(s,r)}return e.toString()}function Hf(i="",e=""){let t=new URLSearchParams($1(e));for(let[n,s]of new URLSearchParams(i))t.set(n,s);return t.toString()}var e_=[["q",["low","mid","high"]],["lights",["on","off"]],["door",["open","closed"]],["blinds",["open","half","closed"]],["ao",["0","1"]],["gi",["0","1"]],["post",["0","1"]],["hud",["0","1"]]];function Wf(i="",e=new Date){let t=new URLSearchParams(i),n=t.get("capture")==="1",s=t.get("t")??t.get("time"),r=Q1(s,t.get("date"),e),o=Bh(t.get("speed"));(o==null||o<0)&&(o=1),n&&(o=0);let a=Bh(t.get("dpr"));a!=null&&(a=Math.min(3,Math.max(.25,a)));let l=[];s!=null&&r==null&&l.push(`t=${s} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD574\uC11C \uC9C0\uAE08 \uC2DC\uAC01\uC744 \uC368\uC694.`);for(let[h,f]of e_){let d=t.get(h);d!=null&&!f.includes(d)&&l.push(`${h}=${d} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(${f.join(", ")} \uAC00\uC6B4\uB370 \uD558\uB098).`)}t.get("speed")!=null&&Bh(t.get("speed"))==null&&l.push(`speed=${t.get("speed")} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(0 \uC774\uC0C1\uC758 \uC22B\uC790).`);let c=t.get("clouds"),u=c!=null&&c.trim()!==""&&Number.isFinite(Number(c))&&Number(c)>=0&&Number(c)<=100?Number(c):null;return c!=null&&u==null&&l.push(`clouds=${c} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(0~100). \uC2E4\uC81C \uB0A0\uC528\uB97C \uC368\uC694.`),{time:r,speed:o,cam:t.get("cam")||null,capture:n,hud:n?!1:t.get("hud")!=="0",debug:t.get("debug")==="1",quality:Fl(t.get("q"),["low","mid","high"]),dpr:a,lights:Fl(t.get("lights"),["on","off"]),door:Fl(t.get("door"),["open","closed"]),blinds:Fl(t.get("blinds"),["open","half","closed"]),gi:t.get("gi")!=="0",post:t.get("post")!=="0",ao:t.get("ao")==="0"?!1:t.get("ao")==="1"?!0:null,clouds:u,warnings:l}}var go={};an(go,{BLIND:()=>l_,BOOKS:()=>v_,BOOK_HOLD:()=>y_,CAPTURE_SPOTS:()=>M_,CAPTURE_TIMES:()=>S_,CEILING_H:()=>t_,CHARACTER:()=>f_,DOORS:()=>c_,DOOR_SPEC:()=>u_,ENTRANCE_DOOR_SPEC:()=>h_,FURNITURE:()=>d_,LIGHTS:()=>m_,MIRROR:()=>p_,OUTLETS:()=>x_,OUTSIDE:()=>b_,PLAYER:()=>__,ROOMS:()=>kh,SWITCHES:()=>g_,T_EXT:()=>i_,T_PART:()=>n_,T_SLAB:()=>s_,WALLS:()=>r_,WINDOWS:()=>a_,WINDOW_OPEN_SEC:()=>o_});var t_=2.4,n_=.14,i_=.22,s_=.2;var kh={desk:{id:"desk",name:"\uCC45\uC0C1 \uBC29",x0:0,x1:3.9,z0:0,z1:3.8},bed:{id:"bed",name:"\uCE68\uB300 \uBC29",x0:-2.94,x1:-.14,z0:0,z1:4.8}},yt=kh.desk,At=kh.bed,r_=[{id:"north",note:"\uBD81\uCABD \uBCBD. \uB450 \uBC29\uC5D0 \uAC78\uCCD0 \uC788\uACE0 \uCC45\uC0C1 \uBC29 \uCABD\uC5D0 \uB098\uAC00\uB294 \uBB38\uC774 \uC788\uC5B4\uC694.",along:"x",x0:At.x0-.22,x1:yt.x1+.22,z0:-.22,z1:0,faces:[{side:"z1",room:"desk",a0:yt.x0,a1:yt.x1},{side:"z1",room:"bed",a0:At.x0,a1:At.x1}],exterior:!0},{id:"desk-east",note:"\uCC45\uC0C1 \uBC29 \uB3D9\uCABD \uBCBD. \uCC45\uC0C1\uC774 \uBD99\uC5B4 \uC788\uC5B4\uC694.",along:"z",x0:yt.x1,x1:yt.x1+.22,z0:0,z1:yt.z1+.22,faces:[{side:"x0",room:"desk",a0:yt.z0,a1:yt.z1}],exterior:!0},{id:"desk-south",note:"\uCC45\uC0C1 \uBC29 \uB0A8\uCABD \uBCBD. \uB0A8\uD5A5 \uCC3D\uC774 \uC788\uC5B4\uC694.",along:"x",x0:0,x1:yt.x1,z0:yt.z1,z1:yt.z1+.22,faces:[{side:"z0",room:"desk",a0:yt.x0,a1:yt.x1}],exterior:!0},{id:"partition",note:"\uB450 \uBC29 \uC0AC\uC774 \uBCBD. \uB0A8\uCABD \uB05D\uC5D0 \uC0AC\uC774 \uBB38\uC774 \uC788\uC5B4\uC694.",along:"z",x0:-.14,x1:0,z0:0,z1:yt.z1,faces:[{side:"x1",room:"desk",a0:yt.z0,a1:yt.z1},{side:"x0",room:"bed",a0:0,a1:yt.z1}],exterior:!1},{id:"bed-east-outer",note:"\uCE68\uB300 \uBC29\uC774 \uB0A8\uCABD\uC73C\uB85C 1 m \uB354 \uB098\uC628 \uBD80\uBD84\uC758 \uB3D9\uCABD \uBCBD. \uC624\uD6C4\uC5D0 \uCC45\uC0C1 \uBC29 \uCC3D\uC5D0 \uADF8\uB298\uC744 \uB4DC\uB9AC\uC6CC\uC694.",along:"z",x0:-.14,x1:-.14+.22,z0:yt.z1,z1:At.z1+.22,faces:[{side:"x0",room:"bed",a0:yt.z1,a1:At.z1}],exterior:!0},{id:"bed-south",note:"\uCE68\uB300 \uBC29 \uB0A8\uCABD \uBCBD.",along:"x",x0:At.x0-.22,x1:-.14,z0:At.z1,z1:At.z1+.22,faces:[{side:"z0",room:"bed",a0:At.x0,a1:At.x1}],exterior:!0},{id:"bed-west",note:"\uCE68\uB300 \uBC29 \uC11C\uCABD \uBCBD. \uC11C\uD5A5 \uCC3D\uC774 \uC788\uC5B4\uC694.",along:"z",x0:At.x0-.22,x1:At.x0,z0:0,z1:At.z1,faces:[{side:"x1",room:"bed",a0:At.z0,a1:At.z1}],exterior:!0}],o_=.9,a_=[{id:"south",name:"\uCC45\uC0C1 \uBC29 \uB0A8\uCABD \uCC3D",wall:"desk-south",room:"desk",a0:.35,a1:1.85,sill:1,head:2.2,facing:[0,0,1],blind:{type:"horizontal",raised:.5,tiltDeg:0}},{id:"west",name:"\uCE68\uB300 \uBC29 \uC11C\uCABD \uCC3D",wall:"bed-west",room:"bed",a0:.7,a1:2.2,sill:1,head:2.2,facing:[-1,0,0],blind:{type:"horizontal",raised:.5,tiltDeg:0}}],l_={stops:[0,.5,1],seconds:1.8,closedTiltDeg:80},c_=[{id:"exit",name:"\uD604\uAD00\uBB38",kind:"entrance",wall:"north",room:"desk",a0:.56,a1:1.46,head:2.1,hingeAt:"a0",swing:[0,0,1],openDeg:90,open:!1,locked:!0},{id:"between",name:"\uC0AC\uC774 \uBB38",kind:"room",wall:"partition",room:"bed",a0:2.86,a1:3.76,head:2.1,hingeAt:"a1",swing:[-1,0,0],openDeg:88,open:!0,locked:!1}],h_={jamb:.045,leafThickness:.045,threshold:.02,handleHeight:1,lockHeight:1.12,peepholeHeight:1.5,latchHeight:1.35,hingeHeights:[.2,1,1.85],hingeRadius:.009},u_={jamb:.04,leafThickness:.036,floorGap:.008,handleHeight:1,hingeHeights:[.2,1,1.85],hingeRadius:.007,casing:.05,casingThickness:.012},d_={desk:{name:"\uCC45\uC0C1",room:"desk",x0:yt.x1-1.9,x1:yt.x1,z0:yt.z1-.86-.6,z1:yt.z1-.86,h:.73},chair:{name:"\uBC14\uD034 \uB2EC\uB9B0 \uCC45\uC0C1 \uC758\uC790",room:"desk",x:yt.x1-.68,z:yt.z1-.47,yawDeg:12,radius:.3,seatH:.46,seatedEye:.78,standOff:.62,rollSpeed:.6},wardrobe:{name:"\uC637\uC7A5",room:"bed",x0:At.x1-.55,x1:At.x1,z0:1.55,z1:2.55,h:2.05},bookshelf:{name:"\uCC45\uC7A5",room:"bed",x0:At.x1-.55,x1:At.x1,z0:0,z1:1.55,h:1.9,books:[{row:3,col:1,ids:["hightop-physics","hightop-chemistry","hightop-biology","xistory-algebra","xistory-calculus1"]}]},laptop:{name:"\uB178\uD2B8\uBD81",room:"desk",x:yt.x1-.8,z:yt.z1-.86-.27,w:.31,d:.22,openDeg:108},bed:{name:"\uCE68\uB300",room:"bed",x0:At.x0,x1:At.x0+2,z0:0,z1:1,h:.5,head:"west",headAt:.32,lyingEye:.68,standOff:.35}},f_={layer:3,headLayer:4,stride:{walk:1.3,run:2},self:{model:"mannequin",height:1.73,build:{shoulders:1,chest:1,waist:1,hips:1,limbs:1},skin:"#c3c4c6",ears:!0}},p_={id:"mirror",name:"\uC804\uC2E0 \uAC70\uC6B8",room:"bed",wall:"bed-west",a0:3.06,a1:3.56,bottom:.35,top:1.85,facing:[1,0,0],frame:.02,depth:.025},m_=[{id:"desk-ceiling",name:"\uCC45\uC0C1 \uBC29 \uCC9C\uC7A5 \uB4F1",kind:"ceiling",room:"desk",x:(yt.x0+yt.x1)/2,z:(yt.z0+yt.z1)/2,size:.5,colorTempK:5700,lumens:3600},{id:"bed-ceiling",name:"\uCE68\uB300 \uBC29 \uCC9C\uC7A5 \uB4F1",kind:"ceiling",room:"bed",x:(At.x0+At.x1)/2,z:(At.z0+At.z1)/2,size:.5,colorTempK:5700,lumens:3600},{id:"desk-lamp",name:"\uCC45\uC0C1 \uC2A4\uD0E0\uB4DC",kind:"lamp",room:"desk",x:yt.x1-.22,z:yt.z1-.86-.42,colorTempK:3e3,lumens:450}],g_=[{id:"sw-desk",light:"desk-ceiling",room:"desk",x:1.66,y:1.2,z:0,face:[0,0,1]},{id:"sw-bed",light:"bed-ceiling",room:"bed",x:At.x1,y:1.2,z:2.705,face:[-1,0,0]}],x_=[{id:"out-desk",room:"desk",x:yt.x1,y:.3,z:3.35,face:[-1,0,0]},{id:"out-bed",room:"bed",x:At.x0+1.2,y:.3,z:At.z1,face:[0,0,-1]}],v_={"hightop-physics":{series:"hightop",subject:"\uBB3C\uB9AC\uD559",w:.215,h:.278,d:.021,pages:240},"hightop-chemistry":{series:"hightop",subject:"\uD654\uD559",w:.215,h:.278,d:.021,pages:240},"hightop-biology":{series:"hightop",subject:"\uC0DD\uBA85\uACFC\uD559",w:.215,h:.278,d:.021,pages:240},"xistory-algebra":{series:"xistory",subject:"\uB300\uC218",grade:"\uACE02",w:.21,h:.285,d:.03,pages:320},"xistory-calculus1":{series:"xistory",subject:"\uBBF8\uC801\uBD84\u2160",grade:"\uACE02",w:.21,h:.285,d:.03,pages:320}},y_={closed:{x:.08,y:-.2,z:-.46,tilt:-.5},open:{x:0,y:-.11,z:-.56,tilt:-.42},write:{x:0,y:-.07,z:-.48,tilt:-.26},scale:.3,board:.0025,takeSec:.6,openSec:.45,turnSec:.45,poseSec:.3},__={eyeHeight:1.6,radius:.22,walkSpeed:1.15,runSpeed:2.2,crouchSpeed:.6,reach:.7,start:{x:1.01,z:.55,yawDeg:180,pitchDeg:-4}},M_=[{id:"entry",name:"\uB098\uAC00\uB294 \uBB38 \uC55E\uC5D0\uC11C \uBCF8 \uCC45\uC0C1 \uBC29",pos:[.75,1.6,.3],look:[2.6,1,3.3],fov:68},{id:"window",name:"\uB0A8\uCABD \uCC3D \uC815\uBA74",pos:[1.25,1.6,1.25],look:[1.1,1.45,3.8],fov:62},{id:"view-south",name:"\uB0A8\uCABD \uCC3D\uBC16",pos:[1.1,1.6,3.3],look:[1.1,1.52,9],fov:62},{id:"view-west",name:"\uC11C\uCABD \uCC3D\uBC16",pos:[-2.4,1.6,1.45],look:[-9,1.52,1.45],fov:62},{id:"desk",name:"\uCC45\uC0C1 \uC55E",pos:[1.45,1.6,1.55],look:[3.3,.75,2.75],fov:62},{id:"door",name:"\uCC45\uC0C1 \uBC29\uC5D0\uC11C \uC0AC\uC774 \uBB38 \uB108\uBA38",pos:[2.3,1.6,2.5],look:[-1.6,1.1,3.35],fov:62},{id:"bed",name:"\uCE68\uB300 \uCABD",pos:[-1.8,1.6,4.4],look:[-2.1,.7,.6],fov:68},{id:"mirror-self",name:"\uAC70\uC6B8 \uC55E(\uAC70\uC6B8\uC5D0 \uBE44\uCE5C \uB098)",pos:[-1.45,1.6,3.31],look:[-2.94,1.2,3.31],fov:62},{id:"look-down",name:"\uCC45\uC0C1 \uBC29\uC5D0\uC11C \uB0B4\uB824\uB2E4\uBCF8 \uB0B4 \uBAB8",pos:[1.4,1.6,2.4],look:[1.4,0,1.75],fov:68},{id:"shore",name:"\uB0A8\uCABD \uCC3D\uC5D0\uC11C \uB0B4\uB824\uB2E4\uBCF8 \uAC15\uAC00",pos:[1.1,1.6,3.35],look:[1.1,-3.2,14],fov:62},{id:"exit",name:"\uD604\uAD00\uBB38",pos:[1.35,1.6,2.7],look:[.95,1.1,0],fov:62},{id:"mirror",name:"\uAC70\uC6B8 \uC55E",pos:[-1.05,1.6,3.45],look:[-2.94,1.15,3.31],fov:62},{id:"shelves",name:"\uC637\uC7A5\uACFC \uCC45\uC7A5",pos:[-2.55,1.6,3.3],look:[-.4,1,1.35],fov:68}],S_=[{id:"morning",name:"\uC544\uCE68",time:"2026-12-02T09:00"},{id:"noon",name:"\uD55C\uB0AE",time:"2026-12-02T12:20"},{id:"dusk",name:"\uD574 \uC9C8 \uB158",time:"2026-12-02T16:45"},{id:"night",name:"\uBC24",time:"2026-12-02T21:00"}],b_={floorAboveGround:5.6,radius:45e3,rings:150,segments:360,flowSpeed:{han:.8,stream:.45},hazeDistance:22e3,waterLevel:2.5,waterRisePerKmEast:.5,hillAmplitude:45,riverInFront:{window:"south",gap:10},mountains:[["\uAD00\uC545\uC0B0",37.4445,126.964,632,2600],["\uC0BC\uC131\uC0B0",37.4385,126.93,481,1800],["\uAD00\uC545 \uB2A5\uC120",37.453,126.945,380,1500],["\uD638\uC554\uC0B0",37.443,126.92,393,900],["\uAD6D\uC0AC\uBD09",37.4945,126.9405,184,700],["\uC11C\uB2EC\uC0B0",37.502,126.9615,179,700],["\uB178\uB7C9\uC9C4 \uC5B8\uB355",37.511,126.945,80,600],["\uBD09\uCC9C \uC5B8\uB355",37.48,126.96,170,900],["\uC6B0\uBA74\uC0B0",37.471,127.007,293,1500],["\uCCAD\uACC4\uC0B0",37.422,127.056,618,2500],["\uB0A8\uC0B0",37.5512,126.9882,262,1e3],["\uC778\uC655\uC0B0",37.5847,126.9573,338,900],["\uBD81\uC545\uC0B0",37.594,126.975,342,900],["\uC548\uC0B0",37.5786,126.9437,296,900],["\uBD81\uD55C\uC0B0",37.6588,126.9779,836,3500],["\uB3C4\uBD09\uC0B0",37.6988,127.0151,740,2500],["\uC218\uB77D\uC0B0",37.6976,127.0817,638,2e3],["\uBD88\uC554\uC0B0",37.6644,127.0915,508,1500],["\uC6A9\uB9C8\uC0B0",37.5735,127.088,348,1200],["\uC544\uCC28\uC0B0",37.552,127.101,287,900],["\uACC4\uC591\uC0B0",37.5553,126.7075,395,1800],["\uC218\uB9AC\uC0B0",37.356,126.905,489,2200],["\uC18C\uB798\uC0B0",37.447,126.8,299,1200],["\uC131\uC8FC\uC0B0",37.47,126.78,217,1e3],["\uAD11\uAD50\uC0B0",37.346,127.023,582,3e3],["\uBAA8\uB77D\uC0B0",37.395,126.958,385,1e3],["\uB0A8\uD55C\uC0B0\uC131",37.479,127.185,497,2500],["\uAC80\uB2E8\uC0B0",37.515,127.238,657,2e3],["\uC608\uBD09\uC0B0",37.583,127.214,683,2200],["\uAC1C\uD654\uC0B0",37.58,126.807,128,600],["\uBD09\uC81C\uC0B0",37.548,126.845,104,600],["\uC9C0\uC591\uC0B0",37.495,126.835,125,600],["\uC640\uC6B0\uC0B0",37.5536,126.9282,100,500],["\uB178\uACE0\uC0B0",37.556,126.937,106,400],["\uB355\uC591\uC0B0",37.601,126.824,125,500],["\uC6D0\uC801\uC0B0",37.518,126.73,200,1500],["\uBB38\uD559\uC0B0",37.441,126.69,217,1e3],["\uAD6C\uB8E1\uC0B0",37.473,127.065,306,1300],["\uB300\uBAA8\uC0B0",37.476,127.08,293,1200],["\uBD09\uC0B0",37.615,126.905,209,900],["\uC591\uB9D0\uC0B0",37.5318,126.914,35,260,!0],["\uC120\uC720\uBD09",37.543,126.899,45,220,!0],["\uBC24\uC12C \uBC14\uC704",37.538,126.9265,20,150,!0]],graniteMountains:["\uAD00\uC545\uC0B0","\uC0BC\uC131\uC0B0","\uAD00\uC545 \uB2A5\uC120","\uD638\uC554\uC0B0","\uBD81\uD55C\uC0B0","\uB3C4\uBD09\uC0B0","\uC218\uB77D\uC0B0","\uBD88\uC554\uC0B0","\uC778\uC655\uC0B0","\uBD81\uC545\uC0B0"],islands:[["\uC5EC\uC758\uB3C4",37.5262,126.9255,1900,650,30,5],["\uBC24\uC12C",37.5375,126.929,600,200,25,3],["\uC120\uC720\uB3C4",37.543,126.899,350,200,0,3],["\uB178\uB4E4\uC12C",37.5175,126.9585,450,150,-10,2.5],["\uB09C\uC9C0\uB3C4",37.568,126.88,1500,500,-35,3],["\uC7A0\uC2E4\uC12C",37.515,127.085,1800,600,0,4],["\uC800\uC790\uB3C4",37.53,127.04,600,250,0,2]],rivers:[{name:"\uD55C\uAC15",han:!0,points:[[37.76,126.62,3e3],[37.735,126.67,2500],[37.7,126.705,2200],[37.665,126.74,1800],[37.64,126.765,1600],[37.615,126.792,1400],[37.595,126.818,1200],[37.575,126.845,1300],[37.56,126.865,1200],[37.548,126.885,1100],[37.536,126.903,1800],[37.528,126.925,2600],[37.523,126.945,1500],[37.516,126.96,1e3],[37.509,126.977,850],[37.513,126.99,900],[37.526,127.008,900],[37.533,127.03,900],[37.527,127.055,1e3],[37.53,127.085,1300],[37.545,127.108,900],[37.556,127.14,900],[37.575,127.2,900]]},{name:"\uC548\uC591\uCC9C",slope:1.2,points:[[37.548,126.873,130],[37.535,126.878,120],[37.52,126.888,110],[37.505,126.884,100],[37.49,126.876,90],[37.47,126.88,80],[37.445,126.89,70],[37.42,126.905,60],[37.395,126.927,50]]},{name:"\uB3C4\uB9BC\uCC9C",slope:2,points:[[37.505,126.89,40],[37.493,126.905,35],[37.485,126.93,30],[37.47,126.945,25]]},{name:"\uD64D\uC81C\uCC9C",slope:2,points:[[37.556,126.895,50],[37.57,126.905,40],[37.585,126.925,30],[37.6,126.945,25]]},{name:"\uC911\uB791\uCC9C",slope:1,points:[[37.545,127.03,130],[37.56,127.045,110],[37.58,127.058,100],[37.61,127.07,90],[37.65,127.065,70],[37.7,127.05,50]]},{name:"\uCCAD\uACC4\uCC9C",slope:1.5,points:[[37.562,127.048,40],[37.567,127.04,35],[37.569,127.01,30],[37.57,126.975,25]]},{name:"\uD0C4\uCC9C",slope:1,points:[[37.522,127.068,120],[37.51,127.07,110],[37.49,127.075,90],[37.45,127.1,70],[37.4,127.11,50]]},{name:"\uC591\uC7AC\uCC9C",slope:2,points:[[37.495,127.07,40],[37.485,127.055,35],[37.47,127.035,30]]},{name:"\uCC3D\uB989\uCC9C",slope:1.5,points:[[37.605,126.825,50],[37.63,126.86,40],[37.66,126.9,30]]},{name:"\uAD74\uD3EC\uCC9C",slope:.5,points:[[37.59,126.81,50],[37.57,126.79,45],[37.53,126.75,40],[37.5,126.72,30]]}]};var Gh=Object.freeze({cover:.25,low:.15,mid:.1,high:.15,code:1,windSpeed:3,windDir:290}),w_=1800*1e3,T_=300*1e3,A_=60*1e3;function E_(i){return`https://api.open-meteo.com/v1/forecast?latitude=${i.lat.toFixed(2)}&longitude=${i.lon.toFixed(2)}&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,weather_code,wind_speed_10m,wind_direction_10m&past_days=2&forecast_days=3&wind_speed_unit=ms&timezone=Asia%2FSeoul`}function Xf(i,e){let t=i&&i.hourly;if(!t||!Array.isArray(t.time))return null;let n=-1,s=1/0;for(let l=0;l<t.time.length;l++){let c=Math.abs(Date.parse(`${t.time[l]}:00+09:00`)-e);c<s&&(s=c,n=l)}if(n<0||!(s<=5400*1e3))return null;let r=l=>{let c=t[l]?.[n];return Number.isFinite(c)?Math.max(0,Math.min(1,c/100)):null},o=(l,c)=>Number.isFinite(t[l]?.[n])?t[l][n]:c,a=r("cloud_cover");return a==null?null:{cover:a,low:r("cloud_cover_low")??a,mid:r("cloud_cover_mid")??0,high:r("cloud_cover_high")??0,code:o("weather_code",0),windSpeed:o("wind_speed_10m",3),windDir:o("wind_direction_10m",270)}}function R_(i){let e=Math.max(0,Math.min(1,i/100));return{...Gh,cover:e,low:e,mid:e*.6,high:e*.4,code:e>.85?3:e>.4?2:e>.1?1:0}}function qf({params:i,time:e,site:t,fetchFn:n=globalThis.fetch}){let s={...Gh,source:"default",update:f},r={...Gh},o=null,a=0,l=0,c=!0,u=i.clouds==null&&!i.capture&&typeof n=="function";i.clouds!=null&&(r=R_(i.clouds),Object.assign(s,r,{source:"param"}));async function h(){a=Date.now()+T_;try{let d=await n(E_(t),{cache:"no-store"});if(!d.ok)return;let m=await d.json();if(!Xf(m,e.now().getTime()))return;o=m,a=Date.now()+w_,l=0}catch{}}function f(d){if(u&&Date.now()>=a&&h(),o&&Date.now()>=l){l=Date.now()+A_;let p=Xf(o,e.now().getTime());p&&(r=p,s.source="live",s.code=p.code,c&&(Object.assign(s,p),c=!1))}let m=1-Math.exp(-Math.max(0,d)/20);for(let p of["cover","low","mid","high","windSpeed"])s[p]+=(r[p]-s[p])*m;let M=(r.windDir-s.windDir+540)%360-180;s.windDir=(s.windDir+M*m+360)%360}return s}function Yf(i={}){let e=new Map(Object.entries(i)),t=new Map,n=[];function s(r,o){let a=t.get(r);if(a)for(let l of[...a])l(o,r);for(let l of[...n])r.startsWith(l.prefix)&&l.fn(o,r)}return{get(r){return e.get(r)},has(r){return e.has(r)},set(r,o){return e.has(r)&&Object.is(e.get(r),o)?!1:(e.set(r,o),s(r,o),!0)},on(r,o){if(r.endsWith("*")){let l={prefix:r.slice(0,-1),fn:o};return n.push(l),()=>{let c=n.indexOf(l);c>=0&&n.splice(c,1)}}let a=t.get(r);return a||t.set(r,a=new Set),a.add(o),()=>a.delete(o)},keys(r=""){return[...e.keys()].filter(o=>o.startsWith(r))}}}var C_=3;function Zf(i,e={},t=90){let n={};for(let o of i.DOORS){let a=!!o.open,l=i.WALLS.find(c=>c.id===o.wall);e.door&&l&&!l.exterior&&!o.locked&&(a=e.door==="open"),n[`door.${o.id}.open`]=a,n[`door.${o.id}.locked`]=!!o.locked,n[`door.${o.id}.t`]=a?1:0}let s=t<C_,r=e.lights?e.lights==="on":s;for(let o of i.LIGHTS)n[`light.${o.id}.on`]=r;for(let o of i.WINDOWS){if(!o.blind)continue;let a={open:1,half:.5,closed:0}[e.blinds];n[`blind.${o.id}.raised`]=a??o.blind.raised,n[`blind.${o.id}.tiltDeg`]=o.blind.tiltDeg}return n}var P_=3e4;function Kf({start:i=null,speed:e=1,clock:t=()=>Date.now()}={}){let n=i==null&&e===1,s=i?i.getTime():t(),r=e,o=t(),a=new Set,l=()=>{let c=new Date(n?t():s);for(let u of[...a])u(c)};return{now(){return new Date(n?t():s)},set(c){s=c.getTime(),n=!1,l()},followReal(){n=!0,r=1,o=t(),l()},get speed(){return r},set speed(c){let u=Number.isFinite(c)?c:1;u!==r&&(n&&(s=t(),n=!1),r=u)},get isReal(){return n},update(c){if(n){let u=t();Math.abs(u-o)>P_&&l(),o=u;return}r!==0&&c>0&&(s+=c*r*1e3)},onJump(c){return a.add(c),()=>a.delete(c)}}}var ys=i=>String(i).padStart(2,"0");function jf(i,e=!1){let t=di(i),n=t.hour<12?"\uC624\uC804":"\uC624\uD6C4",s=t.hour%12===0?12:t.hour%12;return`${n} ${s}:${ys(t.minute)}${e?":"+ys(t.second):""}`}function Jf(i,e=!1){let t=di(i),n=`${t.year}-${ys(t.month)}-${ys(t.day)}T${ys(t.hour)}:${ys(t.minute)}`;return e?`${n}:${ys(t.second)}`:n}var I_={low:{pixelRatio:1,maxPixels:14e5,minPixelRatio:.75,antialias:!1,sunShadowSize:2048,lampShadowSize:512},mid:{pixelRatio:1.5,maxPixels:32e5,minPixelRatio:1,antialias:!0,sunShadowSize:4096,lampShadowSize:1024},high:{pixelRatio:2,maxPixels:6e6,minPixelRatio:1,antialias:!0,sunShadowSize:4096,lampShadowSize:1024}};function L_(i,e=globalThis.navigator){return i.quality?i.quality:i.capture?"high":!!e&&(e.maxTouchPoints||0)>1?"mid":"high"}function Qf(i,e){let t=L_(e),n={tier:t,...I_[t]},s=new Dl({canvas:i,antialias:n.antialias&&e.post===!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.capture});s.outputColorSpace=Ot,s.toneMapping=ps,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=ds,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let r=s.getContext(),o=new Pe,a=1,l=1,c=0,u=0,h=!0,f=!1;function d(S,w){if(e.dpr!=null)return Math.min(e.dpr,3);if(e.capture)return 1;let x=globalThis.devicePixelRatio||1,b=Math.sqrt(n.maxPixels/Math.max(1,S*w)),A=Math.min(x,n.pixelRatio,2,b)*l;return Math.max(Math.min(n.minPixelRatio,x),A)}function m(S=!1){let w=Math.max(1,Math.floor(i.clientWidth||globalThis.innerWidth||1)),x=Math.max(1,Math.floor(i.clientHeight||globalThis.innerHeight||1)),b=d(w,x);return!S&&w===c&&x===u&&b===a?!1:(c=w,u=x,a=b,s.setPixelRatio(b),s.setSize(w,x,!1),!0)}let M=()=>{h=!0};globalThis.addEventListener?.("resize",M),globalThis.addEventListener?.("orientationchange",M);let p=typeof ResizeObserver<"u"?new ResizeObserver(M):null;p?.observe(i);let g=new Set;i.addEventListener("webglcontextlost",S=>{S.preventDefault(),f=!0}),i.addEventListener("webglcontextrestored",()=>{f=!1,h=!0,s.shadowMap.needsUpdate=!0;for(let S of g)S()});let y=0,v=0,_=0;return{renderer:s,quality:n,gl:r,get pixelRatio(){return a},get contextLost(){return f},get cssSize(){return{width:c,height:u}},render(S,w){if(f)return;h&&(h=!1,m());let x=c/u;w.isPerspectiveCamera&&Math.abs(w.aspect-x)>1e-6&&(w.aspect=x,w.updateProjectionMatrix()),s.render(S,w)},resize:m,requestShadowUpdate(){s.shadowMap.needsUpdate=!0},stats(){let S=s.info;return{calls:S.render.calls,triangles:S.render.triangles,geometries:S.memory.geometries,textures:S.memory.textures,programs:S.programs?S.programs.length:0}},adapt(S){if(e.capture||e.dpr!=null||e.quality||(v+=S,_++,v<1e3))return;let w=v/_;v=0,_=0,y=w>36?y+1e3:0,y>=3e3&&l>.5&&(y=0,l=Math.max(.5,l*.85),h=!0)},onContextRestored(S){return g.add(S),()=>g.delete(S)},getDrawingBufferSize(){return s.getDrawingBufferSize(o).clone()},dispose(){globalThis.removeEventListener?.("resize",M),globalThis.removeEventListener?.("orientationchange",M),p?.disconnect(),s.dispose()}}}var Vh={wall:{color:15526886,roughness:.92,dithering:!0},ceiling:{color:15855852,roughness:.96,dithering:!0,shadowSide:tn},floor:{color:13216384,roughness:.48,dithering:!0},baseboard:{color:14473940,roughness:.4},moulding:{color:15658473,roughness:.6},exterior:{color:12170152,roughness:.9,shadowSide:tn},doorLeaf:{color:15790058,roughness:.5},doorFrame:{color:15658472,roughness:.5},metalHandle:{color:13224390,roughness:.38,metalness:1},chrome:{color:15132390,roughness:.08,metalness:1},windowFrame:{color:15921902,roughness:.38},glass:{color:263942,roughness:.03,metalness:0,transparent:!0,opacity:.08,depthWrite:!1,side:tn,envMapIntensity:1},blindSlat:{color:15658730,roughness:.55,side:tn},furnitureWhite:{color:15790059,roughness:.5},mirrorFrame:{color:11842221,roughness:.45},mattress:{color:15328990,roughness:.95},bedding:{color:14803942,roughness:.95},pillow:{color:15921645,roughness:.95},chairFabric:{color:3882563,roughness:.96},plasticDark:{color:2039843,roughness:.5},plasticWhite:{color:15592938,roughness:.42},lampBody:{color:15724524,roughness:.42},bookCover:{color:16777215,roughness:.78},laptopBody:{color:11119535,roughness:.38,metalness:.25},laptopScreen:{color:789776,roughness:.18},laptopKeys:{color:2829617,roughness:.6},ledDiffuser:{color:16053490,roughness:.6,emissive:16777215,emissiveIntensity:0},lampFrame:{color:14605526,roughness:.45},gasket:{color:5593180,roughness:.8},latch:{color:13224389,roughness:.32,metalness:.3},insectScreen:{color:2763822,roughness:.9,transparent:!0,opacity:.3,depthWrite:!1,side:tn},switchPlate:{color:15987696,roughness:.38},switchLed:{color:3811868,roughness:.5,emissive:16751178,emissiveIntensity:0}},$f=Object.freeze(Object.keys(Vh));function ep(){let i=new Map,e=new Set;function t(n){let s=Vh[n];if(!s)throw new Error(`'${n}'\uC774\uB77C\uB294 \uC7AC\uC9C8\uC740 \uC5C6\uC5B4\uC694. \uC4F8 \uC218 \uC788\uB294 \uC774\uB984: ${$f.join(", ")}`);let r=new Pn(s);return r.name=n,r}return{get(n){let s=i.get(n);return s||(s=t(n),i.set(n,s)),s},clone(n){let s=this.get(n).clone();return s.name=`${n} (\uC0AC\uBCF8)`,e.add(s),s},has(n){return n in Vh},names(){return $f},dispose(){for(let n of i.values())n.dispose();for(let n of e)n.dispose();i.clear(),e.clear()}}}var D_=["\uC77C\uC694\uC77C","\uC6D4\uC694\uC77C","\uD654\uC694\uC77C","\uC218\uC694\uC77C","\uBAA9\uC694\uC77C","\uAE08\uC694\uC77C","\uD1A0\uC694\uC77C"];function tp(i){let e=di(i),t=D_[new Date(Date.UTC(e.year,e.month-1,e.day)).getUTCDay()],n=e.hour<12?"\uC624\uC804":"\uC624\uD6C4",s=e.hour%12===0?12:e.hour%12;return`${e.month}\uC6D4 ${e.day}\uC77C ${t} ${n} ${s}:${String(e.minute).padStart(2,"0")}`}function np({fromUrl:i,isReal:e,speed:t}){if(e)return null;let n=[];return i&&n.push("\uC8FC\uC18C\uB85C \uC815\uD55C \uC2DC\uAC01\uC774\uC5D0\uC694"),t===0?n.push("\uC2DC\uAC04\uC774 \uBA48\uCDB0 \uC788\uC5B4\uC694"):t!==1&&Number.isFinite(t)&&n.push(`\uC2DC\uAC04\uC774 ${Number(t.toFixed(2))}\uBC30\uB85C \uD758\uB7EC\uC694`),n.length===0&&n.push("\uC2E4\uC81C \uC2DC\uAC01\uACFC \uB2EC\uB77C\uC694"),n.join(" \xB7 ")}var ip="room-hud-style",N_=`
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
`;function sp(i=document){if(i.getElementById(ip))return;let e=i.createElement("style");e.id=ip,e.textContent=N_,i.head.appendChild(e)}var U_="\uC67C\uCABD \uC544\uB798 \uC774\uB3D9 \uB9C9\uB300\uB97C \uB04C\uBA74 \uAC78\uC5B4\uC694 \xB7 \uB2EC\uB9AC\uB824\uBA74 \uB2EC\uB9AC\uAE30 \uBC84\uD2BC\uC744 \uCF1C\uC694 \xB7 \uADF8 \uBC16\uC758 \uD654\uBA74\uC744 \uB04C\uBA74 \uB458\uB7EC\uBD10\uC694 \xB7 \uBB3C\uAC74\uC744 \uD1A1 \uB204\uB974\uBA74 \uC4F8 \uC218 \uC788\uC5B4\uC694",O_="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uC2DC\uC791\uD574\uC694 \xB7 W A S D\uB85C \uAC78\uC5B4\uC694 \xB7 Shift\uB97C \uB204\uB978 \uCC44 \uAC78\uC73C\uBA74 \uB2EC\uB824\uC694 \xB7 \uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBD10\uC694 \xB7 \uB204\uB974\uAC70\uB098 E \uD0A4\uB85C \uBB3C\uAC74\uC744 \uC368\uC694 \xB7 C \uC218\uADF8\uB9AC\uAE30 \xB7 \uC2A4\uD398\uC774\uC2A4 \uC810\uD504",F_=1500,z_=600,B_=350;function Hh(i=window){let e=n=>typeof i.matchMedia=="function"&&i.matchMedia(n).matches;return e("(pointer: coarse)")?!0:(i.navigator?.maxTouchPoints??0)>0&&!e("(pointer: fine)")}function Ln(i,e,t,n="div"){let s=i.createElement(n);return s.className=e,t?.appendChild(s),s}function k_(){return{toast(){},setPrompt(){},setVisible(){},update(){},setCrosshair(){},setStick(){},noteInput(){},setActions(){}}}function rp(i){let e=i.params??{};if(e.capture===!0||e.hud===!1||typeof document>"u")return k_();let n=document;sp(n);let s=n.getElementById("ui")??n.body,r=Ln(n,"room-hud",s);s===n.body&&(r.style.position="fixed");let o=Ln(n,"room-hud-clock",r),a=Ln(n,"room-hud-clock-text room-hud-pill",o),l=Ln(n,"room-hud-clock-note room-hud-pill",o),c="";function u(){let I=i.time;if(!I)return;let D=I.now(),L=np({fromUrl:e.time!=null,isReal:I.isReal!==!1,speed:I.speed??1})??"",k=`${Math.floor(D.getTime()/6e4)}|${L}`;k!==c&&(c=k,a.textContent=tp(D),l.textContent=L)}let h=Ln(n,"room-hud-crosshair",r),f=Ln(n,"room-hud-prompt room-hud-pill",r),d=null,m=Ln(n,"room-hud-bottom",r),M=Ln(n,"room-hud-actions",m),p="",g=new Map,y=Ln(n,"room-hud-toast room-hud-pill",m);y.setAttribute("role","status"),y.setAttribute("aria-live","polite");let v=0,_=0,S=Ln(n,"room-hud-hint room-hud-pill is-on",m);S.textContent=Hh()?U_:O_;let w="shown",x=0,b=Ln(n,"room-hud-stick",r),A=Ln(n,"room-hud-stick-base",b),E=Ln(n,"room-hud-stick-knob",b),C=0;return u(),{toast(I,D=2200){if(clearTimeout(v),clearTimeout(_),I==null||I===""){y.classList.remove("is-on"),y.textContent="";return}y.textContent=String(I),y.offsetWidth,y.classList.add("is-on"),v=setTimeout(()=>{y.classList.remove("is-on"),_=setTimeout(()=>y.textContent="",B_+50)},Math.max(300,D))},setActions(I,D="default"){Array.isArray(I)&&I.length?g.set(D,I):g.delete(D);let L=[...g.values()].flat(),k=JSON.stringify(L.map(V=>[V.text,V.label,V.dot,!!V.active,!!V.disabled]));if(k===p){L.forEach((V,z)=>{M.children[z]&&(M.children[z]._press=V.onPress)});return}p=k,M.replaceChildren();for(let V of L){let z=n.createElement("button");if(z.type="button",z.className="room-hud-action room-hud-pill"+(V.active?" is-active":""),z.disabled=!!V.disabled,V.dot){let Y=n.createElement("span");Y.className="room-hud-action-dot",Y.style.background=V.dot,z.appendChild(Y)}z.appendChild(n.createTextNode(V.text)),z.setAttribute("aria-label",V.label??V.text),z._press=V.onPress,z.addEventListener("pointerdown",Y=>{Y.preventDefault(),Y.stopPropagation(),z.disabled||z._press?.()}),M.appendChild(z)}},setPrompt(I){let D=I==null||I===""?null:String(I);D!==d&&(d=D,D!=null&&(f.textContent=D),f.classList.toggle("is-on",D!=null))},setVisible(I){r.hidden=!I},update(I){u()},setCrosshair(I){h.classList.toggle("is-on",!!I)},setStick(I){if(!I){b.classList.remove("is-on");return}if(I.radius!==C){C=I.radius;let L=`${I.radius*2}px`;A.style.width=L,A.style.height=L,A.style.margin=`${-I.radius}px 0 0 ${-I.radius}px`}let D=r.getBoundingClientRect();b.style.transform=`translate3d(${I.x-D.left}px, ${I.y-D.top}px, 0)`,E.style.transform=`translate3d(${I.dx}px, ${I.dy}px, 0)`,b.classList.add("is-on")},noteInput(){w==="shown"&&(w="leaving",x=setTimeout(()=>{S.classList.remove("is-on"),x=setTimeout(()=>{S.hidden=!0,w="gone"},z_+50)},F_))}}}function G_(i,e,t,n){let s=e<i.x0?i.x0:e>i.x1?i.x1:e,r=t<i.z0?i.z0:t>i.z1?i.z1:t,o=e-s,a=t-r,l=o*o+a*a;if(l>1e-18){let u=Math.sqrt(l);return n.x=o/u,n.z=a/u,u}let c=e-i.x0;return n.x=-1,n.z=0,i.x1-e<c&&(c=i.x1-e,n.x=1,n.z=0),t-i.z0<c&&(c=t-i.z0,n.x=0,n.z=-1),i.z1-t<c&&(c=i.z1-t,n.x=0,n.z=1),-c}function V_(i,e,t,n){let s=e-i.x,r=t-i.z,o=s*s+r*r;if(o>1e-18){let a=Math.sqrt(o);return n.x=s/a,n.z=r/a,a-i.r}return n.x=1,n.z=0,-i.r}function H_(i,e,t,n){let s=(e-i.x0)*i.ux+(t-i.z0)*i.uz;s=s<0?0:s>i.len?i.len:s;let r=e-(i.x0+i.ux*s),o=t-(i.z0+i.uz*s),a=r*r+o*o;if(a>1e-18){let l=Math.sqrt(a);return n.x=r/l,n.z=o/l,l-i.half}return n.x=-i.uz,n.z=i.ux,-i.half}var cr=(i,e,t,n,s)=>({id:i,type:"box",dist:G_,x0:e,x1:t,z0:n,z1:s}),op=(i,e,t,n)=>({id:i,type:"circle",dist:V_,x:e,z:t,r:n});function W_(i,e,t,n,s,r){let o=Math.hypot(n-e,s-t),a=o>0?(n-e)/o:1,l=o>0?(s-t)/o:0;return{id:i,type:"segment",dist:H_,x0:e,z0:t,x1:n,z1:s,half:r/2,len:o,ux:a,uz:l}}var lr=(...i)=>i.every(e=>Number.isFinite(e));function X_(i,e){if(e&&e.type==="segment"&&lr(e.x0,e.z0,e.x1,e.z1))return W_(i,e.x0,e.z0,e.x1,e.z1,Number.isFinite(e.thickness)?Math.max(0,e.thickness):0);if(e&&e.type==="box"&&lr(e.x0,e.x1,e.z0,e.z1))return cr(i,Math.min(e.x0,e.x1),Math.max(e.x0,e.x1),Math.min(e.z0,e.z1),Math.max(e.z0,e.z1));if(e&&e.type==="circle"&&lr(e.x,e.z,e.radius))return op(i,e.x,e.z,Math.max(0,e.radius));throw new TypeError(`collision.setDynamic('${i}'): \uBAA8\uC591\uC744 \uC54C \uC218 \uC5C6\uC5B4\uC694. { type: 'segment', x0, z0, x1, z1, thickness } \uAF34\uC774\uC5B4\uC57C \uD574\uC694.`)}function q_(i,e,t){let n=i.along==="x",s=n?i.x0:i.z0,r=n?i.x1:i.z1,o=e.map(u=>[u.a0+t,u.a1-t]).filter(([u,h])=>h>u).sort((u,h)=>u[0]-h[0]),a=[],l=s,c=(u,h)=>{if(h-u<=1e-9)return;let f=`wall:${i.id}:${a.length}`;a.push(n?cr(f,u,h,i.z0,i.z1):cr(f,i.x0,i.x1,u,h))};for(let[u,h]of o)c(l,Math.min(u,r)),l=Math.max(l,h);return c(l,r),a}function Y_(i,e){let t=i.along==="x",n=new Set((i.faces??[]).map(h=>h.side)),[s,r]=t?["z0","z1"]:["x0","x1"];if(n.has(s)===n.has(r))return null;let o=n.has(s)?r:s,a=(i[s]+i[r])/2,l=o===s?i[s]:a,c=o===s?a:i[r],u=`guard:${e.id}`;return t?cr(u,e.a0,e.a1,l,c):cr(u,l,c,e.a0,e.a1)}function Z_(i,e){let t=[],n=i.DOORS??[],s=i.DOOR_SPEC?.jamb??0;for(let r of i.WALLS??[]){let o=n.filter(a=>a.wall===r.id);if(t.push(...q_(r,o,s)),e.guardLocked&&r.exterior)for(let a of o){let l=a.locked?Y_(r,a):null;l&&t.push(l)}}for(let[r,o]of Object.entries(i.FURNITURE??{})){let a=`furniture:${r}`,l=lr(o.x0,o.x1,o.z0,o.z1)?cr(a,o.x0,o.x1,o.z0,o.z1):lr(o.x,o.z,o.radius)?op(a,o.x,o.z,o.radius):null;l&&(Number.isFinite(o.h)&&(l.top=o.h),t.push(l))}return t}function ap(i,e={}){let t=Z_(i,{guardLocked:e.guardLocked!==!1}),n=new Map,s=new Set,r=t,o=()=>{let v=s.size?t.filter(_=>!s.has(_.id)):t;r=n.size?[...v,...n.values()]:v},a={x:0,z:0},l={shape:null,depth:0,nx:0,nz:0},c={x:0,z:0},u=-1/0,h=(v,_)=>{let S=u;u=Number.isFinite(v)?v:-1/0;try{return _()}finally{u=S}};function f(v,_,S){l.shape=null,l.depth=0;for(let w=0;w<r.length;w++){if(r[w].top!==void 0&&r[w].top<=u)continue;let x=S-r[w].dist(r[w],v,_,a);x>l.depth&&(l.shape=r[w],l.depth=x,l.nx=a.x,l.nz=a.z)}return l.depth}function d(v,_,S,w,x){let b=S,A=w;for(let E=0;E<12;E++){let C=x-v.dist(v,S,w,a),I=a.x,D=a.z,L=x-_.dist(_,S,w,a),k=a.x,V=a.z;if(Math.abs(C)<=1e-9&&Math.abs(L)<=1e-9)return c.x=S,c.z=w,!0;let z=I*V-D*k;if(Math.abs(z)<.05||(S+=(C*V-L*D)/z,w+=(L*I-C*k)/z,Math.hypot(S-b,w-A)>x))return!1}return!1}function m(v,_,S){for(let w=0;w<24&&!(f(v,_,S)<=1e-9);w++){let x=l.shape;if(v+=l.nx*l.depth,_+=l.nz*l.depth,f(v,_,S)<=1e-9)break;let b=l.shape;b!==x&&d(x,b,v,_,S)&&(v=c.x,_=c.z)}return c.x=v,c.z=_,f(v,_,S)<=1e-6}function M(v,_,S){return f(v,_,S)<=1e-6}function p(v,_,S=0){let w=0;for(let x of r)x.top===void 0||x.top>S||x.top<=w||x.dist(x,v,_,a)<0&&(w=x.top);return w}function g(v,_,S){if(m(v,_,S))return{x:c.x,z:c.z};for(let w=1;w<=200;w++){let x=w*.02;for(let b=0;b<24;b++){let A=b/24*Math.PI*2+w*.37,E=v+Math.cos(A)*x,C=_+Math.sin(A)*x;if(M(E,C,S))return{x:E,z:C}}}return{x:c.x,z:c.z}}function y(v,_,S,w,x){let b=v,A=_;if(!M(b,A,x)){let V=g(b,A,x);b=V.x,A=V.z}let E=S-v,C=w-_,I=Math.hypot(E,C);if(!(I>0))return{x:b,z:A};let D=Math.ceil(I/Math.max(x*.25,.01));if(D>240)return g(S,w,x);let L=E/D,k=C/D;for(let V=0;V<D&&m(b+L,A+k,x);V++)b=c.x,A=c.z;return{x:b,z:A}}return{setDynamic(v,_){_==null?n.delete(v):n.set(v,X_(v,_)),o()},moveFurniture(v,_,S){let w=t.find(x=>x.id===v);w&&w.type==="circle"&&lr(_,S)&&(w.x=_,w.z=S)},ignore(v,_){_?s.add(v):s.delete(v),o()},resolve:(v,_,S,w)=>h(w,()=>g(v,_,S)),isFree:(v,_,S,w)=>h(w,()=>M(v,_,S)),move:(v,_,S,w,x,b)=>h(b,()=>y(v,_,S,w,x)),groundAt:p,debugShapes(){return r.map(({dist:v,..._})=>({..._}))}}}var K_=6;function lp(i){let e=i.layout?.PLAYER?.reach??.9,t=new Map,n=new us;n.layers.enable(1);let s=new Pe,r=[];function o(m){if(!m.visible||m.userData.noRaycast||m.isMesh&&m.layers.test(n.layers)&&m.raycast(n,r)===!1)return;let M=m.children;for(let p=0;p<M.length;p++)o(M[p])}function a(m){for(let M=m;M;M=M.parent){let p=t.get(M);if(p)return{entry:p,target:M}}return null}function l(m,M){if(t.size===0)return null;let{camera:p,scene:g}=i;if(p.updateMatrixWorld(),s.set(m,M),n.setFromCamera(s,p),n.near=0,n.far=K_,r.length=0,o(g),r.length===0)return null;let y=r[0];for(let w=1;w<r.length;w++)r[w].distance<y.distance&&(y=r[w]);let v=a(y.object);if(r.length=0,!v)return null;let _=p.matrixWorld.elements,S=Math.hypot(y.point.x-_[12],y.point.z-_[14]);return{...v,point:y.point,distance:S,reachable:S<=v.entry.reach}}function c(m,M){let p=i.canvas.getBoundingClientRect();return p.width>0&&p.height>0?{x:(m-p.left)/p.width*2-1,y:-((M-p.top)/p.height)*2+1,px:2/p.width,py:2/p.height}:null}function u(m,M,p=0){let g=c(m,M);if(!g)return null;let y=l(g.x,g.y);if(y?.reachable||!(p>0))return y;let v=y;for(let _ of[.5,1])for(let S=0;S<8;S++){let w=S/8*Math.PI*2+_,x=l(g.x+Math.cos(w)*p*_*g.px,g.y+Math.sin(w)*p*_*g.py);if(x?.reachable)return x;v??(v=x)}return v}let h=()=>l(0,0);function f(m){if(!m||!m.reachable)return null;let{label:M}=m.entry,p=typeof M=="function"?M({point:m.point,distance:m.distance}):M;return p==null||p===""?null:String(p)}function d(m){if(!m)return!1;let{entry:M,target:p,point:g,distance:y}=m;return m.reachable?(M.onUse?.({id:M.id,object:p,point:g,distance:y}),!0):!1}return{add(m,{id:M,label:p=null,onUse:g,reach:y=e}={}){if(!m?.isObject3D)throw new TypeError("interact.add: \uCCAB \uBC88\uC9F8 \uAC12\uC740 three\uC758 \uBB3C\uCCB4(Object3D)\uC5EC\uC57C \uD574\uC694.");let v={id:M,label:p,onUse:g,reach:y>0?y:e};return t.set(m,v),()=>{t.get(m)===v&&t.delete(m)}},useAt(m,M,p=0){return d(u(m,M,p))},useCenter(){return d(h())},hoverAt(m,M){return f(u(m,M))},hoverCenter(){return f(h())},update(m){}}}var cp=.95,j_=.4,hp=9.8,up=85*Math.PI/180,fi=64,J_=1.7,Q_=.14,$_=.003,Wh=.0022,dp=12,eM=450,mp="room-pose",tM=.75,fp=1.25,nM=.7,iM=1.25,pp=64;function sM(){try{let i=JSON.parse(localStorage.getItem(mp)||"null");if(i&&[i.x,i.z,i.yaw,i.pitch].every(Number.isFinite))return{x:i.x,z:i.z,yaw:i.yaw,pitch:i.pitch}}catch{}return null}function rM(i,e){let t=Math.PI/180,n=2*Math.atan(Math.tan(i*t/2)*e)/t;return!(e>0)||n>=pp?i:2*Math.atan(Math.tan(pp*t/2)/e)/t}function gp(i){let e=i.layout.PLAYER,t=i.canvas,n=e.start,s={x:n.x,z:n.z,yaw:n.yawDeg*Math.PI/180,pitch:n.pitchDeg*Math.PI/180},r=i.params.cam||i.params.capture?null:sM();r&&i.collision?.isFree(r.x,r.z,e.radius)&&Object.assign(s,r);let o=0,a="",l={x:0,z:0},c=e.eyeHeight,u=!1,h=!1,f=i.camera.fov,d=i.camera.fov,m=0,M=0,p=0,g=()=>m<=p+1e-4&&M<=0,y=.06,v=.3,_=()=>m+(g()?y:v),S=new Set,w=!1,x=!1,b=null,A=null,E=new Map,C=new Set,I=0,D=null,L=null,k=null,V=null,z=typeof document<"u"&&Hh()&&!i.params.capture,Y=z&&i.params.hud!==!1,R={x:0,y:0},N=null,W=null,re=new Sn(0,0,0,"YXZ"),fe=new Nt,q=new Nt,te=new et,G=new O(0,1,0),B=new O,X=new O,oe=new O;function le(U,$,he){return X.crossVectors(G,U),$===0?B.copy(G):B.copy(X).multiplyScalar($),X.crossVectors(B,U),oe.copy(B).negate(),he.setFromRotationMatrix(te.makeBasis(X,U,oe))}function ee(U=0){let $=i.camera.position,he=i.camera.quaternion;if(N)if(N.kind==="sit")$.set(N.x,N.eyeY,N.z),he.setFromEuler(re.set(s.pitch,s.yaw,0,"YXZ"));else{let J=1-Math.abs(N.body.dot(le(N.head,0,q)));$.set(N.x,N.eyeY+Math.min(1,J*3)*.07,N.z),he.copy(N.body).multiply(fe.setFromEuler(re.set(N.headPitch,N.headYaw,0,"YXZ")))}else{let J=i.layout.CEILING_H-.12;$.set(s.x,Math.min(m+c,J),s.z),he.setFromEuler(re.set(s.pitch,s.yaw,0,"YXZ"))}if(W){W.t=Math.min(1,W.t+U/tM);let J=W.t*W.t*(3-2*W.t);$.lerpVectors(W.pos,$,J),fe.copy(he),he.copy(W.quat).slerp(fe,J),W.t>=1&&(W=null)}}ee();function ve(){W={pos:i.camera.position.clone(),quat:i.camera.quaternion.clone(),t:0}}function ye(){let U=N?N.kind==="sit"?[{text:"\uC77C\uC5B4\uB098\uAE30",onPress:ke}]:[{text:"\u25C0 \uB3CC\uC544\uB215\uAE30",label:"\uC67C\uCABD\uC73C\uB85C \uB3CC\uC544\uB215\uAE30",onPress:()=>Ce(-1),disabled:N.side<0},{text:"\uB3CC\uC544\uB215\uAE30 \u25B6",label:"\uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uC544\uB215\uAE30",onPress:()=>Ce(1),disabled:N.side>0},{text:"\uC77C\uC5B4\uB098\uAE30",onPress:ke}]:null;i.hud.setActions?.(U,"rest"),V&&(V.textContent=N?N.kind==="sit"?"\uC549\uC74C":"\uB204\uC6C0":u?"\uC218\uADF8\uB824 \uAC77\uAE30":h?"\uB2EC\uB9AC\uAE30":"\uAC77\uAE30")}function ge(U){Xe()&&(ve(),S.clear(),A=null,l.x=l.z=0,u=!1,h=!1,N={...U,before:{x:s.x,z:s.z}},Re(),ye())}function Oe(U,$,he){let J=Math.sin(s.yaw),se=Math.cos(s.yaw),xe=(-J*$+se*he)*N.roll,H=(-se*$-J*he)*N.roll,de=1-Math.exp(-U*($||he?4:6));if(l.x+=(xe-l.x)*de,l.z+=(H-l.z)*de,Math.hypot(l.x,l.z)<.001)return;let ce=Math.max(e.radius,N.radius||0),Ee=Math.max(1,Math.ceil(Math.hypot(l.x,l.z)*U/.05)),Se=N.x,be=N.z;for(let He=0;He<Ee;He++){let nt=i.collision.resolve(Se+l.x*U/Ee,be+l.z*U/Ee,ce);Se=nt.x,be=nt.z}N.x=s.x=Se,N.z=s.z=be,N.onMove?.(Se,be)}function ke(){if(!N)return;let U=N;U.onStand?.();let he=(U.standAt?U.standAt(s.yaw):[]).find(J=>i.collision.isFree(J.x,J.z,e.radius))||U.before;ve(),s.x=he.x,s.z=he.z,U.kind==="lie"&&(s.yaw=Number.isFinite(U.standYaw)?U.standYaw:s.yaw,s.pitch=-.08),m=p=i.collision.groundAt(s.x,s.z,0),M=0,l.x=l.z=0,c=e.eyeHeight,N=null,S.clear(),A=null,ye(),Q()}function Ce(U){if(N?.kind!=="lie")return;let $=Math.max(-1,Math.min(1,N.side+U));$!==N.side&&(N.side=$,N.headYaw*=.3,N.headPitch=$===0?-.3:0,ye())}let Le={enabled:!0,get crouching(){return u},get running(){return ft()},get airborne(){return!g()},get feet(){return m},update:ht,get stickHome(){return Y?{...R}:null},getPose:()=>({...s}),get bodyState(){return{rest:N?N.kind:null,x:s.x,z:s.z,feet:m,yaw:s.yaw,pitch:s.pitch,crouch:Math.max(0,Math.min(1,(e.eyeHeight-c)/(e.eyeHeight-cp))),lieBody:N?.kind==="lie"?N.body:null,headYaw:N?.kind==="lie"?N.headYaw:0,headPitch:N?.kind==="lie"?N.headPitch:0}},get resting(){return N?N.kind:null},get lyingSide(){return N?.kind==="lie"?N.side:null},sit(U){ge({kind:"sit",...U})},lie(U){ge({kind:"lie",...U,side:0,headYaw:0,headPitch:-.3,body:le(U.head,0,new Nt)})},standUp:ke,roll:Ce,lookBy(U,$){Xe()&&tt(U,$,Wh)},setPose(U){N&&(N=null,W=null,ye()),Object.assign(s,U),l.x=l.z=0,m=p=i.collision.groundAt(s.x,s.z,Number.isFinite(U.feet)?U.feet:0),M=0,ee()},jump:ct,setCrouch(U){N||(u=!!U,u&&(h=!1),Re())},setRun(U){N||(h=!!U,h&&(u=!1),Re())}},Xe=()=>Le.enabled&&!i.params.capture,Ge=U=>{try{t.setPointerCapture(U)}catch{}};function tt(U,$,he){if(N?.kind==="lie"){N.headYaw=Math.max(-fp,Math.min(fp,N.headYaw-U*he)),N.headPitch=Math.max(-iM,Math.min(nM,N.headPitch-$*he));return}s.yaw-=U*he,s.pitch=Math.max(-up,Math.min(up,s.pitch-$*he))}function ct(){if(N){ke();return}if(!(!Xe()||!g())){if(u){u=!1,Re();return}M=Math.sqrt(2*hp*j_)}}function ft(){return u?!1:S.has("ShiftLeft")||S.has("ShiftRight")?!0:h}function Z(){let U=0,$=0;if((S.has("KeyW")||S.has("ArrowUp"))&&(U+=1),(S.has("KeyS")||S.has("ArrowDown"))&&(U-=1),(S.has("KeyD")||S.has("ArrowRight"))&&($+=1),(S.has("KeyA")||S.has("ArrowLeft"))&&($-=1),A){let J=A.dx/fi,se=A.dy/fi;Math.hypot(J,se)>Q_&&($+=J,U-=se)}let he=Math.hypot(U,$);return he>1&&(U/=he,$/=he),{f:U,r:$}}function ht(U){if(!Xe()){ee();return}if(N){De(U);return}let{f:$,r:he}=Z(),J=u?e.crouchSpeed:ft()?e.runSpeed:e.walkSpeed,se=Math.sin(s.yaw),xe=Math.cos(s.yaw),H=(-se*$+xe*he)*J,de=(-xe*$-se*he)*J,ce=1-Math.exp(-U*($||he?9:12));l.x+=(H-l.x)*ce,l.z+=(de-l.z)*ce;let Ee=Math.hypot(l.x,l.z)*U,Se=Math.max(1,Math.ceil(Ee/.08));for(let Me=0;Me<Se;Me++){let Ze=s.x+l.x*U/Se,st=s.z+l.z*U/Se,we=i.collision.resolve(Ze,st,e.radius,_());s.x=we.x,s.z=we.z}p=i.collision.groundAt(s.x,s.z,_()),m<p&&(m=p,M=0),(m>p||M>0)&&(M-=hp*U,m+=M*U,m<=p&&(m=p,M=0));let be=u?cp:e.eyeHeight;c+=(be-c)*(1-Math.exp(-U*9)),ee(U);let nt=(i.params.capture?d:rM(d,i.camera.aspect))+(ft()&&Math.hypot(l.x,l.z)>e.walkSpeed*1.1?5:0);if(Math.abs(nt-f)>.02&&(f+=(nt-f)*(1-Math.exp(-U*6)),i.camera.fov=f,i.camera.updateProjectionMatrix()),me(U),o-=U,o<=0&&!i.params.capture){o=2;let Me=JSON.stringify({x:+s.x.toFixed(3),z:+s.z.toFixed(3),yaw:+s.yaw.toFixed(3),pitch:+s.pitch.toFixed(3)});if(Me!==a){a=Me;try{localStorage.setItem(mp,Me)}catch{}}}}function De(U){let{f:$,r:he}=Z();if(N.kind==="sit")N.onYaw?.(s.yaw,U),N.roll&&Oe(U,$,he);else{if(A&&$>.6){ke(),ee(U);return}le(N.head,N.side,q),N.body.slerp(q,1-Math.exp(-U*5))}ee(U),me(U)}function me(U){if(I-=U,(w||Y)&&I<=0){I=w?.12:.2;let $=i.interact.hoverCenter();i.hud.setPrompt($),w||i.hud.setCrosshair(!!$)}}if(i.params.capture||typeof document>"u")return Le;function Q(){if(!Y){i.hud.setStick(null);return}i.hud.setStick({x:R.x,y:R.y,dx:A?A.dx:0,dy:A?A.dy:0,radius:fi}),k?.classList.toggle("is-moving",!!A),k?.classList.toggle("is-running",ft())}function Ie(U,$){let he=U-R.x,J=$-R.y,se=Math.hypot(he,J);se>fi&&(he*=fi/se,J*=fi/se),A.dx=he,A.dy=J,Q()}function _e(){let U=document.createElement("div");U.style.cssText="position:fixed;left:0;bottom:0;width:0;height:0;visibility:hidden;padding-left:env(safe-area-inset-left,0px);padding-bottom:env(safe-area-inset-bottom,0px)",document.body.appendChild(U);let $=getComputedStyle(U),he=parseFloat($.paddingLeft)||0,J=parseFloat($.paddingBottom)||0;U.remove(),R.x=he+44+fi,R.y=window.innerHeight-J-58-fi,V&&(V.style.left=`${R.x}px`,V.style.top=`${R.y+fi+10}px`),Q()}if(Y){let U=document.createElement("style");U.textContent=`
      .room-hud-stick.is-on { opacity: 0.6; }
      .room-hud-stick.is-on.is-moving { opacity: 1; }
      .room-hud-stick.is-running .room-hud-stick-knob { background: rgba(255, 205, 96, 0.95); }
      .room-move-label.is-running { background: rgba(255, 205, 96, 0.92); color: #17181b; }
      .room-move-label { position: fixed; transform: translateX(-50%); padding: 3px 9px; border-radius: 10px; background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12px/1.2 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; pointer-events: none; white-space: nowrap; }
    `,document.head.appendChild(U),V=document.createElement("div"),V.className="room-move-label",V.textContent="\uAC77\uAE30",(document.getElementById("ui")??document.body).appendChild(V),k=document.querySelector(".room-hud-stick"),_e(),window.addEventListener("resize",_e),window.addEventListener("orientationchange",()=>setTimeout(_e,250))}else z&&(_e(),window.addEventListener("resize",_e));function Re(){D&&D.classList.toggle("is-on",u),L&&L.classList.toggle("is-on",h),V&&(V.textContent=u?"\uC218\uADF8\uB824 \uAC77\uAE30":h?"\uB2EC\uB9AC\uAE30":"\uAC77\uAE30",V.classList.toggle("is-running",h&&!u)),Y&&Q()}if(Y){let U=document.createElement("style");U.textContent=`
      .room-actions { position: absolute; right: calc(18px + env(safe-area-inset-right, 0px)); bottom: calc(22px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; gap: 12px; pointer-events: none; }
      .room-actions button { pointer-events: auto; touch-action: none; width: 68px; height: 68px; border-radius: 50%; white-space: nowrap; padding: 0; border: 1px solid rgba(255,255,255,0.35); background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12.5px/1 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); -webkit-user-select: none; user-select: none; }
      .room-actions button.is-on { background: rgba(244,243,239,0.86); color: #17181b; }
    `,document.head.appendChild(U);let $=document.createElement("div");$.className="room-actions";let he=(J,se,xe)=>{let H=document.createElement("button");return H.type="button",H.textContent=J,H.setAttribute("aria-label",se),H.addEventListener("pointerdown",de=>{de.preventDefault(),de.stopPropagation(),i.hud.noteInput(),xe()}),$.appendChild(H),H};he("\uC810\uD504","\uB6F0\uC5B4\uC624\uB974\uAE30",ct),D=he("\uC218\uADF8\uB9AC\uAE30","\uC218\uADF8\uB9AC\uAE30",()=>Le.setCrouch(!u)),L=he("\uB2EC\uB9AC\uAE30","\uB2EC\uB9AC\uAE30 \uCF1C\uACE0 \uB044\uAE30",()=>Le.setRun(!h)),(document.getElementById("ui")??document.body).appendChild($)}let F=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);window.addEventListener("keydown",U=>{if(!(!Xe()||U.metaKey||U.ctrlKey||U.altKey)){if(N?.kind==="lie"&&F.has(U.code)){if(U.preventDefault(),U.repeat)return;U.code==="KeyA"||U.code==="ArrowLeft"?Ce(-1):U.code==="KeyD"||U.code==="ArrowRight"?Ce(1):(U.code==="KeyW"||U.code==="ArrowUp")&&ke();return}if(F.has(U.code)){S.add(U.code),i.hud.noteInput(),U.preventDefault();return}U.repeat||(U.code==="KeyC"?(Le.setCrouch(!u),U.preventDefault()):U.code==="Space"?(ct(),U.preventDefault()):U.code==="KeyE"&&(i.interact.useCenter(),U.preventDefault()))}}),window.addEventListener("keyup",U=>S.delete(U.code));let T=()=>{S.clear(),A=null,E.clear(),b=null,Q()};window.addEventListener("blur",T),document.addEventListener("visibilitychange",()=>{document.hidden&&T()}),document.addEventListener("pointerlockchange",()=>{w=document.pointerLockElement===t,i.hud.setCrosshair(w),w||i.hud.setPrompt(null)}),document.addEventListener("pointerlockerror",()=>{x=!0}),document.addEventListener("mousemove",U=>{w&&Xe()&&tt(U.movementX,U.movementY,Wh)}),t.addEventListener("pointerdown",U=>{if(Xe()){if(i.hud.noteInput(),!(U.pointerType==="mouse"&&w)&&i.pen?.down(U)){U.preventDefault(),Ge(U.pointerId),C.add(U.pointerId);return}if(U.pointerType==="mouse"){if(U.button!==0)return;if(w){i.interact.useCenter();return}b={id:U.pointerId,x:U.clientX,y:U.clientY,sx:U.clientX,sy:U.clientY,t:performance.now()},Ge(U.pointerId);return}U.preventDefault(),Ge(U.pointerId),z&&!A&&Math.hypot(U.clientX-R.x,U.clientY-R.y)<=fi*J_?(A={id:U.pointerId,dx:0,dy:0},Ie(U.clientX,U.clientY)):E.set(U.pointerId,{x:U.clientX,y:U.clientY,sx:U.clientX,sy:U.clientY,t:performance.now()})}}),t.addEventListener("pointermove",U=>{if(!Xe())return;if(C.has(U.pointerId)){i.pen.move(U);return}if(b&&U.pointerId===b.id){tt(U.clientX-b.x,U.clientY-b.y,Wh*1.6),b.x=U.clientX,b.y=U.clientY;return}if(A&&U.pointerId===A.id){Ie(U.clientX,U.clientY);return}let $=E.get(U.pointerId);$&&(tt(U.clientX-$.x,U.clientY-$.y,$_),$.x=U.clientX,$.y=U.clientY)});let K=U=>{if(C.has(U.pointerId)){C.delete(U.pointerId),i.pen?.up(U);return}if(b&&U.pointerId===b.id){let he=Math.hypot(U.clientX-b.sx,U.clientY-b.sy)<dp,J=performance.now()-b.t<450;if(b=null,U.type==="pointerup"&&he&&J&&Xe()&&!i.interact.useAt(U.clientX,U.clientY)&&!x&&t.requestPointerLock)try{let xe=t.requestPointerLock();xe&&xe.catch&&xe.catch(()=>{x=!0})}catch{x=!0}return}if(A&&U.pointerId===A.id){A=null,Q();return}let $=E.get(U.pointerId);if($){E.delete(U.pointerId);let he=Math.hypot(U.clientX-$.sx,U.clientY-$.sy)<dp;U.type==="pointerup"&&he&&performance.now()-$.t<eM&&Xe()&&i.interact.useAt(U.clientX,U.clientY,14)}};t.addEventListener("pointerup",K),t.addEventListener("pointercancel",K),t.addEventListener("contextmenu",U=>U.preventDefault());for(let U of["gesturestart","gesturechange","gestureend"])document.addEventListener(U,$=>$.preventDefault());t.addEventListener("touchmove",U=>U.preventDefault(),{passive:!1});let pe=0;return document.addEventListener("touchend",U=>{let $=performance.now();$-pe<320&&U.preventDefault(),pe=$},{passive:!1}),Le}var Xh=68,oM=.04,aM=6e4,lM=["shadows","gi","env"];function xp({canvas:i,params:e}){let t=Kf({start:e.time,speed:e.speed}),n=Ol(t.now()),s=Yf(Zf(go,e,n.elevation)),r=Qf(i,e),o=new Ci;o.name="\uBC29";let a=new qt(Xh,4/3,oM,aM);a.rotation.order="YXZ",a.name="\uB208",o.add(a);let l=new Set,c=new Set,u={shadows:0,gi:0,env:0},h=new Map,f=0,d={params:e,layout:go,canvas:i,renderer:r.renderer,view:r,quality:r.quality,scene:o,camera:a,state:s,time:t,sun:{azimuth:n.azimuth,elevation:n.elevation,dir:new O(0,1,0),illuminance:0,color:new Te(1,1,1),isUp:n.elevation>0},materials:ep(),weather:qf({params:e,time:t,site:Ki}),hud:null,collision:null,interact:null,player:null,versions:u,invalidate(m="all"){let M=m==="all"?lM:[m];for(let p of M)p in u&&u[p]++;for(let p of[...c])p(m)},onInvalidate(m){return c.add(m),()=>c.delete(m)},onUpdate(m){return l.add(m),()=>l.delete(m)},runUpdaters(m){for(let M of[...l])M(m,d)},busy(m="\uC900\uBE44"){let M=++f;return h.set(M,m),()=>h.delete(M)},get busyCount(){return h.size},get busyList(){return[...h.values()]}};return r.onContextRestored(()=>d.invalidate("all")),d.hud=rp(d),d.collision=ap(go),d.interact=lp(d),d.player=gp(d),d}var Yh={};an(Yh,{create:()=>mM});var xo=new O;function Vn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;xo.copy(e),xo[n]=0,xo.normalize();let c=.5*o/(o+a),u=1-xo.angleTo(i)/l;return Math.sign(xo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var zl=class i extends zt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,M=new O,p=.5/o;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:M.set(1,0,0),d[y+0]=Vn(M,c,"z","y",r,n),d[y+1]=1-Vn(M,c,"y","z",r,t);break;case 1:M.set(-1,0,0),d[y+0]=1-Vn(M,c,"z","y",r,n),d[y+1]=1-Vn(M,c,"y","z",r,t);break;case 2:M.set(0,1,0),d[y+0]=1-Vn(M,c,"x","z",r,e),d[y+1]=Vn(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),d[y+0]=1-Vn(M,c,"x","z",r,e),d[y+1]=1-Vn(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),d[y+0]=1-Vn(M,c,"x","y",r,e),d[y+1]=1-Vn(M,c,"y","x",r,t);break;case 5:M.set(0,0,-1),d[y+0]=Vn(M,c,"x","y",r,e),d[y+1]=1-Vn(M,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Fe(i,e,t,n,s,r,o,a,l={}){let c=t-e,u=s-n,h=o-r,f=l.r?Math.min(l.r,c/2.01,u/2.01,h/2.01):0,d=f>0?new zl(c,u,h,3,f):new zt(c,u,h),m=(e+t)/2,M=(n+s)/2,p=(r+o)/2,g=d.attributes.position,y=d.attributes.normal,v=d.attributes.uv;for(let S=0;S<g.count;S++){let w=Math.abs(y.getX(S)),x=Math.abs(y.getY(S)),b=Math.abs(y.getZ(S)),A=m+g.getX(S),E=M+g.getY(S),C=p+g.getZ(S);w>=x&&w>=b?v.setXY(S,C,E):x>=b?v.setXY(S,A,C):v.setXY(S,A,E)}let _=new je(d,a);return _.position.set(m,M,p),_.castShadow=l.cast!==!1,_.receiveShadow=l.recv!==!1,l.name&&(_.name=l.name),l.moving||(_.userData.static=!0),i.add(_),_}function ln(i,e,t,n,s,r,o,a,l={}){let c=new je(new oi(e,t,n,l.segments??24),s);return c.position.set(r,o,a),c.castShadow=l.cast!==!1,c.receiveShadow=l.recv!==!1,l.name&&(c.name=l.name),l.moving||(c.userData.static=!0),i.add(c),c}var Bl=i=>Object.fromEntries(i.WALLS.map(e=>[e.id,e]));function kl(i,e){if(i.along==="x"){let s=e[2]>0?i.z0:i.z1,r=e[2]>0?1:-1;return(o,a,l,c,u,h)=>[o,a,l,c,Math.min(s+r*u,s+r*h),Math.max(s+r*u,s+r*h)]}let t=e[0]>0?i.x0:i.x1,n=e[0]>0?1:-1;return(s,r,o,a,l,c)=>[Math.min(t+n*l,t+n*c),Math.max(t+n*l,t+n*c),o,a,s,r]}function vp(i,e){return[...i.WINDOWS.filter(t=>t.wall===e).map(t=>({a0:t.a0,a1:t.a1,y0:t.sill,y1:t.head,kind:"window"})),...i.DOORS.filter(t=>t.wall===e).map(t=>({a0:t.a0,a1:t.a1,y0:0,y1:t.head,kind:"door"}))].sort((t,n)=>t.a0-n.a0)}var Dn=.06,wt=.04,yp=.05,ji=.004,vo=.05,cM=1.45,Gl=.0215,qh=.025,hM=.0022,Vl=.002,Hl=.022,uM=24,dM=.12,{clamp:_p,lerp:fM,smoothstep:Mp}=wn;function pM(i){let e=new _n(i,qh,1,6);e.rotateX(-Math.PI/2);let t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getZ(n)/(qh/2);t.setY(n,hM*(1-s*s))}return e.computeVertexNormals(),e}function mM(i){let e=i.layout,t=Bl(e),n=new Qe;n.name="\uCC3D";let s=i.materials.get("windowFrame"),r=new si({visible:!1}),o=new Ft;o.rotation.order="YXZ";let a=[];for(let l of e.WINDOWS){let c=t[l.wall],u=kl(c,l.facing),h=(me,Q,Ie,_e,Re,F,T,K)=>Fe(n,...u(me,Q,Ie,_e,Re,F),T,{name:l.name,...K}),f=(l.a0+l.a1)/2;h(l.a0,l.a1,l.sill,l.sill+Dn,.06,.17,s),h(l.a0,l.a1,l.head-Dn,l.head,.06,.17,s),h(l.a0,l.a0+Dn,l.sill,l.head,.06,.17,s),h(l.a1-Dn,l.a1,l.sill,l.head,.06,.17,s);let d=l.sill+Dn,m=l.head-Dn,M=(me,Q,Ie,_e,Re=[])=>{let F=(...he)=>{let J=p(...he);return Re.push(J),J};F(me,Q,d,d+wt,Ie,_e,s),F(me,Q,m-wt,m,Ie,_e,s),F(me,me+wt,d+wt,m-wt,Ie,_e,s),F(Q-wt,Q,d+wt,m-wt,Ie,_e,s);let T=(Ie+_e)/2;F(me+wt,Q-wt,d+wt,m-wt,T-.002,T+.002,i.materials.get("glass"),{cast:!1,recv:!1}).userData.noAO=!0;let K=i.materials.get("gasket"),pe=T-.006,U=T-.002,$={cast:!1};return F(me+wt,Q-wt,d+wt,d+wt+ji,pe,U,K,$),F(me+wt,Q-wt,m-wt-ji,m-wt,pe,U,K,$),F(me+wt,me+wt+ji,d+wt+ji,m-wt-ji,pe,U,K,$),F(Q-wt-ji,Q-wt,d+wt+ji,m-wt-ji,pe,U,K,$),Re},p=(me,Q,Ie,_e,Re,F,T,K)=>h(me,Q,Ie,_e,Re,F,T,{moving:!0,...K}),g=f+yp/2,y=M(l.a0+Dn,g,.07,.105);M(f-yp/2,l.a1-Dn,.115,.15);let v=i.materials.get("latch"),_=Math.min(cM,(d+m)/2);y.push(p(g-wt+.004,g-.004,_-.02,_+.02,.058,.07,v,{cast:!1,r:.003})),y.push(p(g-wt-.012,g-wt+.016,_-.007,_+.007,.05,.058,v,{cast:!1,r:.004}));let S=`window.${l.id}.open`,w=Math.min(g-(l.a0+Dn)-.03,l.a1-Dn-g),x=c.along==="x"?"x":"z",b=p(g-wt-.045,g+.005,_-.12,_+.12,-.008,.05,r,{cast:!1,recv:!1});b.name=`${l.name} \uC5EC\uB2EB\uB294 \uC190\uC7A1\uC774`,b.userData.noAO=!0,y.push(b);let A=y.map(me=>me.position[x]),E=i.state.get(S)?1:0,C=()=>{let me=Mp(E,0,1);y.forEach((Q,Ie)=>{Q.position[x]=A[Ie]+w*me})};C(),i.interact.add(b,{id:`window.${l.id}`,label:()=>i.state.get(S)?"\uCC3D \uB2EB\uAE30":"\uCC3D \uC5F4\uAE30",onUse:()=>i.state.set(S,!i.state.get(S))}),a.push(me=>{let Q=i.state.get(S)?1:0;if(E===Q)return;let Ie=me/e.WINDOW_OPEN_SEC;E=E<Q?Math.min(Q,E+Ie):Math.max(Q,E-Ie),C(),E===Q?i.invalidate("all"):i.invalidate("shadows")});let I=h(l.a0+Dn,g,d,m,.156,.158,i.materials.get("insectScreen"),{cast:!1,recv:!1,name:`${l.name} \uBC29\uCDA9\uB9DD`});I.userData.noAO=!0,h(l.a0+Dn,g,d,d+.015,.152,.162,s,{cast:!1}),h(l.a0+Dn,g,m-.015,m,.152,.162,s,{cast:!1}),h(g-.015,g,d+.015,m-.015,.152,.162,s,{cast:!1}),h(l.a0-.06,l.a1+.06,l.sill-.03,l.sill+.002,-.05,.06,s);let D=i.materials.get("moulding"),L={cast:!1};if(h(l.a0-vo,l.a1+vo,l.head,l.head+vo,-.01,0,D,L).userData.noAO=!0,h(l.a0-vo,l.a0,l.sill+.002,l.head,-.01,0,D,L).userData.noAO=!0,h(l.a1,l.a1+vo,l.sill+.002,l.head,-.01,0,D,L).userData.noAO=!0,!l.blind)continue;let k=`blind.${l.id}.raised`,V=`blind.${l.id}.t`,z=l.head-l.sill,Y=l.head-.045,R=.003/z,N=Math.floor((Y-(l.sill+.003+Hl+.004))/Gl)+1,W=(l.head-.033-(Hl+N*Vl)-l.sill)/z,re=me=>_p(me,R,W),fe=me=>l.sill+z*me,q=me=>_p(Math.floor((Y+Gl-fe(me)-Hl-.004-N*Vl)/(Gl-Vl)),0,N);h(l.a0+.01,l.a1-.01,l.head-.03,l.head,.005,.04,s);let te=h(l.a0+.012,l.a1-.012,0,1,.006,.035,s,{moving:!0}),G=c.along==="x",B=new bn(pM(l.a1-l.a0-.024),i.materials.get("blindSlat"),N);B.name=`${l.name} \uBE14\uB77C\uC778\uB4DC`,B.castShadow=!0,B.receiveShadow=!0;let[X,oe,,,le,ee]=u(l.a0,l.a1,0,1,.008,.033),ve=(i.state.get(`blind.${l.id}.tiltDeg`)??l.blind.tiltDeg)+uM,ye=G?l.facing[2]:-l.facing[0];n.add(B);let ge=i.materials.get("blindSlat"),Oe=l.a1-l.a0-.024,ke=[];for(let me of[1/6,1/2,5/6]){let Q=l.a0+.012+Oe*me;for(let Ie of[-1,1]){let _e=h(Q-.001,Q+.001,0,1,.02,.022,ge,{cast:!1,moving:!0});ke.push({mesh:_e,u:Q,side:Ie})}}let Ce=(.008+.033)/2,Le=l.a1-.03,Xe=l.a0+.03;h(Le-.001,Le+.001,l.sill+.3,l.head-.03,.001,.003,ge,{cast:!1}),h(Le-.005,Le+.005,l.sill+.27,l.sill+.3,-.003,.007,i.materials.get("plasticWhite"),{cast:!1,r:.004}),h(Xe-.003,Xe+.003,l.head-.03-.7,l.head-.03,.001,.007,i.materials.get("plasticWhite"),{cast:!1,r:.0025});let Ge=re(i.state.get(k)??l.blind.raised),tt=()=>{let me=q(Ge),Q=Hl+(N-me)*Vl;te.scale.y=Q,te.position.y=fe(Ge)+Q/2;let Ie=1-Mp(Ge,R,dM);o.rotation.y=G?0:Math.PI/2,o.rotation.x=wn.degToRad(fM(ve,e.BLIND.closedTiltDeg,Ie))*ye;for(let T=0;T<me;T++)o.position.set((X+oe)/2,Y-T*Gl,(le+ee)/2),o.updateMatrix(),B.setMatrixAt(T,o.matrix);B.count=me,B.visible=me>0;let _e=l.head-.03,Re=te.position.y+Q/2,F=qh/2*Math.cos(o.rotation.x);for(let T of ke){let[K,pe,,,U,$]=u(T.u,T.u,0,1,Ce+T.side*F,Ce+T.side*F);T.mesh.visible=me>0&&_e>Re,T.mesh.scale.y=Math.max(.001,_e-Re),T.mesh.position.set((K+pe)/2,(_e+Re)/2,(U+$)/2)}B.instanceMatrix.needsUpdate=!0,B.boundingSphere=null,B.boundingBox=null};tt(),i.state.set(V,Ge);let ct=e.BLIND.stops,ft=()=>{let me=i.state.get(k)??l.blind.raised,Q=0;for(let Ie=1;Ie<ct.length;Ie++)Math.abs(ct[Ie]-me)<Math.abs(ct[Q]-me)&&(Q=Ie);return Q},Z=me=>{let Q=ft();return Q>=ct.length-1?Q-1:Q<=0?Q+1:me&&me.y<fe(Ge)?Q-1:Q+1},ht=h(l.a0,l.a1,l.sill,l.head,-.004,.045,r,{cast:!1,recv:!1,moving:!0});ht.name=`${l.name} \uBE14\uB77C\uC778\uB4DC \uB204\uB974\uB294 \uC790\uB9AC`,ht.userData.noAO=!0,i.interact.add(ht,{id:`blind.${l.id}`,label:({point:me}={})=>Z(me)>ft()?"\uBE14\uB77C\uC778\uB4DC \uC62C\uB9AC\uAE30":"\uBE14\uB77C\uC778\uB4DC \uB0B4\uB9AC\uAE30",onUse:({point:me}={})=>i.state.set(k,ct[Z(me)])});let De=0;a.push(me=>{let Q=re(i.state.get(k)??l.blind.raised);if(Ge===Q)return;let Ie=me/e.BLIND.seconds;Ge=Ge<Q?Math.min(Q,Ge+Ie):Math.max(Q,Ge-Ie),tt(),i.state.set(V,Ge),Ge===Q?i.invalidate("all"):De++%3===0&&i.invalidate("shadows")})}return{object3d:n,update:l=>a.forEach(c=>c(l))}}var Zh={};an(Zh,{create:()=>xM});var Sp=.85,gM=i=>i*i*(3-2*i);function xM(i){let e=i.layout,t=Bl(e),n=new Qe;n.name="\uBB38";let s=[];for(let r of e.DOORS){let o=t[r.wall],a=r.kind==="entrance",l=a?e.ENTRANCE_DOOR_SPEC:e.DOOR_SPEC,c=l.jamb,u=l.leafThickness,h=o.along==="x"?o.z1-o.z0:o.x1-o.x0,f=kl(o,[-r.swing[0],0,-r.swing[2]]),d=i.materials.get("doorFrame"),m=i.materials.get("doorLeaf"),M=d;a&&(m=i.materials.clone("doorLeaf"),m.color.set(14473422),m.roughness=.42,M=i.materials.clone("doorFrame"),M.color.set(9409173),M.roughness=.45);let p=(G,B,X,oe,le,ee,ve,ye)=>Fe(n,...f(G,B,X,oe,le,ee),ve,{name:`${r.name} \uD2C0`,...ye});if(p(r.a0,r.a0+c,0,r.head,-.012,h+(a?0:.012),M),p(r.a1-c,r.a1,0,r.head,-.012,h+(a?0:.012),M),p(r.a0,r.a1,r.head-c,r.head,-.012,h+(a?0:.012),M),a&&p(r.a0,r.a1,0,l.threshold,-.012,h,M),l.casing){let G=o.faces??[],B=Math.max(...G.map(ye=>ye.a0)),X=Math.min(...G.map(ye=>ye.a1)),oe=Math.min(l.casing,r.a0-B-.005),le=Math.min(l.casing,X-r.a1-.005),ee=l.casingThickness,ve=r.head+l.casing;for(let[ye,ge]of[[-ee,0],[h,h+ee]])oe>.01&&p(r.a0-oe,r.a0,0,ve,ye,ge,d,{name:`${r.name} \uBB38\uC120`}),le>.01&&p(r.a1,r.a1+le,0,ve,ye,ge,d,{name:`${r.name} \uBB38\uC120`}),p(r.a0-Math.max(oe,0),r.a1+Math.max(le,0),r.head,ve,ye,ge,d,{name:`${r.name} \uBB38\uC120`})}let g=r.hingeAt==="a0"?r.a0+c:r.a1-c,y=r.hingeAt==="a0"?1:-1,v=r.a1-r.a0-2*c,[_,S,,,w,x]=f(g,g,0,0,0,0),b=new Qe;b.name=r.name,b.position.set((_+S)/2,0,(w+x)/2),n.add(b);for(let G of l.hingeHeights??[])ln(n,l.hingeRadius,l.hingeRadius,.1,i.materials.get("latch"),b.position.x,G,b.position.z,{cast:!1,segments:16,name:`${r.name} \uACBD\uCCA9`});let A=o.along==="x",E=r.swing[0],C=r.swing[2],I=Math.min(0,y*v),D=Math.max(0,y*v),L=A?Fe(b,I,D,a?.02:l.floorGap,r.head-c-.003,Math.min(0,-C*u),Math.max(0,-C*u),m,{moving:!0,name:`${r.name} \uBB38\uC9DD`}):Fe(b,Math.min(0,-E*u),Math.max(0,-E*u),l.floorGap??.02,r.head-c-.003,I,D,m,{moving:!0,name:`${r.name} \uBB38\uC9DD`}),k=i.materials.get("metalHandle"),V=i.materials.get("plasticDark"),z=(G,B,X,oe,le,ee,ve,ye={})=>{let ge=Math.min(y*G,y*B),Oe=Math.max(y*G,y*B);for(let ke of a?[1]:[1,-1]){let Ce=A?C:E,Le=ke>0?Ce*le:-Ce*u-Ce*le,Xe=ke>0?Ce*ee:-Ce*u-Ce*ee;A?Fe(b,ge,Oe,X,oe,Math.min(Le,Xe),Math.max(Le,Xe),ve,{moving:!0,cast:!1,...ye}):Fe(b,Math.min(Le,Xe),Math.max(Le,Xe),X,oe,ge,Oe,ve,{moving:!0,cast:!1,...ye})}},Y=l.handleHeight;if(z(v-.2,v-.06,Y-.012,Y+.008,.04,.058,k),z(v-.085,v-.06,Y-.014,Y+.01,0,.045,k),a){z(v-.135,v-.06,l.lockHeight-.08,l.lockHeight+.14,0,.042,V,{r:.01}),z(.04,.3,r.head-c-.1,r.head-c-.04,0,.06,k),z(.28,.6,r.head-c-.047,r.head-c-.032,.03,.045,k);let G=A?C:E;for(let[B,X,oe,le]of[[.0175,0,.008,i.materials.get("latch")],[.0075,.008,.011,V]]){let ee=new je(new oi(B,B,oe-X,24),le),ve=G*(X+oe)/2,ye=y*v/2;A?(ee.position.set(ye,l.peepholeHeight,ve),ee.rotation.x=Math.PI/2):(ee.position.set(ve,l.peepholeHeight,ye),ee.rotation.z=Math.PI/2),b.add(ee)}z(v-.14,v-.05,l.latchHeight-.02,l.latchHeight+.02,0,.03,k),z(v-.122,v-.088,l.lockHeight-.065,l.lockHeight-.031,.042,.058,k),z(v-.146,v-.064,l.lockHeight+.028,l.lockHeight+.031,.042,.0435,k),z(v-.118,v-.092,l.lockHeight+.062,l.lockHeight+.074,.042,.046,k),z(v-.105,v-.04,Y-.04,Y+.036,0,.006,k),z(.01,v-.01,.02,.035,0,.004,V)}let R=Math.sign(A?-C*y:E*y),N=(r.openDeg??90)*Math.PI/180,W=i.state.get(`door.${r.id}.open`)?1:0,re=0,fe=!1,q=0,te=(G=!0)=>{let B=R*N*gM(W)+(re>0?Math.sin(re*40)*.012*re:0);b.rotation.y=B;let X=Math.cos(b.rotation.y),oe=Math.sin(b.rotation.y),le=A?y*v:0,ee=A?0:y*v;if(!G){i.collision.setDynamic(r.id,null);return}i.collision.setDynamic(r.id,{type:"segment",x0:b.position.x,z0:b.position.z,x1:b.position.x+le*X+ee*oe,z1:b.position.z-le*oe+ee*X,thickness:u})};te(),i.state.set(`door.${r.id}.t`,W),i.interact.add(b,{id:`door.${r.id}`,label:()=>i.state.get(`door.${r.id}.locked`)?"\uC7A0\uAE34 \uBB38":i.state.get(`door.${r.id}.open`)?"\uBB38 \uB2EB\uAE30":"\uBB38 \uC5F4\uAE30",onUse:()=>{if(i.state.get(`door.${r.id}.locked`)){re=1,i.hud.toast("\uBB38\uC774 \uC7A0\uACA8 \uC788\uC5B4\uC694");return}i.state.set(`door.${r.id}.open`,!i.state.get(`door.${r.id}.open`))}}),s.push(G=>{let B=i.state.get(`door.${r.id}.open`)&&!i.state.get(`door.${r.id}.locked`)?1:0;if(!(W!==B||re>0))return;W<B?W=Math.min(B,W+G/Sp):W>B&&(W=Math.max(B,W-G/Sp)),re>0&&(re=Math.max(0,re-G/.4)),te(W===B),i.state.set(`door.${r.id}.t`,W),W===B&&re===0?(i.invalidate(fe?"all":"shadows"),fe=!1):W!==B&&(fe=!0,q++%3===0&&i.invalidate("shadows"))})}return{object3d:n,update:r=>s.forEach(o=>o(r))}}var Kh={};an(Kh,{create:()=>MM});var vM=1.15,yM=.015,_M=.93;function MM(i){let e=i.layout,t=e.CEILING_H,n=new Qe;n.name="\uB4F1\uACFC \uC2A4\uC704\uCE58";for(let s of e.LIGHTS.filter(r=>r.kind==="ceiling")){let r=s.size/2,o=i.materials.clone("ledDiffuser"),a=o.color.clone(),l=i.materials.get("lampFrame"),c=yM,u=t-.04;Fe(n,s.x-r,s.x+r,u,t-.001,s.z-r,s.z-r+c,l,{cast:!1}),Fe(n,s.x-r,s.x+r,u,t-.001,s.z+r-c,s.z+r,l,{cast:!1}),Fe(n,s.x-r,s.x-r+c,u,t-.001,s.z-r+c,s.z+r-c,l,{cast:!1}),Fe(n,s.x+r-c,s.x+r,u,t-.001,s.z-r+c,s.z+r-c,l,{cast:!1}),Fe(n,s.x-r+c,s.x+r-c,t-.032,t-.002,s.z-r+c,s.z+r-c,o,{cast:!1,name:s.name});let h=f=>{o.emissiveIntensity=f?vM:0,o.color.copy(a),f||o.color.multiplyScalar(_M)};h(i.state.get(`light.${s.id}.on`)),i.state.on(`light.${s.id}.on`,h)}for(let s of e.SWITCHES){let r=new Qe;r.name="\uC2A4\uC704\uCE58",r.position.set(s.x,s.y,s.z),r.rotation.y=Math.atan2(s.face[0],s.face[2]),n.add(r),Fe(r,-.035,.035,-.06,.06,0,.008,i.materials.get("switchPlate"),{cast:!1,moving:!0,r:.003});let o=Fe(r,-.028,.028,-.037,.037,.006,.014,i.materials.get("plasticWhite"),{cast:!1,moving:!0,r:.002}),a=i.materials.clone("switchLed");Fe(r,-.004,.004,-.05,-.04,.008,.0095,a,{cast:!1,moving:!0});let l=`light.${s.light}.on`,c=u=>{o.rotation.x=u?-.14:.14,a.emissiveIntensity=u?0:.7};c(i.state.get(l)),i.state.on(l,c),i.interact.add(r,{id:s.id,label:()=>i.state.get(l)?"\uBD88 \uB044\uAE30":"\uBD88 \uCF1C\uAE30",onUse:()=>i.state.set(l,!i.state.get(l))})}for(let s of e.OUTLETS){let r=new Qe;r.name="\uCF58\uC13C\uD2B8",r.position.set(s.x,s.y,s.z),r.rotation.y=Math.atan2(s.face[0],s.face[2]),n.add(r),Fe(r,-.035,.035,-.06,.06,0,.008,i.materials.get("switchPlate"),{cast:!1,moving:!0,r:.003});let o=(a,l,c,u,h=0,f=0)=>{let d=ln(r,a,a,l,u,h,f,c,{cast:!1,moving:!0,segments:24});d.rotation.x=Math.PI/2};for(let a of[-.026,.026]){o(.019,.002,.0085,i.materials.get("gasket"),0,a),o(.0165,.002,.0089,i.materials.get("plasticWhite"),0,a);for(let l of[-.0095,.0095])o(.0025,.0012,.0097,i.materials.get("plasticDark"),l,a)}}return{object3d:n}}var jh={};an(jh,{create:()=>SM});function SM(i){let e=i.layout.FURNITURE.desk,t=i.materials.get("furnitureWhite"),n=new Qe;return n.name=e.name,Fe(n,e.x0,e.x1,e.h-.028,e.h,e.z0,e.z1,t,{r:.004}),Fe(n,e.x0+.04,e.x0+.065,0,e.h-.028,e.z0+.04,e.z1-.04,t),Fe(n,e.x1-.065,e.x1-.04,0,e.h-.028,e.z0+.04,e.z1-.04,t),Fe(n,e.x0+.065,e.x1-.065,e.h-.33,e.h-.028,e.z0+.06,e.z0+.078,t),{object3d:n}}var Jh={};an(Jh,{create:()=>bM});function bM(i){let e=i.layout.FURNITURE.chair,t=i.materials.clone("chairFabric");t.color.set(12896204);let n=i.materials.get("plasticDark"),s=new Qe;s.name=e.name,s.position.set(e.x,0,e.z),s.rotation.y=e.yawDeg*Math.PI/180;let r={moving:!0};Fe(s,-.23,.23,e.seatH-.07,e.seatH,-.23,.23,t,{r:.03,...r});let o=new je(wM(),t);o.position.set(0,e.seatH+.13,.225),o.castShadow=o.receiveShadow=!0,s.add(o),Fe(s,-.02,.02,e.seatH-.02,e.seatH+.2,.2,.235,n,r),ln(s,.026,.026,e.seatH-.15,i.materials.get("chrome"),0,(e.seatH-.07+.08)/2+.01,0,r),ln(s,.05,.05,.05,n,0,.0825,0,r),Fe(s,-.1,.1,e.seatH-.11,e.seatH-.07,-.1,.1,n,r);let a=new ls(.03,12,8);for(let h=0;h<5;h++){let f=new Qe;f.rotation.y=h*Math.PI*2/5,s.add(f),Fe(f,-.022,.022,.065,.1,0,.3,n,r);let d=new je(a,n);d.position.set(0,.035,.29),d.castShadow=!0,f.add(d)}let l="furniture:chair",c=0,u=h=>{c-=h,c<=0&&(c=.1,i.invalidate("shadows"))};return i.interact.add(s,{id:"chair",label:()=>i.player?.resting?null:"\uC758\uC790\uC5D0 \uC549\uAE30",onUse:()=>{i.player?.resting||(i.collision.ignore(l,!0),i.player.sit({x:s.position.x,z:s.position.z,eyeY:e.seatH+e.seatedEye,roll:e.rollSpeed,radius:e.radius,onMove(h,f){s.position.x=h,s.position.z=f,u(1/60)},onStand(){i.collision.moveFurniture(l,s.position.x,s.position.z),i.collision.ignore(l,!1)},onYaw(h,f){let d=h-s.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),!(Math.abs(d)<1e-4)&&(s.rotation.y+=d*(1-Math.exp(-f*10)),u(f))},standAt(h){let f=[];for(let d of[0,1,-1,2,-2,3,-3,4]){let m=h+d*Math.PI/4;f.push({x:s.position.x-Math.sin(m)*e.standOff,z:s.position.z-Math.cos(m)*e.standOff})}return f}}))}}),{object3d:s}}function wM(){let s=new zt(.42,.48,.03,20,16,1),r=s.attributes.position,o=s.attributes.uv;for(let a=0;a<r.count;a++){let l=r.getX(a),c=r.getY(a)+.48/2,u=r.getZ(a),h=c/.48;l*=.78+.22*Math.sqrt(h);let f=.42/2*(.78+.22*Math.sqrt(h)),d=Math.abs(l)-(f-.12);d>0&&(c=Math.min(c,.48-.12+Math.sqrt(Math.max(0,.12*.12-d*d)))),u-=.9*l*l+.018*Math.sin(Math.PI*Math.min(1,h*1.6)),r.setXYZ(a,l,c,u),o.setXY(a,l,c)}return s.computeVertexNormals(),s}var Qh={};an(Qh,{create:()=>EM});var TM=95,bp=.7,AM=i=>i*i*(3-2*i);function EM(i){let e=i.layout.FURNITURE.wardrobe,t=i.materials.get("furnitureWhite"),n=i.materials.get("metalHandle"),s=.018,r=.07,o=.02,a=e.x0+o,l=new Qe;l.name=e.name;let c=new Qe;c.name="\uC637\uC7A5 \uBAB8\uD1B5",l.add(c),Fe(c,a,e.x1,r,e.h,e.z0,e.z0+s,t),Fe(c,a,e.x1,r,e.h,e.z1-s,e.z1,t),Fe(c,a,e.x1,e.h-s,e.h,e.z0+s,e.z1-s,t),Fe(c,a,e.x1,r,r+s,e.z0+s,e.z1-s,t),Fe(c,e.x1-.008,e.x1,r+s,e.h-s,e.z0+s,e.z1-s,t),Fe(c,a+.03,e.x1,0,r,e.z0+.01,e.z1-.01,t),Fe(c,a+.01,e.x1-.008,1.74,1.74+s,e.z0+s,e.z1-s,t),ln(c,.012,.012,e.z1-e.z0-2*s,n,(a+e.x1)/2,1.64,(e.z0+e.z1)/2).rotation.x=Math.PI/2;let u=(e.z1-e.z0)/2-.0035,h=["north","south"].map(m=>{let M=m==="north"?1:-1,p=m==="north"?e.z0+.002:e.z1-.002,g=new Qe;g.name=`\uC637\uC7A5 \uBB38 (${m==="north"?"\uBD81\uCABD":"\uB0A8\uCABD"})`,g.position.set(a,0,p),l.add(g);let y={moving:!0};Fe(g,-o,0,r+.01,e.h-.004,Math.min(0,M*u),Math.max(0,M*u),t,{...y,r:.003});let v=i.materials.get("latch");for(let C of[.25,1.85]){ln(g,.0175,.0175,.004,v,.002,C,M*.03,{...y,cast:!1,segments:16}).rotation.z=Math.PI/2;let I=m==="north"?e.z0+s:p-.032,D=m==="north"?p+.032:e.z1-s;Fe(c,a+.004,a+.045,C-.01,C+.01,I,D,v,{cast:!1})}let _=M*(u-.045),S=M*(u-.03);Fe(g,-o-.02,-o,.95,1.2,Math.min(_,S),Math.max(_,S),n,y);let w=`wardrobe.${m}.open`,x=`wardrobe.${m}`,b=i.state.get(w)?1:0,A=0,E=(C=!0)=>{let I=-M*(TM*Math.PI/180)*AM(b);if(g.rotation.y=I,!C||b===0){i.collision.setDynamic(x,null);return}i.collision.setDynamic(x,{type:"segment",x0:a,z0:p,x1:a+M*u*Math.sin(I),z1:p+M*u*Math.cos(I),thickness:o})};return E(),i.interact.add(g,{id:x,label:()=>i.state.get(w)?"\uC637\uC7A5 \uB2EB\uAE30":"\uC637\uC7A5 \uC5F4\uAE30",onUse:()=>i.state.set(w,!i.state.get(w))}),C=>{let I=i.state.get(w)?1:0;if(b===I)return;b=b<I?Math.min(I,b+C/bp):Math.max(I,b-C/bp);let D=b===I;E(D),D?i.invalidate("all"):A++%3===0&&i.invalidate("shadows")}}),f=["wardrobe.north.open","wardrobe.south.open"],d=()=>f.some(m=>i.state.get(m));return i.interact.add(c,{id:"wardrobe.body",reach:i.layout.PLAYER.reach+(e.x1-e.x0),label:()=>d()?"\uC637\uC7A5 \uB2EB\uAE30":"\uC637\uC7A5 \uC5F4\uAE30",onUse:()=>{let m=!d();for(let M of f)i.state.set(M,m)}}),{object3d:l,update:m=>h.forEach(M=>M(m))}}var $h={};an($h,{create:()=>RM});function RM(i){let e=i.layout.FURNITURE.bookshelf,t=i.materials.get("furnitureWhite"),n=.018,s=(e.z0+e.z1)/2,r=new Qe;r.name=e.name;for(let a of[e.z0,s-n/2,e.z1-n])Fe(r,e.x0,e.x1,0,e.h,a,a+n,t);Fe(r,e.x1-.008,e.x1,0,e.h,e.z0,e.z1,t),Fe(r,e.x0+.01,e.x0+.028,0,.06,e.z0+n,e.z1-n,t);let o=(e.h-.06-n)/5;for(let a=0;a<=5;a++){let l=.06+a*o;Fe(r,e.x0+.002,e.x1-.008,l,l+n,e.z0+n,s-n/2,t),Fe(r,e.x0+.002,e.x1-.008,l,l+n,s+n/2,e.z1-n,t)}return{object3d:r}}var eu={};an(eu,{create:()=>CM});function CM(i){let e=i.layout.FURNITURE.bed,t=i.materials.get("furnitureWhite"),n=new Qe;n.name=e.name;let s=e.head==="east",r=h=>s?e.x1-h:e.x0+h,o=(h,f)=>[Math.min(r(h),r(f)),Math.max(r(h),r(f))],a=e.x1-e.x0;Fe(n,...o(.04,a),.1,.27,e.z0+.005,e.z1,t,{r:.006}),Fe(n,...o(.04,a-.05),0,.1,e.z0+.05,e.z1-.05,t,{r:.004}),Fe(n,...o(0,.04),0,.92,e.z0+.005,e.z1,t,{r:.006}),Fe(n,...o(.05,a-.012),.27,.48,e.z0+.015,e.z1-.012,i.materials.get("mattress"),{r:.05}),Fe(n,...o(.62,a+.03),.33,.545,e.z0+.012,e.z1+.035,i.materials.get("bedding"),{r:.04}),Fe(n,...o(.56,.7),.33,.565,e.z0+.012,e.z1+.035,i.materials.get("bedding"),{r:.045});let[l,c]=o(.1,.5),u=new je(PM(c-l,.13,e.z1-e.z0-.32),i.materials.get("pillow"));return u.position.set((l+c)/2,.47,(e.z0+e.z1)/2),u.castShadow=u.receiveShadow=!0,u.userData.static=!0,n.add(u),i.interact.add(n,{id:"bed",label:()=>i.player?.resting?null:"\uCE68\uB300\uC5D0 \uB215\uAE30",onUse:()=>{if(i.player?.resting)return;let h=(e.z0+e.z1)/2,f=e.z1+e.standOff;i.player.lie({x:r(e.headAt),z:h,eyeY:e.lyingEye,head:new O(s?1:-1,0,0),standAt:()=>[r(.7),r(1.2),r(.3),r(1.7)].map(d=>({x:d,z:f})).concat([{x:s?e.x0-e.standOff:e.x1+e.standOff,z:h}]),standYaw:Math.PI})}}),{object3d:n}}function PM(i,e,t){let n=new zt(i,e,t,10,4,14),s=n.attributes.position,r=n.attributes.uv;for(let o=0;o<s.count;o++){let a=s.getX(o),l=s.getY(o),c=s.getZ(o),u=2*a/i,h=2*c/t,f=.35+.65*Math.sqrt(Math.max(0,1-u*u))*Math.sqrt(Math.max(0,1-h*h)),d=l/e*f*e+e*f/2;s.setXYZ(o,a*(1-.05*h*h),d,c*(1-.04*u*u)),r.setXY(o,a+c,d)}return n.computeVertexNormals(),n}var tu={};an(tu,{create:()=>IM});function IM(i){let e=i.layout,t=e.LIGHTS.find(d=>d.id==="desk-lamp");if(!t)return null;let n=i.materials.get("lampBody"),s=i.materials.clone("ledDiffuser"),r=new Qe;r.name=t.name,r.position.set(t.x,e.FURNITURE.desk.h,t.z);let o={moving:!0};ln(r,.075,.08,.016,n,0,.008,0,o),ln(r,.008,.008,.36,n,0,.19,0,o),ln(r,.007,.007,.22,n,-.09,.39,0,o).rotation.z=1.15;let a=ln(r,.03,.075,.1,n,-.2,.39,0,o);a.rotation.z=-.25,ln(a,.06,.06,.006,s,0,-.053,0,{...o,cast:!1});for(let[d,m]of[[0,.345],[-.19,.435]])ln(r,.012,.012,.02,n,d,m,0,o).rotation.x=Math.PI/2;let l=`light.${t.id}.on`,c=d=>{s.emissiveIntensity=d?2.2:0};c(i.state.get(l)),i.state.on(l,c),i.interact.add(r,{id:t.id,label:()=>i.state.get(l)?"\uC2A4\uD0E0\uB4DC \uB044\uAE30":"\uC2A4\uD0E0\uB4DC \uCF1C\uAE30",onUse:()=>i.state.set(l,!i.state.get(l))});let u=new Qe;u.name=t.name,u.add(r);let h=e.FURNITURE.desk,f=e.OUTLETS.find(d=>d.room==="desk");if(f){let d=f.x+f.face[0]*.012,m=h.h+.003,M=f.y-.026,p=[[t.x+.05,m,t.z+.04],[d-.03,m,t.z+.12],[d,m,h.z1-.12],[d,m,h.z1-.01],[d,h.h-.05,h.z1+.03],[d,.2,h.z1+.04],[d,.004,h.z1+.09],[d,.004,f.z-.12],[d,M-.06,f.z-.01],[d,M-.012,f.z]].map(([y,v,_])=>new O(y,v,_)),g=new je(new Gr(new js(p,!1,"centripetal"),140,.002,6),i.materials.get("plasticWhite"));g.name="\uC2A4\uD0E0\uB4DC \uC804\uC120",g.userData.static=!0,u.add(g),Fe(u,Math.min(d,f.x)-.004,Math.max(d,f.x),M-.012,M+.012,f.z-.012,f.z+.012,i.materials.get("plasticWhite"),{cast:!1,r:.003})}return{object3d:u}}var nu={};an(nu,{create:()=>LM});var yo=class i extends je{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Te(t.color):new Te(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Rn,h=new O,f=new O,d=new O,m=new et,M=new O(0,0,-1),p=new xt,g=new O,y=new O,v=new xt,_=new et,S=new bt(r,o,{samples:c,type:vt}),w=new gt({name:l.name!==void 0?l.name:"unspecified",uniforms:Gt.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=S.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=_,this.material=w,this.onBeforeRender=function(x,b,A){let E=this.getReflectionCamera(A);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(A.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),m.extractRotation(A.matrixWorld),M.set(0,0,-1),M.applyMatrix4(m),M.add(d),y.subVectors(f,M),y.reflect(h).negate(),y.add(f),E.position.copy(g),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(h),E.lookAt(y),E.far=A.far,E.updateMatrixWorld(),E.projectionMatrix.copy(A.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(E.projectionMatrix),_.multiply(E.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(E.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=E.projectionMatrix;E.isOrthographicCamera?(v.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],v.z=-A.far,v.w=1):(v.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14]),p.multiplyScalar(2/p.dot(v)),I.elements[2]=p.x,I.elements[6]=p.y,E.isOrthographicCamera?(I.elements[10]=p.z-a,I.elements[14]=p.w-1):(I.elements[10]=p.z+1-a,I.elements[14]=p.w),n.visible=!1;let D=x.getRenderTarget(),L=x.xr.enabled,k=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(S),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,E),x.xr.enabled=L,x.shadowMap.autoUpdate=k,x.setRenderTarget(D);let V=A.viewport;V!==void 0&&x.state.viewport(V),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};yo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function LM(i){let e=i.layout,t=e.MIRROR;if(!t)return null;let n=e.WALLS.find(x=>x.id===t.wall),s=e.ROOMS[t.room],r=new Qe;r.name=t.name;let o=t.facing[0],a=o>0?n.x1:n.x0,l=Math.min(a,a+o*t.depth),c=Math.max(a,a+o*t.depth),u=i.materials.get("mirrorFrame"),h={r:.004,name:"\uAC70\uC6B8 \uD2C0"};Fe(r,l,c,t.bottom+.001,t.top-.001,t.a0+.001,t.a1-.001,u,{name:"\uAC70\uC6B8 \uD2C0"});let f=Math.min(a,a+o*(t.depth+.007)),d=Math.max(a,a+o*(t.depth+.007));Fe(r,f,d,t.bottom,t.bottom+t.frame,t.a0,t.a1,u,h),Fe(r,f,d,t.top-t.frame,t.top,t.a0,t.a1,u,h),Fe(r,f,d,t.bottom+t.frame,t.top-t.frame,t.a0,t.a0+t.frame,u,h),Fe(r,f,d,t.bottom+t.frame,t.top-t.frame,t.a1-t.frame,t.a1,u,h);let m=i.quality.tier,M=m==="high"?1:m==="mid"?.75:.5,p=t.a1-t.a0-2*t.frame,g=t.top-t.bottom-2*t.frame,y=new yo(new _n(p,g),{textureWidth:Math.round(720*M),textureHeight:Math.round(720*M*g/p),color:new Te().setRGB(.45,.465,.46),clipBias:.002,multisample:0});y.name="\uAC70\uC6B8 \uC720\uB9AC",y.rotation.y=o*Math.PI/2,y.position.set(a+o*(t.depth+.001),(t.bottom+t.top)/2,(t.a0+t.a1)/2),y.userData.noAO=!0,y.userData.skipGI=!0,r.add(y);let v=y.getReflectionCamera(i.camera);v.layers.enable(e.CHARACTER.layer),v.layers.enable(e.CHARACTER.headLayer);let _=e.DOORS.filter(x=>!e.WALLS.find(b=>b.id===x.wall).exterior),S=()=>{let x=i.camera.position;return x.x>=s.x0-.2&&x.x<=s.x1+.2&&x.z>=s.z0-.2&&x.z<=s.z1+.2?!0:_.some(b=>(i.state.get(`door.${b.id}.t`)??1)>.02)},w=y.onBeforeRender;return y.onBeforeRender=function(x,b,A){i.metering||b.overrideMaterial||A!==i.camera||!S()||w.call(this,x,b,A)},{object3d:r}}var fu={};an(fu,{create:()=>kM});function DM(i,e,t,n,s){let r=(i-n[0])/s[0],o=(e-n[1])/s[1],a=(t-n[2])/s[2],l=Math.sqrt(r*r+o*o+a*a),c=r/s[0],u=o/s[1],h=a/s[2],f=Math.sqrt(c*c+u*u+h*h);return f<1e-9?-Math.min(s[0],s[1],s[2]):l*(l-1)/f}function NM(i,e,t,n,s,r,o){let a=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],u=a*a+l*l+c*c,h=r-o,f=u-h*h,d=1/u,m=i-n[0],M=e-n[1],p=t-n[2],g=m*a+M*l+p*c,y=g-u,v=m*u-a*g,_=M*u-l*g,S=p*u-c*g,w=v*v+_*_+S*S,x=g*g*u,b=y*y*u,A=Math.sign(h)*h*h*w;return Math.sign(y)*f*b>A?Math.sqrt(w+b)*d-o:Math.sign(g)*f*x<A?Math.sqrt(w+x)*d-r:(Math.sqrt(w*f*d)+g*h)*d-r}function wp(i,e,t){if(t<=1e-6)return Math.min(i,e);let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25}var iu=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Tp=1;function Bt(i,e,t,n){let s=Math.max(e[0],e[1],e[2])*.1+n+.03;return{f:(r,o,a)=>DM(r,o,a,i,e),box:[i[0]-e[0]-s,i[1]-e[1]-s,i[2]-e[2]-s,i[0]+e[0]+s,i[1]+e[1]+s,i[2]+e[2]+s],k:n,bone:t}}function pi(i,e,t,n,s,r){let o=Math.max(t,n)+r+.03;return{f:(a,l,c)=>NM(a,l,c,i,e,t,n),box:[Math.min(i[0],e[0])-o,Math.min(i[1],e[1])-o,Math.min(i[2],e[2])-o,Math.max(i[0],e[0])+o,Math.max(i[1],e[1])+o,Math.max(i[2],e[2])+o],k:r,bone:s}}var Ap=(i,e,t,n)=>e>i.box[0]&&t>i.box[1]&&n>i.box[2]&&e<i.box[3]&&t<i.box[4]&&n<i.box[5];function Wl(i,e,t,n){let s=Tp;for(let r of i)Ap(r,e,t,n)&&(s=wp(s,r.f(e,t,n),r.k));return s}function su(i,e,t,n){let s=Math.ceil((t[0]-e[0])/n)+1,r=Math.ceil((t[1]-e[1])/n)+1,o=Math.ceil((t[2]-e[2])/n)+1,a=[s,r,o],l=new Float32Array(s*r*o);for(let v=0,_=0;v<o;v++)for(let S=0;S<r;S++)for(let w=0;w<s;w++,_++)l[_]=i(e[0]+w*n,e[1]+S*n,e[2]+v*n);let c=(v,_,S)=>l[v+s*(_+r*S)],u=s-1,h=r-1,f=new Int32Array(u*h*(o-1)).fill(-1),d=[],m=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],M=new Float32Array(8);for(let v=0;v<o-1;v++)for(let _=0;_<r-1;_++)for(let S=0;S<s-1;S++){let w=0;for(let C=0;C<8;C++)M[C]=c(S+(C&1),_+(C>>1&1),v+(C>>2&1)),M[C]<0&&w++;if(w===0||w===8)continue;let x=0,b=0,A=0,E=0;for(let[C,I]of m){let D=M[C],L=M[I];if(D<0==L<0)continue;let k=D/(D-L);x+=(C&1)+((I&1)-(C&1))*k,b+=(C>>1&1)+((I>>1&1)-(C>>1&1))*k,A+=(C>>2&1)+((I>>2&1)-(C>>2&1))*k,E++}f[S+u*(_+h*v)]=d.length/3,d.push(e[0]+(S+x/E)*n,e[1]+(_+b/E)*n,e[2]+(v+A/E)*n)}let p=[],g=v=>f[v[0]+u*(v[1]+h*v[2])],y=[0,0,0];for(let v=0;v<3;v++){let _=(v+1)%3,S=(v+2)%3;for(let w=0;w<o;w++)for(let x=0;x<r;x++)for(let b=0;b<s;b++){if(y[0]=b,y[1]=x,y[2]=w,y[v]>=a[v]-1||y[_]<1||y[S]<1||y[_]>a[_]-2||y[S]>a[S]-2)continue;let A=c(b,x,w),E=[b,x,w];E[v]++;let C=c(E[0],E[1],E[2]);if(A<0==C<0)continue;let I=[...y];I[_]--,I[S]--;let D=[...y];D[S]--;let L=[...y];L[_]--;let k=g(I),V=g(D),z=g(y),Y=g(L);k<0||V<0||z<0||Y<0||(A<0?p.push(k,V,z,k,z,Y):p.push(k,z,V,k,Y,z))}}return{pos:d,tris:p}}function ru(i,e,t){let n=new Float32Array(e.length),s=[[1,-1,-1],[-1,-1,1],[-1,1,-1],[1,1,1]];for(let r=0;r<e.length;r+=3){let o=0,a=0,l=0;for(let[u,h,f]of s){let d=i(e[r]+u*t,e[r+1]+h*t,e[r+2]+f*t);o+=u*d,a+=h*d,l+=f*d}let c=Math.hypot(o,a,l)||1;n[r]=o/c,n[r+1]=a/c,n[r+2]=l/c}return n}function Ep({look:i,k:e,at:t,index:n,parent:s}){let r=i.build,o=r.limbs,a=(R,N,W)=>[R*e,N*e,W*e],l=R=>{let N=t(R);return[N.x,N.y,N.z]},c=(R,N)=>[R[0]+N[0],R[1]+N[1],R[2]+N[2]],u=(R,N,W)=>[R[0]+(N[0]-R[0])*W,R[1]+(N[1]-R[1])*W,R[2]+(N[2]-R[2])*W],h=R=>R*e,f=[Bt(a(0,.905,.024),[h(.142*r.hips),h(.105),h(.084)],"hips",h(.05)),Bt(a(0,1.06,.014),[h(.133*r.waist),h(.13),h(.072*r.waist)],"spine",h(.07)),Bt(a(0,1.245,.016),[h(.142*r.chest),h(.165),h(.09*r.chest)],"chest",h(.06)),pi(a(0,1.42,.016),a(0,1.565,.01),h(.057),h(.048),"neck",h(.05)),Bt(a(0,1.315,-.004),[h(.13*r.chest),h(.075),h(.062)],"chest",h(.05))];for(let R of[1,-1])f.push(Bt(a(R*.064*r.hips,.872,.048),[h(.076*r.hips),h(.092),h(.07)],"hips",h(.05)),pi(a(R*.035,1.47,.022),a(R*.158*r.shoulders,1.418,.014),h(.036),h(.04),R>0?"clavicleR":"clavicleL",h(.05)));let d=(R,N)=>{let W=l(`upperArm${R}`),re=l(`foreArm${R}`),fe=l(`hand${R}`),q=`upperArm${R}`,te=`foreArm${R}`;return[Bt(c(W,a(N*.012,-.03,.004)),[h(.05*o),h(.075),h(.054*o)],q,h(.03)),pi(c(W,a(0,-.015,0)),re,h(.045*o),h(.034*o),q,h(.02)),Bt(c(u(W,re,.52),a(0,0,-.012)),[h(.036*o),h(.08),h(.034*o)],q,h(.03)),Bt(c(u(W,re,.45),a(0,0,.016)),[h(.036*o),h(.085),h(.034*o)],q,h(.03)),Bt(c(re,a(0,0,.006)),[h(.033*o),h(.036),h(.034*o)],te,h(.02)),pi(re,fe,h(.035*o),h(.023*o),te,h(.02)),Bt(c(u(re,fe,.25),a(0,0,-.002)),[h(.039*o),h(.07),h(.034*o)],te,h(.03))]},m=(R,N)=>{let W=l(`thigh${R}`),re=l(`shin${R}`),fe=l(`foot${R}`),q=`thigh${R}`,te=`shin${R}`,G=`foot${R}`,B=fe[0];return[pi(c(W,a(0,0,.006)),c(re,a(0,.03,0)),h(.08*o),h(.055*o),q,h(.03)),Bt(c(u(W,re,.8),a(-N*.02,0,-.012)),[h(.04*o),h(.075),h(.042*o)],q,h(.04)),Bt(c(u(W,re,.45),a(N*.006,0,-.022)),[h(.068*o),h(.16),h(.058*o)],q,h(.04)),Bt(c(u(W,re,.38),a(-N*.004,0,.03)),[h(.064*o),h(.15),h(.054*o)],q,h(.04)),Bt(c(re,a(0,.004,-.012)),[h(.04*o),h(.056),h(.044*o)],te,h(.035)),pi(re,c(fe,a(0,.01,0)),h(.048*o),h(.03*o),te,h(.03)),Bt(c(u(re,fe,.28),a(0,0,.026)),[h(.048*o),h(.1),h(.046*o)],te,h(.03)),Bt(c(fe,a(0,-.004,.004)),[h(.032*o),h(.032),h(.034)],G,h(.02)),Bt([B,h(.036),fe[2]+h(.032)],[h(.032),h(.038),h(.034)],G,h(.025)),Bt([B+N*h(.002),h(.03),fe[2]-h(.045)],[h(.042),h(.032),h(.1)],G,h(.03)),Bt([B+N*h(.004),h(.019),fe[2]-h(.148)],[h(.044),h(.02),h(.048)],G,h(.02))]},M=[{prims:d("R",1),kind:"arm"},{prims:d("L",-1),kind:"arm"},{prims:m("R",1),kind:"leg"},{prims:m("L",-1),kind:"leg"}],p=[...f,...M.flatMap(R=>R.prims)],g=R=>h(.05)*iu(1.28*e,1.36*e,R),y=R=>h(.05)*iu(.72*e,.84*e,R),v=(R,N,W)=>{let re=Wl(f,R,N,W);for(let fe of M){let q=Wl(fe.prims,R,N,W);q>=Tp||(re=wp(re,q,fe.kind==="arm"?g(N):y(N)))}return Math.max(re,-N)},_=.0095*e,S=[1/0,-.02*e,1/0],w=[-1/0,1.66*e,-1/0];for(let R of p)for(let N of[0,2])S[N]=Math.min(S[N],R.box[N]),w[N]=Math.max(w[N],R.box[N+3]);let x=su(v,S,w,_),b={pos:x.pos,nrm:Array.from(ru(v,x.pos,_*.5)),idx:x.tris,si:[],sw:[]},A=(R,N)=>{let W=[R],re=R;for(let fe=0;fe<N&&s(re);fe++)re=s(re),W.push(re);return W},E=(R,N)=>N===R||A(N,2).includes(R)||A(R,2).includes(N),C=.016*e,I=(R,N,W,re)=>{let fe=null,q=1/0,te=[];for(let oe of R){if(!Ap(oe,N,W,re))continue;let le=oe.f(N,W,re);te.push([oe,le]),le<q&&(q=le,fe=oe)}let G={};for(let[oe,le]of te){if(!E(fe.bone,oe.bone))continue;let ee=Math.exp(-(le-q)/C);ee<.001||(G[oe.bone]=(G[oe.bone]||0)+ee)}let B=Object.entries(G).sort((oe,le)=>le[1]-oe[1]).slice(0,4),X=B.reduce((oe,[,le])=>oe+le,0);return B.map(([oe,le])=>[n[oe],le/X])},D=(R,N)=>{for(let W=0;W<4;W++)R.si.push(N[W]?N[W][0]:0),R.sw.push(N[W]?N[W][1]:0)};for(let R=0;R<b.pos.length;R+=3)D(b,I(p,b.pos[R],b.pos[R+1],b.pos[R+2]));for(let[R,N]of[["R",1],["L",-1]]){let W=t(`foreArm${R}`),re=t(`hand${R}`),fe=new O().subVectors(re,W).normalize(),q=new O(fe.y*N,-fe.x*N,0).normalize(),te=Ce=>re.clone().addScaledVector(fe,Ce*e),G=Ce=>[Ce.x,Ce.y,Ce.z],B=[pi(G(te(-.04)),G(te(.015)),h(.024*o),h(.022*o),`hand${R}`,h(.012)),Bt(G(te(.052)),[h(.0165*o),h(.046),h(.041*o)],`hand${R}`,h(.014))],X=new O().crossVectors(fe,q).normalize(),oe=(Ce,Le,Xe,Ge,tt,ct)=>{let ft=Ce.clone(),Z=Le.clone().normalize(),ht=[1,.94,.86,.78];Xe.forEach((De,me)=>{Z.applyAxisAngle(ct,tt[me]);let Q=ft.clone().addScaledVector(Z,De*e*(i.proportions?.fingers||1));B.push(pi(G(ft),G(Q),Ge*o*ht[me]*e,Ge*o*ht[me+1]*e,`hand${R}`,h(.006))),ft=Q})};for(let[Ce,Le,Xe,Ge]of[[-.026,[.044,.025,.019],.0088,1],[-.0088,[.047,.028,.02],.0092,1.08],[.0088,[.044,.026,.019],.0087,1.15],[.026,[.035,.021,.017],.0077,1.25]]){let tt=te(.078).add(new O(0,0,Ce*e*o)).addScaledVector(q,.002*e);oe(tt,fe.clone().add(new O(0,0,Ce*1.2)),Le,Xe,[.14*Ge,.34*Ge,.24*Ge],X)}{let Ce=te(.018).add(new O(0,0,-.022*e)).addScaledVector(q,.006*e),Le=fe.clone().multiplyScalar(.85).add(new O(0,0,-.38)).addScaledVector(q,.12);oe(Ce,Le,[.034,.028,.023],.0118,[.04,.12,.1],new O().crossVectors(Le,q).normalize())}let le=(Ce,Le,Xe)=>Wl(B,Ce,Le,Xe),ee=[1/0,1/0,1/0],ve=[-1/0,-1/0,-1/0];for(let Ce of B)for(let Le=0;Le<3;Le++)ee[Le]=Math.min(ee[Le],Ce.box[Le]),ve[Le]=Math.max(ve[Le],Ce.box[Le+3]);let ye=.0034*e,ge=su(le,ee,ve,ye),Oe=ru(le,ge.pos,ye*.5),ke=b.pos.length/3;for(let Ce=0;Ce<ge.pos.length;Ce+=3){b.pos.push(ge.pos[Ce],ge.pos[Ce+1],ge.pos[Ce+2]),b.nrm.push(Oe[Ce],Oe[Ce+1],Oe[Ce+2]);let Le=(ge.pos[Ce]-re.x)*fe.x+(ge.pos[Ce+1]-re.y)*fe.y+(ge.pos[Ce+2]-re.z)*fe.z,Xe=iu(-.02*e,.015*e,Le);D(b,Xe>.999?[[n[`hand${R}`],1]]:[[n[`hand${R}`],Xe],[n[`foreArm${R}`],1-Xe]])}for(let Ce of ge.tris)b.idx.push(Ce+ke)}let L=[Bt(a(0,1.642,.018),[h(.075),h(.088),h(.097)],"head",h(.06)),pi(a(0,1.628,-.004),a(0,1.536,-.033),h(.074),h(.032),"head",h(.05)),Bt(a(0,1.562,.014),[h(.058),h(.046),h(.058)],"head",h(.05)),pi(a(0,1.5,.012),a(0,1.6,.004),h(.05),h(.05),"head",h(.04))];if(i.ears!==!1)for(let R of[1,-1])L.push(Bt(a(R*.075,1.618,.014),[h(.011),h(.029),h(.019)],"head",h(.012)));let k=(R,N,W)=>Wl(L,R,N,W),V=.005*e,z=su(k,[-.105*e,1.47*e,-.125*e],[.105*e,1.75*e,.13*e],V),Y={pos:z.pos,nrm:Array.from(ru(k,z.pos,V*.5)),idx:z.tris};return{body:b,head:Y}}function ou(i,e,t){let n=new Ct;n.setAttribute("position",new ot(i.pos,3)),n.setAttribute("normal",new ot(i.nrm,3));let s=i.pos.length/3,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=e.r,r[o*3+1]=e.g,r[o*3+2]=e.b;return n.setAttribute("color",new ot(r,3)),t&&(n.setAttribute("skinIndex",new Pi(i.si,4)),n.setAttribute("skinWeight",new ot(i.sw,4))),n.setIndex(s>65535?new as(i.idx,1):i.idx),n}var hr={model:"tube",height:1.73,build:{shoulders:1,chest:1,waist:1,hips:1,limbs:1},skin:"#d9b294",top:{color:"#5b6f86",sleeves:"short",style:"tee",shirt:"#f1f0ec",tie:"#101012"},bottom:{color:"#3a3d44"},shoes:"#d8d8d4",soles:"#f4f3ef",hair:{style:"short",color:"#2a221d"},ears:!0,proportions:{arms:1,fingers:1}},UM=16;function OM(i,e,t){let n=.178*e.shoulders,s=.09*e.hips,r=1.405-.3*t.arms,o=r-.243*t.arms,a=[["root",null,[0,0,0]],["hips","root",[0,.95,0]],["spine","hips",[0,1.06,0]],["chest","spine",[0,1.24,0]],["neck","chest",[0,1.46,0]],["head","neck",[0,1.555,.004]]];for(let[l,c]of[[1,"R"],[-1,"L"]])a.push([`clavicle${c}`,"chest",[l*.03,1.42,0]],[`upperArm${c}`,`clavicle${c}`,[l*n,1.405,0]],[`foreArm${c}`,`upperArm${c}`,[l*(n+.03*t.arms),r,.012]],[`hand${c}`,`foreArm${c}`,[l*(n+.05*t.arms),o,.004]],[`thigh${c}`,"hips",[l*s,.9,0]],[`shin${c}`,`thigh${c}`,[l*(s+.005),.49,0]],[`foot${c}`,`shin${c}`,[l*(s+.01),.08,.005]]);return a.map(([l,c,u])=>({name:l,parent:c,p:new O(u[0]*i,u[1]*i,u[2]*i)}))}function au(){return{pos:[],col:[],idx:[],si:[],sw:[]}}function Ni(i,e,t,n=null,s={}){let r=s.sides||UM,o=i.pos.length/3,a=new O,l=new O,c=new O,u=new O;e.forEach((f,d)=>{let m=e[Math.max(0,d-1)].p,M=e[Math.min(e.length-1,d+1)].p;a.subVectors(M,m).normalize(),l.crossVectors(t,a).normalize(),c.crossVectors(a,l).normalize();for(let p=0;p<r;p++){let g=p/r*Math.PI*2,y=f.fold?f.fold(g):1;u.copy(f.p).addScaledVector(l,f.rx*y*Math.cos(g)).addScaledVector(c,f.rz*y*Math.sin(g)-(f.cz||0)),s.warp&&s.warp(u,g),i.pos.push(u.x,u.y,u.z);let v=n?n(f,p,u):f.color,_=y===1?1:Math.min(1.07,Math.max(.74,1+(y-1)*3));i.col.push(v.r*_,v.g*_,v.b*_),Yl(i,f.w)}});let h=FM(i,o,r)?0:1;for(let f=0;f<e.length-1;f++)for(let d=0;d<r;d++){let m=o+f*r+d,M=o+f*r+(d+1)%r,p=m+r,g=M+r;h?i.idx.push(m,p,M,M,p,g):i.idx.push(m,M,p,M,g,p)}for(let[f,d]of[[0,-1],[e.length-1,1]]){let m=e[f],M=i.pos.length/3,p=e[Math.max(0,Math.min(e.length-1,f-d))].p;u.subVectors(m.p,p).normalize().multiplyScalar(Math.min(m.rx,m.rz)*(f===0&&s.startCap!=null?s.startCap:.5)).add(m.p),i.pos.push(u.x,u.y,u.z);let g=m.color;i.col.push(g.r,g.g,g.b),Yl(i,m.w);for(let y=0;y<r;y++){let v=o+f*r+y,_=o+f*r+(y+1)%r;d>0!=!!h?i.idx.push(v,_,M):i.idx.push(_,v,M)}}}function FM(i,e,t){let n=c=>new O(i.pos[c*3],i.pos[c*3+1],i.pos[c*3+2]),s=n(e),r=n(e+1),o=n(e+t),a=new O().subVectors(r,s).cross(new O().subVectors(o,s)),l=new O;for(let c=0;c<t;c++)l.add(n(e+c));return l.divideScalar(t),a.dot(new O().subVectors(s,l))>0}function lu(i,e,t,n=null,s=!0){let r=i.pos.length/3,o=e[0].pts.length;for(let d of e)d.pts.forEach((m,M)=>{i.pos.push(m.x,m.y,m.z);let p=d.cols[M];i.col.push(p.r,p.g,p.b),Yl(i,d.w)});let a=d=>new O(i.pos[d*3],i.pos[d*3+1],i.pos[d*3+2]),l=a(r),c=a(r+1),u=a(r+o),f=new O().subVectors(c,l).cross(new O().subVectors(u,l)).dot(new O().subVectors(l,t))<0;for(let d=0;d<e.length-1;d++)for(let m=0;m<(s?o:o-1);m++){let M=r+d*o+m,p=r+d*o+(m+1)%o,g=M+o,y=p+o;f?i.idx.push(M,g,p,p,g,y):i.idx.push(M,p,g,p,y,g)}if(n){let d=i.pos.length/3;i.pos.push(n.p.x,n.p.y,n.p.z),i.col.push(n.col.r,n.col.g,n.col.b),Yl(i,e[0].w);for(let m=0;m<o;m++){let M=r+m,p=r+(m+1)%o;f?i.idx.push(M,p,d):i.idx.push(p,M,d)}}}function Yl(i,e){let t=(e||[[0,1]]).slice(0,4),n=t.reduce((s,[,r])=>s+r,0)||1;for(let s=0;s<4;s++)i.si.push(t[s]?t[s][0]:0),i.sw.push(t[s]?t[s][1]/n:0)}function cu(i,e){let t=new Ct;return t.setAttribute("position",new ot(i.pos,3)),t.setAttribute("color",new ot(i.col,3)),e&&(t.setAttribute("skinIndex",new Pi(i.si,4)),t.setAttribute("skinWeight",new ot(i.sw,4))),t.setIndex(i.idx),t.computeVertexNormals(),t}var xn=(i,e,t)=>i+(e-i)*t,hu=i=>Math.min(1,Math.max(0,i)),mi=(i,e,t)=>{let n=hu((t-i)/(e-i));return n*n*(3-2*n)},Xl=(i,e)=>Math.exp(-(i*i)/(e*e)),ql=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e));function Rp(i={}){let e={...hr,...i,build:{...hr.build,...i.build||{}},top:{...hr.top,...i.top||{}},bottom:{...hr.bottom,...i.bottom||{}},hair:{...hr.hair,...i.hair||{}},proportions:{...hr.proportions,...i.proportions||{}}},t=e.top.style==="suit",n=e.height/1.73,s=e.build,r=new Te(e.skin),o=new Te(e.top.color),a=new Te(e.bottom.color),l=new Te(e.shoes),c=new Te(e.hair.color),u=new Te(e.top.shirt),h=new Te(e.top.tie),f=e.proportions,d=OM(n,s,f),m={},M=[],p={};for(let G of d){let B=new qs;if(B.name=G.name,p[G.name]=M.length,M.push(B),m[G.name]=B,G.parent){let X=d.find(oe=>oe.name===G.parent);B.position.subVectors(G.p,X.p),m[G.parent].add(B)}else B.position.copy(G.p)}let g=G=>d.find(B=>B.name===G).p,y=(...G)=>G.map(([B,X])=>[p[B],X]),v=(G,B,X)=>new O(G*n,B*n,X*n),_=(G,B,X,oe,le,ee=0)=>({p:G,rx:B*n,rz:X*n,cz:ee*n,w:oe,color:le});if(e.model==="mannequin"){let G=Ce=>d.find(Le=>Le.name===Ce)?.parent||null;m.upperArmR.rotation.z+=.16,m.upperArmL.rotation.z-=.16,M[0].updateMatrixWorld(!0);let oe=Ep({look:e,k:n,at:Ce=>m[Ce].getWorldPosition(new O),index:p,parent:G}),le=new Pn({vertexColors:!0,roughness:.5,metalness:0});le.name="\uB9C8\uB124\uD0B9";let ee=new Xs(ou(oe.body,r,!0),le);ee.name="\uBAB8",ee.frustumCulled=!1,ee.add(M[0]),ee.updateMatrixWorld(!0),ee.bind(new Ys(M)),m.upperArmR.rotation.z-=.16,m.upperArmL.rotation.z+=.16,ee.updateMatrixWorld(!0);let ve=g("head"),ye=ou(oe.head,r,!1);ye.translate(-ve.x,-ve.y,-ve.z);let ge=le.clone();ge.name="\uB9C8\uB124\uD0B9 \uBA38\uB9AC";let Oe=new je(ye,ge);Oe.name="\uBA38\uB9AC",m.head.add(Oe);let ke=new Qe;return ke.name="\uC0AC\uB78C",ke.add(ee),{root:ke,bones:m,meshes:[ee,Oe],look:e,eye:v(0,1.612,-.07).sub(ve),ankle:g("footR").y}}let S=au(),w=new O(0,0,-1),x=[[.795,.02,.02,.012,y(["hips",1]),"hips",!1],[.81,.065,.062,.006,y(["hips",1]),"hips",!1],[.835,.12,.08,.008,y(["hips",1]),"hips",!1],[.87,.16,.095,.014,y(["hips",1]),"hips",!1],[.92,.17,.106,.016,y(["hips",1]),"hips",!1],[.965,.167,.106,.01,y(["hips",.8],["spine",.2]),"hips",!1],[.995,.162,.102,.006,y(["hips",.7],["spine",.3]),"hips",!1],[.997,.169,.108,.006,y(["hips",.7],["spine",.3]),"hips",!0],[1.02,.164,.104,.004,y(["hips",.5],["spine",.5]),"waist",!0],[1.07,.149,.097,0,y(["spine",1]),"waist",!0],[1.13,.152,.1,-.002,y(["spine",1]),"waist",!0],[1.2,.163,.108,-.006,y(["spine",.5],["chest",.5]),"chest",!0],[1.27,.173,.115,-.01,y(["chest",1]),"chest",!0],[1.33,.177,.112,-.008,y(["chest",1]),"shoulders",!0],[1.38,.18,.102,-.002,y(["chest",1]),"shoulders",!0],[1.41,.172,.09,.004,y(["chest",1]),"shoulders",!0],[1.435,.145,.077,.008,y(["chest",1]),"shoulders",!0],[1.455,.108,.068,.008,y(["chest",.7],["neck",.3]),"shoulders",!0],[1.468,.08,.063,.006,y(["chest",.5],["neck",.5]),"shoulders",!0],[1.478,.064,.06,.006,y(["chest",.4],["neck",.6]),"shoulders",!0]].map(([G,B,X,oe,le,ee,ve])=>_(v(0,G,0),B*s[ee],X*(ee==="shoulders"?1:s[ee]),le,ve?o:a,oe)),b=(G,B,X)=>X*(Xl(ql(G,B),.2)+Xl(ql(G,Math.PI-B),.2)),A={.997:G=>1+.03*Math.sin(5*G+.7),1.02:G=>1+.018*Math.sin(5*G+.7),1.07:G=>1+.006*Math.sin(5*G+.7)-b(G,1,.024),1.13:G=>1-b(G,.72,.022),1.2:G=>1-b(G,.42,.016)};t||x.forEach(G=>{let B=A[+(G.p.y/n).toFixed(3)];B&&(G.fold=B)});let E=(G,B)=>{G.y+=.012*n*mi(1.38*n,1.468*n,G.y)*Math.max(0,-Math.sin(B))},C=32;Ni(S,x,w,t?(G,B,X)=>X.y>1.44*n&&Math.sin(B/C*Math.PI*2)>.3?u:G.color:null,{sides:C,warp:E}),Ni(S,[_(v(0,1.44,.004),.066,.063,y(["chest",.6],["neck",.4]),r),_(v(0,1.49,.008),.058,.058,y(["neck",1]),r),_(v(0,1.535,.014),.055,.056,y(["neck",.5],["head",.5]),r),_(v(0,1.57,.018),.05,.05,y(["head",1]),r)],w);let D=(G,B,X)=>{let oe=1;for(;oe<x.length-1&&x[oe].p.y<G;)oe++;let le=x[oe-1],ee=x[oe],ve=hu((G-le.p.y)/(ee.p.y-le.p.y)),ye=xn(le.rx,ee.rx,ve),ge=xn(le.rz,ee.rz,ve),Oe=xn(le.cz,ee.cz,ve),ke=Math.cos(B),Ce=Math.sin(B),Le=ke/ye,Xe=-Ce/ge,Ge=Math.hypot(Le,Xe),tt=new O(ye*ke+X*Le/Ge,G,Oe-ge*Ce+X*Xe/Ge);return E(tt,B),tt};{let G=t?u:o.clone().multiplyScalar(.86),B=le=>(1.462-.022*Math.sin(le)+.01*Math.cos(le)**2)*n,oe=(t?[[-.012,-.002,u],[-.006,.004,u],[.012,.004,u],[.018,-.004,u]]:[[-.012,-.002,o],[-.006,.0035,G],[.002,.0035,G],[.006,-.004,G]]).map(([le,ee,ve])=>{let ye=[],ge=[];for(let Oe=0;Oe<C;Oe++){let ke=Oe/C*Math.PI*2;ye.push(D(B(ke)+le*n,ke,ee*n)),ge.push(ve)}return{pts:ye,cols:ge,w:y(["chest",.7],["neck",.3])}});lu(S,oe,v(0,1.455,0))}if(t){let G=X=>x.reduce((oe,le)=>Math.abs(le.p.y-X)<Math.abs(oe.p.y-X)?le:oe).w,B=(X,oe,le,ee,ve)=>{let ye=[];for(let ge=0;ge<=22;ge++){let Oe=xn(X,oe,ge/22)*n,ke=1;for(;ke<x.length-1&&x[ke].p.y<Oe;)ke++;let Ce=xn(x[ke-1].rx,x[ke].rx,hu((Oe-x[ke-1].p.y)/(x[ke].p.y-x[ke-1].p.y))),Le=Math.min(1.2,le(Oe/n)*n/Ce),Xe=[],Ge=[];for(let tt=0;tt<=8;tt++){let ct=Math.PI/2+xn(-Le,Le,tt/8);Xe.push(D(Oe,ct,ee(Oe/n)*n)),Ge.push(ve(Oe/n))}ye.push({pts:Xe,cols:Ge,w:G(Oe)})}lu(S,ye,v(0,1.3,0),null,!1)};B(1.13,1.47,X=>.072*mi(1.13,1.44,X)**.8,()=>.0015,()=>u),B(1.12,1.445,X=>X>1.42?.012:xn(.02,.011,mi(1.2,1.42,X))*mi(1.12,1.17,X),X=>X>1.42?.0075:.004,X=>X>1.42?h.clone().multiplyScalar(1.4):h)}for(let[G,B]of[[1,"R"],[-1,"L"]]){let X=g(`upperArm${B}`),oe=g(`foreArm${B}`),le=g(`hand${B}`),ee=s.limbs,ve=T=>T<=1?X.clone().lerp(oe,Math.max(0,T)):oe.clone().lerp(le,T-1),ye=[[-.04,.042,.047,y([`upperArm${B}`,.6],[`clavicle${B}`,.4])],[.08,.05,.051,y([`upperArm${B}`,.9],[`clavicle${B}`,.1])],[.17,.052,.052,y([`upperArm${B}`,1])],[.3,.05,.05,y([`upperArm${B}`,1])],[.55,.046,.047,y([`upperArm${B}`,1])],[.8,.041,.042,y([`upperArm${B}`,1])],[.95,.038,.039,y([`upperArm${B}`,.7],[`foreArm${B}`,.3])],[1,.037,.038,y([`upperArm${B}`,.5],[`foreArm${B}`,.5])],[1.12,.041,.04,y([`foreArm${B}`,.8],[`upperArm${B}`,.2])],[1.3,.042,.038,y([`foreArm${B}`,1])],[1.6,.036,.03,y([`foreArm${B}`,1])],[1.85,.03,.024,y([`foreArm${B}`,1])],[2,.027,.021,y([`foreArm${B}`,.5],[`hand${B}`,.5])]],ge=e.top.sleeves==="long"?1.88:.42,Oe=(T,K)=>{for(let pe=1;pe<ye.length;pe++)if(T<=ye[pe][0]){let U=ye[pe-1],$=ye[pe];return xn(U[K+1],$[K+1],(T-U[0])/($[0]-U[0]))}return ye[ye.length-1][K+1]},ke=T=>ye.reduce((K,pe)=>Math.abs(pe[0]-T)<Math.abs(K[0]-T)?pe:K)[3],Ce=[],Le=!1;for(let[T,K,pe,U]of ye){if(T>ge&&!Le){let se=_(ve(ge),Oe(ge,0)*1.1*ee,Oe(ge,1)*1.1*ee,ke(ge),o);t||(se.fold=xe=>1+.03*Math.sin(4*xe+.5)),Ce.push(se),t&&(Ce.push(_(ve(ge+.006),Oe(ge,0)*.99*ee,Oe(ge,1)*.99*ee,ke(ge),u)),Ce.push(_(ve(ge+.03),Oe(ge,0)*.97*ee,Oe(ge,1)*.97*ee,ke(ge),u)),ge+=.032),Ce.push(_(ve(ge+.008),Oe(ge,0)*.97*ee,Oe(ge,1)*.97*ee,ke(ge),r)),Le=!0}let $=T<0?X.clone().add(v(-G*.012,.004,0)):ve(T),he=T<ge&&T>0?1.03:1,J=_($,K*ee*he,pe*ee*he,U,T<ge?o:r);!t&&T>0&&T<ge&&(J.fold=se=>1+.035*Math.sin(3*se+T*9)*(.5+.5*Math.cos(se))),Ce.push(J)}Ni(S,Ce,w,null,{startCap:.2});let Xe=new O().subVectors(le,oe).normalize(),Ge=new O(-G,0,0),tt=T=>le.clone().addScaledVector(Xe,T*n),ct=y([`hand${B}`,1]);Ni(S,[_(tt(-.01),.027*ee,.02*ee,y([`hand${B}`,.6],[`foreArm${B}`,.4]),r),_(tt(.025),.037*ee,.022*ee,ct,r),_(tt(.06),.042*ee,.021*ee,ct,r),_(tt(.088),.043*ee,.017*ee,ct,r),_(tt(.098).addScaledVector(Ge,.002*n),.039*ee,.013*ee,ct,r)],Ge);let ft=new O().crossVectors(Xe,Ge).normalize(),Z=(T,K,pe,U,$,he)=>{let J=T.clone(),se=K.clone().normalize(),xe=[J.clone()];pe.forEach((de,ce)=>{se.applyAxisAngle(he,$[ce]),J=J.clone().addScaledVector(se,de*n*f.fingers),xe.push(J)});let H=[1.06,1,.92,.8];Ni(S,xe.map((de,ce)=>_(de,U*ee*H[ce],U*ee*H[ce]*.88,ct,r)),Ge)};for(let[T,K,pe,U]of[[-.025,[.042,.025,.019],.0092,1],[-.0085,[.045,.027,.02],.0096,1.08],[.0085,[.042,.025,.019],.009,1.15],[.025,[.033,.02,.017],.0079,1.25]]){let $=tt(.09).add(v(0,0,T*ee)).addScaledVector(Ge,.002*n),he=Xe.clone().add(new O(0,0,T*1.2));Z($,he,K,pe,[.12*U,.3*U,.22*U],ft)}{let T=tt(.022).add(v(0,0,-.022)).addScaledVector(Ge,.007*n),K=Xe.clone().multiplyScalar(.85).add(new O(0,0,-.38)).addScaledVector(Ge,.12),pe=new O().crossVectors(K,Ge).normalize();Z(T,K,[.032,.027,.022],.0122,[.04,.12,.1],pe)}let ht=g(`thigh${B}`).x/n,De=g(`shin${B}`).x/n,me=g(`foot${B}`).x/n,Q=T=>T>.49?xn(De,ht,(T-.49)/.41):xn(me,De,(T-.08)/.41),Ie=[[1,.07,.075,0,y(["hips",.7],[`thigh${B}`,.3])],[.93,.09,.1,-.008,y(["hips",.35],[`thigh${B}`,.65])],[.85,.089,.097,-.006,y([`thigh${B}`,1])],[.74,.079,.082,0,y([`thigh${B}`,1])],[.62,.067,.07,0,y([`thigh${B}`,.9],[`shin${B}`,.1])],[.53,.059,.062,0,y([`thigh${B}`,.65],[`shin${B}`,.35])],[.49,.057,.06,-.002,y([`thigh${B}`,.5],[`shin${B}`,.5])],[.45,.056,.059,.004,y([`thigh${B}`,.3],[`shin${B}`,.7])],[.38,.059,.065,.012,y([`shin${B}`,1])],[.3,.055,.061,.01,y([`shin${B}`,1])],[.2,.047,.049,.004,y([`shin${B}`,1])],[.168,.048,.05,.002,y([`shin${B}`,1])],[.147,.049,.051,0,y([`shin${B}`,.95],[`foot${B}`,.05])],[.13,.047,.049,0,y([`shin${B}`,.85],[`foot${B}`,.15])],[.1,.046,.048,0,y([`shin${B}`,.6],[`foot${B}`,.4])]].map(([T,K,pe,U,$])=>{let he=T>.8?s.hips:1,J=_(v(Q(T),T,0),K*ee*he,pe*ee,$,a,U),se=xe=>Xl(ql(xe,Math.PI*1.5),.7);return T>.44&&T<.54&&(J.fold=xe=>1-.04*se(xe)*(.6+.4*Math.sin(5*xe+T*60))),T>.14&&T<.18&&(J.fold=xe=>1+.06*Math.sin(3*xe+T*90)),J});Ni(S,Ie,w);let _e=me,Re=[[.062,.045,.03,.035],[.045,.052,.046,.05],[0,.05,.053,.05],[-.06,.045,.054,.045],[-.12,.036,.051,.036],[-.175,.029,.045,.029],[-.215,.025,.033,.024],[-.235,.022,.016,.012]].map(([T,K,pe,U])=>_(v(_e,K,T),pe*ee,U,y([`foot${B}`,1]),l)),F=new Te(e.soles);Ni(S,Re,new O(0,1,0),(T,K,pe)=>pe.y<.014*n?F:l)}let L=new Pn({vertexColors:!0,roughness:.82,metalness:0});L.name="\uC0AC\uB78C \uBAB8";let k=cu(S,!0),V=new Xs(k,L);V.name="\uBAB8",V.frustumCulled=!1,V.add(M[0]),V.updateMatrixWorld(!0),V.bind(new Ys(M));let z=g("head"),Y=au(),R=(G,B,X,oe)=>_(v(0,G,0),B,X,null,r,oe),N=[R(1.508,.014,.01,-.07),R(1.515,.026,.018,-.07),R(1.528,.042,.038,-.047),R(1.545,.056,.062,-.022),R(1.565,.066,.083,-.008),R(1.59,.073,.096,-.004),R(1.615,.078,.101,-.002),R(1.65,.08,.103,0),R(1.69,.078,.1,.004),R(1.72,.068,.088,.008),R(1.742,.048,.062,.01),R(1.752,.016,.016,.01)];Ni(Y,N,w);for(let G of e.ears?[1,-1]:[])Ni(Y,[_(v(G*.072,1.6,.012),.004,.012,null,r),_(v(G*.08,1.625,.014),.008,.02,null,r),_(v(G*.079,1.652,.016),.006,.016,null,r)],new O(0,0,-1));let W=cu(Y,!1);W.translate(-z.x,-z.y,-z.z);let re=new Pn({vertexColors:!0,roughness:.7,metalness:0});re.name="\uC5BC\uAD74";let fe=new je(W,re);fe.name="\uBA38\uB9AC",m.head.add(fe);let q=[V,fe];if(e.hair.style!=="none"){let G=au(),B=v(0,1.645,.004),X=De=>{if(De<N[0].p.y||De>N[N.length-1].p.y)return null;let me=1;for(;N[me].p.y<De;)me++;let Q=N[me-1],Ie=N[me],_e=(De-Q.p.y)/(Ie.p.y-Q.p.y);return{rx:xn(Q.rx,Ie.rx,_e),rz:xn(Q.rz,Ie.rz,_e),zc:xn(Q.cz,Ie.cz,_e)}},oe=De=>{let me=X(De.y);if(!me)return!1;let Q=De.x/me.rx,Ie=(De.z-me.zc)/me.rz;return Q*Q+Ie*Ie<=1},le=(De,me)=>new O(Math.sin(De)*Math.sin(me),Math.cos(De),-Math.sin(De)*Math.cos(me)),ee=(De,me)=>{let Q=le(De,me),Ie=0,_e=.2*n;for(let Re=0;Re<22;Re++){let F=(Ie+_e)/2;oe(B.clone().addScaledVector(Q,F))?Ie=F:_e=F}return B.clone().addScaledVector(Q,Ie)},ve=De=>Math.abs(ql(De,0)),ye=22,ge=De=>{let me=ve(De),Q=[[0,1.664],[.55,1.655],[.95,1.642],[1.4,1.627],[1.85,1.61],[2.4,1.583],[Math.PI,1.565]],Ie=Q[Q.length-1][1];for(let T=1;T<Q.length;T++)if(me<=Q[T][0]){let K=(me-Q[T-1][0])/(Q[T][0]-Q[T-1][0]);Ie=xn(Q[T-1][1],Q[T][1],K*K*(3-2*K));break}let _e=De*ye/(Math.PI*2),Re=Math.abs(_e-Math.floor(_e)-.5)*2,F=.006*Math.sin(De)*Xl(me,.9);return(Ie+F+(me<1.1?.013:.006)*Re)*n},Oe=De=>{let me=ge(De),Q=0,Ie=2.9;for(let _e=0;_e<20;_e++){let Re=(Q+Ie)/2;ee(Re,De).y>me?Q=Re:Ie=Re}return Q},ke=(De,me)=>{let Q=ve(me),Ie=xn(.016,.009,mi(.4,1.5,Q))+.003*mi(1.8,3,Q),_e=xn(.026,Ie,mi(0,.7,De))*(1-.7*mi(.72,1,De)),Re=1+.14*Math.sin(3*me+.6)*Math.sin(5*De+.4)+.08*Math.sin(7*me+De*4);return _e*Re*(1+.2*Math.sin(me*ye+De*2.5)*mi(.25,1,De))*n},Ce=(De,me)=>.86+.13*Math.sin(De*ye+me*2.5)*mi(.2,1,me)+.05*Math.sin(De*9+1.3)+.06*(1-me),Le=66,Xe=14,Ge=[];for(let De=0;De<Le;De++)Ge.push(Oe(De/Le*Math.PI*2));let tt=[];for(let De=1;De<=Xe+1;De++){let me=[],Q=[];for(let Ie=0;Ie<Le;Ie++){let _e=Ie/Le*Math.PI*2,Re=De===Xe+1,F=Re?.97:(De/Xe)**.9,T=ee(Ge[Ie]*F,_e),K=T.clone().sub(B).normalize();me.push(T.addScaledVector(K,Re?-.003*n:ke(F,_e))),Q.push(c.clone().multiplyScalar(Re?.55:Ce(_e,F)))}tt.push({pts:me,cols:Q,w:null})}let ct=ee(0,0).add(v(0,.027,0));lu(G,tt,B,{p:ct,col:c.clone().multiplyScalar(.9)});let ft=cu(G,!1);ft.translate(-z.x,-z.y,-z.z);let Z=new Pn({vertexColors:!0,roughness:.6,metalness:0});Z.name="\uBA38\uB9AC\uCE74\uB77D";let ht=new je(ft,Z);ht.name="\uBA38\uB9AC\uCE74\uB77D",m.head.add(ht),q.push(ht)}let te=new Qe;return te.name="\uC0AC\uB78C",te.add(V),{root:te,bones:m,meshes:q,look:e,eye:v(0,1.612,-.07).sub(z),ankle:g("footR").y}}var Zl=i=>{let e={...i};for(let[t,[n,s,r]]of Object.entries(i))t.endsWith("R")&&(e[t.slice(0,-1)+"L"]=[n,-s,-r]);return e},Cp={stand:Zl({upperArmR:[.04,0,.07],foreArmR:[.22,0,0],handR:[.06,0,-.08]}),crouch:Zl({spine:[-.35,0,0],chest:[-.12,0,0],neck:[.2,0,0],head:[.2,0,0],upperArmR:[.55,0,.12],foreArmR:[.75,0,0],thighR:[1.75,0,.18],shinR:[-2.25,0,0],footR:[.5,0,0]}),sit:Zl({spine:[.04,0,0],upperArmR:[.32,0,.06],foreArmR:[.95,0,0],handR:[.1,0,0],thighR:[1.57,0,.07],shinR:[-1.5,0,0],footR:[-.05,0,0]}),lie:Zl({upperArmR:[.05,0,.1],foreArmR:[.2,0,0],thighR:[.05,0,.04],shinR:[-.08,0,0],footR:[-.5,0,0]})},zM=[...new Set(Object.values(Cp).flatMap(i=>Object.keys(i)))],gi=Math.PI/180,uu=Math.PI*2;function xi(i,e,t){let n=(i-e)%uu;return n>Math.PI&&(n-=uu),n<-Math.PI&&(n+=uu),Math.exp(-(n*n)/(2*t*t))}function BM(i,e=0){let t=5.5+17.7*Math.cos(i)-3.8*Math.sin(i)-3.4*Math.cos(2*i)-.9*Math.sin(2*i),n=5+15*xi(i,.95,.45)+58*xi(i,4.5,.7),s=18*xi(i,0,.3)-32*xi(i,3.7,.4)+10*xi(i,5.7,.45);if(e<=0)return{hip:t,knee:n,foot:s};let r=10+32*Math.cos(i+.4),o=12+30*xi(i,.7,.45)+95*xi(i,4.2,.8),a=8*xi(i,0,.3)-30*xi(i,2.6,.5)+6*xi(i,5.6,.5);return{hip:t+(r-t)*e,knee:n+(o-n)*e,foot:s+(a-s)*e}}function du(i,e,t={}){for(let a of Object.values(i))a?.rotation?.set(0,0,0);for(let a of zM){let l=i[a];if(!l)continue;let c=0,u=0,h=0;for(let[f,d]of Object.entries(e)){let m=d&&Cp[f]?.[a];m&&(c+=m[0]*d,u+=m[1]*d,h+=m[2]*d)}l.rotation.set(c,u,h)}let n=Math.max(-1.1,Math.min(1,t.pitch||0)),s=Math.max(-1.3,Math.min(1.3,t.yaw||0)),r=n<0?.55:1;i.neck.rotation.x+=n*.35*r,i.head.rotation.x+=n*.65*r,i.neck.rotation.y+=s*.4,i.head.rotation.y+=s*.6;let o=t.walk;if(o&&o.amount>.001){let a=o.amount,l=o.run||0,c=o.phase;for(let[p,g]of[["R",c],["L",c+Math.PI]]){let y=BM(g,l);i[`thigh${p}`].rotation.x+=y.hip*gi*a,i[`shin${p}`].rotation.x-=y.knee*gi*a,i[`foot${p}`].rotation.x+=(y.foot-y.hip+y.knee)*gi*a}let u=(4+2*l)*Math.cos(c)*gi*a,h=-(3+4*l)*Math.cos(c)*gi*a,f=3.5*Math.sin(c+.6)*gi*a;i.hips.rotation.y+=u,i.spine.rotation.y-=u*.6,i.chest.rotation.y+=h-u*.4,i.neck.rotation.y-=h,i.hips.rotation.z+=f,i.spine.rotation.z-=f,i.spine.rotation.x-=(1.5+6*l)*gi*a,i.neck.rotation.x+=(1+4*l)*gi*a;let d=-Math.cos(c+.25),m=13+25*l,M=2+6*l;for(let[p,g]of[["R",d],["L",-d]]){i[`upperArm${p}`].rotation.x+=(M+m*g)*gi*a;let y=(4+8*(g+1)/2)*(1-l)+(72+16*(g+1)/2)*l;i[`foreArm${p}`].rotation.x+=y*gi*a}}}function kM(i){let e=i.layout.CHARACTER,t=Rp(e.self),n=t.root;n.name="\uB098(\uAC70\uC6B8\uC5D0 \uBE44\uCE58\uB294 \uBAB8)",n.userData.skipGI=!0,n.userData.noRaycast=!0,n.userData.noAO=!0,n.traverse(C=>C.layers.set(C.isSkinnedMesh?e.layer:e.headLayer)),i.camera.layers.enable(e.layer);let s={stand:1,crouch:0,sit:0,lie:0},r={};for(let C of["stand","crouch"])du(t.bones,{stand:0,crouch:0,sit:0,lie:0,[C]:1},{pitch:0}),n.position.set(0,0,0),n.quaternion.identity(),n.updateMatrixWorld(!0),r[C]=t.bones.head.localToWorld(t.eye.clone());let o=.9,a=1.4,l=2.8,c=.15,u=.1,h=null,f=!1,d=0,m=0,M=new O,p=new Nt,g=new O(0,1,0),y=new O,v=new O,_=!0,S=null,w=null,x=0,b=0,A={phase:0,amount:0,run:0};function E(C){let D=i.player?.bodyState;if(!D)return;let L={sit:D.rest==="sit"?1:0,lie:D.rest==="lie"?1:0,crouch:D.rest?0:D.crouch};L.stand=Math.max(0,1-L.sit-L.lie-L.crouch);let k=_?1:1-Math.exp(-C*5);for(let te of Object.keys(s))s[te]+=(L[te]-s[te])*k;let V=s.lie,z=Math.min(1,s.sit+s.lie),Y=0,R=!1;if(C>0&&S!==null){let te=Math.hypot(D.x-S,D.z-w);R=te>.5,Y=R?0:Math.min(3,te/C)}S=D.x,w=D.z;let N=te=>Math.atan2(Math.sin(te),Math.cos(te));if(h===null||R||D.rest)h=D.yaw,f=!1,d=0;else{let te=h;if(Y>.15)h+=N(D.yaw-h)*(1-Math.exp(-C*6));else{let B=N(D.yaw-h);if(Math.abs(B)>o&&(f=!0),f){let X=Math.sign(B)*Math.min(Math.abs(B),l*C);h+=X,Math.abs(B-X)<.08&&(f=!1)}}let G=N(D.yaw-h);Math.abs(G)>a&&(h=D.yaw-Math.sign(G)*a),d=C>0?Math.abs(N(h-te))/C:0}if(C>0){let te=1-Math.exp(-C*8);x+=(Y-x)*te,m+=(Math.min(.5,d*c)-m)*te}A.run=Math.max(0,Math.min(1,(x-1.3)/.8)),b+=Math.max(x,m)/(e.stride.walk+(e.stride.run-e.stride.walk)*A.run)*Math.PI*2*C,A.phase=b,A.amount=Math.max(Math.min(1,x/.45),Math.min(.3,m))*Math.max(0,1-s.sit-s.lie);let W=D.rest==="lie"?{pitch:D.headPitch,yaw:D.headYaw}:{pitch:D.pitch};W.walk=A,du(t.bones,s,W);let re=N(D.yaw-h)*(1-z);t.bones.spine.rotation.y+=re*.25,t.bones.chest.rotation.y+=re*.35,t.bones.neck.rotation.y+=re*.4,p.setFromAxisAngle(g,h),V>.001&&D.lieBody?n.quaternion.copy(p).slerp(D.lieBody,V):n.quaternion.copy(p);let fe=s.stand+s.crouch;M.copy(r.stand).multiplyScalar(fe>0?s.stand/fe:1).addScaledVector(r.crouch,fe>0?s.crouch/fe:0),M.y=0,M.applyQuaternion(p),n.position.set(D.x-M.x*(1-z),D.feet,D.z-M.z*(1-z)),n.updateMatrixWorld(!0);let q=Math.min(t.bones.footR.getWorldPosition(y).y,t.bones.footL.getWorldPosition(v).y);if(n.position.y+=D.feet+t.ankle-q,n.updateMatrixWorld(!0),t.bones.head.localToWorld(y.copy(t.eye)),v.subVectors(i.camera.position,y),n.position.x+=v.x*z,n.position.z+=v.z*z,n.position.y+=v.y*z,z<1){n.updateMatrixWorld(!0),t.bones.head.localToWorld(y.copy(t.eye));let te=y.x-D.x,G=y.z-D.z,B=Math.hypot(te,G);B>u&&(te*=u/B,G*=u/B);let X=i.camera.position;X.x+=(D.x+te-X.x)*(1-z),X.z+=(D.z+G-X.z)*(1-z)}_=!1}return E(0),{object3d:n,afterPlayer:E}}var yu={};an(yu,{create:()=>jM});var Nn="'Apple SD Gothic Neo', 'Noto Sans KR', 'Noto Sans CJK KR', 'Malgun Gothic', 'WenQuanYi Zen Hei', sans-serif",GM=3200,Np=1600,pu="#efebe2",Pp="#f8f6f0",Ip=900,Qn={hightop:{name:"\uD558\uC774\uD0D1",cover:"#1e2a4c",accent:"#f0679a",roughness:.6,spine:VM,front:WM},xistory:{name:"\uC790\uC774\uC2A4\uD1A0\uB9AC",cover:"#f2f2ef",accent:"#1769c2",roughness:.32,spine:HM,front:XM}},Lp=i=>`${Qn[i.series]?.name??""} ${i.subject}`.trim();function Up(i){let e=Math.min(4,i.renderer?.capabilities?.getMaxAnisotropy?.()??1),t=new Map,n=o=>{let a=new Cn(o);return a.colorSpace=Ot,a.anisotropy=e,a},s=(o,a,l=null)=>{let c=i.materials.clone("bookCover");return c.map=o,c.roughness=a,l&&c.color.set(l),c};function r(o){let a=t.get(o);if(!a){let l=Qn[o.series];a={spine:n(l.spine(o)),front:n(l.front(o)),edge:n(Dp(o.d,o.h,l.cover,"u")),top:n(Dp(o.w,o.d,l.cover,"v"))},t.set(o,a)}return a}return{material:s,spine:o=>r(o).spine,front:o=>r(o).front,shelfMaterials(o){let a=Qn[o.series],l=r(o);return[s(l.edge,.85),s(l.spine,a.roughness),s(l.top,.85),s(l.top,.85),s(l.front,a.roughness),s(null,a.roughness,a.cover)]},pageCanvas(o){let a=document.createElement("canvas");a.width=Ip,a.height=Math.round(Ip*o.h/o.w);let l=new Cn(a);return l.colorSpace=Ot,l.generateMipmaps=!1,l.minFilter=Dt,{canvas:a,g:a.getContext("2d"),texture:l}}}}function Kl(i,e,t){let n=document.createElement("canvas");return n.width=Math.max(8,Math.round(i*t)),n.height=Math.max(8,Math.round(e*t)),[n,n.getContext("2d")]}function Dp(i,e,t,n){let[s,r]=Kl(i,e,1600);r.fillStyle=pu,r.fillRect(0,0,s.width,s.height),r.globalAlpha=.08,r.fillStyle="#8a8070";let o=n==="u"?s.width:s.height;for(let l=0;l<o;l+=2)n==="u"?r.fillRect(l,0,1,s.height):r.fillRect(0,l,s.width,1);r.globalAlpha=1,r.fillStyle=t;let a=2;return n==="u"?(r.fillRect(0,0,a,s.height),r.fillRect(s.width-a,0,a,s.height)):(r.fillRect(0,0,s.width,a),r.fillRect(0,s.height-a,s.width,a),r.fillRect(0,0,a,s.height)),s}function Op(i,e,t,n,s,r){let o=Qn[n.series],a=s%2===0,l=a?e:0,c=a?e*.08:e*.92;i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.fillStyle=Pp,i.fillRect(0,0,e,t);let u=i.createLinearGradient(l,0,a?e*.9:e*.1,0);if(u.addColorStop(0,"rgba(90, 80, 60, 0.16)"),u.addColorStop(1,"rgba(90, 80, 60, 0)"),i.fillStyle=u,i.fillRect(0,0,e,t),s===0||s===r-1){i.fillStyle="rgba(120, 130, 150, 0.08)",i.fillRect(0,0,e,t);return}let h=t*.115,f=t*.93,d=t*.0275;i.fillStyle="rgba(120, 150, 190, 0.45)";for(let m=h;m<=f;m+=d)i.fillRect(e*.06,Math.round(m),e*.88,Math.max(1,e/600));i.fillStyle="rgba(120, 150, 190, 0.8)",i.fillRect(e*.06,Math.round(h-d),e*.88,Math.max(1.5,e/400)),i.fillStyle="#8a8f98",i.font=`500 ${t*.018}px ${Nn}`,i.textBaseline="alphabetic",i.textAlign=a?"left":"right",i.fillText(Lp(n),c,h-d-t*.012),i.fillText(String(s),c,t*.965),i.textAlign=a?"right":"left",i.fillText("DATE  .    .",a?e*.92:e*.08,h-d-t*.012),s===1&&(i.fillStyle=Pp,i.fillRect(e*.06,h-d*.5,e*.88,d*6),i.textAlign="center",i.fillStyle=o.accent,i.font=`800 ${t*.045}px ${Nn}`,i.fillText(Lp(n),e*.5,h+d*2.2),i.fillStyle="#5b6170",i.font=`500 ${t*.022}px ${Nn}`,i.fillText("\uD544\uAE30 \uB178\uD2B8",e*.5,h+d*3.4),i.fillText("\uC774\uB984 ______________",e*.5,h+d*4.8))}function mu(i,e,t,n,s,r,o=0){let a=n.p,l=1e4;if(a.length<3)return;i.setTransform(1,0,0,1,0,0),i.strokeStyle=i.fillStyle=s[n.c]??s[0],i.lineCap="round",i.lineJoin="round";let c=r*e;if(a.length===3){i.beginPath(),i.arc(a[0]/l*e,a[1]/l*t,c*(a[2]/100)/2,0,Math.PI*2),i.fill();return}for(let u=Math.max(3,o-o%3);u<a.length;u+=3)i.lineWidth=c*((a[u-1]+a[u+2])/200),i.beginPath(),i.moveTo(a[u-3]/l*e,a[u-2]/l*t),i.lineTo(a[u]/l*e,a[u+1]/l*t),i.stroke()}function Fp(i,e){let[t,n]=Kl(i.d,i.h,GM);n.fillStyle=e,n.fillRect(0,0,t.width,t.height),n.translate(t.width/2,0),n.rotate(Math.PI/2),n.textBaseline="middle";let s=(o,a,l=700)=>(n.font=`${l} ${a}px ${Nn}`,o.reduce((c,[u])=>c+n.measureText(u).width,0));return{c:t,g:n,write:(o,a,l,c=700,u="left")=>{let h=s(o,l,c),f=u==="right"?a-h:u==="center"?a-h/2:a;for(let[d,m]of o)n.fillStyle=m,n.fillText(d,f,0),f+=n.measureText(d).width;return f},measure:s,len:t.height,wide:t.width}}function VM(i){let{c:e,write:t,len:n,wide:s}=Fp(i,Qn.hightop.cover),r="#f0679a",o="#f4f4f6";return t([["HIGH TOP",r]],s*.5,s*.36,800),t([["\uD558\uC774\uD0D1 ",r],[i.subject,o]],n*.5,s*.42,800,"center"),t([["\uB3D9\uC544\uCD9C\uD310",o]],n-s*.5,s*.26,600,"right"),e}function HM(i){let{c:e,write:t,measure:n,len:s,wide:r}=Fp(i,Qn.xistory.cover),o="#8d7b4c",a="#1769c2",l="#222428",c=t([["Xi",o],[" story",a]],r*.45,r*.42,800);c=t([["2027 \uC790\uC774\uC2A4\uD1A0\uB9AC","#6f6a5c"]],c+r*.35,r*.2,600);let u=[[`${i.grade??""} ${i.subject}`.trim(),l]],h=r*.4,f=n(u,h,800);return t(u,Math.max(c+r*.5,s*.6-f/2),h,800),t([["\uC218\uACBD\uCD9C\uD310\uC0AC","#3a6f3a"]],s-r*.45,r*.2,600,"right"),e}function WM(i){let[e,t]=Kl(i.w,i.h,Np),n=e.width,s=e.height;t.fillStyle=Qn.hightop.cover,t.fillRect(0,0,n,s),t.textAlign="center",t.textBaseline="alphabetic",t.fillStyle="#f0679a",t.font=`700 ${s*.13}px ${Nn}`,t.save(),t.translate(n*.53,s*.2),t.scale(.82,1.25),t.fillText("HIGH TOP",0,0),t.restore(),t.fillStyle="#f4f4f6",t.font=`600 ${s*.028}px ${Nn}`,t.fillText("\uACFC\uD559 \uACE0\uC218\uB4E4\uC758 \uD544\uB3C5\uC11C",n*.5,s*.25);let r=n*.5,o=s*.52,a=n*.3;t.lineWidth=1;for(let c=0;c<160;c++){let u=c/160*Math.PI*2,h=a/(Math.abs(Math.cos(u))+Math.abs(Math.sin(u))),f=250+80*Math.sin(u*2);t.strokeStyle=`hsla(${f}, 60%, 78%, 0.75)`,t.beginPath(),t.moveTo(r+Math.cos(u)*a*.14,o+Math.sin(u)*a*.14),t.lineTo(r+Math.cos(u)*h*(.85+.15*(c*37%7)/7),o+Math.sin(u)*h*(.85+.15*(c*53%5)/5)),t.stroke()}for(let[c,u,h,f]of[[.3,.38,.045,"#e8e6e0"],[.48,.34,.024,"#7aa7d8"],[.66,.38,.05,"#a9c98f"],[.7,.54,.035,"#8fb6e0"],[.62,.7,.045,"#c9b8e8"]])t.fillStyle=f,t.beginPath(),t.arc(n*c,s*u,n*h,0,Math.PI*2),t.fill();for(let[c,u,h,f,d]of[[.3,.5,.09,.025,"#e0566a"],[.34,.68,.16,.03,"#6fcfb5"]])t.fillStyle=d,t.beginPath(),t.ellipse(n*c,s*u,n*h,s*f,-.08,0,Math.PI*2),t.fill();t.textAlign="right",t.fillStyle="#f4f4f6",t.font=`600 ${s*.026}px ${Nn}`,t.fillText("\uACE0\uB4F1\uD559\uAD50",n*.9,s*.79),t.font=`800 ${s*.052}px ${Nn}`,t.fillText(i.subject,n*.9,s*.85);let l=t.measureText(i.subject).width;return t.fillStyle="#f0679a",t.fillText("\uD558\uC774\uD0D1 ",n*.9-l,s*.85),t.textAlign="left",t.fillStyle="#f4f4f6",t.font=`700 ${s*.028}px ${Nn}`,t.fillText("\uB3D9\uC544\uCD9C\uD310",n*.06,s*.95),e}function XM(i){let[e,t]=Kl(i.w,i.h,Np),n=e.width,s=e.height;t.fillStyle=Qn.xistory.cover,t.fillRect(0,0,n,s),t.textBaseline="alphabetic",t.textAlign="left",t.fillStyle="#9a8a5e",t.font=`900 ${s*.2}px Georgia, 'Times New Roman', serif`,t.fillText("Xi",n*.08,s*.3),t.fillStyle="#1769c2",t.font=`900 ${s*.085}px ${Nn}`,t.fillText("story",n*.09,s*.4),t.textAlign="right",t.fillStyle="#6f6a5c",t.font=`800 ${s*.032}px ${Nn}`,t.fillText("2027",n*.6,s*.15),t.fillStyle="#1769c2",t.fillText("\uC790\uC774\uC2A4\uD1A0\uB9AC",n*.9,s*.15),t.fillStyle="#8c8c88";for(let o=0;o<9;o++)t.fillRect(n*.1,s*(.47+o*.022),n*(.26+o*7%5*.03),s*.006);t.textAlign="left",t.fillStyle="#222428",t.font=`800 ${s*.05}px ${Nn}`,t.fillText(`${i.grade??""} ${i.subject}`.trim(),n*.09,s*.75);let r=(o,a,l,c)=>{t.fillStyle=o,t.beginPath(),t.moveTo(n*.35,s*a),t.quadraticCurveTo(n*.7,s*(a-c),n*.95,s*(a-.12)),t.lineTo(n*.95,s*(l-.12)),t.quadraticCurveTo(n*.7,s*(l-c),n*.35,s*l),t.closePath(),t.fill()};return t.globalAlpha=.75,r("#e7a8c6",.84,.86,.02),r("#cc2f78",.82,.835,.06),r("#7fb7e6",.8,.815,.12),r("#2a63b8",.86,.875,.08),t.globalAlpha=1,t.textAlign="center",t.fillStyle="#3a6f3a",t.font=`700 ${s*.028}px ${Nn}`,t.fillText("\uC218\uACBD\uCD9C\uD310\uC0AC",n*.5,s*.95),e}var _o=["#1c1d22","#1f4fb5","#c8322f"],Bp=["\uAC80\uC815","\uD30C\uB791","\uBE68\uAC15"];var jl="room-notes-v1:";function kp(i=0){return{c:i,p:[]}}function Gp(i,e,t,n=1){let s=i.p,r=Math.round(zp(e)*1e4),o=Math.round(zp(t)*1e4),a=Math.round(Math.max(.2,Math.min(2,n))*100),l=s.length;return l>=3&&Math.abs(s[l-3]-r)+Math.abs(s[l-2]-o)<6?!1:(s.push(r,o,a),!0)}function qM(i,e,t,n,s=1){let r=i.p,o=e*1e4,a=t*1e4*s,l=n*1e4;for(let c=0;c<r.length;c+=3){let u=r[c],h=r[c+1]*s;if(c+3>=r.length){if(Math.hypot(u-o,h-a)<=l)return!0;break}let f=r[c+3],d=r[c+4]*s,m=f-u,M=d-h,p=m*m+M*M,g=p>0?Math.max(0,Math.min(1,((o-u)*m+(a-h)*M)/p)):0;if(Math.hypot(u+g*m-o,h+g*M-a)<=l)return!0}return!1}function Vp(i){let e=new Map;function t(n){let s=e.get(n);if(!s){s={};try{let r=i?.getItem(jl+n),o=r?JSON.parse(r):null;if(o&&typeof o.pages=="object")for(let[a,l]of Object.entries(o.pages))Array.isArray(l)&&(s[a]=l.filter(c=>c&&Array.isArray(c.p)&&c.p.length>=3))}catch{}e.set(n,s)}return s}return{strokes(n,s){let r=t(n);return r[s]??(r[s]=[])},add(n,s,r){this.strokes(n,s).push(r)},remove(n,s,r){let o=this.strokes(n,s),a=o.lastIndexOf(r);return a<0?!1:(o.splice(a,1),!0)},eraseAt(n,s,r,o,a,l=1){let c=this.strokes(n,s),u=[];for(let h=c.length-1;h>=0;h--)qM(c[h],r,o,a,l)&&u.push({index:h,stroke:c.splice(h,1)[0]});return u.reverse()},restore(n,s,r){let o=this.strokes(n,s);for(let{index:a,stroke:l}of r)o.splice(Math.min(a,o.length),0,l)},save(n){if(!i)return!1;let s=t(n),r={};for(let[o,a]of Object.entries(s))a.length&&(r[o]=a);try{return Object.keys(r).length?i.setItem(jl+n,JSON.stringify({v:1,pages:r})):i.removeItem?.(jl+n),!0}catch{return!1}},count(n){return Object.values(t(n)).reduce((s,r)=>s+r.length,0)}}}function Hp(){try{let i=globalThis.localStorage;if(!i)return null;let e=jl+"__test";return i.setItem(e,"1"),i.removeItem(e),i}catch{return null}}function zp(i){return i<0?0:i>1?1:i}var gu=1,Xp=24,qp=.12,ZM=8,KM=i=>i*i*(3-2*i);function Yp(i,{art:e,books:t,slots:n}){let s=i.layout.BOOK_HOLD,r=Vp(Hp());i.camera.layers.enable(gu);let o=new Qe;o.name="\uC190\uC5D0 \uB4E0 \uCC45",o.visible=!1;let a=new Qe,l=new Qe,c=new Qe;o.add(a),a.add(l,c);let u=new zt(1,1,1),h=e.material(null,.9,pu),f=e.material(null,.5,"#888888"),d=e.material(null,.5),m=e.material(null,.5),M=e.material(null,.92),p=e.material(null,.92),g=e.material(null,.92),y=e.material(null,.92);g.side=li,y.side=Yt;let v=new je(u,[h,h,h,h,M,h]),_=new je(u,[f,f,f,f,f,d]),S=new je(u,[h,h,h,h,p,h]),w=new je(u,[f,f,f,f,f,f]),x=new je(u,[f,m,f,f,f,f]);l.add(v,_),c.add(S,w),a.add(x);let b=new _n(1,1,Xp,1),A=new Ct;A.setIndex(b.index),A.setAttribute("position",b.attributes.position),A.setAttribute("normal",b.attributes.normal);let E=b.attributes.uv.clone();for(let ne=0;ne<E.count;ne++)E.setX(ne,1-E.getX(ne));A.setAttribute("uv",E);let C=new je(b,g),I=new je(A,y);for(let ne of[C,I])ne.visible=!1,ne.frustumCulled=!1,a.add(ne);o.traverse(ne=>{ne.layers.set(gu),ne.isMesh&&(ne.castShadow=!1,ne.receiveShadow=!0)});let D=null,L="idle",k=!1,V="pen",z=0,Y=0,R=new Map,N=[],W=null,re=Math.PI,fe=0,q=1,te={pos:new O,quat:new Nt},G=1,B=new Map,X=()=>D.pages/2-1,oe=()=>({pos:te.pos.clone(),quat:te.quat.clone()});function le(ne,Ae,Ve,Je=0){te.pos.lerpVectors(ne.pos,Ae.pos,Ve),te.pos.y+=Math.sin(Math.PI*Ve)*Je,te.quat.slerpQuaternions(ne.quat,Ae.quat,Ve)}let ee=new Sn;function ve(ne){let Ae=s[ne],Ve=Ae.x-(ne==="closed"?D.b.w/2:0);return{pos:new O(Ve,Ae.y,Ae.z),quat:new Nt().setFromEuler(ee.set(Ae.tilt,0,0))}}function ye(ne,Ae){if(ne.map===Ae)return;let Ve=!!ne.map;ne.map=Ae,Ve||(ne.needsUpdate=!0)}function ge(ne,Ae,Ve){W={t:0,dur:ne,step:Ae,done:Ve},Ae(0,0)}function Oe(){let{w:ne,h:Ae,d:Ve}=D.b,Je=s.board,kt=Math.max(.002,Ve-2*Je),Lt=X()>0?Y/X():0,Jt=Math.max(6e-4,kt*Lt),Xt=Math.max(6e-4,kt-Jt);v.scale.set(ne,Ae,Jt),v.position.set(-ne/2,0,-Jt/2),_.scale.set(ne+.003,Ae+.006,Je),_.position.set(-(ne+.003)/2,0,-Jt-Je/2),S.scale.set(ne,Ae,Xt),S.position.set(ne/2,0,-Xt/2),w.scale.set(ne+.003,Ae+.006,Je),w.position.set((ne+.003)/2,0,-Xt-Je/2);let On=Je+(kt+Je)*q;x.scale.set(.003,Ae+.006,On),x.position.set(-.0015,0,-Xt-Je+On/2),D.tl=Jt,D.tr=Xt}let ke=new et,Ce=new et,Le=new O,Xe=new Nt,Ge=new O(1,1,1),tt=new O;function ct(ne){let{slot:Ae,b:Ve}=D;Ae.updateWorldMatrix(!0,!1);let Je=Ae.matrixWorld.elements;Le.set(Je[12]-Ve.w/2,Je[13],Je[14]+Ve.d/2-D.tl-s.board),ke.compose(Le,Xe.identity(),Ge),Ce.copy(o.matrixWorld).invert(),ke.premultiply(Ce).decompose(ne.pos,ne.quat,tt)}function ft(){i.camera.updateMatrixWorld(),i.camera.matrixWorld.decompose(o.position,o.quaternion,tt),o.updateMatrixWorld(!0)}function Z(ne,Ae){let{canvas:Ve,g:Je}=Ae;Op(Je,Ve.width,Ve.height,D.b,ne,D.pages);for(let kt of r.strokes(D.id,ne))mu(Je,Ve.width,Ve.height,kt,_o,.0034);Ae.dirty=!0}function ht(ne){let Ae=B.get(ne);if(Ae)return B.delete(ne),B.set(ne,Ae),Ae;for(Ae=e.pageCanvas(D.b),Z(ne,Ae),B.set(ne,Ae);B.size>ZM;){let[Ve,Je]=B.entries().next().value;B.delete(Ve),Je.texture.dispose()}return Ae}function De(){for(let ne of B.values())ne.texture.dispose();B.clear()}function me(){ye(M,ht(2*Y).texture),ye(p,ht(2*Y+1).texture)}function Q(ne){let Ae=t[ne];if(D||!Ae||!n.get(ne))return;let Ve=2*Math.max(2,Math.round((Ae.pages??200)/2));D={id:ne,b:Ae,slot:n.get(ne),pages:Ve,tl:0,tr:0},Y=Math.min(R.get(ne)??0,X()),re=Math.PI,fe=0,q=1,k=!1,N.length=0;let Je=Qn[Ae.series];ye(d,e.front(Ae)),ye(m,e.spine(Ae)),f.color.set(Je.cover),f.roughness=d.roughness=m.roughness=Je.roughness,Oe(),me();for(let Jt of D.slot.material)Jt.visible=!1;o.visible=!0,ft(),L="taking";let kt={pos:new O,quat:new Nt},Lt=ve("closed");ge(s.takeSec,Jt=>{ct(kt),le(kt,Lt,Jt,.03),G=1+(s.scale-1)*Jt},()=>{L="closed",we()}),Mt(),we()}function Ie(){if(!D)return;if(L==="open"){k=!1,Re(Ie);return}if(L!=="closed")return;Me(),L="returning";let ne=oe(),Ae={pos:new O,quat:new Nt};ge(s.takeSec,Ve=>{ct(Ae),le(ne,Ae,Ve,.03),G=s.scale+(1-s.scale)*Ve},()=>{for(let Ve of D.slot.material)Ve.visible=!0;o.visible=!1,D=null,L="idle",De(),we()}),we()}function _e(){if(L!=="closed")return;L="opening";let ne=oe(),Ae=ve(k?"write":"open");ge(s.openSec,Ve=>{le(ne,Ae,Ve),re=Math.PI+(qp-Math.PI)*Ve,fe=-qp*Ve,q=1-Ve,Oe()},()=>{L="open",we()}),we()}function Re(ne){if(L!=="open")return;k=!1,L="closing";let Ae=oe(),Ve=ve("closed"),Je=re,kt=fe;ge(s.openSec,Lt=>{le(Ae,Ve,Lt),re=Je+(Math.PI-Je)*Lt,fe=kt*(1-Lt),q=Lt,Oe()},()=>{L="closed",we(),typeof ne=="function"&&ne()}),we()}function F(ne){if(L!=="open")return;let Ae=Y+ne;if(Ae<0||Ae>X())return;L="turning";let Ve=ne>0?2*Y+1:2*Y-1;ye(g,ht(Ve).texture),ye(y,ht(Ve+1).texture),ne>0?ye(p,ht(2*Y+3).texture):ye(M,ht(2*Y-2).texture),C.visible=I.visible=!0;let Je=-fe,kt=Math.PI-re,Lt=ne>0?Je:kt,Jt=ne>0?kt:Je;ge(s.turnSec,(Xt,On)=>T(Lt+(Jt-Lt)*Xt,Math.sin(Math.PI*On)*.55*ne),()=>{Y=Ae,R.set(D.id,Y),C.visible=I.visible=!1,Oe(),me(),L="open",we()}),we()}function T(ne,Ae){let{w:Ve,h:Je}=D.b,kt=b.attributes.position,Lt=Xp,Jt=Ve/Lt,Xt=0,On=.0012;for(let Ui=0;Ui<=Lt;Ui++){kt.setXYZ(Ui,Xt,Je/2,On),kt.setXYZ(Lt+1+Ui,Xt,-Je/2,On);let mr=ne+Ae*(Ui/Lt);Xt+=Math.cos(mr)*Jt,On+=Math.sin(mr)*Jt}kt.needsUpdate=!0,b.computeVertexNormals()}function K(ne){if(!D||L!=="open"||k===ne)return;k=ne,ne&&document.pointerLockElement&&document.exitPointerLock?.(),L="posing";let Ae=oe(),Ve=ve(ne?"write":"open");ge(s.poseSec,Je=>le(Ae,Ve,Je),()=>{L="open",we()}),we()}let pe=new us;pe.layers.set(gu);let U=new Pe;function $(ne,Ae){let Ve=i.canvas.getBoundingClientRect();if(!(Ve.width>0))return null;U.set((ne-Ve.left)/Ve.width*2-1,-((Ae-Ve.top)/Ve.height)*2+1),o.updateMatrixWorld(!0),pe.setFromCamera(U,i.camera);for(let Je of pe.intersectObjects([v,S],!1))if(!(Je.face?.materialIndex!==4||!Je.uv))return{page:2*Y+(Je.object===v?0:1),x:Je.uv.x,y:1-Je.uv.y};return null}let he=!1,J=null,se=!1;function xe(ne,Ae){let Ve=kp(z);r.add(D.id,ne.page,Ve),N.push({type:"add",page:ne.page,stroke:Ve}),J={page:ne.page,stroke:Ve,drawn:0},H(ne,Ae)}function H(ne,Ae){let Ve=Ae.pointerType==="pen"&&Ae.pressure>0?.45+Ae.pressure*1.1:1;if(!Gp(J.stroke,ne.x,ne.y,Ve))return;let Je=ht(J.page);mu(Je.g,Je.canvas.width,Je.canvas.height,J.stroke,_o,.0034,J.drawn),J.drawn=J.stroke.p.length,Je.dirty=!0}function de(ne){let Ae=r.eraseAt(D.id,ne.page,ne.x,ne.y,.022,D.b.h/D.b.w);Ae.length&&(N.push({type:"erase",page:ne.page,removed:Ae}),Z(ne.page,ht(ne.page)))}function ce(){let ne=N.pop();!ne||!D||(ne.type==="add"?r.remove(D.id,ne.page,ne.stroke):r.restore(D.id,ne.page,ne.removed),B.has(ne.page)&&Z(ne.page,B.get(ne.page)),nt(),we())}function Ee(){(J||se)&&nt(),J=null,se=!1,we()}i.pen={down(ne){if(!D||L!=="open"||!k||ne.pointerType==="mouse"&&ne.button!==0)return!1;if(ne.pointerType==="pen")he=!0;else if(he&&ne.pointerType==="touch")return!1;let Ae=$(ne.clientX,ne.clientY);return Ae?(V==="eraser"?(se=!0,de(Ae)):xe(Ae,ne),!0):!1},move(ne){if(!D||!k)return;let Ae=typeof ne.getCoalescedEvents=="function"?ne.getCoalescedEvents():[];for(let Ve of Ae.length?Ae:[ne]){let Je=$(Ve.clientX,Ve.clientY);if(V==="eraser"){Je&&se&&de(Je);continue}Je?!J||J.page!==Je.page?xe(Je,Ve):H(Je,Ve):J=null}},up(){Ee()}};let Se=0,be=null,He=!1;function nt(){be=D?.id??be,clearTimeout(Se),Se=setTimeout(Me,600)}function Me(){clearTimeout(Se);let ne=be??D?.id;be=null,ne&&!r.save(ne)&&!He&&r.count(ne)>0&&(He=!0,i.hud.toast("\uD544\uAE30\uB97C \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uCC3D\uC744 \uB2EB\uC73C\uBA74 \uC0AC\uB77C\uC9C8 \uC218 \uC788\uC5B4\uC694.",4500))}typeof window<"u"&&(window.addEventListener("pagehide",Me),document.addEventListener("visibilitychange",()=>{document.hidden&&Me()}));function Ze(ne){if(!(!D||k)){if(L==="closed")return _e();if(L==="open")return ne==="left"?Y>0?F(-1):Re():Y<X()?F(1):Re()}}function st(ne){return!D||k?null:L==="closed"?"\uCC45 \uD3B4\uAE30":L!=="open"?null:ne==="left"?Y>0?"\uC55E \uCABD\uC73C\uB85C":"\uCC45 \uB36E\uAE30":Y<X()?"\uB2E4\uC74C \uCABD\uC73C\uB85C":"\uCC45 \uB36E\uAE30"}i.interact.add(l,{id:"held-book-left",label:()=>st("left"),onUse:()=>Ze("left")}),i.interact.add(c,{id:"held-book-right",label:()=>st("right"),onUse:()=>Ze("right")}),i.interact.add(x,{id:"held-book-spine",label:()=>st("right"),onUse:()=>Ze("right")});function we(){let ne=i.hud;if(ne.setActions){if(!D||L==="taking"||L==="returning")return ne.setActions(null);if(!k)return L==="closed"||L==="opening"?ne.setActions([{text:"\uCC45 \uD3B4\uAE30",onPress:_e}]):ne.setActions([{text:"\uD544\uAE30",label:"\uD544\uAE30\uD558\uAE30",onPress:()=>K(!0)},{text:"\uCC45 \uB36E\uAE30",onPress:()=>Re()}]);ne.setActions([{text:"\u25C0",label:"\uC55E \uCABD\uC73C\uB85C",onPress:()=>F(-1),disabled:Y<=0},{text:"\u25B6",label:"\uB2E4\uC74C \uCABD\uC73C\uB85C",onPress:()=>F(1),disabled:Y>=X()},{text:"\uD39C",label:`\uD39C(${Bp[z]}). \uB2E4\uC2DC \uB204\uB974\uBA74 \uC0C9\uC744 \uBC14\uAFD4\uC694`,dot:_o[z],active:V==="pen",onPress:()=>{V==="pen"&&(z=(z+1)%_o.length),V="pen",we()}},{text:"\uC9C0\uC6B0\uAC1C",active:V==="eraser",onPress:()=>{V="eraser",we()}},{text:"\uB418\uB3CC\uB9AC\uAE30",disabled:N.length===0,onPress:ce},{text:"\uD544\uAE30 \uB05D",onPress:()=>K(!1)}])}}function Mt(){a.position.copy(te.pos).multiplyScalar(G),a.quaternion.copy(te.quat),a.scale.setScalar(G),l.rotation.y=re,c.rotation.y=fe}return i.onUpdate(ne=>{if(D){if(ft(),W){W.t+=ne;let Ae=Math.min(1,W.t/W.dur),Ve=W;Ve.step(KM(Ae),Ae),Ae>=1&&W===Ve&&(W=null,Ve.done?.())}if(D){Mt();for(let Ae of B.values())Ae.dirty&&(Ae.texture.needsUpdate=!0,Ae.dirty=!1)}}}),{root:o,shelfLabel(ne){return D?D.id===ne&&!k&&(L==="closed"||L==="open")?"\uCC45 \uAF42\uAE30":null:`${t[ne]?Qn[t[ne].series].name+" "+t[ne].subject:"\uCC45"} \uAEBC\uB0B4\uAE30`},shelfUse(ne){D?D.id===ne&&!k&&Ie():Q(ne)},api:{state:()=>({held:D?.id??null,mode:L,writing:k,spread:Y,tool:V,color:z,strokes:D?r.count(D.id):0,saved:(()=>{try{return Object.keys(localStorage).filter(ne=>ne.startsWith("room-notes-v1:")).length}catch{return-1}})()}),take:Q,open:_e,close:Re,turn:F,putBack:Ie,undo:ce,write:K,tool:ne=>{V=ne,we()},screenOf(ne,Ae,Ve){o.updateMatrixWorld(!0);let Je=ne==="left"?v:S,kt=new O(Ae-.5,.5-Ve,.5).applyMatrix4(Je.matrixWorld).project(i.camera),Lt=i.canvas.getBoundingClientRect();return{x:Lt.left+(kt.x+1)/2*Lt.width,y:Lt.top+(1-kt.y)/2*Lt.height}}}}}var Zp="room-book-places-v1",xu=5,vu=.0012;function jM(i){let e=i.layout,t=e.FURNITURE.bookshelf;if(!t.books?.length||!e.BOOKS)return null;let n=.018,s=(t.z0+t.z1)/2,r=(t.h-.06-n)/xu,o=Up(i),a=new Qe;a.name="\uCC45";let l=new Qe;a.add(l);let c=new Map,u=new Map,h=(v,_)=>({floor:.06+v*r+n,zLo:(_===0?t.z0+n:s+n/2)+.006,zHi:(_===0?s-n/2:t.z1-n)-.004}),f=(v,_,S,w,x)=>{v.position.set(t.x0+.014+_.w/2,h(S,w).floor+_.h/2,x+_.d/2),v.updateMatrix(),v.updateMatrixWorld(),u.set(v.name,{row:S,col:w})};for(let v of t.books){let _=h(v.row,v.col).zLo;for(let S of v.ids){let w=e.BOOKS[S];if(!w)continue;let x=new je(new zt(w.w,w.h,w.d),o.shelfMaterials(w));x.name=S,x.castShadow=x.receiveShadow=!0,x.userData.static=!0,f(x,w,v.row,v.col,_),l.add(x),c.set(S,x),_+=w.d+vu}}function d(v,_,S,w,x){let b=h(v,_),A=[];for(let[I,D]of c){let L=u.get(I);if(I===x||!L||L.row!==v||L.col!==_)continue;let k=e.BOOKS[I].d;A.push([D.position.z-k/2-vu,D.position.z+k/2+vu])}A.sort((I,D)=>I[0]-D[0]);let E=null,C=b.zLo;for(let[I,D]of[...A,[b.zHi,b.zHi]]){if(I-C>=w){let L=Math.min(Math.max(S,C),I-w);(E===null||Math.abs(L-S)<Math.abs(E-S))&&(E=L)}C=Math.max(C,D)}return E}try{let v=JSON.parse(localStorage.getItem(Zp)||"{}");for(let[_,S]of Object.entries(v)){let w=c.get(_),x=e.BOOKS[_];if(!w||!S||!(S.row>=0&&S.row<xu)||!(S.col===0||S.col===1))continue;let b=d(S.row,S.col,S.z,x.d,_);b!==null&&Math.abs(b-S.z)<.002&&f(w,x,S.row,S.col,b)}}catch{}let m=()=>{try{let v={};for(let[_,S]of c){let w=u.get(_);v[_]={row:w.row,col:w.col,z:Math.round((S.position.z-e.BOOKS[_].d/2)*1e4)/1e4}}localStorage.setItem(Zp,JSON.stringify(v))}catch{}},M=Yp(i,{art:o,books:e.BOOKS,slots:c});a.add(M.root);let p=()=>{let v=M.api.state();return v.held&&!v.writing&&(v.mode==="closed"||v.mode==="open")?v.held:null};function g(v,_,S){let w=p();if(!w)return!1;let x=e.BOOKS[w],b=c.get(w),A=d(v,_,S-x.d/2,x.d,w);return A===null?!1:(f(b,x,v,_,A),m(),i.invalidate?.("all"),M.shelfUse(w),!0)}for(let[v,_]of c)i.interact.add(_,{id:`book-${v}`,label:()=>M.shelfLabel(v)??(p()&&p()!==v?"\uC5EC\uAE30\uC5D0 \uAF42\uAE30":null),onUse:({point:S}={})=>{let w=p();if(w&&w!==v&&S){let x=u.get(v);g(x.row,x.col,S.z)}else M.shelfUse(v)}});let y=new si({visible:!1});for(let v=0;v<xu;v++)for(let _=0;_<2;_++){let S=h(v,_),w=r-n-.01,x=new je(new zt(.01,w,S.zHi-S.zLo),y);x.name=`\uCC45\uC7A5 \uCE78 ${v}-${_}`,x.position.set(t.x0+.26,S.floor+w/2,(S.zLo+S.zHi)/2),x.userData.noAO=!0,x.userData.skipGI=!0,l.add(x),i.interact.add(x,{id:`shelf-${v}-${_}`,label:({point:b}={})=>{let A=p();return!A||!b||d(v,_,b.z-e.BOOKS[A].d/2,e.BOOKS[A].d,A)===null?null:"\uC5EC\uAE30\uC5D0 \uAF42\uAE30"},onUse:({point:b}={})=>b&&g(v,_,b.z)})}return i.books=M.api,{object3d:a}}var _u={};an(_u,{create:()=>JM});function JM(i){let e=i.layout,t=e.FURNITURE.laptop;if(!t)return null;let n=i.materials.get("laptopBody"),s=i.materials.get("laptopKeys"),r=i.materials.clone("laptopBody");r.color.multiplyScalar(.9);let o=new Qe;o.name=t.name,o.position.set(t.x,e.FURNITURE.desk.h,t.z);let a=t.w/2,l=t.d/2,c=.015;Fe(o,-a,a,0,c,-l,l,n,{r:.004}),Fe(o,-a+.02,a-.02,c,c+.0012,-l+.015,-l+.115,s,{cast:!1}),Fe(o,-.055,.055,c,c+6e-4,-l+.13,l-.012,r,{cast:!1});let u=new Qe;return u.position.set(0,c,-l),u.rotation.x=-wn.degToRad(t.openDeg),o.add(u),Fe(u,-a,a,.001,.006,0,t.d,n,{r:.003}),Fe(u,-a+.002,a-.002,0,.001,.002,t.d-.002,s,{cast:!1}),Fe(u,-a+.012,a-.012,-4e-4,0,.014,t.d-.01,i.materials.get("laptopScreen"),{cast:!1}),{object3d:o}}var Au={};an(Au,{create:()=>fS,placeByRiver:()=>g0});function Mu(i,e,t){let n=111320*Math.cos(i.lat*Math.PI/180);return{x:(t-i.lon)*n,z:-(e-i.lat)*110950}}function Jl(i,e){let t=i*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Kp(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Jl(t,n),c=Jl(t+1,n),u=Jl(t,n+1),h=Jl(t+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+h)*o*a}function Mn(i,e,t=4){let n=0,s=.5,r=1;for(let o=0;o<t;o++)n+=s*Kp(i*r,e*r),r*=2.03,s*=.5;return n/(1-Math.pow(.5,t))}function Su(i,e){let t=0,n=.5,s=1;for(let r=0;r<4;r++){let o=1-Math.abs(Kp(i*s,e*s)*2-1);t+=n*o*o,s*=2.1,n*=.5}return t/.9375}var Tn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function jp(i,e){let t=new Set(i.graniteMountains||[]),n=i.mountains.map(([h,f,d,m,M,p])=>({name:h,...Mu(e,f,d),h:m,r:M,island:!!p,granite:t.has(h)})),s=i.islands.map(([h,f,d,m,M,p,g])=>{let y=Mu(e,f,d),v=p*Math.PI/180;return{name:h,x:y.x,z:y.z,a:m,b:M,c:Math.cos(v),s:Math.sin(v),h:g}}),r=[];for(let h of i.rivers){let f=0,d=h.points.map(([m,M,p])=>({...Mu(e,m,M),w:p}));for(let m=0;m<d.length-1;m++){let M=d[m],p=d[m+1],g=p.x-M.x,y=p.z-M.z,v=Math.hypot(g,y),_=Math.max(M.w,p.w)/2+1500;r.push({han:!!h.han,slope:(h.slope||0)/1e3,along:f,x0:M.x,z0:M.z,dx:g,dz:y,len:v,w0:M.w,w1:p.w,minX:Math.min(M.x,p.x)-_,maxX:Math.max(M.x,p.x)+_,minZ:Math.min(M.z,p.z)-_,maxZ:Math.max(M.z,p.z)+_}),f+=v}}let o=h=>i.waterLevel+Math.max(0,h)*i.waterRisePerKmEast/1e3;function a(h,f){let d=1/0,m=i.waterLevel,M=!1,p=null,g=1/0,y=null;for(let S of r){if(h<S.minX||h>S.maxX||f<S.minZ||f>S.maxZ)continue;let w=((h-S.x0)*S.dx+(f-S.z0)*S.dz)/(S.len*S.len);w=w<0?0:w>1?1:w;let x=S.x0+S.dx*w,b=S.z0+S.dz*w,A=Math.hypot(h-x,f-b)-(S.w0+(S.w1-S.w0)*w)/2;A<d?(g=d,y=p,d=A,p=S,M=S.han,m=S.han?o(x):i.waterLevel+S.slope*(S.along+S.len*w)):A<g&&(g=A,y=S)}let v=0,_=0;if(p&&(v=-p.dx/p.len,_=-p.dz/p.len,y)){let S=Math.max(0,1-(g-d)/200)*.5;v+=-y.dx/y.len*S,_+=-y.dz/y.len*S;let w=Math.hypot(v,_)||1;v/=w,_/=w}return{d,level:m,han:M,fx:v,fz:_}}function l(h,f){let d=null,m=0;for(let M of s){let p=h-M.x,g=f-M.z,y=(p*M.c+g*M.s)/M.a,v=(-p*M.s+g*M.c)/M.b,_=Math.hypot(y,v),S=Tn(1.08,.86,_+(Mn(h/220,f/220,2)-.5)*.18);S>m&&(m=S,d={i:M,e:_})}return d?{k:m,h:d.i.h,e:d.e,i:d.i,dx:h-d.i.x,dz:f-d.i.z}:null}function c(h,f,d){let m=0,M=0,p=0;for(let g of n){if(g.island!==d)continue;let y=h-g.x,v=f-g.z,_=y*y+v*v;if(_>9*g.r*g.r)continue;let S=Math.sqrt(_)/g.r,w=Math.exp(-2.2*S*S),b=1+((g.h>250?.72+.36*Su(h/900+g.r,f/900):.9+.15*Mn(h/300,f/300,2))-1)*Tn(0,.3,S),A=(g.h-i.waterLevel-6)*w*b;m+=A,A>M&&(M=A),g.granite?p=Math.max(p,Tn(.4,.8,A/g.h)*Tn(.42,.7,Su(h/180,f/180)*.7+Mn(h/90,f/90,2)*.45)):g.h>300&&(p=Math.max(p,Tn(.45,.85,A/g.h)*Tn(.25,.6,Su(h/250,f/250))))}return{h:M+.15*(m-M),rock:p}}function u(h,f){let d=a(h,f),m=d.d,M=Tn(250,2600,m),p=d.level+4+3*Mn(h/600,f/600,3)+i.hillAmplitude*M*(Mn(h/2400+7,f/2400,4)-.25),g=c(h,f,!1),y=Math.max(p,d.level+3)+g.h,v=d.level+.8+Math.max(0,m)*.07+Math.max(0,m-90)*.6;m<0?y=d.level-2.5+2.5*Tn(-25,0,m):y=Math.min(y,v);let _=m<0?1:0,S=Tn(160,20,m)*(1-M),w=g.rock,x=l(h,f);if(x&&x.k>0){let C=d.level+.6+x.h*(.55+.45*(1-Math.min(1,x.e*x.e)))+1.2*Mn(h/120,f/120,2),I=c(h,f,!0),D=d.level-2.5+(C-d.level+2.5)*x.k+I.h*x.k;D>y&&(y=D,_=D<d.level+.05?1:0,S=Math.max(Tn(.72,.98,x.e),.12)*(1-Tn(8,25,I.h)),w=Math.max(w,Tn(10,30,I.h)*.5))}let b=d.fx,A=d.fz;if(x&&x.e<1.6){let{i:C}=x,I=(x.dx*C.c+x.dz*C.s)/C.a,D=(-x.dx*C.s+x.dz*C.c)/C.b,L=I*C.c/C.a-D*C.s/C.b,k=I*C.s/C.a+D*C.c/C.b,V=Math.hypot(L,k)||1;L/=V,k/=V;let z=Tn(1.6,1,x.e),Y=b*L+A*k;b-=L*Y*z,A-=k*Y*z;let R=Math.hypot(b,A)||1;b/=R,A/=R}let E=_?(d.han?i.flowSpeed.han:i.flowSpeed.stream)*Tn(.2,2.2,d.level-y):0;return{h:y,surface:Math.max(y,d.level),depth:y-d.level,water:_,sand:S,rock:w,shore:m,level:d.level,flowX:b*E,flowZ:A*E}}return{sample:u,mountains:n,islands:s,segs:r}}function Jp(i,e,t,n){let s=Math.log(n/t)/(i-1),r=new Float32Array(1+i*e),o=new Float32Array(r.length),a=1;for(let c=0;c<i;c++){let u=t*Math.exp(s*c),h=c%2*.5;for(let f=0;f<e;f++){let d=(f+h)/e*Math.PI*2;r[a]=Math.cos(d)*u,o[a]=Math.sin(d)*u,a++}}let l=[];for(let c=0;c<e;c++)l.push(0,1+(c+1)%e,1+c);for(let c=0;c<i-1;c++){let u=1+c*e,h=u+e;for(let f=0;f<e;f++){let d=(f+1)%e;l.push(u+f,u+d,h+f),l.push(u+d,h+d,h+f)}}return{xs:r,zs:o,index:l}}function Mo(i){return i*i*.87/(2*6371e3)}function Qp(i,e,t,n,s,r,o=6e3){let a=u=>i.sample(e+n*u,t+s*u).water>.5,l=0;for(;l<o&&!a(l);)l+=4;if(l>=o)return{x:0,z:0};let c=Math.max(0,l-4);for(;l-c>.1;){let u=(c+l)/2;a(u)?l=u:c=u}return{x:n*(l-r),z:s*(l-r)}}function $p(i,e){return!e.x&&!e.z?i:{...i,shift:e,sample:(t,n)=>i.sample(t+e.x,n+e.z)}}var e0=[[15,{grass:"#9d916c",reed:"#b9ab84",decid:"#6f6457",pine:"#37452f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}],[75,{grass:"#9a8f66",reed:"#b5a57c",decid:"#6d6152",pine:"#3a4a31",sand:"#c4b797",rock:"#a29e95",water:"#4f5e62"}],[105,{grass:"#8fa45c",reed:"#a7a87a",decid:"#93a466",pine:"#3e5233",sand:"#c4b797",rock:"#a29e95",water:"#4d6063"}],[135,{grass:"#6f9a45",reed:"#86a05c",decid:"#5f8a3e",pine:"#3a5230",sand:"#c2b593",rock:"#9f9b92",water:"#4a5e60"}],[200,{grass:"#5f8a3a",reed:"#6f9248",decid:"#3f6a2f",pine:"#344a2c",sand:"#c2b593",rock:"#9f9b92",water:"#4b5f5c"}],[260,{grass:"#79904a",reed:"#93995c",decid:"#4f7134",pine:"#354b2d",sand:"#c2b593",rock:"#9f9b92",water:"#4b5d5e"}],[292,{grass:"#ad9a5c",reed:"#c2ad78",decid:"#a5713a",pine:"#3a4c2f",sand:"#c4b797",rock:"#a29e95",water:"#4b5a5f"}],[318,{grass:"#a49470",reed:"#bcaa82",decid:"#87674a",pine:"#384a2f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}],[345,{grass:"#9e926d",reed:"#baac85",decid:"#716558",pine:"#37452f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}]],t0=Object.keys(e0[0][1]),Ql=e0.map(([i,e])=>[i,Object.fromEntries(t0.map(t=>[t,new Te(e[t])]))]);function n0(i,e,t){return Math.round((Date.UTC(i,e-1,t)-Date.UTC(i,0,1))/864e5)+1}function i0(i){let e=Ql.length,t=e-1;for(let h=0;h<e;h++)Ql[h][0]<=i&&(t=h);let[n,s]=Ql[t],[r,o]=Ql[(t+1)%e],a=r<=n?r+365:r,l=i<n?i+365:i,c=Math.min(1,Math.max(0,(l-n)/(a-n))),u={};for(let h of t0)u[h]=s[h].clone().lerp(o[h],c);return u}function s0(i){let e=(t,n,s)=>Math.min(1,Math.max(0,(s-t)/(n-t)));return i<200?e(100,128,i):1-e(295,330,i)}var ur=[[15,"#8c8660"],[70,"#9c975e"],[100,"#a7bf5a"],[140,"#7fa046"],[260,"#7d9a44"],[300,"#b3a54a"],[335,"#8c8660"]];function bu(i){let e=ur.length-1;for(let l=0;l<ur.length;l++)ur[l][0]<=i&&(e=l);let[t,n]=ur[e],[s,r]=ur[(e+1)%ur.length],o=s<=t?s+365:s,a=i<t?i+365:i;return new Te(n).lerp(new Te(r),Math.min(1,Math.max(0,(a-t)/(o-t))))}function o0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=r0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let M=0;M<o[u].length;++M)d.push(o[u][M][f]);let m=r0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function r0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let M=u.getComponent(f,m);a.setComponent(f+h,m,M)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function a0(i){let e=i*2654435761>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}var QM={broad:{trunk:3,radius:.27,depth:3,kids:[3,4],spread:40,ratio:.72,up:.22,bend:.18,leaf:2,leafSize:1.9,twig:1,twigSize:2.4,bark:[.33,.29,.25]},vase:{trunk:2.4,radius:.3,depth:3,kids:[3,4],spread:30,ratio:.74,up:.38,bend:.14,leaf:2,leafSize:1.8,twig:1,twigSize:2.3,bark:[.36,.33,.29]},pine:{trunk:6.5,radius:.23,pine:!0,bark:[.45,.27,.18]},willow:{trunk:2.6,radius:.34,depth:3,kids:[3,4],spread:38,ratio:.7,up:.3,bend:.22,willow:!0,bark:[.34,.31,.26]}},$l=new O(0,1,0);function l0(i,e){let t=QM[i],n=a0(e+i.length*101),s={pos:[],nor:[],col:[]},r={pos:[],nor:[],uv:[],card:[]},o=[],a=new O,l=new O,c=new O,u=new O;function h(v,_,S,w,x,b){u.subVectors(_,v).normalize(),c.copy(Math.abs(u.y)<.9?$l:a.set(1,0,0)).cross(u).normalize();let A=l.copy(u).cross(c).normalize(),E=(C,I,D)=>{let L=D/x*Math.PI*2,k=c.x*Math.cos(L)+A.x*Math.sin(L),V=c.y*Math.cos(L)+A.y*Math.sin(L),z=c.z*Math.cos(L)+A.z*Math.sin(L);return[C.x+k*I,C.y+V*I,C.z+z*I,k,V,z]};for(let C=0;C<x;C++){let I=E(v,S,C),D=E(v,S,C+1),L=E(_,w,C),k=E(_,w,C+1);for(let V of[I,L,D,D,L,k])s.pos.push(V[0],V[1],V[2]),s.nor.push(V[3],V[4],V[5]),s.col.push(t.bark[0]*b,t.bark[1]*b,t.bark[2]*b)}}function f(v,_,S,w,x,b,A,E){let C=b%2*.5,I=b<2?.5:0,D=n(),k=[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]].map(([V,z,Y,R])=>({p:[v.x+w.x*V*_+x.x*z*S,v.y+w.y*V*_+x.y*z*S,v.z+w.z*V*_+x.z*z*S],uv:[C+Y*.5,I+R*.5]}));for(let V of[0,1,2,0,2,3])r.pos.push(...k[V].p),r.uv.push(...k[V].uv),r.nor.push(0,0,0),r.card.push(A,D,E)}function d(){let v=new O(n()-.5,n()-.5,n()-.5).normalize(),_=new O(n()-.5,n()-.5,n()-.5).cross(v).normalize();return[v,_]}function m(v,_,S,w,x){let b=x<=1?2:1,A=v.clone(),E=_.clone(),C=x===0?7:x===1?5:4;for(let D=0;D<b;D++){E.add(new O((n()-.5)*t.bend,t.up*.5,(n()-.5)*t.bend)).normalize();let L=A.clone().addScaledVector(E,S/b),k=w*(1-.35*(D/b)),V=w*(1-.35*((D+1)/b));h(A,L,k,V,C,.85+.3*n()),A=L}if(x>=t.depth){o.push({p:A,d:E});return}let I=t.kids[0]+Math.floor(n()*(t.kids[1]-t.kids[0]+1));for(let D=0;D<I;D++){let L=x===0?1:.55+.45*n(),k=v.clone().lerp(A,L),V=D*2.39996+n()*.6,z=(t.spread+(n()-.5)*16)*Math.PI/180,Y=E.clone(),R=new O().copy(Math.abs(Y.y)<.9?$l:new O(1,0,0)).cross(Y).normalize(),N=Y.clone().cross(R).normalize(),W=Y.clone().multiplyScalar(Math.cos(z)).addScaledVector(R,Math.sin(z)*Math.cos(V)).addScaledVector(N,Math.sin(z)*Math.sin(V)).normalize();m(k,W,S*(t.ratio+(n()-.5)*.12),w*.62,x+1)}}if(t.pine){let v=new O((n()-.5)*.35,1,(n()-.5)*.35).normalize(),_=new O(0,-.3,0),S=v.clone(),w=5;for(let x=0;x<w;x++){S.add(new O((n()-.5)*.25,.15,(n()-.5)*.25)).normalize();let b=_.clone().addScaledVector(S,(t.trunk+1.5)/w);if(h(_,b,t.radius*(1-.7*x/w),t.radius*(1-.7*(x+1)/w),6,x<2?.75:1.1),x>=2){let A=2+Math.floor(n()*2);for(let E=0;E<A;E++){let C=n()*Math.PI*2,I=new O(Math.cos(C),.25+n()*.35,Math.sin(C)).normalize(),D=(1.6+n()*1.8)*(1.15-x/w*.4),L=b.clone().addScaledVector(I,D);h(b,L,t.radius*.3,.03,4,1),o.push({p:L,d:I})}}_=b}o.push({p:_.clone(),d:$l.clone()});for(let x of o)for(let b=0;b<3;b++){let A=x.p.clone().add(new O((n()-.5)*1.1,(n()-.3)*.5,(n()-.5)*1.1)),E=new O(n()-.5,(n()-.5)*.3,n()-.5).normalize(),C=new O(n()-.5,.35+n()*.3,n()-.5).cross(E).normalize();f(A,2+n()*.8,1.3+n()*.5,E,C,2,2,.5)}}else{m(new O(0,-.3,0),new O((n()-.5)*.12,1,(n()-.5)*.12).normalize(),t.trunk+.3,t.radius,0);for(let v of o){if(t.willow){let _=new O(v.p.x,0,v.p.z),S=_.length();for(let w=0;w<2;w++){let x=S>.1?Math.atan2(_.z,_.x)+Math.PI/2+(n()-.5)*1.2:n()*Math.PI*2,b=new O(Math.cos(x),0,Math.sin(x)),A=1.8+n()*1.4,E=v.p.clone().add(new O((n()-.5)*.6,-A/2+.3,(n()-.5)*.6));f(E,.9+n()*.4,A,b,$l,3,3,1.4)}continue}for(let _=0;_<t.twig;_++){let[S,w]=d();f(v.p.clone().addScaledVector(v.d,.6),t.twigSize,t.twigSize,S,w,1,0,.6)}for(let _=0;_<t.leaf;_++){let[S,w]=d(),x=v.p.clone().add(new O((n()-.5)*1.2,(n()-.2)*.9,(n()-.5)*1.2));f(x,t.leafSize*(.85+.3*n()),t.leafSize*(.85+.3*n()),S,w,0,1,1)}}}let M=new O;for(let v of o)M.add(v.p);M.divideScalar(Math.max(1,o.length)),M.y-=.8;let p=new O;for(let v=0;v<r.pos.length;v+=3)p.set(r.pos[v]-M.x,r.pos[v+1]-M.y,r.pos[v+2]-M.z).normalize(),p.y=p.y*.7+.3,p.normalize(),r.nor[v]=p.x,r.nor[v+1]=p.y,r.nor[v+2]=p.z;let g=new Ct;g.setAttribute("position",new ot(s.pos,3)),g.setAttribute("normal",new ot(s.nor,3)),g.setAttribute("color",new ot(s.col,3));let y=new Ct;return y.setAttribute("position",new ot(r.pos,3)),y.setAttribute("normal",new ot(r.nor,3)),y.setAttribute("uv",new ot(r.uv,2)),y.setAttribute("aCard",new ot(r.card,3)),g.computeBoundingSphere(),y.computeBoundingSphere(),{bark:g,cards:y}}function c0(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i*2;let t=e.getContext("2d"),n=a0(7),s=a=>`rgb(${a},${a},${a})`;t.save(),t.translate(0,0);for(let a=0;a<420;a++){let l=n()*Math.PI*2,c=Math.sqrt(n())*i*.44,u=i/2+Math.cos(l)*c,h=i/2+Math.sin(l)*c*.9,f=(h-i*.1)/(i*.8);t.fillStyle=s(Math.round(150+105*(1-f*.6)*(.75+.25*n()))),t.beginPath(),t.ellipse(u,h,4+n()*5,2+n()*2.5,n()*Math.PI,0,Math.PI*2),t.fill()}t.restore(),t.save(),t.translate(i,0),t.strokeStyle=s(225),t.lineCap="round";let r=(a,l,c,u,h,f)=>{let d=a+Math.cos(c)*u,m=l-Math.sin(c)*u;if(t.lineWidth=h,t.beginPath(),t.moveTo(a,l),t.lineTo(d,m),t.stroke(),f>=5)return;let M=2+(n()<.4?1:0);for(let p=0;p<M;p++)r(d,m,c+(n()-.5)*1.3,u*(.62+n()*.15),Math.max(.6,h*.65),f+1)};for(let a=0;a<4;a++)r(i/2+(n()-.5)*30,i-4,Math.PI/2+(n()-.5)*.9,i*.22,3,0);t.restore(),t.save(),t.translate(0,i),t.lineCap="round";for(let a=0;a<46;a++){let l=i*.12+n()*i*.76,c=i*.2+n()*i*.6;t.strokeStyle=s(Math.round(150+n()*100)),t.lineWidth=1.4;for(let u=0;u<26;u++){let h=n()*Math.PI*2,f=10+n()*14;t.beginPath(),t.moveTo(l,c),t.lineTo(l+Math.cos(h)*f,c+Math.sin(h)*f*.6),t.stroke()}}t.restore(),t.save(),t.translate(i,i);for(let a=0;a<64;a++){let l=10+n()*(i-20),c=2+n()*i*.3,u=(i-c)*(.45+n()*.5),h=(n()-.5)*.25;t.strokeStyle=s(Math.round(170+n()*80)),t.fillStyle=t.strokeStyle,t.lineWidth=2,t.beginPath(),t.moveTo(l,c);for(let d=0;d<u;d+=6)l+=h*6+(n()-.5)*1.5,c+=6,t.lineTo(l,c);t.stroke();let f=c-u;for(let d=0;d<u;d+=5)t.fillRect(l-h*(u-d)-1.5+(n()-.5)*4,f+d,2.5,4)}t.restore();let o=new Cn(e);return o.colorSpace=Ot,o.anisotropy=2,o}var h0=4e3,$M=6500,eS=45,u0=i=>Math.max(4.5,i*.012),tS=i=>Math.max(7,i*.03),nS=520,iS={decid:[["broad",1],["broad",2],["vase",3]],pine:[["pine",1],["pine",2]],willow:[["willow",1],["willow",2]]};function $n(i,e){let t=Math.imul(i^2654435769,2246822507)^Math.imul(e+17,3266489909);return t=Math.imul(t^t>>>15,668265263),((t^t>>>13)>>>0)/4294967295}function wu(i){let e=i.getAttribute("position").count;return i.setAttribute("color",new Wt(new Float32Array(e*3).fill(1),3)),i}function d0(i){let e=new kr(1,i),t=e.getAttribute("position"),n=new O;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=.82+.3*Mn(n.x*2.3+5,n.z*2.3+n.y*1.7,2);t.setXYZ(s,n.x*r,n.y*r*.85,n.z*r)}return e.computeVertexNormals(),wu(e)}function sS(){let i=new Ks(.42,.62,7,1,!0).translate(0,.31,0),e=new Ks(.3,.5,7,1,!0).translate(0,.62,0),t=o0([i.toNonIndexed(),e.toNonIndexed()]);return t.computeVertexNormals(),wu(t)}function f0(i,{model:e,groundY:t,siteH:n,shading:s}){let r=[],o=i?.quality?.tier==="low"?1.4:1,a=0;for(let R=eS;R<$M;R+=u0(R)*o){let N=u0(R)*o,W=Math.min(1,(N/tS(R))**2),re=Math.max(8,Math.round(Math.PI*2*R/N));for(let fe=0;fe<re;fe++){a++;let q=(fe+$n(a,1))/re*Math.PI*2,te=R+($n(a,2)-.5)*N,G=Math.cos(q)*te,B=Math.sin(q)*te,X=e.sample(G,B);if(X.water>.5||X.rock>.5)continue;let oe=X.h-X.level,le=Math.min(1,Math.max(0,(oe-12)/18+(Mn(G/160,B/160,3)-.5)*.8))*(1-X.sand*.9),ee=X.shore>0&&X.shore<70?1-X.shore/70:0,ve=null,ye=$n(a,3),ge=Math.min(1,le*1.6)*.96,Oe=ye<ge;if(Oe?ve=Mn(G/260+31,B/260,3)*.7+Mn(G/900,B/900+7,2)*.3>.4+$n(a,4)*.14?"pine":"decid":te<h0&&ye<ge+(ee*.35+X.sand*.04)*W?ve="willow":te<h0&&$n(a,10)<.035*W&&(ve=$n(a,5)<.6?"decid":"willow"),!ve)continue;let ke=te<nS,Ce=ke?1:1+te/2200,Le=t+(X.h-n)-Mo(te)-(ke?.1:.4),Xe=(.8+.4*$n(a,6))*Ce,Ge=Oe&&!ke?Math.max(3.1*Xe,.62*N*(.9+.25*$n(a,11))):0;r.push({kind:ve,near:ke,x:G,y:Le,z:B,size:Xe,clump:Ge,tone:$n(a,7),turn:$n(a,8)*Math.PI*2,pick:$n(a,9)})}}if(r.length===0)return null;let l=new et,c=new Nt,u=new O,h=new O,f=new O(0,1,0),d=new Qe;d.name="outside-trees";let m=[],M=(R,N)=>(R.count=N,R.frustumCulled=!1,R.instanceMatrix.needsUpdate=!0,m.push(R),d.add(R),R),p=c0();s.card.uniforms.uAtlas.value=p;let g=p?r.filter(R=>R.near):[],y=[];for(let[R,N]of Object.entries(iS))N.forEach(([W,re],fe)=>{let q=g.filter(oe=>oe.kind===R&&Math.floor(oe.pick*N.length)===fe);if(!q.length)return;let te=l0(W,re),G=M(new bn(te.bark,s.bark,q.length),q.length),B=M(new bn(te.cards,s.card,q.length),q.length),X=R==="pine"?1.25:R==="willow"?1.05:1.15;q.forEach((oe,le)=>{c.setFromAxisAngle(f,oe.turn),l.compose(u.set(oe.x,oe.y,oe.z),c,h.setScalar(oe.size*X)),G.setMatrixAt(le,l),B.setMatrixAt(le,l)}),y.push({mine:q,bark:G,cards:B})});let v=p?r.filter(R=>!R.near):r,_=7,S=v.filter(R=>R.clump<_),w=v.filter(R=>R.kind==="pine"),x=v.filter(R=>R.kind!=="pine"),b=x.filter(R=>Math.hypot(R.x,R.z)<1500),A=x.filter(R=>Math.hypot(R.x,R.z)>=1500),E=M(new bn(wu(new oi(.16,.24,1,5).translate(0,.5,0)),s.bark,Math.max(1,S.length)),S.length),C=M(new bn(d0(1),s.bark,Math.max(1,b.length)),b.length),I=M(new bn(d0(0),s.bark,Math.max(1,A.length)),A.length),D=M(new bn(sS(),s.bark,Math.max(1,w.length)),w.length);S.forEach((R,N)=>{let W=R.kind==="pine"?4.2:R.kind==="willow"?2.6:3.6;c.setFromAxisAngle(f,R.turn),l.compose(u.set(R.x,R.y,R.z),c,h.set(R.size*1.3,W*R.size,R.size*1.3)),E.setMatrixAt(N,l)});let L=R=>(N,W)=>{let re=N.kind==="willow";if(c.setFromAxisAngle(f,N.turn),N.clump>=_){let fe=Math.max(5,N.clump*.45),q=(10+5*N.tone)*(1+Math.hypot(N.x,N.z)/6e3);l.compose(u.set(N.x,N.y+q-fe,N.z),c,h.set(N.clump,fe,N.clump))}else{let fe=Math.max((re?3.6:3.1)*N.size,N.clump),q=(re?2.6:3.6)*N.size+fe*(re?.55:.7);l.compose(u.set(N.x,N.y+q,N.z),c,h.set(fe,fe*(re?.9:1.15),fe))}R.setMatrixAt(W,l)};b.forEach(L(C)),A.forEach(L(I)),w.forEach((R,N)=>{if(c.setFromAxisAngle(f,R.turn),R.clump>=_){let W=(13+5*R.tone)*(1+Math.hypot(R.x,R.z)/6e3),re=R.clump/.42;l.compose(u.set(R.x,R.y-1.5,R.z),c,h.set(re,W,re))}else{let W=11*R.size;l.compose(u.set(R.x,R.y+2.2*R.size,R.z),c,h.set(W*.55,W,W*.55))}D.setMatrixAt(N,l)});let k=new Te,V=new Te("#4a3f36"),z=new Te().setRGB(.36,.31,.27);function Y(R,N){for(let q of y)q.mine.forEach((te,G)=>{let B=.82+.36*te.tone;q.bark.setColorAt(G,k.setScalar(B)),q.cards.setColorAt(G,k.setScalar(B))}),q.bark.instanceColor.needsUpdate=!0,q.cards.instanceColor.needsUpdate=!0;let W=s.card.uniforms;W.uLeaf.value=s0(N),W.uLeafColor.value.copy(R.decid),W.uTwigColor.value.copy(z),W.uPineColor.value.copy(R.pine),W.uWillowColor.value.copy(bu(N)),S.forEach((q,te)=>E.setColorAt(te,k.copy(V).multiplyScalar(.8+.4*q.tone)));let re=bu(N),fe=q=>(te,G)=>{te.kind==="willow"?k.copy(re).lerp(R.decid,.4):k.copy(R.decid),q.setColorAt(G,k.multiplyScalar(te.clump>=_?.62+.55*te.tone:.8+.4*te.tone))};b.forEach(fe(C)),A.forEach(fe(I)),w.forEach((q,te)=>D.setColorAt(te,k.copy(R.pine).multiplyScalar(q.clump>=_?.7+.5*q.tone:.85+.3*q.tone)));for(let q of[E,C,I,D])q.instanceColor&&(q.instanceColor.needsUpdate=!0)}return{object3d:d,paint:Y,count:r.length,near:g.length}}var p0=`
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
}`,Tu=`
uniform vec3 uSunDir;
uniform vec3 uSun;
uniform vec3 uAmb;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform float uHazeDist;
uniform float uTime;
${p0}
vec3 lightAt(vec3 n) {
  float ndl = max(dot(n, uSunDir), 0.0);
  return (uAmb * (0.62 + 0.38 * n.y) + uSun * ndl) * RECIPROCAL_PI;
}
// \uBA3C \uACF3\uC77C\uC218\uB85D \uC9C0\uD3C9\uC120 \uD558\uB298\uC0C9\uC73C\uB85C \uD750\uB824\uC838\uC694.
vec3 aerial(vec3 c, float d) {
  float h = 1.0 - exp(-d / uHazeDist);
  return mix(c, uHorizon * vec3(0.95, 0.98, 1.03), h * 0.96);
}`,rS=`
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
}`,oS=`
#include <common>
${Tu}
uniform vec3 uWater;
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
}`,aS=`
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
}`,lS=`
#include <common>
${Tu}
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  float d = length(vWorld - cameraPosition);
  vec3 c = vColor * lightAt(normalize(vN));
  gl_FragColor = vec4(aerial(c, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,cS=`
#include <common>
uniform float uTime;
attribute vec3 aCard; // x: \uC885\uB958(0 \uC794\uAC00\uC9C0, 1 \uC78E, 2 \uC194\uC78E, 3 \uBC84\uB4E4\uAC00\uC9C0), y: \uD310\uB9C8\uB2E4 \uC815\uD55C 0~1 \uAC12, z: \uD754\uB4E4\uB9BC \uC815\uB3C4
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
}`,hS=`
#include <common>
${Tu}
uniform sampler2D uAtlas;
uniform float uLeaf;
uniform vec3 uLeafColor;
uniform vec3 uTwigColor;
uniform vec3 uPineColor;
uniform vec3 uWillowColor;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vTint;
varying float vKind;
varying float vSeed;
void main() {
  // \uC78E\uC740 \uCCA0\uC5D0 \uB530\uB77C \uD310\uC9F8\uB85C \uB3CB\uAC70\uB098 \uB5A8\uC5B4\uC838\uC694.
  if (vKind > 0.5 && vKind < 1.5 && vSeed > uLeaf) discard;
  vec4 t = texture2D(uAtlas, vUv);
  // \uBA40\uC5B4\uC9C0\uBA74 \uAC00\uB294 \uAC00\uC9C0\uAC00 \uD750\uB9BF\uD558\uAC8C \uBB49\uAC1C\uC838\uC694. \uADF8\uB54C\uB294 \uD654\uBA74 \uC810\uB9C8\uB2E4 \uAE30\uC900\uC744 \uD769\uB728\uB824\uC11C, \uB36E\uC778 \uB9CC\uD07C\uB9CC \uC131\uAE00\uAC8C \uBCF4\uC774\uAC8C \uD574\uC694
  // (\uD55C \uB369\uC5B4\uB9AC\uB85C \uAF49 \uCC28\uAC70\uB098 \uD1B5\uC9F8\uB85C \uC0AC\uB77C\uC9C0\uC9C0 \uC54A\uC544\uC694).
  float dist = length(vWorld - cameraPosition);
  float thr = mix(0.45, 0.12 + 0.76 * hash12(gl_FragCoord.xy), smoothstep(15.0, 160.0, dist));
  if (t.a < thr) discard;
  // \uADF8\uB9BC\uC758 \uBE48 \uACF3(\uAC80\uC740\uC0C9)\uC774 \uC11E\uC5EC \uC5B4\uB450\uC6CC\uC9C4 \uC0C9\uC744 \uB418\uC0B4\uB824\uC694.
  t.rgb = min(t.rgb / max(t.a, 0.05), vec3(1.0));
  vec3 base = vKind < 0.5 ? uTwigColor : vKind < 1.5 ? uLeafColor : vKind < 2.5 ? uPineColor : uWillowColor;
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
}`,uS=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww; // \uAC00\uC7A5 \uBA3C \uACF3\uC5D0 \uADF8\uB824\uC694
}`,dS=`
#include <common>
${p0}
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform vec3 uSunDir;
uniform vec3 uSun;
uniform vec4 uCloud; // \uAD6C\uB984 \uB36E\uC778 \uBE44\uC728: x \uB0AE\uC740 \uAD6C\uB984, y \uC911\uAC04 \uAD6C\uB984, z \uB192\uC740 \uAD6C\uB984(\uC0C8\uD138\uAD6C\uB984), w \uC804\uCCB4
uniform vec2 uWind;  // \uBC14\uB78C\uC5D0 \uBC00\uB824\uAC04 \uAC70\uB9AC(m)
varying vec3 vDir;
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
}`;function m0(i){let e={uSunDir:{value:new O(0,1,0)},uSun:{value:new Te},uAmb:{value:new Te},uHorizon:{value:new Te},uZenith:{value:new Te},uHazeDist:{value:i},uTime:{value:0}},t=(c,u,h={},f={})=>new gt({uniforms:{...e,...h},vertexShader:c,fragmentShader:u,...f}),n=t(rS,oS,{uWater:{value:new Te(5003872)}},{vertexColors:!0}),s=t(aS,lS,{},{vertexColors:!0}),r=t(cS,hS,{uAtlas:{value:null},uLeaf:{value:0},uLeafColor:{value:new Te},uTwigColor:{value:new Te},uPineColor:{value:new Te},uWillowColor:{value:new Te}},{side:tn}),o=t(uS,dS,{uCloud:{value:new xt},uWind:{value:new Pe}},{depthWrite:!1,side:1}),a=new Te(.55,.68,.95);function l(c,u){let h=c.sun;e.uSunDir.value.copy(h.dir),e.uSunDir.value.y<.02&&(e.uSunDir.value.y=.02),e.uSunDir.value.normalize(),e.uSun.value.copy(h.color).multiplyScalar(h.illuminance);let f=c.scene.background;f&&f.isColor&&(e.uHorizon.value.copy(f),e.uZenith.value.copy(f).multiply(a),e.uAmb.value.copy(f).multiplyScalar(3)),e.uTime.value=(e.uTime.value+u)%3600;let d=c.weather;if(d){o.uniforms.uCloud.value.set(d.low,d.mid,d.high,d.cover);let m=(d.windDir+180)*Math.PI/180,M=Math.min(25,Math.max(2,d.windSpeed*2.5)),p=o.uniforms.uWind.value;p.x=(p.x-Math.sin(m)*M*u)%2e5,p.y=(p.y+Math.cos(m)*M*u)%2e5}}return{terrain:n,bark:s,card:r,sky:o,uniforms:e,update:l}}function g0(i,e,t){let n=e.riverInFront,s=n&&t.WINDOWS.find(h=>h.id===n.window),r=s&&t.WALLS.find(h=>h.id===s.wall);if(!r)return i;let o=(s.a0+s.a1)/2,[a,,l]=s.facing,c=r.along==="x"?o:a>0?r.x1:r.x0,u=r.along==="x"?l>0?r.z1:r.z0:o;return $p(i,Qp(i,c,u,a,l,n.gap))}function fS(i){let e=i.layout.OUTSIDE,t=new Qe;t.name="outside",t.userData.skipGI=!0,t.userData.noRaycast=!0,t.userData.noAO=!0;let n=g0(jp(e,Ki),e,i.layout),s=-e.floorAboveGround,r=n.sample(0,0).h,o=Jp(e.rings,e.segments,6,e.radius),a=o.xs.length,l=new Float32Array(a*3),c=new Float32Array(a*5),u=new Float32Array(a*2),h=m0(e.hazeDistance);for(let z=0;z<a;z++){let Y=o.xs[z],R=o.zs[z],N=n.sample(Y,R),W=Math.hypot(Y,R);l[z*3]=Y,l[z*3+1]=s+(N.surface-r)-Mo(W),l[z*3+2]=R,c[z*5]=Math.max(-5,Math.min(5,N.depth)),c[z*5+1]=N.sand,c[z*5+2]=N.rock,u[z*2]=N.flowX||0,u[z*2+1]=N.flowZ||0,c[z*5+3]=Mn(Y/160,R/160,3),c[z*5+4]=Mn(Y/260+31,R/260,3)*.7+Mn(Y/900,R/900+7,2)*.3}let f=new Ct;f.setAttribute("position",new Wt(l,3)),f.setIndex(o.index),f.computeVertexNormals();let d=new Float32Array(a*3);f.setAttribute("color",new Wt(d,3));let m=f.getAttribute("normal").array,M=new Float32Array(a*3),p=new Float32Array(a),g=new Float32Array(a);for(let z=0;z<a;z++){let Y=c[z*5+1],R=c[z*5+2],N=c[z*5+3],W=c[z*5+4],re=l[z*3+1]-s+r+Mo(Math.hypot(l[z*3],l[z*3+2])),fe=1-m[z*3+1],q=Math.min(1,Math.max(0,(re-18)/25+fe*6+(N-.5)*.8))*(1-Y*.9);p[z]=q,g[z]=Math.min(1,Math.max(0,(W-.4)*4+.3+fe*1.5)),M[z*3]=c[z*5],M[z*3+1]=q*(1-R),M[z*3+2]=(1-q)*(1-R)*(1-Y*.8)}f.setAttribute("aInfo",new Wt(M,3)),f.setAttribute("aFlow",new Wt(u,2));let y=new je(f,h.terrain);y.name="outside-ground",y.frustumCulled=!1,t.add(y);let v=new Te,_=new Te;function S(z){for(let Y=0;Y<a;Y++){let R=c[Y*5+1],N=c[Y*5+2],W=c[Y*5+3],re=p[Y];_.copy(z.decid).lerp(z.pine,g[Y]),v.copy(z.grass).lerp(_,re),v.lerp(z.reed,R*.75),v.lerp(z.sand,R*.35*(1-re)),v.lerp(z.rock,N),v.multiplyScalar(.86+.28*W),d[Y*3]=v.r,d[Y*3+1]=v.g,d[Y*3+2]=v.b}f.getAttribute("color").needsUpdate=!0}let w=i.layout,x=w.ROOMS.desk,b=w.ROOMS.bed,A=i.materials.get("exterior"),E=(z,Y,R,N)=>{let W=new zt(Y-z,e.floorAboveGround+.5,N-R),re=new je(W,A);return re.position.set((z+Y)/2,s+(e.floorAboveGround+.5)/2-.52,(R+N)/2),re.userData.static=!0,re};t.add(E(-w.T_PART,x.x1+w.T_EXT,-w.T_EXT,x.z1+w.T_EXT)),t.add(E(b.x0-w.T_EXT,-w.T_PART,-w.T_EXT,b.z1+w.T_EXT));let C=null;try{C=f0(i,{model:n,groundY:s,siteH:r,shading:h}),C&&t.add(C.object3d)}catch(z){console.warn("\uB098\uBB34\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",z)}let I=new je(new ls(1e3,32,16),h.sky);I.name="outside-sky",I.frustumCulled=!1,I.renderOrder=-1,t.add(I);let D=-1;function L(){let z=di(i.time.now()),Y=n0(z.year,z.month,z.day);if(Y===D)return;D=Y;let R=i0(Y);S(R),h.terrain.uniforms.uWater.value.copy(R.water),C?.paint(R,Y)}L();let k=0;function V(z){h.update(i,z),I.position.copy(i.camera.position),k+=z,k>2&&(k=0,L())}return{object3d:t,update:V}}var x0=[Yh,Zh,Kh,jh,Jh,Qh,$h,eu,tu,nu,yu,_u,Au,fu];var tc={};an(tc,{create:()=>xS});function v0(){let i=()=>{let h=document.createElement("canvas");return h.width=h.height=1024,h},e=i(),t=i(),n=i(),s=e.getContext("2d"),r=t.getContext("2d"),o=n.getContext("2d"),a=7,l=()=>(a=a*16807%2147483647)/2147483647,c=64;r.fillStyle="#b4b4b4",r.fillRect(0,0,1024,1024);for(let h=0;h<16;h++){let f=-l()*400;for(;f<1024;){let d=420+l()*260;s.fillStyle=`hsl(${33+l()*4} ${30+l()*7}% ${71+l()*6}%)`,s.fillRect(h*c,f,c,d);let m=170+l()*20,M=100+l()*36;r.fillStyle=`rgb(${m},${m},${m})`,r.fillRect(h*c,f,c,d),o.fillStyle=`rgb(${M},${M},${M})`,o.fillRect(h*c,f,c,d);for(let p=0;p<16;p++){let g=h*c+l()*c,y=1+l()*2,v=.02+l()*.03;s.fillStyle=`rgba(120,80,40,${v})`,s.fillRect(g,f,y,d),r.fillStyle=`rgba(0,0,0,${v*2.2})`,r.fillRect(g,f,y,d)}s.fillStyle="rgba(70,45,20,0.28)",s.fillRect(h*c,f+d-1.5,c,1.5),r.fillStyle="rgb(40,40,40)",r.fillRect(h*c,f+d-2,c,2.5),o.fillStyle="rgb(215,215,215)",o.fillRect(h*c,f+d-2,c,2.5),f+=d}s.fillStyle="rgba(70,45,20,0.24)",s.fillRect(h*c,0,1.3,1024),r.fillStyle="rgb(40,40,40)",r.fillRect(h*c-.8,0,2.2,1024),o.fillStyle="rgb(215,215,215)",o.fillRect(h*c-.8,0,2.2,1024)}let u=(h,f)=>{let d=new Cn(h);return d.wrapS=d.wrapT=yn,f&&(d.colorSpace=Ot),d.anisotropy=8,d};return{map:u(e,!0),bump:u(t,!1),roughness:u(n,!1)}}function y0(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=7,n=()=>(t=t*16807%2147483647)/2147483647,s=64;for(let o=0;o<16;o++){let a=-n()*400;for(;a<1024;){let l=420+n()*260;e.fillStyle=`hsl(${33+n()*4} ${30+n()*7}% ${71+n()*6}%)`,e.fillRect(o*s,a,s,l);for(let c=0;c<16;c++)e.fillStyle=`rgba(120,80,40,${.02+n()*.03})`,e.fillRect(o*s+n()*s,a,1+n()*2,l);e.fillStyle="rgba(70,45,20,0.28)",e.fillRect(o*s,a+l-1.5,s,1.5),a+=l}e.fillStyle="rgba(70,45,20,0.24)",e.fillRect(o*s,0,1.3,1024)}let r=new Cn(i);return r.wrapS=r.wrapT=yn,r.colorSpace=Ot,r.anisotropy=8,r}var ec=.07,pS=.012,mS=.05,gS=.015;function xS(i){let e=i.layout,t=e.CEILING_H,n=new Qe;n.name="\uAECD\uB370\uAE30";let s=i.materials.get("wall"),r=i.materials.get("floor");!r.map&&typeof document<"u"&&(r.map=y0(),r.color.set(16777215),r.needsUpdate=!0);let o=(p,g,y,v,_)=>{let S=new _n(g-p,v-y),w=(p+g)/2,x=(y+v)/2,b=S.attributes.position,A=S.attributes.uv;for(let C=0;C<b.count;C++)A.setXY(C,(w+b.getX(C))/2,(x-b.getY(C))/2);let E=new je(S,r);E.rotation.x=-Math.PI/2,E.position.set(w,0,x),E.receiveShadow=!0,E.name=_,E.userData.static=!0,n.add(E)};for(let p of Object.values(e.ROOMS))o(p.x0,p.x1,p.z0,p.z1,`${p.name} \uBC14\uB2E5`);for(let p of e.DOORS){let g=e.WALLS.find(y=>y.id===p.wall);g.exterior||(g.along==="z"?o(g.x0,g.x1,p.a0,p.a1,`${p.name} \uC544\uB798 \uBC14\uB2E5`):o(p.a0,p.a1,g.z0,g.z1,`${p.name} \uC544\uB798 \uBC14\uB2E5`))}let a=i.materials.get("exterior"),l={x1:0,x0:1,z1:4,z0:5},c=p=>{if(!p.exterior)return s;let g=new Set((p.faces??[]).map(v=>v.side)),y=Array(6).fill(s);for(let v of p.along==="x"?["z0","z1"]:["x0","x1"])g.has(v)||(y[l[v]]=a);return y};for(let p of e.WALLS){let g=p.along==="x",y=c(p),v=(S,w,x,b)=>{w-S<1e-4||b-x<1e-4||(g?Fe(n,S,w,x,b,p.z0,p.z1,y,{name:p.id}):Fe(n,p.x0,p.x1,x,b,S,w,y,{name:p.id}))},_=g?p.x0:p.z0;for(let S of vp(e,p.id))v(_,S.a0,0,t),v(S.a0,S.a1,0,S.y0),v(S.a0,S.a1,S.y1,t),_=S.a1;v(_,g?p.x1:p.z1,0,t);for(let S of p.faces??[]){let w=e.DOORS.filter(k=>k.wall===p.id).sort((k,V)=>k.a0-V.a0),x=S.a0,b=(k,V)=>{if(V-k<.02)return;let z=pS,Y=i.materials.get("baseboard"),R;S.side==="z1"?R=Fe(n,k,V,0,ec,p.z1,p.z1+z,Y,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):S.side==="z0"?R=Fe(n,k,V,0,ec,p.z0-z,p.z0,Y,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):S.side==="x1"?R=Fe(n,p.x1,p.x1+z,0,ec,k,V,Y,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):R=Fe(n,p.x0-z,p.x0,0,ec,k,V,Y,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}),R.userData.noAO=!0},A=k=>k.kind==="entrance"?0:e.DOOR_SPEC.casing??0;for(let k of w)k.a1<=S.a0||k.a0>=S.a1||(b(x,k.a0-A(k)),x=k.a1+A(k));b(x,S.a1);let E=gS,C=i.materials.get("moulding"),I=t-mS,D={cast:!1,name:"\uCC9C\uC7A5 \uBAB0\uB529"},L;S.side==="z1"?L=Fe(n,S.a0,S.a1,I,t,p.z1,p.z1+E,C,D):S.side==="z0"?L=Fe(n,S.a0,S.a1,I,t,p.z0-E,p.z0,C,D):S.side==="x1"?L=Fe(n,p.x1,p.x1+E,I,t,S.a0,S.a1,C,D):L=Fe(n,p.x0-E,p.x0,I,t,S.a0,S.a1,C,D),L.userData.noAO=!0}}let u=e.WALLS.flatMap(p=>[p.x0,p.x1]),h=e.WALLS.flatMap(p=>[p.z0,p.z1]),f=Math.min(...u),d=Math.max(...u),m=Math.min(...h),M=Math.max(...h);return Fe(n,f,d,t,t+e.T_SLAB,m,M,i.materials.get("ceiling"),{name:"\uCC9C\uC7A5"}),Fe(n,f,d,-e.T_SLAB,-.002,m,M,s,{name:"\uBC14\uB2E5 \uC544\uB798 \uD310",recv:!1}),{object3d:n}}var rc={};an(rc,{create:()=>VS});var nc=class extends Ci{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new zt;e.deleteAttribute("uv");let t=new Pn({side:Yt}),n=new Pn,s=new cs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new bn(e,n,6),a=new Ft;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new je(e,dr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new je(e,dr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new je(e,dr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new je(e,dr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new je(e,dr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new je(e,dr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function dr(i){return new Hr({color:0,emissive:16777215,emissiveIntensity:i})}var Eu=new pn,Ru=new Bn,_0=new O,M0=new WeakMap;function S0(i){let e=[];if(i.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&e.push(r)}),e.length===0)return null;Eu.makeEmpty(),i.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&Eu.expandByObject(r)}),Eu.getBoundingSphere(Ru);let t=Ru.center,n=Math.max(Ru.radius,1),s=[];for(let r of e){let o=M0.get(r);o===void 0&&(o=new hs,o.castShadow=!0,M0.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);let a=o.shadow.camera;a.left=-n,a.right=n,a.top=n,a.bottom=-n,a.near=n*.5,a.far=n*3.5,a.updateProjectionMatrix(),_0.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(t),o.position.copy(t).addScaledVector(_0,n*2),i.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function b0(i,e){for(let{sunLight:t,bakeLight:n}of e)i.remove(n,n.target),t.visible=!0}var Ms=null,So=null,bo=null,wo=null,w0=0,To=null,fr=null,Pu=null,T0=0,A0=0,E0=0,Ss=null,R0=0,C0=new O,P0=new O,Cu=new pn,_s=null,ic=1,Ao=class extends ai{constructor(e=1,t=1,n=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=e,this.height=t,this.depth=n,this.resolution=new O(s!==void 0?s:Math.max(1,Math.round(e)),r!==void 0?r:Math.max(1,Math.round(t)),o!==void 0?o:Math.max(1,Math.round(n))),this.boundingBox=new pn,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(e,t,n,s){let r=this.position,o=this.resolution,a=this.width,l=this.height,c=this.depth;return s.set(r.x-a/2+(e+.5)*a/o.x,r.y-l/2+(t+.5)*l/o.y,r.z-c/2+(n+.5)*c/o.z),s}updateBoundingBox(){P0.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,P0)}bake(e,t,n={}){let s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:a=0,count:l=r-a,pass:c=0}=n,u=a+l;if(!Number.isInteger(a)||!Number.isInteger(l)||a<0||l<0||u>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&l!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(l===0)return;if(c>0&&a>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),_S(n),MS(r),yS();let h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.autoClear,M=e.xr.enabled,p=e.shadowMap.autoUpdate,g=t.matrixWorldAutoUpdate,y=this.visible,v=this.texture,_=this._renderTarget,S=_.viewport.clone(),w=null;try{this.visible=!0,g===!0&&(t.updateMatrixWorld(!0),t.matrixWorldAutoUpdate=!1),w=S0(t),e.shadowMap.autoUpdate=!1,n.updateShadows!==!1&&(e.shadowMap.needsUpdate=!0);for(let x=c;x<=c+o;x++)this._updateBakeTexture(e,x,a),this._captureProbes(e,t,a,u),this._repackProbes(e,a,u)}finally{_.viewport.copy(S),e.setRenderTarget(h,f,d),e.autoClear=m,e.xr.enabled=M,e.shadowMap.autoUpdate=p,w!==null&&b0(t,w),t.matrixWorldAutoUpdate=g,this.visible=y,this.texture=v}}_updateBakeTexture(e,t,n){if(t===0){this.texture=_s,n===0&&(this._bouncePass=-1);return}if(n===0){let s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),e.initRenderTarget(s),e.initRenderTarget(this._bounceTarget),Cu.min.set(0,0,0),Cu.max.set(s.width,s.height,s.depth),e.copyTextureToTexture(s.texture,this._bounceTarget.texture,Cu),this._bouncePass=t}this.texture=this._bounceTarget.texture}_captureProbes(e,t,n,s){let{x:r,y:o,z:a}=this.resolution,l=r*a;bo.material=wo,wo.uniforms.envMap.value=fr.texture;for(let c=n;c<s;c++){let u=c%r,h=Math.floor(c/l),f=Math.floor(c/r)%a;this.getProbePosition(u,h,f,C0),Pu.position.copy(C0),e.autoClear=!0,Pu.update(e,t);let d=u+h*r+f*r*o;e.autoClear=!1,Ss.viewport.set(0,d,9,1),e.setRenderTarget(Ss),e.render(Ms,So)}}_repackProbes(e,t,n){let{x:s,y:r,z:o}=this.resolution,a=s*o,l=Math.floor(t/a),c=Math.floor(n/a),u=o+2*ic,h=this._renderTarget;for(let f of To)f.uniforms.batchTexture.value=Ss.texture,f.uniforms.resolution.value.copy(this.resolution);for(let f=0;f<o;f++){let d=l*s+wn.clamp(t%a-f*s,0,s),m=c*s+wn.clamp(n%a-f*s,0,s);for(let M=d;M<m;){let p=M%s,g=Math.floor(M/s),y=Math.min(s-p,m-M),v=1;y===s&&(v=Math.min(r-g,Math.floor((m-M)/s))),h.viewport.set(p,g,y,v);for(let _=0;_<7;_++){bo.material=To[_],bo.material.uniforms.sliceZ.value=f;let S=_*u;e.setRenderTarget(h,S+ic+f),e.render(Ms,So),f===0&&(e.setRenderTarget(h,S),e.render(Ms,So)),f===o-1&&(e.setRenderTarget(h,S+ic+o),e.render(Ms,So))}M+=y*v}}}_ensureTextures(){if(this._renderTarget!==null)return;let e=this.resolution,t=e.x,n=e.y,r=7*(e.z+2*ic),o=new Nr(t,n,r,{format:rn,type:globalThis.__ROOM_GI_HALF?vt:sn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}};function I0(){Ms===null&&(So=new Ii(-1,1,1,-1,0,1),bo=new je(new _n(2,2)),Ms=new Ci,Ms.add(bo))}function vS(i){I0(),i!==w0&&(wo!==null&&wo.dispose(),wo=new gt({precision:"highp",defines:{CUBEMAP_SIZE:i},uniforms:{envMap:{value:null}},vertexShader:`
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
			`}),w0=i)}function yS(){if(To!==null)return;I0();let i=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;To=[];for(let e=0;e<7;e++)To[e]=new gt({precision:"highp",defines:{TEXTURE_INDEX:e},uniforms:{batchTexture:{value:null},resolution:{value:new O},sliceZ:{value:0}},vertexShader:i,fragmentShader:`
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
			`})}function _S(i){_s===null&&(_s=new Ri(new Uint16Array(4),1,1,1),_s.type=vt,_s.minFilter=Dt,_s.magFilter=Dt,_s.needsUpdate=!0);let{cubemapSize:e=8,near:t=.1,far:n=100}=i;(fr===null||e!==T0||t!==A0||n!==E0)&&(fr!==null&&fr.dispose(),fr=new vs(e,{type:vt}),Pu=new Yi(t,n,fr),T0=e,A0=t,E0=n),vS(e)}function MS(i){(Ss===null||R0!==i)&&(Ss!==null&&Ss.dispose(),Ss=new bt(9,i,{type:globalThis.__ROOM_GI_HALF?vt:sn,minFilter:Rt,magFilter:Rt,depthBuffer:!1}),R0=i)}var SS=new Te(.82,.9,1),bS=.47,wS=16,TS=1,Iu=6,L0=5,AS=2,ES=6,RS=5,CS=10;function D0(i){let e=i.view.gl,t=!!e.getExtension("EXT_color_buffer_float")&&!!e.getExtension("OES_texture_float_linear"),n=!!e.getExtension("EXT_color_buffer_half_float")||!!e.getExtension("EXT_color_buffer_float");if(!t&&!n)return null;t||(globalThis.__ROOM_GI_HALF=!0);let s=i.layout,r=s.CEILING_H,o=i.renderer,a=i.scene,l={cubemapSize:wS,near:.04,far:80,updateShadows:!1},c=0,u=Object.values(s.ROOMS).map(G=>{let X=G.x1-G.x0+.14,oe=G.z1-G.z0+2*.07,le=Oe=>Math.max(3,Math.round(Oe/bS)),ee=()=>{let Oe=new Ao(X,r,oe,le(X),le(r),le(oe));return Oe.position.set((G.x0+G.x1)/2,r/2,(G.z0+G.z1)/2),Oe.updateBoundingBox(),Oe.name=`${G.name} \uBC18\uC0AC\uAD11`,Oe._ensureTextures(),a.add(Oe),Oe},ve=ee(),ye=ee();ve.priority=++c,ye.priority=0;let ge=ve.resolution.x*ve.resolution.y*ve.resolution.z;return{room:G,front:ve,back:ye,total:ge}}),h=s.WALLS.flatMap(G=>[G.x0,G.x1]),f=s.WALLS.flatMap(G=>[G.z0,G.z1]),d=Math.min(...h)-.3,m=Math.max(...h)+.3,M=Math.min(...f)-.3,p=Math.max(...f)+.3,g=new Ao(m-d,r+.4,p-M,Math.round((m-d)/.6),4,Math.round((p-M)/.6));g.position.set((d+m)/2,r/2,(M+p)/2),g.updateBoundingBox(),g.name="\uD2C8\uC0C8 \uBC18\uC0AC\uAD11",g.priority=-1,g._ensureTextures(),a.add(g);let y=g.resolution.x*g.resolution.y*g.resolution.z,v=-1,_=[],S=i.materials.get("floor"),w=S.color.clone(),x=G=>{_.length=0,a.traverse(B=>{B.userData.skipGI&&B.visible&&(B.visible=!1,_.push(B))}),i.sun.isUp||S.color.copy(w).multiply(SS);try{G()}finally{for(let B of _)B.visible=!0;S.color.copy(w)}},b=new Ri(new Uint16Array(4),1,1,1);b.format=rn,b.type=vt,b.needsUpdate=!0;let A=G=>G._renderTarget.texture,E=()=>[g,...u.flatMap(G=>[G.front,G.back])],C=[],I=G=>{let B=E();C.length=0;for(let X of B)C.push(X.texture),X.texture=b;try{G()}finally{B.forEach((X,oe)=>{X.texture=C[oe]})}},D=G=>{G.back.priority=++c;let B=G.front;G.front=G.back,G.back=B,G.front.texture=A(G.front),G.back.texture=A(G.back)};function L(G,B,X,oe,le){let ee=()=>G.back.bake(o,a,{...l,...le,start:B,count:X,pass:0});oe?I(ee):ee(),B+X>=G.total&&D(G)}let k=[],V=0,z=6,Y=!1,R=i.versions.gi;function N(G){let B;if(G)B=(u.indexOf(G)+1)%u.length;else{let X=i.camera.position;B=u.findIndex(({room:oe})=>X.x>=oe.x0&&X.x<=oe.x1&&X.z>=oe.z0&&X.z<=oe.z1)}return B>0?[...u.slice(B),...u.slice(0,B)]:u}let W=(G,B,X=L0)=>{let oe=[];for(let le=0;le<X;le++)for(let ee of G)oe.push({r:ee,dark:!1,urgent:B&&le===0});return oe.push({dark:!1,urgent:!1}),oe};function re(G){if(G){for(let X of u)X.front.texture=b;g.texture=b}let B=N();k=B.map(X=>({r:X,dark:!0,urgent:!0})),g.texture===b&&k.push({dark:!0,urgent:!0}),k.push(...W(B,!0)),V=0}function fe(G=L0){let B=k.slice(0,1),X=k.slice(1).filter(ee=>ee.dark),oe=[...B,...X].filter(ee=>ee.r).pop(),le=k.filter(ee=>ee.r&&!ee.dark).length/u.length;k=[...B,...X,...W(N(oe&&oe.r),!1,Math.max(G,Math.ceil(le)))]}function q(G){for(let B of E())B.texture=A(B);k=[],V=0,o.shadowMap.needsUpdate=!0,x(()=>{u.forEach((B,X)=>L(B,0,B.total,!0,{updateShadows:X===0}));for(let B=0;B<G;B++)for(let X of u)L(X,0,X.total,!1);g.bake(o,a,{...l,bounces:0})})}function te(){let G=k[0];if(!G)return;let B=G.r?G.r.total:y,X=Math.min(z,B-V),oe=performance.now();x(()=>{if(G.r)L(G.r,V,X,G.dark);else{let ve=()=>g.bake(o,a,{...l,start:V,count:X,pass:0});G.dark?I(ve):ve()}});let le=performance.now()-oe,ee=G.urgent?CS:RS;le>ee*1.3&&z>1?z--:le<ee*.6&&z<48&&z++,V+=X,V>=B&&(V=0,G.r||(g.texture=A(g)),k.shift())}return{half:!t,get busy(){return k.length>0},get pending(){return k.length},probes:u.reduce((G,B)=>G+B.total,0)+y,refresh(G=!1,B=!1){G?re(B):fe(AS)},rebake(G=Iu){q(G)},finish(){for(let G=0;G<1e5&&k.length>0;G++)te()},update(G=!1){if(!Y){Y=!0;let B=i.busy("\uBC18\uC0AC\uAD11 \uACC4\uC0B0");q(i.params.capture?Iu:TS),i.params.capture||fe(),B(),R=i.versions.gi;return}if(i.versions.gi!==R&&(R=i.versions.gi,fe(ES)),i.params.capture){k.length>0&&q(Iu);return}G||te()}}}var Un=24,PS=.4,IS=.04,LS=5,DS=1.6,NS=.1,US=.4,N0=.05,sc=[{dir:[1,0,0],up:[0,1,0]},{dir:[-1,0,0],up:[0,1,0]},{dir:[0,1,0],up:[0,0,1]},{dir:[0,-1,0],up:[0,0,-1]},{dir:[0,0,1],up:[0,1,0]},{dir:[0,0,-1],up:[0,1,0]}];function U0(i){let e=i.renderer,t=!!i.view.gl.getExtension("EXT_color_buffer_float"),n=new bt(Un,Un,{type:t?sn:vt}),s=t?new Float32Array(Un*Un*4):new Uint16Array(Un*Un*4),r=Un*Un,o=new Float32Array(r*sc.length),a=new Float32Array(o.length),l=new qt(90,1,.05,100),c=new O,u=new O,h=e.toneMappingExposure,f=!1,d=0,m=new O,M=!0,p=0;function g(w){let x=sc[w];i.camera.getWorldPosition(c),l.position.copy(c),l.up.set(...x.up),l.lookAt(u.set(...x.dir).add(c)),l.far=i.camera.far,l.updateProjectionMatrix();let b=e.getRenderTarget();i.metering=!0,e.setRenderTarget(n),e.render(i.scene,l),e.setRenderTarget(b),i.metering=!1}function y(w){let x=w*r;for(let b=0;b<r;b++){let A=s[b*4],E=s[b*4+1],C=s[b*4+2];t||(A=os.fromHalfFloat(A),E=os.fromHalfFloat(E),C=os.fromHalfFloat(C)),o[x+b]=Math.max(0,.2126*A+.7152*E+.0722*C)||0}}function v(){a.set(o),a.sort();let w=a.length,x=Math.floor(w*.5),b=Math.floor(w*.9),A=0;for(let I=x;I<b;I++)A+=Math.log(Math.max(a[I],1e-5));let E=Math.exp(A/(b-x)),C=Math.max(a[Math.floor(w*.97)],1e-5);h=Math.min(S.max,DS/C,Math.max(IS,S.key/E))}function _(){for(let w=0;w<sc.length;w++)g(w),e.readRenderTargetPixels(n,0,0,Un,Un,s),y(w);v()}let S={key:PS,max:LS,get wanted(){return h},get samples(){return o},size:Un,update(w,x=!1){if(M||i.params.capture){M=!1,_(),e.toneMappingExposure=h;return}d-=w;let b=i.camera.position,A=x&&b.distanceToSquared(m)<N0*N0;if(A||m.copy(b),d<=0&&!f){d=A?US:NS,f=!0;let C=p;p=(p+1)%sc.length,g(C),e.readRenderTargetPixelsAsync(n,0,0,Un,Un,s).then(()=>{y(C),v(),f=!1},()=>{f=!1})}let E=h<e.toneMappingExposure?3.5:1.6;e.toneMappingExposure+=(h-e.toneMappingExposure)*(1-Math.exp(-w*E))}};return S}var{clamp:Ji,smoothstep:Eo,lerp:Lu}=wn,OS=.15,FS=.008,zS=5,BS=2.5,kS=.15,GS=-8;function VS(i){let e=i.layout,t=e.CEILING_H,n=new Qe;n.name="\uC870\uBA85";let s=e.WALLS.flatMap(I=>[I.x0,I.x1]),r=e.WALLS.flatMap(I=>[I.z0,I.z1]),o=new O((Math.min(...s)+Math.max(...s))/2,0,(Math.min(...r)+Math.max(...r))/2),a=Math.hypot(Math.max(...s)-Math.min(...s),Math.max(...r)-Math.min(...r))/2+1.5,l=new hs(16777215,0);l.name="\uD587\uBE5B",l.castShadow=!0,l.shadow.mapSize.set(i.quality.sunShadowSize,i.quality.sunShadowSize),Object.assign(l.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:60}),l.shadow.bias=-3e-4,l.shadow.normalBias=.015,l.shadow.radius=2.5,l.target.position.copy(o),n.add(l,l.target);let c=new Xr(14937343,15130579,0),u=new Yr(16777215,0),h=new cs(16769725,0,0,2);n.add(u);let f=[];for(let I of e.LIGHTS)if(I.kind==="ceiling"){let D=new $s(new Te(1,.96,.91),0,0,1.36,.85,2);D.position.set(I.x,t-.06,I.z),D.target.position.set(I.x,0,I.z),D.castShadow=!0,D.shadow.mapSize.set(i.quality.lampShadowSize,i.quality.lampShadowSize),D.shadow.camera.near=.05,D.shadow.camera.far=9,D.shadow.bias=-6e-4,D.shadow.radius=4,D.name=I.name,n.add(D,D.target),f.push({def:I,light:D,full:11})}else{let D=e.FURNITURE.desk.h,L=new $s(new Te(1,.83,.62),0,0,1,.7,2);L.position.set(I.x-.2,D+.37,I.z),L.target.position.set(I.x-.36,D,I.z),L.name=I.name,n.add(L,L.target),f.push({def:I,light:L,full:1.3})}let d=new or(i.renderer);i.scene.environment=d.fromScene(new nc,.04).texture,d.dispose();let m=new Te(12375018);i.scene.background=m;let M=new Te(14674162),p=new Te().setRGB(.012,.018,.034),g=new Te(15769712),y=U0(i);i.exposure=y;let v=null;try{v=i.params.gi===!1?null:D0(i)}catch(I){console.warn("\uBC18\uC0AC\uAD11\uC744 \uCF1C\uC9C0 \uBABB\uD588\uC5B4\uC694:",I)}i.gi=v,v||n.add(c,h);let _=new O(0,-1,0),S=new O,w=new O(0,-1,0),x=-1,b=new O,A=new Te,E=0;function C(I,D=!1){D||E++;let L=E>=2,k=Ol(i.time.now());S.set(...Vf(k.azimuth,k.elevation));let V=k.elevation,z=Eo(V,-6,6),Y=Ji(1-V/30,0,1),R=i.weather,N=R?Eo(Ji(R.low*.9+R.mid*.6+R.high*.12,0,1),.35,1):0,W=5.5*Eo(V,-1,8)*(.5+.5*Eo(V,0,30))*(1-.88*N);l.color.setRGB(1,.94-.2*Y,.86-.42*Y),l.intensity=W;let re=Math.max(S.y,.03);l.position.copy(o).add(b.set(S.x,re,S.z).normalize().multiplyScalar(30));let fe=0,q=!1,te=!1,G=1-Math.exp(-I*14);for(let le of f){let ee=!!i.state.get(`light.${le.def.id}.on`),ve=ee?le.full:0,ye=Lu(le.light.intensity,ve,I>0?G:1);Math.abs(ye-ve)<le.full*.003?ye=ve:(q=!0,ee||(te=!0)),le.light.intensity=ye,fe+=ye/le.full}let B=Math.max(z,Math.min(1,fe));if(c.intensity=v?0:FS+.04*B+.5*z,u.intensity=v?0:.02*B+.1*z,h.intensity=0,!v&&W>.2&&S.y>.03){let le=null,ee=.15;for(let ve of e.WINDOWS){let ye=ve.facing[0]*S.x+ve.facing[2]*S.z;ye>ee&&(le=ve,ee=ye)}if(le){let ve=e.WALLS.find(Oe=>Oe.id===le.wall),ye=(le.a0+le.a1)/2;ve.along==="x"?b.set(ye,le.sill+.3,le.facing[2]>0?ve.z0:ve.z1):b.set(le.facing[0]>0?ve.x0:ve.x1,le.sill+.3,ye),b.addScaledVector(S,-b.y/S.y);let ge=e.ROOMS[le.room];h.position.set(Ji(b.x,ge.x0+.4,ge.x1-.4),.45,Ji(b.z,ge.z0+.4,ge.z1-.4)),h.color.copy(l.color),h.intensity=.9*W*ee}}if(i.scene.environmentIntensity=v?.1*z:.03*B+.16*z+.07*fe,m.copy(p).lerp(M,z).lerp(g,.55*Ji(1-Math.abs(V-1)/9,0,1)*Eo(V,-8,-2)*(1-.7*N)),N>0){let le=m.r*.3+m.g*.59+m.b*.11;m.lerp(A.setRGB(le,le,le*1.03),.75*N).multiplyScalar(1-.22*N)}let X=i.sun;if(X.azimuth=k.azimuth,X.elevation=V,X.dir.copy(S),X.illuminance=W,X.color.copy(l.color),X.isUp=V>0,(Math.acos(Ji(w.dot(S),-1,1))*wn.RAD2DEG>OS||i.versions.shadows!==x)&&(w.copy(S),x=i.versions.shadows,i.view.requestShadowUpdate()),v&&L){let le=Math.acos(Ji(_.dot(S),-1,1))*wn.RAD2DEG;q?v.refresh(!0,te&&z<kS):le>(V>10?2:.5)&&(_.copy(S),(le>5||V>GS)&&v.refresh(le>5)),v.update(q)}if(L){let le=.65+.35*Ji((V-2)/18,0,1);y.key=(.3+.13*z)*Lu(1,le,z),y.max=Lu(BS,zS,z),y.update(I,!q&&!(v&&v.busy))}}return C(0,!0),{object3d:n,update:C}}var vi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},HS=new Ii(-1,1,1,-1,0,1),Du=class extends Ct{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},WS=new Du,Hn=class{constructor(e){this._mesh=new je(WS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,HS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var oc=class extends cn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gt.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ro=class extends cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ac=class extends cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var lc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Pe);this._width=n.width,this._height=n.height,t=new bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oc(vi),this.copyPass.material.blending=nn,this.timer=new Zr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ro!==void 0&&(o instanceof Ro?n=!0:o instanceof ac&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cc=class extends cn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Co={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Pe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new et},cameraProjectionMatrixInverse:{value:new et},cameraWorldMatrix:{value:new et},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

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
		}`},Po={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},hc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function O0(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=XS(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new O(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ri(s,e,e);return r.wrapS=yn,r.wrapT=yn,r.needsUpdate=!0,r}function XS(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Io={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Nu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Pe},cameraProjectionMatrixInverse:{value:new et},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Nu(i,e,t){let n=qS(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function qS(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new O(Math.cos(r),Math.sin(r),o))}return n}var uc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,d=c-h,m=e-f,M=t-d,p,g;m>M?(p=1,g=0):(p=0,g=1);let y=m-p+u,v=M-g+u,_=m-1+2*u,S=M-1+2*u,w=l&255,x=c&255,b=this.perm[w+this.perm[x]]%12,A=this.perm[w+p+this.perm[x+g]]%12,E=this.perm[w+1+this.perm[x+1]]%12,C=.5-m*m-M*M;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[b],m,M));let I=.5-y*y-v*v;I<0?s=0:(I*=I,s=I*I*this._dot(this.grad3[A],y,v));let D=.5-_*_-S*S;return D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[E],_,S)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(n+c),d=1/6,m=(u+h+f)*d,M=u-m,p=h-m,g=f-m,y=e-M,v=t-p,_=n-g,S,w,x,b,A,E;y>=v?v>=_?(S=1,w=0,x=0,b=1,A=1,E=0):y>=_?(S=1,w=0,x=0,b=1,A=0,E=1):(S=0,w=0,x=1,b=1,A=0,E=1):v<_?(S=0,w=0,x=1,b=0,A=1,E=1):y<_?(S=0,w=1,x=0,b=0,A=1,E=1):(S=0,w=1,x=0,b=1,A=1,E=0);let C=y-S+d,I=v-w+d,D=_-x+d,L=y-b+2*d,k=v-A+2*d,V=_-E+2*d,z=y-1+3*d,Y=v-1+3*d,R=_-1+3*d,N=u&255,W=h&255,re=f&255,fe=this.perm[N+this.perm[W+this.perm[re]]]%12,q=this.perm[N+S+this.perm[W+w+this.perm[re+x]]]%12,te=this.perm[N+b+this.perm[W+A+this.perm[re+E]]]%12,G=this.perm[N+1+this.perm[W+1+this.perm[re+1]]]%12,B=.6-y*y-v*v-_*_;B<0?s=0:(B*=B,s=B*B*this._dot3(this.grad3[fe],y,v,_));let X=.6-C*C-I*I-D*D;X<0?r=0:(X*=X,r=X*X*this._dot3(this.grad3[q],C,I,D));let oe=.6-L*L-k*k-V*V;oe<0?o=0:(oe*=oe,o=oe*oe*this._dot3(this.grad3[te],L,k,V));let le=.6-z*z-Y*Y-R*R;return le<0?a=0:(le*=le,a=le*le*this._dot3(this.grad3[G],z,Y,R)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,h,f,d,m,M=(e+t+n+s)*l,p=Math.floor(e+M),g=Math.floor(t+M),y=Math.floor(n+M),v=Math.floor(s+M),_=(p+g+y+v)*c,S=p-_,w=g-_,x=y-_,b=v-_,A=e-S,E=t-w,C=n-x,I=s-b,D=A>E?32:0,L=A>C?16:0,k=E>C?8:0,V=A>I?4:0,z=E>I?2:0,Y=C>I?1:0,R=D+L+k+V+z+Y,N=o[R][0]>=3?1:0,W=o[R][1]>=3?1:0,re=o[R][2]>=3?1:0,fe=o[R][3]>=3?1:0,q=o[R][0]>=2?1:0,te=o[R][1]>=2?1:0,G=o[R][2]>=2?1:0,B=o[R][3]>=2?1:0,X=o[R][0]>=1?1:0,oe=o[R][1]>=1?1:0,le=o[R][2]>=1?1:0,ee=o[R][3]>=1?1:0,ve=A-N+c,ye=E-W+c,ge=C-re+c,Oe=I-fe+c,ke=A-q+2*c,Ce=E-te+2*c,Le=C-G+2*c,Xe=I-B+2*c,Ge=A-X+3*c,tt=E-oe+3*c,ct=C-le+3*c,ft=I-ee+3*c,Z=A-1+4*c,ht=E-1+4*c,De=C-1+4*c,me=I-1+4*c,Q=p&255,Ie=g&255,_e=y&255,Re=v&255,F=a[Q+a[Ie+a[_e+a[Re]]]]%32,T=a[Q+N+a[Ie+W+a[_e+re+a[Re+fe]]]]%32,K=a[Q+q+a[Ie+te+a[_e+G+a[Re+B]]]]%32,pe=a[Q+X+a[Ie+oe+a[_e+le+a[Re+ee]]]]%32,U=a[Q+1+a[Ie+1+a[_e+1+a[Re+1]]]]%32,$=.6-A*A-E*E-C*C-I*I;$<0?u=0:($*=$,u=$*$*this._dot4(r[F],A,E,C,I));let he=.6-ve*ve-ye*ye-ge*ge-Oe*Oe;he<0?h=0:(he*=he,h=he*he*this._dot4(r[T],ve,ye,ge,Oe));let J=.6-ke*ke-Ce*Ce-Le*Le-Xe*Xe;J<0?f=0:(J*=J,f=J*J*this._dot4(r[K],ke,Ce,Le,Xe));let se=.6-Ge*Ge-tt*tt-ct*ct-ft*ft;se<0?d=0:(se*=se,d=se*se*this._dot4(r[pe],Ge,tt,ct,ft));let xe=.6-Z*Z-ht*ht-De*De-me*me;return xe<0?m=0:(xe*=xe,m=xe*xe*this._dot4(r[U],Z,ht,De,me)),27*(u+h+f+d+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Lo=class i extends cn{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=O0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new bt(this.width,this.height,{type:vt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new gt({defines:Object.assign({},Co.defines),uniforms:Gt.clone(Co.uniforms),vertexShader:Co.vertexShader,fragmentShader:Co.fragmentShader,blending:nn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Vr,this.normalMaterial.blending=nn,this.pdMaterial=new gt({defines:Object.assign({},Io.defines),uniforms:Gt.clone(Io.uniforms),vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new gt({defines:Object.assign({},Po.defines),uniforms:Gt.clone(Po.uniforms),vertexShader:Po.vertexShader,fragmentShader:Po.fragmentShader,blending:nn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new gt({uniforms:Gt.clone(vi.uniforms),vertexShader:vi.vertexShader,fragmentShader:vi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Jr,blendDst:fs,blendEquation:Gn,blendSrcAlpha:jr,blendDstAlpha:fs,blendEquationAlpha:Gn}),this.blendMaterial=new gt({uniforms:Gt.clone(hc.uniforms),vertexShader:hc.vertexShader,fragmentShader:hc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ha,blendSrc:Jr,blendDst:fs,blendEquation:Gn,blendSrcAlpha:jr,blendDstAlpha:fs,blendEquationAlpha:Gn}),this._fsQuad=new Hn(null),this._originalClearColor=new Te,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Zn;s.format=jn,s.type=Di,this.normalRenderTarget=new bt(this.width,this.height,{minFilter:Rt,magFilter:Rt,type:vt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Nu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new uc,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new ri(s,e,e,rn,mn);return r.wrapS=yn,r.wrapT=yn,r.needsUpdate=!0,r}};Lo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var F0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var pr=class i extends cn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bt(r,o,{type:vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new bt(r,o,{type:vt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new bt(r,o,{type:vt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=F0;this.highPassUniforms=Gt.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gt.clone(vi.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:vi.vertexShader,fragmentShader:vi.fragmentShader,premultipliedAlpha:!0,blending:Kr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new si,this._fsQuad=new Hn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new gt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};pr.BlurDirectionX=new Pe(1,0);pr.BlurDirectionY=new Pe(0,1);var Do={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dc=class extends cn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gt.clone(Do.uniforms),this.material=new Js({name:Do.name,uniforms:this.uniforms,vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader}),this._fsQuad=new Hn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===eo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===no?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===io?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===to&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var No={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Pe(1/1024,1/512)}},vertexShader:`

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

		}`},Uo={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Pe(1/1024,1/512)}},vertexShader:`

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

		}`},fc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Pe(1/1024,1/512)}},vertexShader:`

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

		}`};var pc=class extends cn{constructor(){super(),this._edgesRT=new bt(1,1,{depthBuffer:!1,type:vt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new bt(1,1,{depthBuffer:!1,type:vt}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new en,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Dt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new en,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Rt,this._searchTexture.minFilter=Rt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Gt.clone(No.uniforms),this._materialEdges=new gt({defines:Object.assign({},No.defines),uniforms:this._uniformsEdges,vertexShader:No.vertexShader,fragmentShader:No.fragmentShader}),this._uniformsWeights=Gt.clone(Uo.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new gt({defines:Object.assign({},Uo.defines),uniforms:this._uniformsWeights,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._uniformsBlend=Gt.clone(fc.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new gt({uniforms:this._uniformsBlend,vertexShader:fc.vertexShader,fragmentShader:fc.fragmentShader}),this._fsQuad=new Hn(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAIwCAIAAACOVPcQAACBeklEQVR42u39W4xlWXrnh/3WWvuciIzMrKxrV8/0rWbY0+SQFKcb4owIkSIFCjY9AC1BT/LYBozRi+EX+cV+8IMsYAaCwRcBwjzMiw2jAWtgwC8WR5Q8mDFHZLNHTarZGrLJJllt1W2qKrsumZWZcTvn7L3W54e1vrXX3vuciLPPORFR1XE2EomorB0nVuz//r71re/y/1eMvb4Cb3N11xV/PP/2v4UBAwJG/7H8urx6/25/Gf8O5hypMQ0EEEQwAqLfoN/Z+97f/SW+/NvcgQk4sGBJK6H7N4PFVL+K+e0N11yNfkKvwUdwdlUAXPHHL38oa15f/i/46Ih6SuMSPmLAYAwyRKn7dfMGH97jaMFBYCJUgotIC2YAdu+LyW9vvubxAP8kAL8H/koAuOKP3+q6+xGnd5kdYCeECnGIJViwGJMAkQKfDvB3WZxjLKGh8VSCCzhwEWBpMc5/kBbjawT4HnwJfhr+pPBIu7uu+OOTo9vsmtQcniMBGkKFd4jDWMSCRUpLjJYNJkM+IRzQ+PQvIeAMTrBS2LEiaiR9b/5PuT6Ap/AcfAFO4Y3dA3DFH7/VS+M8k4baEAQfMI4QfbVDDGIRg7GKaIY52qAjTAgTvGBAPGIIghOCYAUrGFNgzA7Q3QhgCwfwAnwe5vDejgG44o/fbm1C5ZlYQvQDARPAIQGxCWBM+wWl37ZQESb4gImexGMDouhGLx1Cst0Saa4b4AqO4Hk4gxo+3DHAV/nx27p3JziPM2pVgoiia5MdEzCGULprIN7gEEeQ5IQxEBBBQnxhsDb5auGmAAYcHMA9eAAz8PBol8/xij9+C4Djlim4gJjWcwZBhCBgMIIYxGAVIkH3ZtcBuLdtRFMWsPGoY9rN+HoBji9VBYdwD2ZQg4cnO7OSq/z4rU5KKdwVbFAjNojCQzTlCLPFSxtamwh2jMUcEgg2Wm/6XgErIBhBckQtGN3CzbVacERgCnfgLswhnvqf7QyAq/z4rRZm1YglYE3affGITaZsdIe2FmMIpnOCap25I6jt2kCwCW0D1uAD9sZctNGXcQIHCkINDQgc78aCr+zjtw3BU/ijdpw3zhCwcaONwBvdeS2YZKkJNJsMPf2JKEvC28RXxxI0ASJyzQCjCEQrO4Q7sFArEzjZhaFc4cdv+/JFdKULM4px0DfUBI2hIsy06BqLhGTQEVdbfAIZXYMPesq6VoCHICzUyjwInO4Y411//LYLs6TDa9wvg2CC2rElgAnpTBziThxaL22MYhzfkghz6GAs2VHbbdM91VZu1MEEpupMMwKyVTb5ij9+u4VJG/5EgEMMmFF01cFai3isRbKbzb+YaU/MQbAm2XSMoUPAmvZzbuKYRIFApbtlrfFuUGd6vq2hXNnH78ZLh/iFhsQG3T4D1ib7k5CC6vY0DCbtrohgLEIClXiGtl10zc0CnEGIhhatLBva7NP58Tvw0qE8yWhARLQ8h4+AhQSP+I4F5xoU+VilGRJs6wnS7ruti/4KvAY/CfdgqjsMy4pf8fodQO8/gnuX3f/3xi3om1/h7THr+co3x93PP9+FBUfbNUjcjEmhcrkT+8K7ml7V10Jo05mpIEFy1NmCJWx9SIKKt+EjAL4Ez8EBVOB6havuT/rByPvHXK+9zUcfcbb254+9fydJknYnRr1oGfdaiAgpxu1Rx/Rek8KISftx3L+DfsLWAANn8Hvw0/AFeAGO9DFV3c6D+CcWbL8Dj9e7f+T1k8AZv/d7+PXWM/Z+VvdCrIvuAKO09RpEEQJM0Ci6+B4xhTWr4cZNOvhktabw0ta0rSJmqz3Yw5/AKXwenod7cAhTmBSPKf6JBdvH8IP17h95pXqw50/+BFnj88fev4NchyaK47OPhhtI8RFSvAfDSNh0Ck0p2gLxGkib5NJj/JWCr90EWQJvwBzO4AHcgztwAFN1evHPUVGwfXON+0debT1YeGON9Yy9/63X+OguiwmhIhQhD7l4sMqlG3D86Suc3qWZ4rWjI1X7u0Ytw6x3rIMeIOPDprfe2XzNgyj6PahhBjO4C3e6puDgXrdg+/5l948vF3bqwZetZ+z9Rx9zdIY5pInPK4Nk0t+l52xdK2B45Qd87nM8fsD5EfUhIcJcERw4RdqqH7Yde5V7m1vhNmtedkz6EDzUMF/2jJYWbC+4fzzA/Y+/8PPH3j9dcBAPIRP8JLXd5BpAu03aziOL3VVHZzz3CXWDPWd+SH2AnxIqQoTZpo9Ckc6HIrFbAbzNmlcg8Ag8NFDDAhbJvTBZXbC94P7t68EXfv6o+21gUtPETU7bbkLxvNKRFG2+KXzvtObonPP4rBvsgmaKj404DlshFole1Glfh02fE7bYR7dZ82oTewIBGn1Md6CG6YUF26X376oevOLzx95vhUmgblI6LBZwTCDY7vMq0op5WVXgsObOXJ+1x3qaBl9j1FeLxbhU9w1F+Wiba6s1X/TBz1LnUfuYDi4r2C69f1f14BWfP+p+W2GFKuC9phcELMYRRLur9DEZTUdEH+iEqWdaM7X4WOoPGI+ZYD2+wcQ+y+ioHUZ9dTDbArzxmi/bJI9BND0Ynd6lBdve/butBw8+f/T9D3ABa3AG8W3VPX4hBin+bj8dMMmSpp5pg7fJ6xrBFE2WQQEWnV8Qg3FbAWzYfM1rREEnmvkN2o1+acG2d/9u68GDzx91v3mAjb1zkpqT21OipPKO0b9TO5W0nTdOmAQm0TObts3aBKgwARtoPDiCT0gHgwnbArzxmtcLc08HgF1asN0C4Ms/fvD5I+7PhfqyXE/b7RbbrGyRQRT9ARZcwAUmgdoz0ehJ9Fn7QAhUjhDAQSw0bV3T3WbNa59jzmiP6GsWbGXDX2ytjy8+f9T97fiBPq9YeLdBmyuizZHaqXITnXiMUEEVcJ7K4j3BFPurtB4bixW8wTpweL8DC95szWMOqucFYGsWbGU7p3TxxxefP+r+oTVktxY0v5hbq3KiOKYnY8ddJVSBxuMMVffNbxwIOERShst73HZ78DZrHpmJmH3K6sGz0fe3UUj0eyRrSCGTTc+rjVNoGzNSv05srAxUBh8IhqChiQgVNIIBH3AVPnrsnXQZbLTm8ammv8eVXn/vWpaTem5IXRlt+U/LA21zhSb9cye6jcOfCnOwhIAYXAMVTUNV0QhVha9xjgA27ODJbLbmitt3tRN80lqG6N/khgot4ZVlOyO4WNg3OIMzhIZQpUEHieg2im6F91hB3I2tubql6BYNN9Hj5S7G0G2tahslBWKDnOiIvuAEDzakDQKDNFQT6gbn8E2y4BBubM230YIpBnDbMa+y3dx0n1S0BtuG62lCCXwcY0F72T1VRR3t2ONcsmDjbmzNt9RFs2LO2hQNyb022JisaI8rAWuw4HI3FuAIhZdOGIcdjLJvvObqlpqvWTJnnQbyi/1M9O8UxWhBs//H42I0q1Yb/XPGONzcmm+ri172mHKvZBpHkJaNJz6v9jxqiklDj3U4CA2ugpAaYMWqNXsdXbmJNd9egCnJEsphXNM+MnK3m0FCJ5S1kmJpa3DgPVbnQnPGWIDspW9ozbcO4K/9LkfaQO2KHuqlfFXSbdNzcEcwoqNEFE9zcIXu9/6n/ym/BC/C3aJLzEKPuYVlbFnfhZ8kcWxV3dbv4bKl28566wD+8C53aw49lTABp9PWbsB+knfc/Li3eVizf5vv/xmvnPKg5ihwKEwlrcHqucuVcVOxEv8aH37E3ZqpZypUulrHEtIWKUr+txHg+ojZDGlwnqmkGlzcVi1dLiNSJiHjfbRNOPwKpx9TVdTn3K05DBx4psIk4Ei8aCkJahRgffk4YnEXe07T4H2RR1u27E6wfQsBDofUgjFUFnwC2AiVtA+05J2zpiDK2Oa0c5fmAecN1iJzmpqFZxqYBCYhFTCsUNEmUnIcZ6aEA5rQVhEywG6w7HSW02XfOoBlQmjwulOFQAg66SvJblrTEX1YtJ3uG15T/BH1OfOQeuR8g/c0gdpT5fx2SKbs9EfHTKdM8A1GaJRHLVIwhcGyydZsbifAFVKl5EMKNU2Hryo+06BeTgqnxzYjThVySDikbtJPieco75lYfKAJOMEZBTjoITuWHXXZVhcUDIS2hpiXHV9Ku4u44bN5OYLDOkJo8w+xJSMbhBRHEdEs9JZUCkQrPMAvaHyLkxgkEHxiNkx/x2YB0mGsQ8EUWj/stW5YLhtS5SMu+/YBbNPDCkGTUybN8krRLBGPlZkVOA0j+a1+rkyQKWGaPHPLZOkJhioQYnVZ2hS3zVxMtgC46KuRwbJNd9nV2PHgb36F194ecf/Yeu2vAFe5nm/bRBFrnY4BauE8ERmZRFUn0k8hbftiVYSKMEme2dJCJSCGYAlNqh87bXOPdUkGy24P6d1ll21MBqqx48Fvv8ZHH8HZFY7j/uAq1xMJUFqCSUlJPmNbIiNsmwuMs/q9CMtsZsFO6SprzCS1Z7QL8xCQClEelpjTduDMsmWD8S1PT152BtvmIGvUeDA/yRn83u/x0/4qxoPHjx+PXY9pqX9bgMvh/Nz9kpP4pOe1/fYf3axUiMdHLlPpZCNjgtNFAhcHEDxTumNONhHrBduW+vOyY++70WWnPXj98eA4kOt/mj/5E05l9+O4o8ePx67HFqyC+qSSnyselqjZGaVK2TadbFLPWAQ4NBhHqDCCV7OTpo34AlSSylPtIdd2AJZlyzYQrDJ5lcWGNceD80CunPLGGzsfD+7wRb95NevJI5docQ3tgCyr5bGnyaPRlmwNsFELViOOx9loebGNq2moDOKpHLVP5al2cymWHbkfzGXL7kfRl44H9wZy33tvt+PB/Xnf93e+nh5ZlU18wCiRUa9m7kib9LYuOk+hudQNbxwm0AQqbfloimaB2lM5fChex+ylMwuTbfmXQtmWlenZljbdXTLuOxjI/fDDHY4Hjx8/Hrse0zXfPFxbUN1kKqSCCSk50m0Ajtx3ub9XHBKHXESb8iO6E+qGytF4nO0OG3SXzbJlhxBnKtKyl0NwybjvYCD30aMdjgePHz8eu56SVTBbgxJMliQ3Oauwg0QHxXE2Ez/EIReLdQj42Gzb4CLS0YJD9xUx7bsi0vJi5mUbW1QzL0h0PFk17rtiIPfJk52MB48fPx67npJJwyrBa2RCCQRTbGZSPCxTPOiND4G2pYyOQ4h4jINIJh5wFU1NFZt+IsZ59LSnDqBjZ2awbOku+yInunLcd8VA7rNnOxkPHj9+PGY9B0MWJJNozOJmlglvDMXDEozdhQWbgs/U6oBanGzLrdSNNnZFjOkmbi5bNt1lX7JLLhn3vXAg9/h4y/Hg8ePHI9dzQMEkWCgdRfYykYKnkP7D4rIujsujaKPBsB54vE2TS00ccvFY/Tth7JXeq1hz+qgVy04sAJawTsvOknHfCwdyT062HA8eP348Zj0vdoXF4pilKa2BROed+9fyw9rWRXeTFXESMOanvDZfJuJaSXouQdMdDJZtekZcLLvEeK04d8m474UDuaenW44Hjx8/Xns9YYqZpszGWB3AN/4VHw+k7WSFtJ3Qicuqb/NlVmgXWsxh570xg2UwxUw3WfO6B5nOuO8aA7lnZxuPB48fPx6znm1i4bsfcbaptF3zNT78eFPtwi1OaCNOqp1x3zUGcs/PN++AGD1+fMXrSVm2baTtPhPahbPhA71wIHd2bXzRa69nG+3CraTtPivahV/55tXWg8fyRY/9AdsY8VbSdp8V7cKrrgdfM//z6ILQFtJ2nxHtwmuoB4/kf74+gLeRtvvMaBdeSz34+vifx0YG20jbfTa0C6+tHrwe//NmOG0L8EbSdp8R7cLrrQe/996O+ai3ujQOskpTNULa7jOjXXj99eCd8lHvoFiwsbTdZ0a78PrrwTvlo966pLuRtB2fFe3Cm6oHP9kNH/W2FryxtN1nTLvwRurBO+Kj3pWXHidtx2dFu/Bm68Fb81HvykuPlrb7LGkX3mw9eGs+6h1Y8MbSdjegXcguQLjmevDpTQLMxtJ2N6NdyBZu9AbrwVvwUW+LbteULUpCdqm0HTelXbhNPe8G68Gb8lFvVfYfSNuxvrTdTWoXbozAzdaDZzfkorOj1oxVxlIMlpSIlpLrt8D4hrQL17z+c3h6hU/wv4Q/utps4+bm+6P/hIcf0JwQ5oQGPBL0eKPTYEXTW+eL/2DKn73J9BTXYANG57hz1cEMviVf/4tf5b/6C5pTQkMIWoAq7hTpOJjtAM4pxKu5vg5vXeUrtI09/Mo/5H+4z+Mp5xULh7cEm2QbRP2tFIKR7WM3fPf/jZ3SWCqLM2l4NxID5zB72HQXv3jj/8mLR5xXNA5v8EbFQEz7PpRfl1+MB/hlAN65qgDn3wTgH13hK7T59bmP+NIx1SHHU84nLOITt3iVz8mNO+lPrjGAnBFqmioNn1mTyk1ta47R6d4MrX7tjrnjYUpdUbv2rVr6YpVfsGG58AG8Ah9eyUN8CX4WfgV+G8LVWPDGb+Zd4cU584CtqSbMKxauxTg+dyn/LkVgA+IR8KHtejeFKRtTmLLpxN6mYVLjYxwXf5x2VofiZcp/lwKk4wGOpYDnoIZPdg/AAbwMfx0+ge9dgZvYjuqKe4HnGnykYo5TvJbG0Vj12JagRhwKa44H95ShkZa5RyLGGdfYvG7aw1TsF6iapPAS29mNS3NmsTQZCmgTzFwgL3upCTgtBTRwvGMAKrgLn4evwin8+afJRcff+8izUGUM63GOOuAs3tJkw7J4kyoNreqrpO6cYLQeFUd7TTpr5YOTLc9RUUogUOVJQ1GYJaFLAW0oTmKyYS46ZooP4S4EON3xQ5zC8/CX4CnM4c1PE8ApexpoYuzqlP3d4S3OJP8ZDK7cKWNaTlqmgDiiHwl1YsE41w1zT4iRTm3DBqxvOUsbMKKDa/EHxagtnta072ejc3DOIh5ojvh8l3tk1JF/AV6FU6jh3U8HwEazLgdCLYSQ+MYiAI2ltomkzttUb0gGHdSUUgsIYjTzLG3mObX4FBRaYtpDVNZrih9TgTeYOBxsEnN1gOCTM8Bsw/ieMc75w9kuAT6A+/AiHGvN/+Gn4KRkiuzpNNDYhDGFndWRpE6SVfm8U5bxnSgVV2jrg6JCKmneqey8VMFgq2+AM/i4L4RUbfSi27lNXZ7R7W9RTcq/q9fk4Xw3AMQd4I5ifAZz8FcVtm9SAom/dyN4lczJQW/kC42ZrHgcCoIf1oVMKkVItmMBi9cOeNHGLqOZk+QqQmrbc5YmYgxELUUN35z2iohstgfLIFmcMV7s4CFmI74L9+EFmGsi+tGnAOD4Yk9gIpo01Y4cA43BWGygMdr4YZekG3OBIUXXNukvJS8tqa06e+lSDCtnqqMFu6hWHXCF+WaYt64m9QBmNxi7Ioy7D+fa1yHw+FMAcPt7SysFLtoG4PXAk7JOA3aAxBRqUiAdU9Yp5lK3HLSRFtOim0sa8euEt08xvKjYjzeJ2GU7YawexrnKI9tmobInjFXCewpwriY9+RR4aaezFhMhGCppKwom0ChrgFlKzyPKkGlTW1YQrE9HJqu8hKGgMc6hVi5QRq0PZxNfrYNgE64utmRv6KKHRpxf6VDUaOvNP5jCEx5q185My/7RKz69UQu2im5k4/eownpxZxNLwiZ1AZTO2ZjWjkU9uaB2HFn6Q3u0JcsSx/qV9hTEApRzeBLDJQXxYmTnq7bdLa3+uqFrxLJ5w1TehnNHx5ECvCh2g2c3hHH5YsfdaSKddztfjQ6imKFGSyFwlLzxEGPp6r5IevVjk1AMx3wMqi1NxDVjLBiPs9tbsCkIY5we5/ML22zrCScFxnNtzsr9Wcc3CnD+pYO+4VXXiDE0oc/vQQ/fDK3oPESJMYXNmJa/DuloJZkcTpcYE8lIH8Dz8DJMiynNC86Mb2lNaaqP/+L7f2fcE/yP7/Lde8xfgSOdMxvOixZf/9p3+M4hT1+F+zApxg9XfUvYjc8qX2lfOOpK2gNRtB4flpFu9FTKCp2XJRgXnX6olp1zyYjTKJSkGmLE2NjUr1bxFM4AeAAHBUFIeSLqXR+NvH/M9fOnfHzOD2vCSyQJKzfgsCh+yi/Mmc35F2fUrw7miW33W9hBD1vpuUojFphIyvg7aTeoymDkIkeW3XLHmguMzbIAJejN6B5MDrhipE2y6SoFRO/AK/AcHHZHNIfiWrEe/C6cr3f/yOvrQKB+zMM55/GQdLDsR+ifr5Fiuu+/y+M78LzOE5dsNuXC3PYvYWd8NXvphLSkJIasrlD2/HOqQ+RjcRdjKTGWYhhVUm4yxlyiGPuMsZR7sMCHUBeTuNWA7if+ifXgc/hovftHXs/DV+Fvwe+f8shzMiMcweFgBly3//vwJfg5AN4450fn1Hd1Rm1aBLu22Dy3y3H2+OqMemkbGZ4jozcDjJf6596xOLpC0eMTHbKnxLxH27uZ/bMTGs2jOaMOY4m87CfQwF0dw53oa1k80JRuz/XgS+8fX3N9Af4qPIMfzKgCp4H5TDGe9GGeFPzSsZz80SlPTxXjgwJmC45njzgt2vbQ4b4OAdUK4/vWhO8d8v6EE8fMUsfakXbPpFJeLs2ubM/qdm/la3WP91uWhxXHjoWhyRUq2iJ/+5mA73zwIIo+LoZ/SgvIRjAd1IMvvn98PfgOvAJfhhm8scAKVWDuaRaK8aQ9f7vuPDH6Bj47ZXau7rqYJ66mTDwEDU6lLbCjCK0qTXyl5mnDoeNRxanj3FJbaksTk0faXxHxLrssgPkWB9LnA/MFleXcJozzjwsUvUG0X/QCve51qkMDXp9mtcyOy3rwBfdvVJK7D6/ACSzg3RoruIq5UDeESfEmVclDxnniU82vxMLtceD0hGZWzBNPMM/jSPne2OVatiTKUpY5vY7gc0LdUAWeWM5tH+O2I66AOWw9xT2BuyRVLGdoDHUsVRXOo/c+ZdRXvFfnxWyIV4upFLCl9eAL7h8Zv0QH8Ry8pA2cHzQpGesctVA37ZtklBTgHjyvdSeKY/RZw/kJMk0Y25cSNRWSigQtlULPTw+kzuJPeYEkXjQRpoGZobYsLF79pyd1dMRHInbgFTZqNLhDqiIsTNpoex2WLcy0/X6rHcdMMQvFSd5dWA++4P7xv89deACnmr36uGlL69bRCL6BSZsS6c0TU2TKK5gtWCzgAOOwQcurqk9j8whvziZSMLcq5hbuwBEsYjopUBkqw1yYBGpLA97SRElEmx5MCInBY5vgLk94iKqSWmhIGmkJ4Bi9m4L645J68LyY4wsFYBfUg5feP/6gWWm58IEmKQM89hq7KsZNaKtP5TxxrUZZVkNmMJtjbKrGxLNEbHPJxhqy7lAmbC32ZqeF6lTaknRWcYaFpfLUBh/rwaQycCCJmW15Kstv6jRHyJFry2C1ahkkIW0LO75s61+owxK1y3XqweX9m5YLM2DPFeOjn/iiqCKJ+yKXF8t5Yl/kNsqaSCryxPq5xWTFIaP8KSW0RYxqupaUf0RcTNSSdJZGcKYdYA6kdtrtmyBckfKXwqk0pHpUHlwWaffjNRBYFPUDWa8e3Lt/o0R0CdisKDM89cX0pvRHEfM8ca4t0s2Xx4kgo91MPQJ/0c9MQYq0co8MBh7bz1fio0UUHLR4aAIOvOmoYO6kwlEVODSSTliWtOtH6sPkrtctF9ZtJ9GIerBskvhdVS5cFNv9s1BU0AbdUgdK4FG+dRnjFmDTzniRMdZO1QhzMK355vigbdkpz9P6qjUGE5J2qAcXmwJ20cZUiAD0z+pGMx6xkzJkmEf40Hr4qZfVg2XzF9YOyoV5BjzVkUJngKf8lgNYwKECEHrCNDrWZzMlflS3yBhr/InyoUgBc/lKT4pxVrrC6g1YwcceK3BmNxZcAtz3j5EIpqguh9H6wc011YN75cKDLpFDxuwkrPQmUwW4KTbj9mZTwBwLq4aQMUZbHm1rylJ46dzR0dua2n3RYCWZsiHROeywyJGR7mXKlpryyCiouY56sFkBWEnkEB/raeh/Sw4162KeuAxMQpEkzy5alMY5wamMsWKKrtW2WpEWNnReZWONKWjrdsKZarpFjqCslq773PLmEhM448Pc3+FKr1+94vv/rfw4tEcu+lKTBe4kZSdijBrykwv9vbCMPcLQTygBjzVckSLPRVGslqdunwJ4oegtFOYb4SwxNgWLCmD7T9kVjTv5YDgpo0XBmN34Z/rEHp0sgyz7lngsrm4lvMm2Mr1zNOJYJ5cuxuQxwMGJq/TP5emlb8fsQBZviK4t8hFL+zbhtlpwaRSxQRWfeETjuauPsdGxsBVdO7nmP4xvzSoT29pRl7kGqz+k26B3Oy0YNV+SXbbQas1ctC/GarskRdFpKczVAF1ZXnLcpaMuzVe6lZ2g/1ndcvOVgRG3sdUAY1bKD6achijMPdMxV4muKVorSpiDHituH7rSTs7n/4y5DhRXo4FVBN4vO/zbAcxhENzGbHCzU/98Mcx5e7a31kWjw9FCe/zNeYyQjZsWb1uc7U33pN4Mji6hCLhivqfa9Ss6xLg031AgfesA/l99m9fgvnaF9JoE6bYKmkGNK3aPbHB96w3+DnxFm4hs0drLsk7U8kf/N/CvwQNtllna0rjq61sH8L80HAuvwH1tvBy2ChqWSCaYTaGN19sTvlfzFD6n+iKTbvtayfrfe9ueWh6GJFoxLdr7V72a5ZpvHcCPDzma0wTO4EgbLyedxstO81n57LYBOBzyfsOhUKsW1J1BB5vr/tz8RyqOFylQP9Tvst2JALsC5lsH8PyQ40DV4ANzYa4dedNiKNR1s+x2wwbR7q4/4cTxqEk4LWDebfisuo36JXLiWFjOtLrlNWh3K1rRS4xvHcDNlFnNmWBBAl5SWaL3oPOfnvbr5pdjVnEaeBJSYjuLEkyLLsWhKccadmOphZkOPgVdalj2QpSmfOsADhMWE2ZBu4+EEJI4wKTAuCoC4xwQbWXBltpxbjkXJtKxxabo9e7tyhlgb6gNlSbUpMh+l/FaqzVwewGu8BW1Zx7pTpQDJUjb8tsUTW6+GDXbMn3mLbXlXJiGdggxFAoUrtPS3wE4Nk02UZG2OOzlk7fRs7i95QCLo3E0jtrjnM7SR3uS1p4qtS2nJ5OwtQVHgOvArLBFijZUV9QtSl8dAY5d0E0hM0w3HS2DpIeB6m/A1+HfhJcGUq4sOxH+x3f5+VO+Ds9rYNI7zPXOYWPrtf8bYMx6fuOAX5jzNR0PdsuON+X1f7EERxMJJoU6GkTEWBvVolVlb5lh3tKCg6Wx1IbaMDdJ+9sUCc5KC46hKGCk3IVOS4TCqdBNfUs7Kd4iXf2RjnT/LLysJy3XDcHLh/vde3x8DoGvwgsa67vBk91G5Pe/HbOe7xwym0NXbtiuuDkGO2IJDh9oQvJ4cY4vdoqLDuoH9Zl2F/ofsekn8lkuhIlhQcffUtSjytFyp++p6NiE7Rqx/lodgKVoceEp/CP4FfjrquZaTtj2AvH5K/ywpn7M34K/SsoYDAdIN448I1/0/wveW289T1/lX5xBzc8N5IaHr0XMOQdHsIkDuJFifj20pBm5jzwUv9e2FhwRsvhAbalCIuIw3bhJihY3p6nTFFIZgiSYjfTf3aXuOjmeGn4bPoGvwl+CFzTRczBIuHBEeImHc37/lGfwZR0cXzVDOvaKfNHvwe+suZ771K/y/XcBlsoN996JpBhoE2toYxOznNEOS5TJc6Id5GEXLjrWo+LEWGNpPDU4WAwsIRROu+1vM+0oW37z/MBN9kqHnSArwPfgFJ7Cq/Ai3Ie7g7ncmI09v8sjzw9mzOAEXoIHxURueaAce5V80f/DOuuZwHM8vsMb5wBzOFWM7wymTXPAEvm4vcFpZ2ut0VZRjkiP2MlmLd6DIpbGSiHOjdnUHN90hRYmhTnmvhzp1iKDNj+b7t5hi79lWGwQ+HN9RsfFMy0FXbEwhfuczKgCbyxYwBmcFhhvo/7a44v+i3XWcwDP86PzpGQYdWh7csP5dBvZ1jNzdxC8pBGuxqSW5vw40nBpj5JhMwvOzN0RWqERHMr4Lv1kWX84xLR830G3j6yqZ1a8UstTlW+qJPOZ+sZ7xZPKTJLhiNOAFd6tk+jrTH31ncLOxid8+nzRb128HhUcru/y0Wn6iT254YPC6FtVSIMoW2sk727AhvTtrWKZTvgsmckfXYZWeNRXx/3YQ2OUxLDrbHtN11IwrgXT6c8dATDwLniYwxzO4RzuQqTKSC5gAofMZ1QBK3zQ4JWobFbcvJm87FK+6JXrKahLn54m3p+McXzzYtP8VF/QpJuh1OwieElEoI1pRxPS09FBrkq2tWCU59+HdhNtTIqKm8EBrw2RTOEDpG3IKo2Y7mFdLm3ZeVjYwVw11o/oznceMve4CgMfNym/utA/d/ILMR7gpXzRy9eDsgLcgbs8O2Va1L0zzIdwGGemTBuwROHeoMShkUc7P+ISY3KH5ZZeWqO8mFTxQYeXTNuzvvK5FGPdQfuu00DwYFY9dyhctEt+OJDdnucfpmyhzUJzfsJjr29l8S0bXBfwRS9ZT26tmMIdZucch5ZboMz3Nio3nIOsYHCGoDT4kUA9MiXEp9Xsui1S8th/kbWIrMBxDGLodWUQIWcvnXy+9M23xPiSMOiRPqM+YMXkUN3gXFrZJwXGzUaMpJfyRS9ZT0lPe8TpScuRlbMHeUmlaKDoNuy62iWNTWNFYjoxFzuJs8oR+RhRx7O4SVNSXpa0ZJQ0K1LAHDQ+D9IepkMXpcsq5EVCvClBUIzDhDoyKwDw1Lc59GbTeORivugw1IcuaEOaGWdNm+Ps5fQ7/tm0DjMegq3yM3vb5j12qUId5UZD2oxDSEWOZMSqFl/W+5oynWDa/aI04tJRQ2eTXusg86SQVu/nwSYwpW6wLjlqIzwLuxGIvoAvul0PS+ZNz0/akp/pniO/8JDnGyaCkzbhl6YcqmK/69prxPqtpx2+Km9al9sjL+rwMgHw4jE/C8/HQ3m1vBuL1fldbzd8mOueVJ92syqdEY4KJjSCde3mcRw2TA6szxedn+zwhZMps0XrqEsiUjnC1hw0TELC2Ek7uAAdzcheXv1BYLagspxpzSAoZZUsIzIq35MnFQ9DOrlNB30jq3L4pkhccKUAA8/ocvN1Rzx9QyOtERs4CVsJRK/DF71kPYrxYsGsm6RMh4cps5g1DOmM54Ly1ii0Hd3Y/BMk8VWFgBVmhqrkJCPBHAolwZaWzLR9Vb7bcWdX9NyUYE+uB2BKfuaeBUcjDljbYVY4DdtsVWvzRZdWnyUzDpjNl1Du3aloAjVJTNDpcIOVVhrHFF66lLfJL1zJr9PQ2nFJSBaKoDe+sAvLufZVHVzYh7W0h/c6AAZ+7Tvj6q9j68G/cTCS/3n1vLKHZwNi+P+pS0WkZNMBMUl+LDLuiE4omZy71r3UFMwNJV+VJ/GC5ixVUkBStsT4gGKh0Gm4Oy3qvq7Lbmq24nPdDuDR9deR11XzP4vFu3TYzfnIyiSVmgizUYGqkIXNdKTY9pgb9D2Ix5t0+NHkVzCdU03suWkkVZAoCONCn0T35gAeW38de43mf97sMOpSvj4aa1KYUm58USI7Wxxes03bAZdRzk6UtbzMaCQ6IxO0dy7X+XsjoD16hpsBeGz9dfzHj+R/Hp8nCxZRqkEDTaCKCSywjiaoMJ1TITE9eg7Jqnq8HL6gDwiZb0u0V0Rr/rmvqjxKuaLCX7ZWXTvAY+uvm3z8CP7nzVpngqrJpZKwWnCUjIviYVlirlGOzPLI3SMVyp/elvBUjjDkNhrtufFFErQ8pmdSlbK16toBHlt/HV8uHMX/vEGALkV3RJREiSlopxwdMXOZPLZ+ix+kAHpMKIk8UtE1ygtquttwxNhphrIZ1IBzjGF3IIGxGcBj6q8bHJBG8T9vdsoWrTFEuebEZuVxhhClH6P5Zo89OG9fwHNjtNQTpD0TG9PJLEYqvEY6Rlxy+ZZGfL0Aj62/bnQCXp//eeM4KzfQVJbgMQbUjlMFIm6TpcfWlZje7NBSV6IsEVmumWIbjiloUzQX9OzYdo8L1wjw2PrrpimONfmfNyzKklrgnEkSzT5QWYQW40YShyzqsRmMXbvVxKtGuYyMKaU1ugenLDm5Ily4iT14fP11Mx+xJv+zZ3MvnfdFqxU3a1W/FTB4m3Qfsyc1XUcdVhDeUDZXSFHHLQj/Y5jtC7ZqM0CXGwB4bP11i3LhOvzPGygYtiUBiwQV/4wFO0majijGsafHyRLu0yG6q35cL1rOpVxr2s5cM2jJYMCdc10Aj6q/blRpWJ//+dmm5psMl0KA2+AFRx9jMe2WbC4jQxnikd4DU8TwUjRVacgdlhmr3bpddzuJ9zXqr2xnxJfzP29RexdtjDVZqzkqa6PyvcojGrfkXiJ8SEtml/nYskicv0ivlxbqjemwUjMw5evdg8fUX9nOiC/lf94Q2i7MURk9nW1MSj5j8eAyV6y5CN2S6qbnw3vdA1Iwq+XOSCl663udN3IzLnrt+us25cI1+Z83SXQUldqQq0b5XOT17bGpLd6ssN1VMPf8c+jG8L3NeCnMdF+Ra3fRa9dft39/LuZ/3vwHoHrqGmQFafmiQw6eyzMxS05K4bL9uA+SKUQzCnSDkqOGokXyJvbgJ/BHI+qvY69//4rl20NsmK2ou2dTsyIALv/91/8n3P2Aao71WFGi8KKv1fRC5+J67Q/507/E/SOshqN5TsmYIjVt+kcjAx98iz/4SaojbIV1rexE7/C29HcYD/DX4a0rBOF5VTu7omsb11L/AWcVlcVZHSsqGuXLLp9ha8I//w3Mv+T4Ew7nTBsmgapoCrNFObIcN4pf/Ob/mrvHTGqqgAupL8qWjWPS9m/31jAe4DjA+4+uCoQoT/zOzlrNd3qd4SdphFxsUvYwGWbTWtISc3wNOWH+kHBMfc6kpmpwPgHWwqaSUG2ZWWheYOGQGaHB+eQ/kn6b3pOgLV+ODSn94wDvr8Bvb70/LLuiPPEr8OGVWfDmr45PZyccEmsVXZGe1pRNX9SU5+AVQkNTIVPCHF/jGmyDC9j4R9LfWcQvfiETmgMMUCMN1uNCakkweZsowdYobiMSlnKA93u7NzTXlSfe+SVbfnPQXmg9LpYAQxpwEtONyEyaueWM4FPjjyjG3uOaFmBTWDNgBXGEiQpsaWhnAqIijB07Dlsy3fUGeP989xbWkyf+FF2SNEtT1E0f4DYYVlxFlbaSMPIRMk/3iMU5pME2SIWJvjckciebkQuIRRyhUvkHg/iUljG5kzVog5hV7vIlCuBrmlhvgPfNHQM8lCf+FEGsYbMIBC0qC9a0uuy2wLXVbLBaP5kjHokCRxapkQyzI4QEcwgYHRZBp+XEFTqXFuNVzMtjXLJgX4gAid24Hjwc4N3dtVSe+NNiwTrzH4WVUOlDobUqr1FuAgYllc8pmzoVrELRHSIW8ViPxNy4xwjBpyR55I6J220qQTZYR4guvUICJiSpr9gFFle4RcF/OMB7BRiX8sSfhpNSO3lvEZCQfLUVTKT78Ek1LRLhWN+yLyTnp8qWUZ46b6vxdRGXfHVqx3eI75YaLa4iNNiK4NOW7wPW6lhbSOF9/M9qw8e/aoB3d156qTzxp8pXx5BKAsYSTOIIiPkp68GmTq7sZtvyzBQaRLNxIZ+paozHWoLFeExIhRBrWitHCAHrCF7/thhD8JhYz84wg93QRV88wLuLY8zF8sQ36qF1J455bOlgnELfshKVxYOXKVuKx0jaj22sczTQqPqtV/XDgpswmGTWWMSDw3ssyUunLLrVPGjYRsH5ggHeHSWiV8kT33ycFSfMgkoOK8apCye0J6VW6GOYvffgU9RWsukEi2kUV2nl4dOYUzRik9p7bcA4ggdJ53LxKcEe17B1R8eqAd7dOepV8sTXf5lhejoL85hUdhDdknPtKHFhljOT+bdq0hxbm35p2nc8+Ja1Iw+tJykgp0EWuAAZYwMVwac5KzYMslhvgHdHRrxKnvhTYcfKsxTxtTETkjHO7rr3zjoV25lAQHrqpV7bTiy2aXMmUhTBnKS91jhtR3GEoF0oLnWhWNnYgtcc4N0FxlcgT7yz3TgNIKkscx9jtV1ZKpWW+Ub1tc1eOv5ucdgpx+FJy9pgbLE7xDyXb/f+hLHVGeitHOi6A7ybo3sF8sS7w7cgdk0nJaOn3hLj3uyD0Zp5pazFIUXUpuTTU18d1EPkDoX8SkmWTnVIozEdbTcZjoqxhNHf1JrSS/AcvHjZ/SMHhL/7i5z+POsTUh/8BvNfYMTA8n+yU/MlTZxSJDRStqvEuLQKWwDctMTQogUDyQRoTQG5Kc6oQRE1yV1jCA7ri7jdZyK0sYTRjCR0Hnnd+y7nHxNgTULqw+8wj0mQKxpYvhjm9uSUxg+TTy7s2GtLUGcywhXSKZN275GsqlclX90J6bRI1aouxmgL7Q0Nen5ziM80SqMIo8cSOo+8XplT/5DHNWsSUr/6lLN/QQ3rDyzLruEW5enpf7KqZoShEduuSFOV7DLX7Ye+GmXb6/hnNNqKsVXuMDFpb9Y9eH3C6NGEzuOuI3gpMH/I6e+zDiH1fXi15t3vA1czsLws0TGEtmPEJdiiFPwlwKbgLHAFk4P6ZyPdymYYHGE0dutsChQBl2JcBFlrEkY/N5bQeXQ18gjunuMfMfsBlxJSx3niO485fwO4fGD5T/+3fPQqkneWVdwnw/3bMPkW9Wbqg+iC765Zk+xcT98ibKZc2EdgHcLoF8cSOo/Oc8fS+OyEULF4g4sJqXVcmfMfsc7A8v1/yfGXmL9I6Fn5pRwZhsPv0TxFNlAfZCvG+Oohi82UC5f/2IsJo0cTOm9YrDoKhFPEUr/LBYTUNht9zelHXDqwfPCIw4owp3mOcIQcLttWXFe3VZ/j5H3cIc0G6oPbCR+6Y2xF2EC5cGUm6wKC5tGEzhsWqw5hNidUiKX5gFWE1GXh4/Qplw4sVzOmx9QxU78g3EF6wnZlEN4FzJ1QPSLEZz1KfXC7vd8ssGdIbNUYpVx4UapyFUHzJoTOo1McSkeNn1M5MDQfs4qQuhhX5vQZFw8suwWTcyYTgioISk2YdmkhehG4PkE7w51inyAGGaU+uCXADabGzJR1fn3lwkty0asIo8cROm9Vy1g0yDxxtPvHDAmpu+PKnM8Ix1wwsGw91YJqhteaWgjYBmmQiebmSpwKKzE19hx7jkzSWOm66oPbzZ8Yj6kxVSpYjVAuvLzYMCRo3oTQecOOjjgi3NQ4l9K5/hOGhNTdcWVOTrlgYNkEXINbpCkBRyqhp+LdRB3g0OU6rMfW2HPCFFMV9nSp+uB2woepdbLBuJQyaw/ZFysXrlXwHxI0b0LovEkiOpXGA1Ijagf+KUNC6rKNa9bQnLFqYNkEnMc1uJrg2u64ELPBHpkgWbmwKpJoDhMwNbbGzAp7Yg31wS2T5rGtzit59PrKhesWG550CZpHEzpv2NGRaxlNjbMqpmEIzygJqQfjypycs2pg2cS2RY9r8HUqkqdEgKTWtWTKoRvOBPDYBltja2SO0RGjy9UHtxwRjA11ujbKF+ti5cIR9eCnxUg6owidtyoU5tK4NLji5Q3HCtiyF2IqLGYsHViOXTXOYxucDqG0HyttqYAKqYo3KTY1ekyDXRAm2AWh9JmsVh/ccg9WJ2E8YjG201sPq5ULxxX8n3XLXuMInbft2mk80rRGjCGctJ8/GFdmEQ9Ug4FlE1ll1Y7jtiraqm5Fe04VV8lvSVBL8hiPrfFVd8+7QH3Qbu2ipTVi8cvSGivc9cj8yvH11YMHdNSERtuOslM97feYFOPKzGcsI4zW0YGAbTAOaxCnxdfiYUmVWslxiIblCeAYr9VYR1gM7GmoPrilunSxxeT3DN/2eBQ9H11+nk1adn6VK71+5+Jfct4/el10/7KBZfNryUunWSCPxPECk1rdOv1WVSrQmpC+Tl46YD3ikQYcpunSQgzVB2VHFhxHVGKDgMEY5GLlQnP7FMDzw7IacAWnO6sBr12u+XanW2AO0wQ8pknnFhsL7KYIqhkEPmEXFkwaN5KQphbkUmG72wgw7WSm9RiL9QT925hkjiVIIhphFS9HKI6/8QAjlpXqg9W2C0apyaVDwKQwrwLY3j6ADR13ZyUNByQXHQu6RY09Hu6zMqXRaNZGS/KEJs0cJEe9VH1QdvBSJv9h09eiRmy0V2uJcqHcShcdvbSNg5fxkenkVprXM9rDVnX24/y9MVtncvbKY706anNl3ASll9a43UiacVquXGhvq4s2FP62NGKfQLIQYu9q1WmdMfmUrDGt8eDS0cXozH/fjmUH6Jruvm50hBDSaEU/2Ru2LEN/dl006TSc/g7tfJERxGMsgDUEr104pfWH9lQaN+M4KWQjwZbVc2rZVNHsyHal23wZtIs2JJqtIc/WLXXRFCpJkfE9jvWlfFbsNQ9pP5ZBS0zKh4R0aMFj1IjTcTnvi0Zz2rt7NdvQb2mgbju1plsH8MmbnEk7KbK0b+wC2iy3aX3szW8xeZvDwET6hWZYwqTXSSG+wMETKum0Dq/q+x62gt2ua2ppAo309TRk9TPazfV3qL9H8z7uhGqGqxNVg/FKx0HBl9OVUORn8Q8Jx9gFttGQUDr3tzcXX9xGgN0EpzN9mdZ3GATtPhL+CjxFDmkeEU6x56kqZRusLzALXVqkCN7zMEcqwjmywDQ6OhyUe0Xao1Qpyncrg6wKp9XfWDsaZplElvQ/b3sdweeghorwBDlHzgk1JmMc/wiERICVy2VJFdMjFuLQSp3S0W3+sngt2njwNgLssFGVQdJ0tu0KH4ky1LW4yrbkuaA6Iy9oz/qEMMXMMDWyIHhsAyFZc2peV9hc7kiKvfULxCl9iddfRK1f8kk9qvbdOoBtOg7ZkOZ5MsGrSHsokgLXUp9y88smniwWyuFSIRVmjplga3yD8Uij5QS1ZiM4U3Qw5QlSm2bXjFe6jzzBFtpg+/YBbLAWG7OPynNjlCw65fukGNdkJRf7yM1fOxVzbxOJVocFoYIaGwH22mIQkrvu1E2nGuebxIgW9U9TSiukPGU+Lt++c3DJPKhyhEEbXCQLUpae2exiKy6tMPe9mDRBFCEMTWrtwxN8qvuGnt6MoihKWS5NSyBhbH8StXoAz8PLOrRgLtOT/+4vcu+7vDLnqNvztOq7fmd8sMmY9Xzn1zj8Dq8+XVdu2Nv0IIySgEdQo3xVHps3Q5i3fLFsV4aiqzAiBhbgMDEd1uh8qZZ+lwhjkgokkOIv4xNJmyncdfUUzgB4oFMBtiu71Xumpz/P+cfUP+SlwFExwWW62r7b+LSPxqxn/gvMZ5z9C16t15UbNlq+jbGJtco7p8wbYlL4alSyfWdeuu0j7JA3JFNuVAwtst7F7FhWBbPFNKIUORndWtLraFLmMu7KFVDDOzqkeaiN33YAW/r76wR4XDN/yN1z7hejPau06EddkS/6XThfcz1fI/4K736fO48vlxt2PXJYFaeUkFS8U15XE3428xdtn2kc8GQlf1vkIaNRRnOMvLTWrZbElEHeLWi1o0dlKPAh1MVgbbVquPJ5+Cr8LU5/H/+I2QlHIU2ClXM9G8v7Rr7oc/hozfUUgsPnb3D+I+7WF8kNO92GY0SNvuxiE+2Bt8prVJTkzE64sfOstxuwfxUUoyk8VjcTlsqe2qITSFoSj6Epd4KsT6BZOWmtgE3hBfir8IzZDwgV4ZTZvD8VvPHERo8v+vL1DASHTz/i9OlKueHDjK5Rnx/JB1Vb1ioXdBra16dmt7dgik10yA/FwJSVY6XjA3oy4SqM2frqDPPSRMex9qs3XQtoWxMj7/Er8GWYsXgjaVz4OYumP2+9kbxvny/6kvWsEBw+fcb5bInc8APdhpOSs01tEqIkoiZjbAqKMruLbJYddHuHFRIyJcbdEdbl2sVLaySygunutBg96Y2/JjKRCdyHV+AEFtTvIpbKIXOamknYSiB6KV/0JetZITgcjjk5ZdaskBtWO86UF0ap6ozGXJk2WNiRUlCPFir66lzdm/SLSuK7EUdPz8f1z29Skq6F1fXg8+5UVR6bszncP4Tn4KUkkdJ8UFCY1zR1i8RmL/qQL3rlei4THG7OODlnKko4oI01kd3CaM08Ia18kC3GNoVaO9iDh+hWxSyTXFABXoau7Q6q9OxYg/OVEMw6jdbtSrJ9cBcewGmaZmg+bvkUnUUaGr+ZfnMH45Ivevl61hMcXsxYLFTu1hTm2zViCp7u0o5l+2PSUh9bDj6FgYypufBDhqK2+oXkiuHFHR3zfj+9PtA8oR0xnqX8qn+sx3bFODSbbF0X8EUvWQ8jBIcjo5bRmLOljDNtcqNtOe756h3l0VhKa9hDd2l1eqmsnh0MNMT/Cqnx6BInumhLT8luljzQ53RiJeA/0dxe5NK0o2fA1+GLXr6eNQWHNUOJssQaTRlGpLHKL9fD+IrQzTOMZS9fNQD4AnRNVxvTdjC+fJdcDDWQcyB00B0t9BDwTxXgaAfzDZ/DBXzRnfWMFRwuNqocOmX6OKNkY63h5n/fFcB28McVHqnXZVI27K0i4rDLNE9lDKV/rT+udVbD8dFFu2GGZ8mOt0kAXcoX3ZkIWVtw+MNf5NjR2FbivROHmhV1/pj2egv/fMGIOWTIWrV3Av8N9imV9IWml36H6cUjqEWNv9aNc+veb2sH46PRaHSuMBxvtW+twxctq0z+QsHhux8Q7rCY4Ct8lqsx7c6Sy0dl5T89rIeEuZKoVctIk1hNpfavER6yyH1Vvm3MbsUHy4ab4hWr/OZPcsRBphnaV65/ZcdYPNNwsjN/djlf9NqCw9U5ExCPcdhKxUgLSmfROpLp4WSUr8ojdwbncbvCf+a/YzRaEc6QOvXcGO256TXc5Lab9POvB+AWY7PigWYjzhifbovuunzRawsO24ZqQQAqguBtmpmPB7ysXJfyDDaV/aPGillgz1MdQg4u5MYaEtBNNHFjkRlSpd65lp4hd2AVPTfbV7FGpyIOfmNc/XVsPfg7vzaS/3nkvLL593ANLvMuRMGpQIhiF7kUEW9QDpAUbTWYBcbp4WpacHHY1aacqQyjGZS9HI3yCBT9kUZJhVOD+zUDvEH9ddR11fzPcTDQ5TlgB0KwqdXSavk9BC0pKp0WmcuowSw07VXmXC5guzSa4p0UvRw2lbDiYUx0ExJJRzWzi6Gm8cnEkfXXsdcG/M/jAJa0+bmCgdmQ9CYlNlSYZOKixmRsgiFxkrmW4l3KdFKv1DM8tk6WxPYJZhUUzcd8Kdtgrw/gkfXXDT7+avmfVak32qhtkg6NVdUS5wgkru1YzIkSduTW1FDwVWV3JQVJVuieTc0y4iDpFwc7/BvSalvKdQM8sv662cevz/+8sQVnjVAT0W2wLllw1JiMhJRxgDjCjLQsOzSFSgZqx7lAW1JW0e03yAD3asC+GD3NbQhbe+mN5GXH1F83KDOM4n/e5JIuH4NpdQARrFPBVptUNcjj4cVMcFSRTE2NpR1LEYbYMmfWpXgP9KejaPsLUhuvLCsVXznAG9dfx9SR1ud/3hZdCLHb1GMdPqRJgqDmm76mHbvOXDtiO2QPUcKo/TWkQ0i2JFXpBoo7vij1i1Lp3ADAo+qvG3V0rM//vFnnTE4hxd5Ka/Cor5YEdsLVJyKtDgVoHgtW11pWSjolPNMnrlrVj9Fv2Qn60twMwKPqr+N/wvr8z5tZcDsDrv06tkqyzESM85Ycv6XBWA2birlNCXrI6VbD2lx2L0vQO0QVTVVLH4SE67fgsfVXv8n7sz7/85Z7cMtbE6f088wSaR4kCkCm10s6pKbJhfqiUNGLq+0gLWC6eUAZFPnLjwqtKd8EwGvWX59t7iPW4X/eAN1svgRVSY990YZg06BD1ohLMtyFTI4pKTJsS9xREq9EOaPWiO2gpms7397x6nQJkbh+Fz2q/rqRROX6/M8bJrqlVW4l6JEptKeUFuMYUbtCQ7CIttpGc6MY93x1r1vgAnRXvY5cvwWPqb9uWQm+lP95QxdNMeWhOq1x0Db55C7GcUv2ZUuN6n8iKzsvOxibC//Yfs9Na8r2Rlz02vXXDT57FP/zJi66/EJSmsJKa8QxnoqW3VLQ+jZVUtJwJ8PNX1NQCwfNgdhhHD9on7PdRdrdGPF28rJr1F+3LBdeyv+8yYfLoMYet1vX4upNAjVvwOUWnlNXJXlkzk5Il6kqeoiL0C07qno+/CYBXq/+utlnsz7/Mzvy0tmI4zm4ag23PRN3t/CWryoUVJGm+5+K8RJ0V8Hc88/XHUX/HfiAq7t+BH+x6v8t438enWmdJwFA6ZINriLGKv/95f8lT9/FnyA1NMVEvQyaXuu+gz36f/DD73E4pwqpLcvm/o0Vle78n//+L/NPvoefp1pTJye6e4A/D082FERa5/opeH9zpvh13cNm19/4v/LDe5xMWTi8I0Ta0qKlK27AS/v3/r+/x/2GO9K2c7kVMonDpq7//jc5PKCxeNPpFVzaRr01wF8C4Pu76hXuX18H4LduTr79guuFD3n5BHfI+ZRFhY8w29TYhbbLi/bvBdqKE4fUgg1pBKnV3FEaCWOWyA+m3WpORZr/j+9TKJtW8yBTF2/ZEODI9/QavHkVdGFp/Pjn4Q+u5hXapsP5sOH+OXXA1LiKuqJxiMNbhTkbdJTCy4llEt6NnqRT4dhg1V3nbdrm6dYMecA1yTOL4PWTE9L5VzPFlLBCvlG58AhehnN4uHsAYinyJ+AZ/NkVvELbfOBUuOO5syBIEtiqHU1k9XeISX5bsimrkUUhnGDxourN8SgUsCZVtKyGbyGzHXdjOhsAvOAswSRyIBddRdEZWP6GZhNK/yjwew9ehBo+3jEADu7Ay2n8mDc+TS7awUHg0OMzR0LABhqLD4hJEh/BEGyBdGlSJoXYXtr+3HS4ijzVpgi0paWXtdruGTknXBz+11qT1Q2inxaTzQCO46P3lfLpyS4fou2PH/PupwZgCxNhGlj4IvUuWEsTkqMWm6i4xCSMc9N1RDQoCVcuGItJ/MRWefais+3synowi/dESgJjkilnWnBTGvRWmaw8oR15257t7CHmCf8HOn7cwI8+NQBXMBEmAa8PMRemrNCEhLGEhDQKcGZWS319BX9PFBEwGTbRBhLbDcaV3drFcDqk5kCTd2JF1Wp0HraqBx8U0wwBTnbpCadwBA/gTH/CDrcCs93LV8E0YlmmcyQRQnjBa8JESmGUfIjK/7fkaDJpmD2QptFNVJU1bbtIAjjWQizepOKptRjbzR9Kag6xZmMLLjHOtcLT3Tx9o/0EcTT1XN3E45u24AiwEypDJXihKjQxjLprEwcmRKclaDNZCVqr/V8mYWyFADbusiY5hvgFoU2vio49RgJLn5OsReRFN6tabeetiiy0V7KFHT3HyZLx491u95sn4K1QQSPKM9hNT0wMVvAWbzDSVdrKw4zRjZMyJIHkfq1VAVCDl/bUhNKlGq0zGr05+YAceXVPCttVk0oqjVwMPt+BBefx4yPtGVkUsqY3CHDPiCM5ngupUwCdbkpd8kbPrCWHhkmtIKLEetF2499eS1jZlIPGYnlcPXeM2KD9vLS0bW3ktYNqUllpKLn5ZrsxlIzxvDu5eHxzGLctkZLEY4PgSOg2IUVVcUONzUDBEpRaMoXNmUc0tFZrTZquiLyKxrSm3DvIW9Fil+AkhXu5PhEPx9mUNwqypDvZWdKlhIJQY7vn2OsnmBeOWnYZ0m1iwbbw1U60by5om47iHRV6fOgzjMf/DAZrlP40Z7syxpLK0lJ0gqaAK1c2KQKu7tabTXkLFz0sCftuwX++MyNeNn68k5Buq23YQhUh0SNTJa1ioQ0p4nUG2y0XilF1JqODqdImloPS4Bp111DEWT0jJjVv95uX9BBV7eB3bUWcu0acSVM23YZdd8R8UbQUxJ9wdu3oMuhdt929ME+mh6JXJ8di2RxbTi6TbrDquqV4aUKR2iwT6aZbyOwEXN3DUsWr8Hn4EhwNyHuXHh7/pdaUjtR7vnDh/d8c9xD/s5f501eQ1+CuDiCvGhk1AN/4Tf74RfxPwD3toLarR0zNtsnPzmS64KIRk861dMWCU8ArasG9T9H0ZBpsDGnjtAOM2+/LuIb2iIUGXNgl5ZmKD/Tw8TlaAuihaFP5yrw18v4x1898zIdP+DDAX1bM3GAMvPgRP/cJn3zCW013nrhHkrITyvYuwOUkcHuKlRSW5C6rzIdY4ppnF7J8aAJbQepgbJYBjCY9usGXDKQxq7RZfh9eg5d1UHMVATRaD/4BHK93/1iAgYZ/+jqPn8Dn4UExmWrpa3+ZOK6MvM3bjwfzxNWA2dhs8+51XHSPJiaAhGSpWevEs5xHLXcEGFXYiCONySH3fPWq93JIsBiSWvWyc3CAN+EcXoT7rCSANloPPoa31rt/5PUA/gp8Q/jDD3hyrjzlR8VkanfOvB1XPubt17vzxAfdSVbD1pzAnfgyF3ycadOTOTXhpEUoLC1HZyNGW3dtmjeXgr2r56JNmRwdNNWaQVBddd6rh4MhviEB9EFRD/7RGvePvCbwAL4Mx/D6M541hHO4D3e7g6PafdcZVw689z7NGTwo5om7A8sPhccT6qKcl9NJl9aM/9kX+e59Hh1yPqGuCCZxuITcsmNaJ5F7d0q6J3H48TO1/+M57085q2icdu2U+W36Ldllz9Agiv4YGljoEN908EzvDOrBF98/vtJwCC/BF2AG75xxEmjmMIcjxbjoaxqOK3/4hPOZzhMPBpYPG44CM0dTVm1LjLtUWWVz1Bcf8tEx0zs8O2A2YVHRxKYOiy/aOVoAaMu0i7ubu43njjmd4ibMHU1sIDHaQNKrZND/FZYdk54oCXetjq7E7IVl9eAL7t+oHnwXXtLx44czzoRFHBztYVwtH1d+NOMkupZ5MTM+gUmq90X+Bh9zjRlmaQ+m7YMqUL/veemcecAtOJ0yq1JnVlN27di2E0+Klp1tAJ4KRw1eMI7aJjsO3R8kPSI3fUFXnIOfdQe86sIIVtWDL7h//Ok6vj8vwDk08NEcI8zz7OhBy+WwalzZeZ4+0XniRfst9pAJqQHDGLzVQ2pheZnnv1OWhwO43/AgcvAEXEVVpa4db9sGvNK8wjaENHkfFQ4Ci5i7dqnQlPoLQrHXZDvO3BIXZbJOBrOaEbML6sFL798I4FhKihjHMsPjBUZYCMFr6nvaArxqXPn4lCa+cHfSa2cP27g3Z3ziYTRrcbQNGLQmGF3F3cBdzzzX7AILx0IB9rbwn9kx2G1FW3Inic+ZLIsVvKR8Zwfj0l1fkqo8LWY1M3IX14OX3r9RKTIO+d9XzAI8qRPGPn/4NC2n6o4rN8XJ82TOIvuVA8zLKUHRFgBCetlDZlqR1gLKjS39xoE7Bt8UvA6BxuEDjU3tFsEijgA+615tmZkXKqiEENrh41iLDDZNq4pKTWR3LZfnos81LOuNa15cD956vLMsJd1rqYp51gDUQqMYm2XsxnUhD2jg1DM7SeuJxxgrmpfISSXVIJIS5qJJSvJPEQ49DQTVIbYWJ9QWa/E2+c/oPK1drmC7WSfJRNKBO5Yjvcp7Gc3dmmI/Xh1kDTEuiSnWqQf37h+fTMhGnDf6dsS8SQfQWlqqwXXGlc/PEZ/SC5mtzIV0nAshlQdM/LvUtYutrEZ/Y+EAFtq1k28zQhOwLr1AIeANzhF8t9qzTdZf2qRKO6MWE9ohBYwibbOmrFtNmg3mcS+tB28xv2uKd/agYCvOP+GkSc+0lr7RXzyufL7QbkUpjLjEWFLqOIkAGu2B0tNlO9Eau2W1qcOUvVRgKzypKIQZ5KI3q0MLzqTNRYqiZOqmtqloIRlmkBHVpHmRYV6/HixbO6UC47KOFJnoMrVyr7wYz+SlW6GUaghYbY1I6kkxA2W1fSJokUdSh2LQ1GAimRGm0MT+uu57H5l7QgOWxERpO9moLRPgTtquWCfFlGlIjQaRly9odmzMOWY+IBO5tB4sW/0+VWGUh32qYk79EidWKrjWuiLpiVNGFWFRJVktyeXWmbgBBzVl8anPuXyNJlBJOlKLTgAbi/EYHVHxWiDaVR06GnHQNpJcWcK2jJtiCfG2sEHLzuI66sGrMK47nPIInPnu799935aOK2cvmvubrE38ZzZjrELCmXM2hM7UcpXD2oC3+ECVp7xtIuxptJ0jUr3sBmBS47TVxlvJ1Sqb/E0uLdvLj0lLr29ypdd/eMX3f6lrxGlKwKQxEGvw0qHbkbwrF3uHKwVENbIV2wZ13kNEF6zD+x24aLNMfDTCbDPnEikZFyTNttxWBXDaBuM8KtI2rmaMdUY7cXcUPstqTGvBGSrFWIpNMfbdea990bvAOC1YX0qbc6smDS1mPxSJoW4fwEXvjMmhlijDRq6qale6aJEuFGoppYDoBELQzLBuh/mZNx7jkinv0EtnUp50lO9hbNK57lZaMAWuWR5Yo9/kYwcYI0t4gWM47Umnl3YmpeBPqSyNp3K7s2DSAS/39KRuEN2bS4xvowV3dFRMx/VFcp2Yp8w2nTO9hCXtHG1kF1L4KlrJr2wKfyq77R7MKpFKzWlY9UkhYxyHWW6nBWPaudvEAl3CGcNpSXPZ6R9BbBtIl6cHL3gIBi+42CYXqCx1gfGWe7Ap0h3luyXdt1MKy4YUT9xSF01G16YEdWsouW9mgDHd3veyA97H+Ya47ZmEbqMY72oPztCGvK0onL44AvgC49saZKkWRz4veWljE1FHjbRJaWv6ZKKtl875h4CziFCZhG5rx7tefsl0aRT1bMHZjm8dwL/6u7wCRysaQblQoG5yAQN5zpatMNY/+yf8z+GLcH/Qn0iX2W2oEfXP4GvwQHuIL9AYGnaO3zqAX6946nkgqZNnUhx43DIdQtMFeOPrgy/y3Yd85HlJWwjLFkU3kFwq28xPnuPhMWeS+tDLV9Otllq7pQCf3uXJDN9wFDiUTgefHaiYbdfi3b3u8+iY6TnzhgehI1LTe8lcd7s1wJSzKbahCRxKKztTLXstGAiu3a6rPuQs5pk9TWAan5f0BZmGf7Ylxzzk/A7PAs4QPPPAHeFQ2hbFHszlgZuKZsJcUmbDC40sEU403cEjczstOEypa+YxevL4QBC8oRYqWdK6b7sK25tfE+oDZgtOQ2Jg8T41HGcBE6fTWHn4JtHcu9S7uYgU5KSCkl/mcnq+5/YBXOEr6lCUCwOTOM1taOI8mSxx1NsCXBEmLKbMAg5MkwbLmpBaFOPrNSlO2HnLiEqW3tHEwd8AeiQLmn+2gxjC3k6AxREqvKcJbTEzlpLiw4rNZK6oJdidbMMGX9FULKr0AkW+2qDEPBNNm5QAt2Ik2nftNWHetubosHLo2nG4vQA7GkcVCgVCgaDixHqo9UUn1A6OshapaNR/LPRYFV8siT1cCtJE0k/3WtaNSuUZYKPnsVIW0xXWnMUxq5+En4Kvw/MqQmVXnAXj9Z+9zM98zM/Agy7F/qqj2Nh67b8HjFnPP3iBn/tkpdzwEJX/whIcQUXOaikeliCRGUk7tiwF0rItwMEhjkZ309hikFoRAmLTpEXWuHS6y+am/KB/fM50aLEhGnSMwkpxzOov4H0AvgovwJ1iGzDLtJn/9BU+fAINfwUe6FHSLhu83viV/+/HrOePX+STT2B9uWGbrMHHLldRBlhS/CJQmcRxJFqZica01XixAZsYiH1uolZxLrR/SgxVIJjkpQP4PE9sE59LKLr7kltSBogS5tyszzH8Fvw8/AS8rNOg0xUS9fIaHwb+6et8Q/gyvKRjf5OusOzGx8evA/BP4IP11uN/grca5O0lcsPLJ5YjwI4QkJBOHa0WdMZYGxPbh2W2nR9v3WxEWqgp/G3+6VZbRLSAAZ3BhdhAaUL33VUSw9yjEsvbaQ9u4A/gGXwZXoEHOuU1GSj2chf+Mo+f8IcfcAxfIKVmyunRbYQVnoevwgfw3TXXcw++xNuP4fhyueEUNttEduRVaDttddoP0eSxLe2LENk6itYxlrxBNBYrNNKSQmeaLcm9c8UsaB5WyO6675yyQIAWSDpBVoA/gxmcwEvwoDv0m58UE7gHn+fJOa8/Ywan8EKRfjsopF83eCglX/Sfr7OeaRoQfvt1CGvIDccH5BCvw1sWIzRGC/66t0VTcLZQZtm6PlAasbOJ9iwWtUo7biktTSIPxnR24jxP1ZKaqq+2RcXM9OrBAm/AAs7hDJ5bNmGb+KIfwCs8a3jnjBrOFeMjHSCdbKr+2uOLfnOd9eiA8Hvvwwq54VbP2OqwkB48Ytc4YEOiH2vTXqodabfWEOzso4qxdbqD5L6tbtNPECqbhnA708DZH4QOJUXqScmUlks7Ot6FBuZw3n2mEbaUX7kDzxHOOQk8nKWMzAzu6ZZ8sOFw4RK+6PcuXo9tB4SbMz58ApfKDXf3szjNIIbGpD5TKTRxGkEMLjLl+K3wlWXBsCUxIDU+jbOiysESqAy1MGUJpXgwbTWzNOVEziIXZrJ+VIztl1PUBxTSo0dwn2bOmfDRPD3TRTGlfbCJvO9KvuhL1hMHhB9wPuPRLGHcdOWG2xc0U+5bQtAJT0nRTewXL1pgk2+rZAdeWmz3jxAqfNQQdzTlbF8uJ5ecEIWvTkevAHpwz7w78QujlD/Lr491bD8/1vhM2yrUQRrWXNQY4fGilfctMWYjL72UL/qS9eiA8EmN88nbNdour+PBbbAjOjIa4iBhfFg6rxeKdEGcL6p3EWR1Qq2Qkhs2DrnkRnmN9tG2EAqmgPw6hoL7Oza7B+3SCrR9tRftko+Lsf2F/mkTndN2LmzuMcKTuj/mX2+4Va3ki16+nnJY+S7MefpkidxwnV+4wkXH8TKnX0tsYzYp29DOOoSW1nf7nTh2akYiWmcJOuTidSaqESrTYpwjJJNVGQr+rLI7WsqerHW6Kp/oM2pKuV7T1QY9gjqlZp41/WfKpl56FV/0kvXQFRyeQ83xaTu5E8p5dNP3dUF34ihyI3GSpeCsywSh22ZJdWto9winhqifb7VRvgktxp13vyjrS0EjvrRfZ62uyqddSWaWYlwTPAtJZ2oZ3j/Sgi/mi+6vpzesfAcWNA0n8xVyw90GVFGuZjTXEQy+6GfLGLMLL523f5E0OmxVjDoOuRiH91RKU+vtoCtH7TgmvBLvtFXWLW15H9GTdVw8ow4IlRLeHECN9ym1e9K0I+Cbnhgv4Yu+aD2HaQJ80XDqOzSGAV4+4yCqBxrsJAX6ZTIoX36QnvzhhzzMfFW2dZVLOJfo0zbce5OvwXMFaZ81mOnlTVXpDZsQNuoYWveketKb5+6JOOsgX+NTm7H49fUTlx+WLuWL7qxnOFh4BxpmJx0p2gDzA/BUARuS6phR+pUsY7MMboAHx5xNsSVfVZcYSwqCKrqon7zM+8ecCkeS4nm3rINuaWvVNnMRI1IRpxTqx8PZUZ0Br/UEduo3B3hNvmgZfs9gQPj8vIOxd2kndir3awvJ6BLvoUuOfFWNYB0LR1OQJoUySKb9IlOBx74q1+ADC2G6rOdmFdJcD8BkfualA+BdjOOzP9uUhGUEX/TwhZsUduwRr8wNuXKurCixLBgpQI0mDbJr9dIqUuV+92ngkJZ7xduCk2yZKbfWrH1VBiTg9VdzsgRjW3CVXCvAwDd+c1z9dWw9+B+8MJL/eY15ZQ/HqvTwVdsZn5WQsgRRnMaWaecu3jFvMBEmgg+FJFZsnSl0zjB9OqPYaBD7qmoVyImFvzi41usesV0julaAR9dfR15Xzv9sEruRDyk1nb+QaLU67T885GTls6YgcY+UiMa25M/pwGrbCfzkvR3e0jjtuaFtnwuagHTSb5y7boBH119HXhvwP487jJLsLJ4XnUkHX5sLbS61dpiAXRoZSCrFJ+EjpeU3puVfitngYNo6PJrAigKktmwjyQdZpfq30mmtulaAx9Zfx15Xzv+cyeuiBFUs9zq8Kq+XB9a4PVvph3GV4E3y8HENJrN55H1X2p8VyqSKwVusJDKzXOZzplWdzBUFK9e+B4+uv468xvI/b5xtSAkBHQaPvtqWzllVvEOxPbuiE6+j2pvjcKsbvI7txnRErgfH7LdXqjq0IokKzga14GzQ23SSbCQvO6r+Or7SMIr/efOkkqSdMnj9mBx2DRsiY29Uj6+qK9ZrssCKaptR6HKURdwUYeUWA2kPzVKQO8ku2nU3Anhs/XWkBx3F/7wJtCTTTIKftthue1ty9xvNYLY/zo5KSbIuKbXpbEdSyeRyYdAIwKY2neyoc3+k1XUaufYga3T9daMUx/r8z1s10ITknIO0kuoMt+TB8jK0lpayqqjsJ2qtXAYwBU932zinimgmd6mTRDnQfr88q36NAI+tv24E8Pr8zxtasBqx0+xHH9HhlrwsxxNUfKOHQaZBITNf0uccj8GXiVmXAuPEAKSdN/4GLHhs/XWj92dN/uetNuBMnVR+XWDc25JLjo5Mg5IZIq226tmCsip2zZliL213YrTlL2hcFjpCduyim3M7/eB16q/blQsv5X/esDRbtJeabLIosWy3ycavwLhtxdWzbMmHiBTiVjJo6lCLjXZsi7p9PEPnsq6X6wd4bP11i0rD5fzPm/0A6brrIsllenZs0lCJlU4abakR59enZKrKe3BZihbTxlyZ2zl1+g0wvgmA166/bhwDrcn/7Ddz0eWZuJvfSESug6NzZsox3Z04FIxz0mUjMwVOOVTq1CQ0AhdbBGVdjG/CgsfUX7esJl3K/7ytWHRv683praW/8iDOCqWLLhpljDY1ZpzK75QiaZoOTpLKl60auHS/97oBXrv+umU9+FL+5+NtLFgjqVLCdbmj7pY5zPCPLOHNCwXGOcLquOhi8CmCWvbcuO73XmMUPab+ug3A6/A/78Bwe0bcS2+tgHn4J5pyS2WbOck0F51Vq3LcjhLvZ67p1ABbaL2H67bg78BfjKi/jr3+T/ABV3ilLmNXTI2SpvxWBtt6/Z//D0z/FXaGbSBgylzlsEGp+5//xrd4/ae4d8DUUjlslfIYS3t06HZpvfQtvv0N7AHWqtjP2pW08QD/FLy//da38vo8PNlKHf5y37Dxdfe/oj4kVIgFq3koLReSR76W/bx//n9k8jonZxzWTANVwEniDsg87sOSd/z7//PvMp3jQiptGVWFX2caezzAXwfgtzYUvbr0iozs32c3Uge7varH+CNE6cvEYmzbPZ9hMaYDdjK4V2iecf6EcEbdUDVUARda2KzO/JtCuDbNQB/iTeL0EG1JSO1jbXS+nLxtPMDPw1fh5+EPrgSEKE/8Gry5A73ui87AmxwdatyMEBCPNOCSKUeRZ2P6Myb5MRvgCHmA9ywsMifU+AYXcB6Xa5GibUC5TSyerxyh0j6QgLVpdyhfArRTTLqQjwe4HOD9s92D4Ap54odXAPBWLAwB02igG5Kkc+piN4lvODIFGAZgT+EO4Si1s7fjSR7vcQETUkRm9O+MXyo9OYhfe4xt9STQ2pcZRLayCV90b4D3jR0DYAfyxJ+eywg2IL7NTMXna7S/RpQ63JhWEM8U41ZyQGjwsVS0QBrEKLu8xwZsbi4wLcCT+OGidPIOCe1PiSc9Qt+go+vYqB7cG+B9d8cAD+WJPz0Am2gxXgU9IneOqDpAAXOsOltVuMzpdakJXrdPCzXiNVUpCeOos5cxnpQT39G+XVLhs1osQVvJKPZyNq8HDwd4d7pNDuWJPxVX7MSzqUDU6gfadKiNlUFTzLeFHHDlzO4kpa7aiKhBPGKwOqxsBAmYkOIpipyXcQSPlRTf+Tii0U3EJGaZsDER2qoB3h2hu0qe+NNwUooYU8y5mILbJe6OuX+2FTKy7bieTDAemaQyQ0CPthljSWO+xmFDIYiESjM5xKd6Ik5lvLq5GrQ3aCMLvmCA9wowLuWJb9xF59hVVP6O0CrBi3ZjZSNOvRy+I6klNVRJYRBaEzdN+imiUXQ8iVF8fsp+W4JXw7WISW7fDh7lptWkCwZ4d7QTXyBPfJMYK7SijjFppGnlIVJBJBYj7eUwtiP1IBXGI1XCsjNpbjENVpSAJ2hq2LTywEly3hUYazt31J8w2+aiLx3g3fohXixPfOMYm6zCGs9LVo9MoW3MCJE7R5u/WsOIjrqBoHUO0bJE9vxBpbhsd3+Nb4/vtPCZ4oZYCitNeYuC/8UDvDvy0qvkiW/cgqNqRyzqSZa/s0mqNGjtKOoTm14zZpUauiQgVfqtQiZjq7Q27JNaSK5ExRcrGCXO1FJYh6jR6CFqK7bZdQZ4t8g0rSlPfP1RdBtqaa9diqtzJkQ9duSryi2brQXbxDwbRUpFMBHjRj8+Nt7GDKgvph9okW7LX47gu0SpGnnFQ1S1lYldOsC7hYteR574ZuKs7Ei1lBsfdz7IZoxzzCVmmVqaSySzQbBVAWDek+N4jh9E/4VqZrJjPwiv9BC1XcvOWgO8275CVyBPvAtTVlDJfZkaZGU7NpqBogAj/xEHkeAuJihWYCxGN6e8+9JtSegFXF1TrhhLGP1fak3pebgPz192/8gB4d/6WT7+GdYnpH7hH/DJzzFiYPn/vjW0SgNpTNuPIZoAEZv8tlGw4+RLxy+ZjnKa5NdFoC7UaW0aduoYse6+bXg1DLg6UfRYwmhGEjqPvF75U558SANrElK/+MdpXvmqBpaXOa/MTZaa1DOcSiLaw9j0NNNst3c+63c7EKTpkvKHzu6bPbP0RkuHAVcbRY8ijP46MIbQeeT1mhA+5PV/inyDdQipf8LTvMXbwvoDy7IruDNVZKTfV4CTSRUYdybUCnGU7KUTDxLgCknqUm5aAW6/1p6eMsOYsphLzsHrE0Y/P5bQedx1F/4yPHnMB3/IOoTU9+BL8PhtjuFKBpZXnYNJxTuv+2XqolKR2UQgHhS5novuxVySJhBNRF3SoKK1XZbbXjVwWNyOjlqWJjrWJIy+P5bQedyldNScP+HZ61xKSK3jyrz+NiHG1hcOLL/+P+PDF2gOkekKGiNWKgJ+8Z/x8Iv4DdQHzcpZyF4v19I27w9/yPGDFQvmEpKtqv/TLiWMfn4sofMm9eAH8Ao0zzh7h4sJqYtxZd5/D7hkYPneDzl5idlzNHcIB0jVlQ+8ULzw/nc5/ojzl2juE0apD7LRnJxe04dMz2iOCFNtGFpTuXA5AhcTRo8mdN4kz30nVjEC4YTZQy4gpC7GlTlrePKhGsKKgeXpCYeO0MAd/GH7yKQUlXPLOasOH3FnSphjHuDvEu4gB8g66oNbtr6eMbFIA4fIBJkgayoXriw2XEDQPJrQeROAlY6aeYOcMf+IVYTU3XFlZufMHinGywaW3YLpObVBAsbjF4QJMsVUSayjk4voPsHJOQfPWDhCgDnmDl6XIRerD24HsGtw86RMHOLvVSHrKBdeVE26gKB5NKHzaIwLOmrqBWJYZDLhASG16c0Tn+CdRhWDgWXnqRZUTnPIHuMJTfLVpkoYy5CzylHVTGZMTwkGAo2HBlkQplrJX6U+uF1wZz2uwS1SQ12IqWaPuO4baZaEFBdukksJmkcTOm+YJSvoqPFzxFA/YUhIvWxcmSdPWTWwbAKVp6rxTtPFUZfKIwpzm4IoMfaYQLWgmlG5FME2gdBgm+J7J+rtS/XBbaVLsR7bpPQnpMFlo2doWaVceHk9+MkyguZNCJ1He+kuHTWyQAzNM5YSUg/GlTk9ZunAsg1qELVOhUSAK0LABIJHLKbqaEbHZLL1VA3VgqoiOKXYiS+HRyaEKgsfIqX64HYWbLRXy/qWoylIV9gudL1OWBNgBgTNmxA6b4txDT4gi3Ri7xFSLxtXpmmYnzAcWDZgY8d503LFogz5sbonDgkKcxGsWsE1OI+rcQtlgBBCSOKD1mtqYpIU8cTvBmAT0yZe+zUzeY92fYjTtGipXLhuR0ePoHk0ofNWBX+lo8Z7pAZDk8mEw5L7dVyZZoE/pTewbI6SNbiAL5xeygW4xPRuLCGbhcO4RIeTMFYHEJkYyEO9HmJfXMDEj/LaH781wHHZEtqSQ/69UnGpzH7LKIAZEDSPJnTesJTUa+rwTepI9dLJEawYV+ZkRn9g+QirD8vF8Mq0jFQ29js6kCS3E1+jZIhgPNanHdHFqFvPJLHqFwQqbIA4jhDxcNsOCCQLDomaL/dr5lyJaJU6FxPFjO3JOh3kVMcROo8u+C+jo05GjMF3P3/FuDLn5x2M04xXULPwaS6hBYki+MrMdZJSgPHlcB7nCR5bJ9Kr5ACUn9jk5kivdd8tk95SOGrtqu9lr2IhK65ZtEl7ZKrp7DrqwZfRUSN1el7+7NJxZbywOC8neNKTch5vsTEMNsoCCqHBCqIPRjIPkm0BjvFODGtto99rCl+d3wmHkW0FPdpZtC7MMcVtGFQjJLX5bdQ2+x9ypdc313uj8xlsrfuLgWXz1cRhZvJYX0iNVBRcVcmCXZs6aEf3RQF2WI/TcCbKmGU3IOoDJGDdDub0+hYckt6PlGu2BcxmhbTdj/klhccLGJMcqRjMJP1jW2ETqLSWJ/29MAoORluJ+6LPffBZbi5gqi5h6catQpmOT7/OFf5UorRpLzCqcMltBLhwd1are3kztrSzXO0LUbXRQcdLh/RdSZ+swRm819REDrtqzC4es6Gw4JCKlSnjYVpo0xeq33PrADbFLL3RuCmObVmPN+24kfa+AojDuM4umKe2QwCf6EN906HwjujaitDs5o0s1y+k3lgbT2W2i7FJdnwbLXhJUBq/9liTctSmFC/0OqUinb0QddTWamtjbHRFuWJJ6NpqZ8vO3fZJ37Db+2GkaPYLGHs7XTTdiFQJ68SkVJFVmY6McR5UycflNCsccHFaV9FNbR4NttLxw4pQ7wJd066Z0ohVbzihaxHVExd/ay04oxUKWt+AsdiQ9OUyZ2krzN19IZIwafSTFgIBnMV73ADj7V/K8u1MaY2sJp2HWm0f41tqwajEvdHWOJs510MaAqN4aoSiPCXtN2KSi46dUxHdaMquar82O1x5jqhDGvqmoE9LfxcY3zqA7/x3HA67r9ZG4O6Cuxu12/+TP+eLP+I+HErqDDCDVmBDO4larujNe7x8om2rMug0MX0rL1+IWwdwfR+p1TNTyNmVJ85ljWzbWuGv8/C7HD/izjkHNZNYlhZcUOKVzKFUxsxxN/kax+8zPWPSFKw80rJr9Tizyj3o1gEsdwgWGoxPezDdZ1TSENE1dLdNvuKL+I84nxKesZgxXVA1VA1OcL49dFlpFV5yJMhzyCmNQ+a4BqusPJ2bB+xo8V9u3x48VVIEPS/mc3DvAbXyoYr6VgDfh5do5hhHOCXMqBZUPhWYbWZECwVJljLgMUWOCB4MUuMaxGNUQDVI50TQ+S3kFgIcu2qKkNSHVoM0SHsgoZxP2d5HH8B9woOk4x5bPkKtAHucZsdykjxuIpbUrSILgrT8G7G5oCW+K0990o7E3T6AdW4TilH5kDjds+H64kS0mz24grtwlzDHBJqI8YJQExotPvoC4JBq0lEjjQkyBZ8oH2LnRsQ4Hu1QsgDTJbO8fQDnllitkxuVskoiKbRF9VwzMDvxHAdwB7mD9yCplhHFEyUWHx3WtwCbSMMTCUCcEmSGlg4gTXkHpZXWQ7kpznK3EmCHiXInqndkQjunG5kxTKEeGye7jWz9cyMR2mGiFQ15ENRBTbCp+Gh86vAyASdgmJq2MC6hoADQ3GosP0QHbnMHjyBQvQqfhy/BUbeHd5WY/G/9LK/8Ka8Jd7UFeNWEZvzPb458Dn8DGLOe3/wGL/4xP+HXlRt+M1PE2iLhR8t+lfgxsuh7AfO2AOf+owWhSZRYQbd622hbpKWKuU+XuvNzP0OseRDa+mObgDHJUSc/pKx31QdKffQ5OIJpt8GWjlgTwMc/w5MPCR/yl1XC2a2Yut54SvOtMev55Of45BOat9aWG27p2ZVORRvnEk1hqWMVUmqa7S2YtvlIpspuF1pt0syuZS2NV14mUidCSfzQzg+KqvIYCMljIx2YK2AO34fX4GWdu5xcIAb8MzTw+j/lyWM+Dw/gjs4GD6ehNgA48kX/AI7XXM/XAN4WHr+9ntywqoCakCqmKP0rmQrJJEErG2Upg1JObr01lKQy4jskWalKYfJ/EDLMpjNSHFEUAde2fltaDgmrNaWQ9+AAb8I5vKjz3L1n1LriB/BXkG/wwR9y/oRX4LlioHA4LzP2inzRx/DWmutRweFjeP3tNeSGlaE1Fde0OS11yOpmbIp2u/jF1n2RRZviJM0yBT3IZl2HWImKjQOxIyeU325b/qWyU9Moj1o07tS0G7qJDoGHg5m8yeCxMoEH8GU45tnrNM84D2l297DQ9t1YP7jki/7RmutRweEA77/HWXOh3HCxkRgldDQkAjNTMl2Iloc1qN5JfJeeTlyTRzxURTdn1Ixv2uKjs12AbdEWlBtmVdk2k7FFwj07PCZ9XAwW3dG+8xKzNFr4EnwBZpy9Qzhh3jDXebBpYcpuo4fQ44u+fD1dweEnHzI7v0xuuOALRUV8rXpFyfSTQYkhd7IHm07jpyhlkCmI0ALYqPTpUxXS+z4jgDj1Pflvmz5ecuItpIBxyTHpSTGWd9g1ApfD/bvwUhL4nT1EzqgX7cxfCcNmb3mPL/qi9SwTHJ49oj5ZLjccbTG3pRmlYi6JCG0mQrAt1+i2UXTZ2dv9IlQpN5naMYtviaXlTrFpoMsl3bOAFEa8sqPj2WCMrx3Yjx99qFwO59Aw/wgx+HlqNz8oZvA3exRDvuhL1jMQHPaOJ0+XyA3fp1OfM3qObEVdhxjvynxNMXQV4+GJyvOEFqeQBaIbbO7i63rpxCltdZShPFxkjM2FPVkn3TG+Rp9pO3l2RzFegGfxGDHIAh8SteR0C4HopXzRF61nheDw6TFN05Ebvq8M3VKKpGjjO6r7nhudTEGMtYM92HTDaR1FDMXJ1eThsbKfywyoWwrzRSXkc51flG3vIid62h29bIcFbTGhfV+faaB+ohj7dPN0C2e2lC96+XouFByen9AsunLDJZ9z7NExiUc0OuoYW6UZkIyx2YUR2z6/TiRjyKMx5GbbjLHvHuf7YmtKghf34LJfx63Yg8vrvN2zC7lY0x0tvKezo4HmGYDU+Gab6dFL+KI761lDcNifcjLrrr9LWZJctG1FfU1uwhoQE22ObjdfkSzY63CbU5hzs21WeTddH2BaL11Gi7lVdlxP1nkxqhnKhVY6knS3EPgVGg1JpN5cP/hivujOelhXcPj8HC/LyI6MkteVjlolBdMmF3a3DbsuAYhL44dxzthWSN065xxUd55Lmf0wRbOYOqH09/o9WbO2VtFdaMb4qBgtFJoT1SqoN8wPXMoXLb3p1PUEhxfnnLzGzBI0Ku7FxrKsNJj/8bn/H8fPIVOd3rfrklUB/DOeO+nkghgSPzrlPxluCMtOnDL4Yml6dK1r3vsgMxgtPOrMFUZbEUbTdIzii5beq72G4PD0DKnwjmBULUVFmy8t+k7fZ3pKc0Q4UC6jpVRqS9Umv8bxw35flZVOU1X7qkjnhZlsMbk24qQ6Hz7QcuL6sDC0iHHki96Uh2UdvmgZnjIvExy2TeJdMDZNSbdZyAHe/Yd1xsQhHiKzjh7GxQ4yqMPaywPkjMamvqrYpmO7Knad+ZQC5msCuAPWUoxrxVhrGv7a+KLXFhyONdTMrZ7ke23qiO40ZJUyzgYyX5XyL0mV7NiUzEs9mjtbMN0dERqwyAJpigad0B3/zRV7s4PIfXSu6YV/MK7+OrYe/JvfGMn/PHJe2fyUdtnFrKRNpXV0Y2559aWPt/G4BlvjTMtXlVIWCnNyA3YQBDmYIodFz41PvXPSa6rq9lWZawZ4dP115HXV/M/tnFkkrBOdzg6aP4pID+MZnTJ1SuuB6iZlyiox4HT2y3YBtkUKWooacBQUDTpjwaDt5poBHl1/HXltwP887lKKXxNUEyPqpGTyA699UqY/lt9yGdlUKra0fFWS+36iylVWrAyd7Uw0CZM0z7xKTOduznLIjG2Hx8cDPLb+OvK6Bv7n1DYci4CxUuRxrjBc0bb4vD3rN5Zz36ntLb83eVJIB8LiIzCmn6SMPjlX+yNlTjvIGjs+QzHPf60Aj62/jrzG8j9vYMFtm1VoRWCJdmw7z9N0t+c8cxZpPeK4aTRicS25QhrVtUp7U578chk4q04Wx4YoQSjFryUlpcQ1AbxZ/XVMknIU//OGl7Q6z9Zpxi0+3yFhSkjUDpnCIUhLWVX23KQ+L9vKvFKI0ZWFQgkDLvBoylrHNVmaw10zwCPrr5tlodfnf94EWnQ0lFRWy8pW9LbkLsyUVDc2NSTHGDtnD1uMtchjbCeb1mpxFP0YbcClhzdLu6lfO8Bj6q+bdT2sz/+8SZCV7VIxtt0DUn9L7r4cLYWDSXnseEpOGFuty0qbOVlS7NNzs5FOGJUqQpl2Q64/yBpZf90sxbE+//PGdZ02HSipCbmD6NItmQ4Lk5XUrGpDMkhbMm2ZVheNYV+VbUWTcv99+2NyX1VoafSuC+AN6q9bFIMv5X/eagNWXZxEa9JjlMwNWb00akGUkSoepp1/yRuuqHGbUn3UdBSTxBU6SEVklzWRUkPndVvw2PrrpjvxOvzPmwHc0hpmq82npi7GRro8dXp0KXnUQmhZbRL7NEVp1uuZmO45vuzKsHrktS3GLWXODVjw+vXXLYx4Hf7njRPd0i3aoAGX6W29GnaV5YdyDj9TFkakje7GHYzDoObfddHtOSpoi2SmzJHrB3hM/XUDDEbxP2/oosszcRlehWXUvzHv4TpBVktHqwenFo8uLVmy4DKLa5d3RtLrmrM3aMFr1183E4sewf+85VWeg1c5ag276NZrM9IJVNcmLEvDNaV62aq+14IAOGFsBt973Ra8Xv11YzXwNfmft7Jg2oS+XOyoC8/cwzi66Dhmgk38kUmP1CUiYWOX1bpD2zWXt2FCp7uq8703APAa9dfNdscR/M/bZLIyouVxqJfeWvG9Je+JVckHQ9+CI9NWxz+blX/KYYvO5n2tAP/vrlZ7+8/h9y+9qeB/Hnt967e5mevX10rALDWK//FaAT5MXdBXdP0C/BAes792c40H+AiAp1e1oH8HgH94g/Lttx1gp63op1eyoM/Bvw5/G/7xFbqJPcCXnmBiwDPb/YKO4FX4OjyCb289db2/Noqicw4i7N6TVtoz8tNwDH+8x/i6Ae7lmaQVENzJFb3Di/BFeAwz+Is9SjeQySpPqbLFlNmyz47z5a/AF+AYFvDmHqibSXTEzoT4Gc3OALaqAP4KPFUJ6n+1x+rGAM6Zd78bgJ0a8QN4GU614vxwD9e1Amy6CcskNrczLx1JIp6HE5UZD/DBHrFr2oNlgG4Odv226BodoryjGJ9q2T/AR3vQrsOCS0ctXZi3ruLlhpFDJYl4HmYtjQCP9rhdn4suySLKDt6wLcC52h8xPlcjju1fn+yhuw4LZsAGUuo2b4Fx2UwQu77uqRHXGtg92aN3tQCbFexc0uk93vhTXbct6y7MulLycoUljx8ngDMBg1tvJjAazpEmOtxlzclvj1vQf1Tx7QlPDpGpqgtdSKz/d9/hdy1vTfFHSmC9dGDZbLiezz7Ac801HirGZsWjydfZyPvHXL/Y8Mjzg8BxTZiuwKz4Eb8sBE9zznszmjvFwHKPIWUnwhqfVRcd4Ck0K6ate48m1oOfrX3/yOtvAsJ8zsPAM89sjnddmuLuDPjX9Bu/L7x7xpMzFk6nWtyQfPg278Gn4Aekz2ZgOmU9eJ37R14vwE/BL8G3aibCiWMWWDQ0ZtkPMnlcGeAu/Ag+8ZyecU5BPuy2ILD+sQqyZhAKmn7XZd+jIMTN9eBL7x95xVLSX4On8EcNlXDqmBlqS13jG4LpmGbkF/0CnOi3H8ETOIXzmnmtb0a16Tzxj1sUvQCBiXZGDtmB3KAefPH94xcUa/6vwRn80GOFyjEXFpba4A1e8KQfFF+259tx5XS4egYn8fQsLGrqGrHbztr+uByTahWuL1NUGbDpsnrwBfePPwHHIf9X4RnM4Z2ABWdxUBlqQ2PwhuDxoS0vvqB1JzS0P4h2nA/QgTrsJFn+Y3AOjs9JFC07CGWX1oNX3T/yHOzgDjwPn1PM3g9Jk9lZrMEpxnlPmBbjyo2+KFXRU52TJM/2ALcY57RUzjObbjqxVw++4P6RAOf58pcVsw9Daje3htriYrpDOonre3CudSe6bfkTEgHBHuDiyu5MCsc7BHhYDx7ePxLjqigXZsw+ijMHFhuwBmtoTPtOxOrTvYJDnC75dnUbhfwu/ZW9AgYd+peL68HD+0emKquiXHhWjJg/UrkJYzuiaL3E9aI/ytrCvAd4GcYZMCkSQxfUg3v3j8c4e90j5ZTPdvmJJGHnOCI2nHS8081X013pHuBlV1gB2MX1YNmWLHqqGN/TWmG0y6clJWthxNUl48q38Bi8vtMKyzzpFdSDhxZ5WBA5ZLt8Jv3895DduBlgbPYAj8C4B8hO68FDkoh5lydC4FiWvBOVqjYdqjiLv92t8yPDjrDaiHdUD15qkSURSGmXJwOMSxWAXYwr3zaAufJ66l+94vv3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/wHuD9tQd4f+0B3l97gPfXHuD9tQd4f+0B3l97gG8LwP8G/AL8O/A5OCq0Ys2KIdv/qOIXG/4mvFAMF16gZD+2Xvu/B8as5+8bfllWyg0zaNO5bfXj6vfhhwD86/Aq3NfRS9t9WPnhfnvCIw/CT8GLcFTMnpntdF/z9V+PWc/vWoIH+FL3Znv57PitcdGP4R/C34avw5fgRVUInCwbsn1yyA8C8zm/BH8NXoXnVE6wVPjdeCI38kX/3+Ct9dbz1pTmHFRu+Hm4O9Ch3clr99negxfwj+ER/DR8EV6B5+DuQOnTgUw5rnkY+FbNU3gNXh0o/JYTuWOvyBf9FvzX663HH/HejO8LwAl8Hl5YLTd8q7sqA3wbjuExfAFegQdwfyDoSkWY8swzEf6o4Qyewefg+cHNbqMQruSL/u/WWc+E5g7vnnEXgDmcDeSGb/F4cBcCgT+GGRzDU3hZYburAt9TEtHgbM6JoxJ+6NMzzTcf6c2bycv2+KK/f+l6LBzw5IwfqZJhA3M472pWT/ajKxnjv4AFnMEpnBTPND6s2J7qHbPAqcMK74T2mZ4VGB9uJA465It+/eL1WKhYOD7xHOkr1ajK7d0C4+ke4Hy9qXZwpgLr+Znm/uNFw8xQOSy8H9IzjUrd9+BIfenYaylf9FsXr8fBAadnPIEDna8IBcwlxnuA0/Wv6GAWPd7dDIKjMdSWueAsBj4M7TOd06qBbwDwKr7oleuxMOEcTuEZTHWvDYUO7aHqAe0Bbq+HEFRzOz7WVoTDQkVds7A4sIIxfCQdCefFRoIOF/NFL1mPab/nvOakSL/Q1aFtNpUb/nFOVX6gzyg/1nISyDfUhsokIzaBR9Kxm80s5mK+6P56il1jXic7nhQxsxSm3OwBHl4fFdLqi64nDQZvqE2at7cWAp/IVvrN6/BFL1mPhYrGMBfOi4PyjuSGf6wBBh7p/FZTghCNWGgMzlBbrNJoPJX2mW5mwZfyRffXo7OFi5pZcS4qZUrlViptrXtw+GQoyhDPS+ANjcGBNRiLCQDPZPMHuiZfdFpPSTcQwwKYdRNqpkjm7AFeeT0pJzALgo7g8YYGrMHS0iocy+YTm2vyRUvvpXCIpQ5pe666TJrcygnScUf/p0NDs/iAI/nqDHC8TmQT8x3NF91l76oDdQGwu61Z6E0ABv7uO1dbf/37Zlv+Zw/Pbh8f1s4Avur6657/+YYBvur6657/+YYBvur6657/+YYBvur6657/+aYBvuL6657/+VMA8FXWX/f8zzcN8BXXX/f8zzcNMFdbf93zP38KLPiK6697/uebtuArrr/u+Z9vGmCusP6653/+1FjwVdZf9/zPN7oHX339dc//fNMu+irrr3v+50+Bi+Zq6697/uebA/jz8Pudf9ht/fWv517J/XUzAP8C/BAeX9WCDrUpZ3/dEMBxgPcfbtTVvsYV5Yn32u03B3Ac4P3b8I+vxNBKeeL9dRMAlwO83959qGO78sT769oB7g3w/vGVYFzKE++v6wV4OMD7F7tckFkmT7y/rhHgpQO8b+4Y46XyxPvrugBeNcB7BRiX8sT767oAvmCA9woAHsoT76+rBJjLBnh3txOvkifeX1dswZcO8G6N7sXyxPvr6i340gHe3TnqVfLE++uKAb50gHcXLnrX8sR7gNdPRqwzwLu7Y/FO5Yn3AK9jXCMGeHdgxDuVJ75VAI8ljP7PAb3/RfjcZfePHBB+79dpfpH1CanN30d+mT1h9GqAxxJGM5LQeeQ1+Tb+EQJrElLb38VHQ94TRq900aMIo8cSOo+8Dp8QfsB8zpqE1NO3OI9Zrj1h9EV78PqE0WMJnUdeU6E+Jjyk/hbrEFIfeWbvId8H9oTRFwdZaxJGvziW0Hn0gqYB/wyZ0PwRlxJST+BOw9m77Amj14ii1yGM/txYQudN0qDzGe4EqfA/5GJCagsHcPaEPWH0esekSwmjRxM6b5JEcZ4ww50ilvAOFxBSx4yLW+A/YU8YvfY5+ALC6NGEzhtmyZoFZoarwBLeZxUhtY4rc3bKnjB6TKJjFUHzJoTOozF2YBpsjcyxDgzhQ1YRUse8+J4wenwmaylB82hC5w0zoRXUNXaRBmSMQUqiWSWkLsaVqc/ZE0aPTFUuJWgeTei8SfLZQeMxNaZSIzbII4aE1Nmr13P2hNHjc9E9guYNCZ032YlNwESMLcZiLQHkE4aE1BFg0yAR4z1h9AiAGRA0jyZ03tyIxWMajMPWBIsxYJCnlITU5ShiHYdZ94TR4wCmSxg9jtB5KyPGYzymAYexWEMwAPIsAdYdV6aObmNPGD0aYLoEzaMJnTc0Ygs+YDw0GAtqxBjkuP38bMRWCHn73xNGjz75P73WenCEJnhwyVe3AEe8TtKdJcYhBl97wuhNAObK66lvD/9J9NS75v17wuitAN5fe4D31x7g/bUHeH/tAd5fe4D3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/w/toDvAd4f/24ABzZ8o+KLsSLS+Pv/TqTb3P4hKlQrTGh+fbIBT0Axqznnb+L/V2mb3HkN5Mb/nEHeK7d4IcDld6lmDW/iH9E+AH1MdOw/Jlu2T1xNmY98sv4wHnD7D3uNHu54WUuOsBTbQuvBsPT/UfzNxGYzwkP8c+Yz3C+r/i6DcyRL/rZ+utRwWH5PmfvcvYEt9jLDS/bg0/B64DWKrQM8AL8FPwS9beQCe6EMKNZYJol37jBMy35otdaz0Bw2H/C2Smc7+WGB0HWDELBmOByA3r5QONo4V+DpzR/hFS4U8wMW1PXNB4TOqYz9urxRV++ntWCw/U59Ty9ebdWbrgfRS9AYKKN63ZokZVygr8GZ/gfIhZXIXPsAlNjPOLBby5c1eOLvmQ9lwkOy5x6QV1j5TYqpS05JtUgUHUp5toHGsVfn4NX4RnMCe+AxTpwmApTYxqMxwfCeJGjpXzRF61nbcHhUBPqWze9svwcHJ+S6NPscKrEjug78Dx8Lj3T8D4YxGIdxmJcwhi34fzZUr7olevZCw5vkOhoClq5zBPZAnygD/Tl9EzDh6kl3VhsHYcDEb+hCtJSvuiV69kLDm+WycrOTArHmB5/VYyP6jOVjwgGawk2zQOaTcc1L+aLXrKeveDwZqlKrw8U9Y1p66uK8dEzdYwBeUQAY7DbyYNezBfdWQ97weEtAKYQg2xJIkuveAT3dYeLGH+ShrWNwZgN0b2YL7qznr3g8JYAo5bQBziPjx7BPZ0d9RCQp4UZbnFdzBddor4XHN4KYMrB2qHFRIzzcLAHQZ5the5ovui94PCWAPefaYnxIdzRwdHCbuR4B+tbiy96Lzi8E4D7z7S0mEPd+eqO3cT53Z0Y8SV80XvB4Z0ADJi/f7X113f+7p7/+UYBvur6657/+YYBvur6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+VMA8FXWX/f8z58OgK+y/rrnf75RgLna+uue//lTA/CV1V/3/M837aKvvv6653++UQvmauuve/7nTwfAV1N/3fM/fzr24Cuuv+75nz8FFnxl9dc9//MOr/8/glixwRuUfM4AAAAASUVORK5CYII="}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};function YS(i){let e=i.getExtension("WEBGL_debug_renderer_info"),t=e?String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)):"";return/apple/i.test(t)?!0:/iPad|iPhone/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1}function z0(i){if(i.params.post===!1||i.quality.tier==="low")return null;let e=i.renderer,t=i.view,n=new lc(e);n.addPass(new cc(i.scene,i.camera));let s=i.params.ao??!YS(t.gl),r=null;if(s){r=new Lo(i.scene,i.camera,4,4,void 0,{radius:.5,distanceExponent:1.5,thickness:1.2,scale:1.2,samples:12,distanceFallOff:1,screenSpaceRadius:!1},{lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:8}),n.addPass(r);let u=r._renderOverride.bind(r),h=[];r._renderOverride=(...f)=>{h.length=0,i.scene.traverse(d=>{d.userData.noAO&&d.visible&&(d.visible=!1,h.push(d))});try{u(...f)}finally{for(let d of h)d.visible=!0}}}let o=new pr(new Pe(4,4),.15,.6,1);n.addPass(o),n.addPass(new dc),n.addPass(new pc),e.info.autoReset=!1;let a=0,l=0,c=0;return t.render=(u,h)=>{if(t.contextLost)return;e.info.reset(),t.resize();let f=t.cssSize;(f.width!==a||f.height!==l||t.pixelRatio!==c)&&(a=f.width,l=f.height,c=t.pixelRatio,n.setPixelRatio(c),n.setSize(a,l));let d=a/l;h.isPerspectiveCamera&&Math.abs(h.aspect-d)>1e-6&&(h.aspect=d,h.updateProjectionMatrix()),o.threshold=1/Math.max(.02,e.toneMappingExposure),n.render()},{composer:n,gtao:r,bloom:o}}function B0(){let i="return normalize( abs( fDet ) * surf_norm - vGrad );",e=["vec3 bumped = abs( fDet ) * surf_norm - vGrad;","		float bumpedLengthSq = dot( bumped, bumped );","		return ( bumpedLengthSq > 1e-12 && bumpedLengthSq < 1e12 ) ? bumped * inversesqrt( bumpedLengthSq ) : surf_norm;"].join(`
`),t=lt.bumpmap_pars_fragment;if(!t.includes(e)){if(!t.includes(i))throw new Error("three\uC758 bumpmap_pars_fragment \uBAA8\uC591\uC774 \uBC14\uB00C\uC5B4\uC11C \uACE0\uCE60 \uC790\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694.");lt.bumpmap_pars_fragment=t.replace(i,e)}}function ZS(i){let e=i>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function KS(i,e,t){let n=ZS(t),s=new Float32Array(e*e);for(let a=0;a<s.length;a++)s[a]=n();let r=new Float32Array(i*i),o=a=>a*a*(3-2*a);for(let a=0;a<i;a++){let l=a/i*e,c=Math.floor(l),u=o(l-c),h=(c+1)%e;for(let f=0;f<i;f++){let d=f/i*e,m=Math.floor(d),M=o(d-m),p=(m+1)%e,g=s[c*e+m],y=s[c*e+p],v=s[h*e+m],_=s[h*e+p];r[a*i+f]=g+(y-g)*M+(v-g)*u+(g-y-v+_)*M*u}}return r}function mc(i,e,t,n){let s=new Float32Array(i*i),r=.5,o=0;for(let a=0;a<t;a++){let l=KS(i,e<<a,n+a*17);for(let c=0;c<s.length;c++)s[c]+=l[c]*r;o+=r,r*=.5}for(let a=0;a<s.length;a++)s[a]/=o;return s}function Uu(i,e,t){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d"),r=s.createImageData(i,i);for(let a=0;a<i*i;a++){let l=Math.max(0,Math.min(255,Math.round(e(a)*255)));r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=l,r.data[a*4+3]=255}s.putImageData(r,0,0);let o=new Cn(n);return o.wrapS=o.wrapT=yn,o.colorSpace=Jn,o.anisotropy=4,o.repeat.set(1/t,1/t),o}function k0(i){if(typeof document>"u")return;let e=(d,m)=>{let M=i.get(d);Object.assign(M,m),M.needsUpdate=!0},t=mc(512,96,2,11),n=mc(512,8,2,12),s=Uu(512,d=>.5+(t[d]-.5)*.9+(n[d]-.5)*.25,.5);e("wall",{bumpMap:s,bumpScale:.5}),e("ceiling",{bumpMap:s,bumpScale:.18});let r=mc(256,40,2,21),o=Uu(256,d=>.5+(r[d]-.5)*.6,.3);for(let d of["doorLeaf","doorFrame","baseboard","moulding"])e(d,{bumpMap:o,bumpScale:.35});e("furnitureWhite",{bumpMap:o,bumpScale:.15});let a=1024,l=160,c=mc(a,3,3,31),u=Uu(a,d=>{let m=d%a,M=d/a|0,p=Math.sin(m/a*Math.PI*2*l)*Math.sin(M/a*Math.PI*2*l);return .5+(c[d]-.5)*.85+p*.07},1);e("bedding",{bumpMap:u,bumpScale:5,roughness:.96}),e("pillow",{bumpMap:u,bumpScale:4,roughness:.96}),e("mattress",{bumpMap:u,bumpScale:1.5}),e("chairFabric",{bumpMap:u,bumpScale:1.5});let h=v0();i.get("floor").color.set(16777215),e("floor",{map:h.map,bumpMap:h.bump,bumpScale:1.2,roughnessMap:h.roughness,roughness:1})}var Oo=window.__errors=[];window.addEventListener("error",i=>Oo.push(String(i.message||i.error)));window.addEventListener("unhandledrejection",i=>Oo.push(String(i.reason)));var Qi=document.getElementById("boot");function jS(){let i=Wf(Hf(location.search,location.hash)),e=document.getElementById("view");B0();let t=xp({canvas:e,params:i});k0(t.materials),t.post=z0(t),(i.debug||i.capture)&&(window.__room=t);let n=[];for(let d of[rc,tc,...x0]){let m;try{m=d.create(t)}catch(M){if(d===rc||d===tc)throw M;Oo.push("\uBB3C\uAC74 \uD558\uB098\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694: "+String(M&&M.stack?M.stack:M));continue}m&&(m.object3d&&t.scene.add(m.object3d),n.push(m))}let s=i.cam?t.layout.CAPTURE_SPOTS.find(d=>d.id===i.cam):null;if(s){let d=new O(s.look[0]-s.pos[0],s.look[1]-s.pos[1],s.look[2]-s.pos[2]).normalize(),m={x:s.pos[0],z:s.pos[2],yaw:Math.atan2(-d.x,-d.z),pitch:Math.asin(d.y)};t.player.setPose(m),i.capture&&(t.camera.position.set(...s.pos),t.camera.fov=s.fov??Xh,t.camera.updateProjectionMatrix())}let r=[...i.warnings];i.cam&&!s&&r.push(`cam=${i.cam} \uC790\uB9AC\uB97C \uBAB0\uB77C\uC694(${t.layout.CAPTURE_SPOTS.map(d=>d.id).join(", ")} \uAC00\uC6B4\uB370 \uD558\uB098).`),r.length&&t.hud.toast(r.join(`
`),6e3),window.addEventListener("hashchange",()=>location.reload());let o=i.debug?JS(t):null,a=performance.now(),l=0,c=a;function u(d){requestAnimationFrame(u);let m=Math.min(.1,Math.max(0,(d-a)/1e3)),M=d-a;a=d;try{t.time.update(m),t.weather.update(m);for(let p of n)p.update?.(m);t.player.update(m),s&&i.capture&&t.camera.position.set(...s.pos);for(let p of n)p.afterPlayer?.(m);t.runUpdaters(m),t.interact.update?.(m),t.hud.update(m)}catch(p){f(p)}try{t.view.render(t.scene,t.camera)}catch(p){f(p)}t.gi?.busy||t.view.adapt(M),o?.(M),l++,l===2&&Qi&&(Qi.classList.add("done"),setTimeout(()=>Qi.remove(),600)),i.capture&&!window.__captureReady&&l>=6&&t.busyCount===0&&(window.__captureInfo={spot:i.cam,time:Jf(t.time.now()),sun:{azimuth:t.sun.azimuth,elevation:t.sun.elevation},...t.view.stats(),settleMs:Math.round(d-c)},window.__captureReady=!0)}let h=0;function f(d){h++,h<=3&&Oo.push(String(d&&d.stack?d.stack:d)),Qi&&!Qi.classList.contains("done")&&(Qi.textContent=`\uBC29\uC744 \uADF8\uB9AC\uB294 \uB370 \uBB38\uC81C\uAC00 \uC0DD\uACBC\uC5B4\uC694.
`+String(d&&d.message?d.message:d))}requestAnimationFrame(u)}function JS(i){let e=document.createElement("pre");e.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(76px + env(safe-area-inset-top,0px));margin:0;padding:8px 10px;background:rgba(0,0,0,0.6);color:#e8f0e8;font:11px/1.45 ui-monospace,Menlo,monospace;border-radius:8px;pointer-events:none;z-index:9;white-space:pre-wrap;max-width:70vw",document.body.appendChild(e);let t=i.view.gl,n=t.getExtension("WEBGL_debug_renderer_info"),s=n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),r=c=>t.getExtension(c)?"\uB428":"\uC548 \uB428",o=0,a=0,l=0;return c=>{if(o+=c,a++,o<500)return;let u=o/a;o=0,a=0;let h=i.view.stats(),f=i.player.getPose();e.textContent=[`\uADF8\uB9AC\uB294 \uC7A5\uCE58: ${s}`,`\uD55C \uC7A5 ${u.toFixed(1)} ms (\uCD08\uB2F9 ${(1e3/u).toFixed(0)}\uC7A5) \xB7 \uD654\uC18C \uBC30\uC728 ${i.view.pixelRatio.toFixed(2)} \xB7 \uD488\uC9C8 ${i.quality.tier}`,`\uADF8\uB9AC\uAE30 ${h.calls}\uBC88 \xB7 \uC0BC\uAC01\uD615 ${h.triangles} \xB7 \uC9C8\uAC10 ${h.textures} \xB7 \uC170\uC774\uB354 ${h.programs}`,`\uC2DC\uAC01 ${jf(i.time.now(),!0)} \xB7 \uD574 \uBC29\uC704\uAC01 ${i.sun.azimuth.toFixed(1)}\xB0 \uACE0\uB3C4 ${i.sun.elevation.toFixed(1)}\xB0`,`\uAD6C\uB984 ${Math.round(i.weather.cover*100)}% (\uB0AE\uC740 ${Math.round(i.weather.low*100)} \xB7 \uC911\uAC04 ${Math.round(i.weather.mid*100)} \xB7 \uB192\uC740 ${Math.round(i.weather.high*100)}) \xB7 \uBC14\uB78C ${i.weather.windSpeed.toFixed(1)} m/s ${Math.round(i.weather.windDir)}\xB0 \xB7 ${{live:"\uC2E4\uC81C \uB0A0\uC528",param:"\uC8FC\uC18C \uAC12",default:"\uBC1B\uC544 \uC624\uC9C0 \uBABB\uD568(\uAE30\uBCF8\uAC12)"}[i.weather.source]}`,`\uC790\uB9AC x ${f.x.toFixed(2)} z ${f.z.toFixed(2)} \xB7 \uBC29\uD5A5 ${(f.yaw*180/Math.PI).toFixed(0)}\xB0`,`float \uADF8\uB9AC\uAE30 ${r("EXT_color_buffer_float")} \xB7 half float \uADF8\uB9AC\uAE30 ${r("EXT_color_buffer_half_float")} \xB7 float \uBD80\uB4DC\uB7FD\uAC8C ${r("OES_texture_float_linear")}`,`\uBC18\uC0AC\uAD11 ${i.gi?(i.gi.half?"\uCF2C(half float)":"\uCF2C")+" \xB7 \uCE21\uC815\uC810 "+i.gi.probes+(i.gi.pending?" \xB7 \uACC4\uC0B0 \uC911(\uB0A8\uC740 \uC77C "+i.gi.pending+")":""):"\uB054"} \xB7 \uD6C4\uCC98\uB9AC ${i.post?"\uCF2C"+(i.post.gtao?"":"(\uAD6C\uC11D \uADF8\uB298 \uB054)"):"\uB054"} \xB7 \uB178\uCD9C ${i.renderer.toneMappingExposure.toFixed(2)}`,`\uC624\uB958 ${window.__errors.length}\uAC74${window.__errors.length?": "+window.__errors[window.__errors.length-1]:""}`].join(`
`),l++}}try{jS()}catch(i){Oo.push(String(i&&i.stack?i.stack:i));let e=String(i&&i.message?i.message:i);throw Qi&&(Qi.textContent=/webgl/i.test(e)?`\uC774 \uAE30\uAE30\uC5D0\uC11C 3D \uADF8\uB9AC\uAE30(WebGL)\uB97C \uCF24 \uC218 \uC5C6\uC5B4\uC694.
\uC0AC\uD30C\uB9AC\uB97C \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uBCF4\uC138\uC694.`:`\uBC29\uC744 \uC5EC\uB294 \uB370 \uBB38\uC81C\uAC00 \uC0DD\uACBC\uC5B4\uC694.
`+e),i}
