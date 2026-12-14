var J0=Object.defineProperty;var ln=(i,e)=>{for(var t in e)J0(i,t,{get:e[t],enumerable:!0})};var Id=0,ch=1,Ld=2;var xs=1,Dd=2,hr=3,li=0,Xt=1,en=2,tn=0,ur=1,lo=2,hh=3,uh=4,tl=5;var Vn=100,Nd=101,Ud=102,Od=103,Fd=104,vs=200,zd=201,Bd=202,kd=203,dh=204,fh=205,co=206,Gd=207,ho=208,Vd=209,Hd=210,Wd=211,Xd=212,qd=213,Yd=214,Sa=0,ba=1,wa=2,Ks=3,Ta=4,Aa=5,Ea=6,Ra=7,nl=0,Zd=1,Kd=2,ci=0,uo=1,fo=2,po=3,ys=4,mo=5,go=6,xo=7,Qc="attached",jd="detached",ph=300,_s=301,dr=302,il=303,sl=304,yn=1e3,zn=1001,Ca=1002,Pt=1003,Jd=1004;var vo=1005;var Lt=1006,rl=1007;var Jn=1008;var nn=1009,mh=1010,gh=1011,fr=1012,ol=1013,Qn=1014,sn=1015,xt=1016,al=1017,ll=1018,Li=1020,xh=35902,vh=35899,yh=1021,_h=1022,rn=1023,Ei=1026,$n=1027,Ki=1028,cl=1029,ji=1030,hl=1031;var ul=1033,yo=33776,_o=33777,Mo=33778,So=33779,dl=35840,fl=35841,pl=35842,ml=35843,gl=36196,xl=37492,vl=37496,yl=37488,_l=37489,bo=37490,Ml=37491,Sl=37808,bl=37809,wl=37810,Tl=37811,Al=37812,El=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Ol=36492,Fl=36494,zl=36495,Bl=36283,kl=36284,wo=36285,Gl=36286;var Gr=2300,Pa=2301,_a=2302,$c=2303,eh=2400,th=2401,nh=2402;var Qd=3200;var pr=0,$d=1,ei="",Ot="srgb",Vr="srgb-linear",Hr="linear",St="srgb";var Ma=7680;var ef=519,tf=512,nf=513,sf=514,Mh=515,rf=516,of=517,Sh=518,bh=519,af=35044;var wh="300 es",Bn=2e3,js=2001;function Q0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=Wr("canvas");return i.style.display="block",i}var Ku={},Js=null;function Th(...i){let e="THREE."+i.shift();Js?Js("log",e,...i):console.log(e,...i)}function cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=cf(i);let e="THREE."+i.shift();if(Js)Js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=cf(i);let e="THREE."+i.shift();if(Js)Js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Or(...i){let e=i.join(" ");e in Ku||(Ku[e]=!0,$e(...i))}function hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uf={[Sa]:Sa,[wa]:Ea,[Ta]:Ta,[Ks]:Aa,[ba]:ba,[Ea]:wa,[Ra]:Ra,[Aa]:Ks},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,Fr=Math.PI/180,cs=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Ah(i,e){return(i%e+e)%e}function em(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function tm(i,e,t){return i!==e?(t-i)/(e-i):0}function zr(i,e,t){return(1-t)*i+t*e}function nm(i,e,t,n){return zr(i,e,1-Math.exp(-t*n))}function im(i,e=1){return e-Math.abs(Ah(i,e*2)-e)}function sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function om(i,e){return i+Math.floor(Math.random()*(e-i+1))}function am(i,e){return i+Math.random()*(e-i)}function lm(i){return i*(.5-Math.random())}function cm(i){i!==void 0&&(ju=i);let e=ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hm(i){return i*Fr}function um(i){return i*cs}function dm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function fm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Eh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*u,a*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(i,e){if(e.constructor===Float32Array)return i;let t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ff(i,e){if(e.constructor===Float32Array)return i;let t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ln={DEG2RAD:Fr,RAD2DEG:cs,generateUUID:Ms,clamp:dt,euclideanModulo:Ah,mapLinear:em,inverseLerp:tm,lerp:zr,damp:nm,pingpong:im,smoothstep:sm,smootherstep:rm,randInt:om,randFloat:am,randFloatSpread:lm,seededRandom:cm,degToRad:hm,radToDeg:um,isPowerOfTwo:dm,ceilPowerOfTwo:fm,floorPowerOfTwo:Eh,setQuaternionFromProperEuler:pm,normalize:ff,denormalize:df},Nh=class Nh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nh.prototype.isVector2=!0;var Le=Nh,Mt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==d||u!==m){let p=l*f+c*d+u*m+h*y;p<0&&(f=-f,d=-d,m=-m,y=-y,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),v=Math.sin(_);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v,l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+y*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+y*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class Uh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ec.copy(this).projectOnVector(e),this.sub(Ec)}reflect(e){return this.sub(Ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var N=Uh,Ec=new N,Ju=new Mt,Oh=class Oh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],y=s[0],p=s[3],g=s[6],_=s[1],v=s[4],M=s[7],S=s[2],w=s[5],x=s[8];return r[0]=o*y+a*_+l*S,r[3]=o*p+a*v+l*w,r[6]=o*g+a*M+l*x,r[1]=c*y+u*_+h*S,r[4]=c*p+u*v+h*w,r[7]=c*g+u*M+h*x,r[2]=f*y+d*_+m*S,r[5]=f*p+d*v+m*w,r[8]=f*g+d*M+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return Or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return Or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oh.prototype.isMatrix3=!0;var ot=Oh,Rc=new ot,Qu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let i={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vr]:{primaries:e,whitePoint:n,transfer:Hr,toXYZ:Qu,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Qu,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var ft=mm();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=Wr("canvas")),Ns.width=e.width,Ns.height=e.height;let s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gm=0,Qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var xm=0,Pc=new N,$t=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=Lt,o=Jn,a=rn,l=nn,c=i.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ms(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=ph;$t.DEFAULT_ANISOTROPY=1;var Fh=class Fh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(d+1)/2,S=(g+1)/2,w=(u+f)/4,x=(h+y)/4,b=(m+p)/4;return v>M&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=x/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fh.prototype.isVector4=!0;var gt=Fh,La=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bt=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ri=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},qr=class extends bt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ri(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},el=class el{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,m,y,p)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,y=c*h;t[0]=f+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,ym)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),zi.crossVectors(n,Tn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),zi.crossVectors(n,Tn)),zi.normalize(),Qo.crossVectors(Tn,zi),s[0]=zi.x,s[4]=Qo.x,s[8]=Tn.x,s[1]=zi.y,s[5]=Qo.y,s[9]=Tn.y,s[2]=zi.z,s[6]=Qo.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],y=n[6],p=n[10],g=n[14],_=n[3],v=n[7],M=n[11],S=n[15],w=s[0],x=s[4],b=s[8],R=s[12],E=s[1],C=s[5],P=s[9],F=s[13],U=s[2],k=s[6],G=s[10],z=s[14],Z=s[3],O=s[7],L=s[11],q=s[15];return r[0]=o*w+a*E+l*U+c*Z,r[4]=o*x+a*C+l*k+c*O,r[8]=o*b+a*P+l*G+c*L,r[12]=o*R+a*F+l*z+c*q,r[1]=u*w+h*E+f*U+d*Z,r[5]=u*x+h*C+f*k+d*O,r[9]=u*b+h*P+f*G+d*L,r[13]=u*R+h*F+f*z+d*q,r[2]=m*w+y*E+p*U+g*Z,r[6]=m*x+y*C+p*k+g*O,r[10]=m*b+y*P+p*G+g*L,r[14]=m*R+y*F+p*z+g*q,r[3]=_*w+v*E+M*U+S*Z,r[7]=_*x+v*C+M*k+S*O,r[11]=_*b+v*P+M*G+S*L,r[15]=_*R+v*F+M*z+S*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],y=e[7],p=e[11],g=e[15],_=l*d-c*f,v=a*d-c*h,M=a*f-l*h,S=o*d-c*u,w=o*f-l*u,x=o*h-a*u;return t*(y*_-p*v+g*M)-n*(m*_-p*S+g*w)+s*(m*v-y*S+g*x)-r*(m*M-y*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],y=e[13],p=e[14],g=e[15],_=t*a-n*o,v=t*l-s*o,M=t*c-r*o,S=n*l-s*a,w=n*c-r*a,x=s*c-r*l,b=u*y-h*m,R=u*p-f*m,E=u*g-d*m,C=h*p-f*y,P=h*g-d*y,F=f*g-d*p,U=_*F-v*P+M*C+S*E-w*R+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return e[0]=(a*F-l*P+c*C)*k,e[1]=(s*P-n*F-r*C)*k,e[2]=(y*x-p*w+g*S)*k,e[3]=(f*w-h*x-d*S)*k,e[4]=(l*E-o*F-c*R)*k,e[5]=(t*F-s*E+r*R)*k,e[6]=(p*M-m*x-g*v)*k,e[7]=(u*x-f*M+d*v)*k,e[8]=(o*P-a*E+c*b)*k,e[9]=(n*E-t*P-r*b)*k,e[10]=(m*w-y*M+g*_)*k,e[11]=(h*M-u*w-d*_)*k,e[12]=(a*R-o*C-l*b)*k,e[13]=(t*C-n*R+s*b)*k,e[14]=(y*v-m*S-p*_)*k,e[15]=(u*S-h*v+f*_)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,y=o*u,p=o*h,g=a*h,_=l*c,v=l*u,M=l*h,S=n.x,w=n.y,x=n.z;return s[0]=(1-(y+g))*S,s[1]=(d+M)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+g))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(m+v)*x,s[9]=(p-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Us.set(s[0],s[1],s[2]).length(),a=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let c=1/o,u=1/a,h=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,t.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Bn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Bn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===js)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Bn)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===js)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};el.prototype.isMatrix4=!0;var Je=el,Us=new N,Yn=new Je,vm=new N(0,0,0),ym=new N(1,1,1),zi=new N,Qo=new N,Tn=new N,ed=new Je,td=new Mt,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ed,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return td.setFromEuler(this),this.setFromQuaternion(td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_m=0,nd=new N,Os=new Mt,_i=new Je,$o=new N,Cr=new N,Mm=new N,Sm=new Mt,id=new N(1,0,0),sd=new N(0,1,0),rd=new N(0,0,1),od={type:"added"},bm={type:"removed"},Fs={type:"childadded",child:null},Ic={type:"childremoved",child:null},zt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new _n,n=new Mt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new ot}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(id,e)}rotateY(e){return this.rotateOnAxis(sd,e)}rotateZ(e){return this.rotateOnAxis(rd,e)}translateOnAxis(e,t){return nd.copy(e).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(id,e)}translateY(e){return this.translateOnAxis(sd,e)}translateZ(e){return this.translateOnAxis(rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Cr,$o,this.up):_i.lookAt($o,Cr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(_i),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(od),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bm),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(od),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,Mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zt.DEFAULT_UP=new N(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wm={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Ah(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Lc(o,r,e+1/3),this.g=Lc(o,r,e),this.b=Lc(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ft.workingToColorSpace(fn.copy(this),e),Math.round(dt(fn.r*255,0,255))*65536+Math.round(dt(fn.g*255,0,255))*256+Math.round(dt(fn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Ot){ft.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(ea);let n=zr(Bi.h,ea.h,t),s=zr(Bi.s,ea.s,t),r=zr(Bi.l,ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Re;Re.NAMES=pf;var Ci=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new N,Mi=new N,Dc=new N,Si=new N,zs=new N,Bs=new N,ad=new N,Nc=new N,Uc=new N,Oc=new N,Fc=new gt,zc=new gt,Bc=new gt,Hi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Mi.subVectors(n,t),Dc.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(Mi),l=Zn.dot(Dc),c=Mi.dot(Mi),u=Mi.dot(Dc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fc.setScalar(0),zc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),Bc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(Bc,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Mi.subVectors(e,t),Zn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Zn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zs.subVectors(s,n),Bs.subVectors(r,n),Nc.subVectors(e,n);let l=zs.dot(Nc),c=Bs.dot(Nc);if(l<=0&&c<=0)return t.copy(n);Uc.subVectors(e,s);let u=zs.dot(Uc),h=Bs.dot(Uc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(zs,o);Oc.subVectors(e,r);let d=zs.dot(Oc),m=Bs.dot(Oc);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Bs,a);let p=u*m-d*h;if(p<=0&&h-u>=0&&d-m>=0)return ad.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(ad,a);let g=1/(p+y+f);return o=y*g,a=f*g,t.copy(n).addScaledVector(zs,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),na.subVectors(this.max,Pr),ks.subVectors(e.a,Pr),Gs.subVectors(e.b,Pr),Vs.subVectors(e.c,Pr),ki.subVectors(Gs,ks),Gi.subVectors(Vs,Gs),rs.subVectors(ks,Vs);let t=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-rs.z,rs.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,rs.z,0,-rs.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-rs.y,rs.x,0];return!kc(t,ks,Gs,Vs,na)||(t=[1,0,0,0,1,0,0,0,1],!kc(t,ks,Gs,Vs,na))?!1:(ia.crossVectors(ki,Gi),t=[ia.x,ia.y,ia.z],kc(t,ks,Gs,Vs,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new N,new N,new N,new N,new N,new N,new N,new N],Kn=new N,ta=new pn,ks=new N,Gs=new N,Vs=new N,ki=new N,Gi=new N,rs=new N,Pr=new N,na=new N,ia=new N,os=new N;function kc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){os.fromArray(i,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),u=n.dot(os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ti=Tm();function Tm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Am(i){Math.abs(i)>65504&&$e("DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),Ti.floatView[0]=i;let e=Ti.uint32View[0],t=e>>23&511;return Ti.baseTable[t]+((e&8388607)>>Ti.shiftTable[t])}function Em(i){let e=i>>10;return Ti.uint32View[0]=Ti.mantissaTable[Ti.offsetTable[e]+(i&1023)]+Ti.exponentTable[e],Ti.floatView[0]}var hs=class{static toHalfFloat(e){return Am(e)}static fromHalfFloat(e){return Em(e)}},Vt=new N,sa=new Le,Rm=0,Ft=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=af,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?Rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.array)}};var Pi=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var us=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cm=new pn,Ir=new N,Gc=new N,kn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Gc)),this.expandByPoint(Ir.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pm=0,Fn=new Je,Vc=new zt,Hs=new N,An=new pn,Lr=new pn,Qt=new N,Rt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q0(e)?us:Pi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(An.min,Lr.min),An.expandByPoint(Qt),Qt.addVectors(An.max,Lr.max),An.expandByPoint(Qt)):(An.expandByPoint(Lr.min),An.expandByPoint(Lr.max))}An.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qt.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(e,c),Qt.add(Hs)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;let u=new N,h=new N,f=new N,d=new Le,m=new Le,y=new Le,p=new N,g=new N;function _(R,E,C){c[R]=c[E]=c[C]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),y.fromBufferAttribute(r,C),h.sub(u),f.sub(u),m.sub(d),y.sub(d);let P=1/(m.x*y.y-y.x*m.y);isFinite(P)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(P),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(P),a[R].add(p),a[E].add(p),a[C].add(p),l[R].add(g),l[E].add(g),l[C].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,E=v.length;R<E;++R){let C=v[R],P=C.start,F=C.count;for(let U=P,k=P+F;U<k;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new N,S=new N,w=new N,x=new N;function b(R){w.fromBufferAttribute(s,R),x.copy(w);let E=a[R];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),S.crossVectors(x,E);let P=S.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new Ft(f,u,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hc=new N,Im=new N,Lm=new ot,En=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hc.subVectors(n,t).cross(Im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lm.getNormalMatrix(e),s=this.coplanarPoint(Hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dm=0,oi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=ur,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wi=new N,Wc=new N,ra=new N,oa=new N,tr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wc.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=oa.dot(this.direction),l=-oa.dot(ra),c=oa.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wc).addScaledVector(ra,f),d}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,p=t.z-o.z,g=n.x-o.x,_=n.y-o.y,v=n.z-o.z,M=Math.abs(l),S=Math.abs(c),w=Math.abs(u),x,b,R,E,C,P,F,U,k,G,z,Z;if(M>=S&&M>=w?(R=l,P=h,k=m,Z=g,l>=0?(x=c,b=u,E=f,C=d,F=y,U=p,G=_,z=v):(x=u,b=c,E=d,C=f,F=p,U=y,G=v,z=_)):S>=w?(R=c,P=f,k=y,Z=_,c>=0?(x=u,b=l,E=d,C=h,F=p,U=m,G=v,z=g):(x=l,b=u,E=h,C=d,F=m,U=p,G=g,z=v)):(R=u,P=d,k=p,Z=v,u>=0?(x=l,b=c,E=h,C=f,F=m,U=y,G=g,z=_):(x=c,b=l,E=f,C=h,F=y,U=m,G=_,z=g)),R===0)return null;let O=x/R,L=b/R,q=1/R,oe=E-O*P,ue=C-L*P,J=F-O*k,ce=U-L*k,B=G-O*Z,W=z-L*Z,H=B*ce-W*J,j=oe*W-ue*B,ae=J*ue-ce*oe;if(s){if(H<0||j<0||ae<0)return null}else if((H<0||j<0||ae<0)&&(H>0||j>0||ae>0))return null;let Q=H+j+ae;if(Q===0)return null;let xe=q*(H*P+j*k+ae*Z);return(Q>0?xe<0:xe>0)?null:this.at(xe/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ld=new Je,as=new tr,aa=new kn,cd=new N,la=new N,ca=new N,ha=new N,Xc=new N,ua=new N,hd=new N,da=new N,Ye=class extends zt{constructor(e=new Rt,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Xc.fromBufferAttribute(h,e),o?ua.addScaledVector(Xc,u):ua.addScaledVector(Xc.sub(t),u))}t.add(ua)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(aa.containsPoint(as.origin)===!1&&(as.intersectSphere(aa,cd)===null||as.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),as.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let p=f[m],g=o[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=v;M<S;M+=3){let w=a.getX(M),x=a.getX(M+1),b=a.getX(M+2);s=fa(this,g,e,n,c,u,h,w,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let _=a.getX(p),v=a.getX(p+1),M=a.getX(p+2);s=fa(this,o,e,n,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let p=f[m],g=o[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=v;M<S;M+=3){let w=M,x=M+1,b=M+2;s=fa(this,g,e,n,c,u,h,w,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=m,g=y;p<g;p+=3){let _=p,v=p+1,M=p+2;s=fa(this,o,e,n,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Nm(i,e,t,n,s,r,o,a){let l;if(e.side===Xt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===li,a),l===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:i}}function fa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);let u=Nm(i,e,t,n,la,ca,ha,hd);if(u){let h=new N;Hi.getBarycoord(hd,la,ca,ha,h),s&&(u.uv=Hi.getInterpolatedAttribute(s,a,l,c,h,new Le)),r&&(u.uv1=Hi.getInterpolatedAttribute(r,a,l,c,h,new Le)),o&&(u.normal=Hi.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Hi.getNormal(la,ca,ha,f.normal),u.face=f,u.barycoord=h}return u}var Dr=new gt,ud=new gt,dd=new gt,Um=new gt,fd=new Je,pa=new N,qc=new kn,pd=new Je,Yc=new tr,nr=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qc,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingSphere.expandByPoint(pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qc.copy(this.boundingSphere),qc.applyMatrix4(s),e.ray.intersectsSphere(qc)!==!1&&(pd.copy(s).invert(),Yc.copy(e.ray).applyMatrix4(pd),!(this.boundingBox!==null&&Yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ud.fromBufferAttribute(s.attributes.skinIndex,e),dd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Dr.copy(t),t.set(0,0,0,0)):(Dr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Dr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=dd.getComponent(r);if(o!==0){let a=ud.getComponent(r);fd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Um.copy(Dr).applyMatrix4(fd),o)}}return t.isVector4&&(t.w=Dr.w),t.applyMatrix4(this.bindMatrixInverse)}},ir=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wn=class extends $t{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Pt,u=Pt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=new Je,Om=new Je,sr=class i{constructor(e=[],t=[]){this.uuid=Ms(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Om;md.multiplyMatrices(a,t[r]),md.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wn(t,e,e,rn,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&($e("Skeleton: No bone found with UUID:",r),o=new ir),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ds=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new Je,gd=new Je,ma=[],xd=new pn,Fm=new Je,Nr=new Ye,Ur=new kn,Mn=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),xd.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Ur.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),gd.multiplyMatrices(n,Ws),Nr.matrixWorld=gd,Nr.raycast(e,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=r,l.object=this,t.push(l)}ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wn(new Float32Array(s*this.count),s,this.count,Ki,sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ls=new kn,zm=new Le(.5,.5),ga=new N,Wi=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],y=r[9],p=r[10],g=r[11],_=r[12],v=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,g-m,S-_).normalize(),s[1].setComponents(c+o,d+u,g+m,S+_).normalize(),s[2].setComponents(c+a,d+h,g+y,S+v).normalize(),s[3].setComponents(c-a,d-h,g-y,S-v).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,g-p,S-M).normalize();else if(s[4].setComponents(c-l,d-f,g-p,S-M).normalize(),t===Bn)s[5].setComponents(c+l,d+f,g+p,S+M).normalize();else if(t===js)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=zm.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vd=new Je,Da=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(vd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Yr=class extends $t{constructor(e=[],t=_s,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sn=class extends $t{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends $t{constructor(e,t,n=Qn,s,r,o,a=Pt,l=Pt,c,u=Ei,h=1){if(u!==Ei&&u!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zr=class extends jn{constructor(e,t=Qn,n=_s,s,r,o=Pt,a=Pt,l,c=Ei){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kr=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},At=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function m(y,p,g,_,v,M,S,w,x,b,R){let E=M/x,C=S/b,P=M/2,F=S/2,U=w/2,k=x+1,G=b+1,z=0,Z=0,O=new N;for(let L=0;L<G;L++){let q=L*C-F;for(let oe=0;oe<k;oe++){let ue=oe*E-P;O[y]=ue*_,O[p]=q*v,O[g]=U,c.push(O.x,O.y,O.z),O[y]=0,O[p]=0,O[g]=w>0?1:-1,u.push(O.x,O.y,O.z),h.push(oe/x),h.push(1-L/b),z+=1}}for(let L=0;L<b;L++)for(let q=0;q<x;q++){let oe=f+q+k*L,ue=f+q+k*(L+1),J=f+(q+1)+k*(L+1),ce=f+(q+1)+k*L;l.push(oe,ue,ce),l.push(ue,J,ce),Z+=6}a.addGroup(d,Z,R),d+=Z,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cn=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,y=[],p=n/2,g=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function _(){let M=new N,S=new N,w=0,x=(t-e)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,C=E*(t-e)+e;for(let P=0;P<=s;P++){let F=P/s,U=F*l+a,k=Math.sin(U),G=Math.cos(U);S.x=C*k,S.y=-E*n+p,S.z=C*G,h.push(S.x,S.y,S.z),M.set(k,x,G).normalize(),f.push(M.x,M.y,M.z),d.push(F,1-E),R.push(m++)}y.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=y[R][b],C=y[R+1][b],P=y[R+1][b+1],F=y[R][b+1];(e>0||R!==0)&&(u.push(E,C,F),w+=3),(t>0||R!==r-1)&&(u.push(C,P,F),w+=3)}c.addGroup(g,w,0),g+=w}function v(M){let S=m,w=new Le,x=new N,b=0,R=M===!0?e:t,E=M===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,p*E,0),f.push(0,E,0),d.push(.5,.5),m++;let C=m;for(let P=0;P<=s;P++){let U=P/s*l+a,k=Math.cos(U),G=Math.sin(U);x.x=R*G,x.y=p*E,x.z=R*k,h.push(x.x,x.y,x.z),f.push(0,E,0),w.x=k*.5+.5,w.y=G*.5*E+.5,d.push(w.x,w.y),m++}for(let P=0;P<s;P++){let F=S+P,U=C+P;M===!0?u.push(U,U+1,F):u.push(U+1,U,F),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jr=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new N,M=new N,S=new N;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],M),d(t[w+2],S),l(v,M,S,_)}function l(_,v,M,S){let w=S+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let R=_.clone().lerp(M,b/w),E=v.clone().lerp(M,b/w),C=w-b;for(let P=0;P<=C;P++)P===0&&b===w?x[b][P]=R:x[b][P]=R.clone().lerp(E,P/C)}for(let b=0;b<w;b++)for(let R=0;R<2*(w-b)-1;R++){let E=Math.floor(R/2);R%2===0?(f(x[b][E+1]),f(x[b+1][E]),f(x[b][E])):(f(x[b][E+1]),f(x[b+1][E+1]),f(x[b+1][E]))}}function c(_){let v=new N;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function u(){let _=new N;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=p(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(M,1-S)}m(),h()}function h(){for(let _=0;_<o.length;_+=6){let v=o[_+0],M=o[_+2],S=o[_+4],w=Math.max(v,M,S),x=Math.min(v,M,S);w>.9&&x<.1&&(v<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let M=_*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function m(){let _=new N,v=new N,M=new N,S=new N,w=new Le,x=new Le,b=new Le;for(let R=0,E=0;R<r.length;R+=9,E+=6){_.set(r[R+0],r[R+1],r[R+2]),v.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),w.set(o[E+0],o[E+1]),x.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),S.copy(_).add(v).add(M).divideScalar(3);let C=p(S);y(w,E+0,_,C),y(x,E+2,v,C),y(b,E+4,M,C)}}function y(_,v,M,S){S<0&&_.x===1&&(o[v]=_.x-1),M.x===0&&M.z===0&&(o[v]=S/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Le:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new Je;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Na=class extends Jr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var yd=new N,_d=new N,Zc=new Ch,Kc=new Ch,jc=new Ch,rr=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),c=_d);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=yd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Zc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,y,p),Kc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,y,p),jc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,y,p)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Kc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),jc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Zc.calc(l),Kc.calc(l),jc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Md(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Bm(i,e){let t=1-i;return t*t*e}function km(i,e){return 2*(1-i)*i*e}function Gm(i,e){return i*i*e}function Br(i,e,t,n){return Bm(i,e)+km(i,t)+Gm(i,n)}function Vm(i,e){let t=1-i;return t*t*t*e}function Hm(i,e){let t=1-i;return 3*t*t*i*e}function Wm(i,e){return 3*(1-i)*i*i*e}function Xm(i,e){return i*i*i*e}function kr(i,e,t,n,s){return Vm(i,e)+Hm(i,t)+Wm(i,n)+Xm(i,s)}var Ua=class extends Gn{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,s.x,r.x,o.x,a.x),kr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends Gn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,s.x,r.x,o.x,a.x),kr(e,s.y,r.y,o.y,a.y),kr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends Gn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Gn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Gn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(e,s.x,r.x,o.x),Br(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends Gn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(e,s.x,r.x,o.x),Br(e,s.y,r.y,o.y),Br(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Md(a,l.x,c.x,u.x,h.x),Md(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},qm=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:rr,CubicBezierCurve:Ua,CubicBezierCurve3:Oa,EllipseCurve:Jr,LineCurve:Fa,LineCurve3:za,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:Qr,SplineCurve:ka});var or=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $r=class i extends jr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mn=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],y=[],p=[];for(let g=0;g<u;g++){let _=g*f-o;for(let v=0;v<c;v++){let M=v*h-r;m.push(M,-_,0),y.push(0,0,1),p.push(v/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let v=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),w=_+1+c*g;d.push(v,M,w),d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var fs=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,f=new N,d=[],m=[],y=[],p=[];for(let g=0;g<=n;g++){let _=[],v=g/n,M=o+v*a,S=e*Math.cos(M),w=Math.sqrt(e*e-S*S),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let R=b/t,E=s+R*r;h.x=-w*Math.cos(E),h.y=S,h.z=w*Math.sin(E),m.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),p.push(R+x,1-v),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let v=u[g][_+1],M=u[g][_],S=u[g+1][_],w=u[g+1][_+1];(g!==0||o>0)&&d.push(v,M,w),(g!==n-1||l<Math.PI)&&d.push(M,S,w)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var eo=class i extends Rt{constructor(e=new Qr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new Le,u=new N,h=[],f=[],d=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function y(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),_(),g()}function p(v){u=e.getPointAt(v/t,u);let M=o.normals[v],S=o.binormals[v];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,b=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+b*S.x,l.y=R*M.y+b*S.y,l.z=R*M.z+b*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let S=(s+1)*(v-1)+(M-1),w=(s+1)*v+(M-1),x=(s+1)*v+M,b=(s+1)*(v-1)+M;m.push(S,w,b),m.push(w,x,b)}}function _(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)c.x=v/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new qm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Sd(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Gt={clone:Ss,merge:gn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ar=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var to=class extends oi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},no=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ga=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ha=class extends Xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:r=e,a=2*t-n;break;case nh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:o=e,l=2*n-t;break;case nh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,p=y*m,g=-f*p+2*f*y-f*m,_=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*m+1,v=(-1-d)*p+(1.5+d)*y+.5*m,M=d*p-d*y;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+_*o[c+S]+v*o[l+S]+M*o[h+S];return r}},Wa=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Xa=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qa=class extends Xi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),y=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let y=o[c+m],p=o[l+m],g=d*f+m*2,_=h[g],v=h[g+1],M=e*f+m*2,S=u[M],w=u[M+1],x=Jm(n,t,_,S,s);r[m]=mf(x,y,v,w,p)}return r}};function mf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=mf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=jm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Pa:t=this.InterpolantFactoryMethodLinear;break;case _a:t=this.InterpolantFactoryMethodSmooth;break;case $c:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return $c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xa(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(wd(this.settings.inTangents,e),wd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&$0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let y=t[h+m];if(y!==t[f+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Pa;var qi=class extends In{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Gr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="color";var Za=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="number";var Ka=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mt.slerpFlat(r,0,o,c-a,o,c,l);return r}},io=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends In{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Gr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="vector";var Ja=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gf=new Ja,Qa=class{constructor(e){this.manager=e!==void 0?e:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},so=class extends ai{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jc=new Je,Td=new N,Ad=new N,lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),Ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ad),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===js||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},va=new N,ya=new Mt,si=new N,ro=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(va,ya,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(va,ya,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new N,Ed=new Le,Rd=new Le,Wt=class extends ro{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Rd),t.subVectors(Rd,Ed)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ih=class extends lr{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},cr=class extends ai{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},sh=class extends lr{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},ps=class extends ai{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ii=class extends ro{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=class extends lr{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ai{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},oo=class extends ai{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var qs=-90,Ys=1,Zi=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(qs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new Wt(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new Wt(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new Wt(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new Wt(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new Wt(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},$a=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ao=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Qm(){this._document.hidden===!1&&this.reset()}var Ih="\\[\\]\\.:\\/",$m=new RegExp("["+Ih+"]","g"),Lh="[^"+Ih+"]",eg="[^"+Ih.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",Lh),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),rg=new RegExp("^"+tg+ng+ig+sg+"$"),og=["material","materials","bones","map"],oh=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($m,"")}static parseTrackName(e){let t=rg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=oh;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r3=new Float32Array(1);var Cd=new Je,gs=class{constructor(e,t,n=0,s=1/0){this.ray=new tr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(e,t=!0,n=[]){return ah(e,this,n,t),n.sort(Pd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ah(e[s],this,n,t);return n.sort(Pd),n}};function Pd(i,e){return i.distance-e.distance}function ah(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ah(r[o],e,t,!0)}}var zh=class zh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};zh.prototype.isMatrix2=!0;var lh=zh;function Dh(i,e,t,n){let s=ag(n);switch(t){case yh:return i*e;case Ki:return i*e/s.components*s.byteLength;case cl:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case hl:return i*e*2/s.components*s.byteLength;case _h:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case yo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case dl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case xl:case yl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:case bo:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Fl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wo:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(i){switch(i){case nn:case mh:return{byteLength:1,components:1};case fr:case gh:case xt:return{byteLength:2,components:1};case al:case ll:return{byteLength:2,components:4};case Qn:case ol:case sn:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],y=h[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let y=h[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o1=`PhysicalMaterial material;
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
#endif`,a1=`uniform sampler2D dfgLUT;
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
}`,l1=`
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,_1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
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
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,D1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform float backgroundBlurriness;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,xx=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`uniform float scale;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Rx=`#define MATCAP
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
}`,Cx=`#define NORMAL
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
}`,Px=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define STANDARD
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
}`,Nx=`#define STANDARD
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
}`,Ux=`#define TOON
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
}`,Ox=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,kx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:dg,alphamap_pars_fragment:fg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:xg,batching_pars_vertex:vg,batching_vertex:yg,begin_vertex:_g,beginnormal_vertex:Mg,bsdfs:Sg,iridescence_fragment:bg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Rg,color_fragment:Cg,color_pars_fragment:Pg,color_pars_vertex:Ig,color_vertex:Lg,common:Dg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Ug,displacementmap_vertex:Og,emissivemap_fragment:Fg,emissivemap_pars_fragment:zg,colorspace_fragment:Bg,colorspace_pars_fragment:kg,envmap_fragment:Gg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Hg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:t1,envmap_vertex:Xg,fog_vertex:qg,fog_pars_vertex:Yg,fog_fragment:Zg,fog_pars_fragment:Kg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:Jg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:$g,lights_pars_begin:e1,lights_toon_fragment:n1,lights_toon_pars_fragment:i1,lights_phong_fragment:s1,lights_phong_pars_fragment:r1,lights_physical_fragment:o1,lights_physical_pars_fragment:a1,lights_fragment_begin:l1,lights_fragment_maps:c1,lights_fragment_end:h1,lightprobes_pars_fragment:u1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:f1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:g1,map_pars_fragment:x1,map_particle_fragment:v1,map_particle_pars_fragment:y1,metalnessmap_fragment:_1,metalnessmap_pars_fragment:M1,morphinstance_vertex:S1,morphcolor_vertex:b1,morphnormal_vertex:w1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:E1,normal_fragment_maps:R1,normal_pars_fragment:C1,normal_pars_vertex:P1,normal_vertex:I1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:D1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:U1,iridescence_pars_fragment:O1,opaque_fragment:F1,packing:z1,premultiplied_alpha_fragment:B1,project_vertex:k1,dithering_fragment:G1,dithering_pars_fragment:V1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:q1,shadowmap_vertex:Y1,shadowmask_pars_fragment:Z1,skinbase_vertex:K1,skinning_pars_vertex:j1,skinning_vertex:J1,skinnormal_vertex:Q1,specularmap_fragment:$1,specularmap_pars_fragment:ex,tonemapping_fragment:tx,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:sx,uv_pars_fragment:rx,uv_pars_vertex:ox,uv_vertex:ax,worldpos_vertex:lx,background_vert:cx,background_frag:hx,backgroundCube_vert:ux,backgroundCube_frag:dx,cube_vert:fx,cube_frag:px,depth_vert:mx,depth_frag:gx,distance_vert:xx,distance_frag:vx,equirect_vert:yx,equirect_frag:_x,linedashed_vert:Mx,linedashed_frag:Sx,meshbasic_vert:bx,meshbasic_frag:wx,meshlambert_vert:Tx,meshlambert_frag:Ax,meshmatcap_vert:Ex,meshmatcap_frag:Rx,meshnormal_vert:Cx,meshnormal_frag:Px,meshphong_vert:Ix,meshphong_frag:Lx,meshphysical_vert:Dx,meshphysical_frag:Nx,meshtoon_vert:Ux,meshtoon_frag:Ox,points_vert:Fx,points_frag:zx,shadow_vert:Bx,shadow_frag:kx,sprite_vert:Gx,sprite_frag:Vx},Ve={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},ui={basic:{uniforms:gn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:gn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:gn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:gn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:gn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Re(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:gn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:gn([Ve.points,Ve.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:gn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:gn([Ve.common,Ve.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:gn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:gn([Ve.sprite,Ve.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:gn([Ve.common,Ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:gn([Ve.lights,Ve.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ui.physical={uniforms:gn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Vl={r:0,b:0,g:0},Hx=new Je,Bf=new ot;Bf.set(-1,0,0,0,1,0,0,0,1);function Wx(i,e,t,n,s,r){let o=new Re(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let M=_.backgroundBlurriness>0;v=e.get(v,M)}return v}function m(_){let v=!1,M=d(_);M===null?p(o,a):M&&M.isColor&&(p(M,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,v){let M=d(v);M&&M.isCubeTexture?(c===void 0&&(c=new Ye(new At(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:Ss(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bf),c.material.toneMapped=ft.getTransfer(M.colorSpace)!==St,(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ye(new mn(2,2),new pt({name:"BackgroundMaterial",uniforms:Ss(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ft.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(Vl,Ph(i)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:m,addToRenderList:y,dispose:g}}function Xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,P,F,U,k){let G=!1,z=h(C,U,F,P);r!==z&&(r=z,c(r.object)),G=d(C,U,F,k),G&&m(C,U,F,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(C,P,F,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,P,F,U){let k=U.wireframe===!0,G=n[P.id];G===void 0&&(G={},n[P.id]=G);let z=C.isInstancedMesh===!0?C.id:0,Z=G[z];Z===void 0&&(Z={},G[z]=Z);let O=Z[F.id];O===void 0&&(O={},Z[F.id]=O);let L=O[k];return L===void 0&&(L=f(l()),O[k]=L),L}function f(C){let P=[],F=[],U=[];for(let k=0;k<t;k++)P[k]=0,F[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,P,F,U){let k=r.attributes,G=P.attributes,z=0,Z=F.getAttributes();for(let O in Z)if(Z[O].location>=0){let q=k[O],oe=G[O];if(oe===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor)),q===void 0||q.attribute!==oe||oe&&q.data!==oe.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function m(C,P,F,U){let k={},G=P.attributes,z=0,Z=F.getAttributes();for(let O in Z)if(Z[O].location>=0){let q=G[O];q===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let oe={};oe.attribute=q,q&&q.data&&(oe.data=q.data),k[O]=oe,z++}r.attributes=k,r.attributesNum=z,r.index=U}function y(){let C=r.newAttributes;for(let P=0,F=C.length;P<F;P++)C[P]=0}function p(C){g(C,0)}function g(C,P){let F=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;F[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),k[C]!==P&&(i.vertexAttribDivisor(C,P),k[C]=P)}function _(){let C=r.newAttributes,P=r.enabledAttributes;for(let F=0,U=P.length;F<U;F++)P[F]!==C[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function v(C,P,F,U,k,G,z){z===!0?i.vertexAttribIPointer(C,P,F,k,G):i.vertexAttribPointer(C,P,F,U,k,G)}function M(C,P,F,U){y();let k=U.attributes,G=F.getAttributes(),z=P.defaultAttributeValues;for(let Z in G){let O=G[Z];if(O.location>=0){let L=k[Z];if(L===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(L=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(L=C.instanceColor)),L!==void 0){let q=L.normalized,oe=L.itemSize,ue=e.get(L);if(ue===void 0)continue;let J=ue.buffer,ce=ue.type,B=ue.bytesPerElement,W=ce===i.INT||ce===i.UNSIGNED_INT||L.gpuType===ol;if(L.isInterleavedBufferAttribute){let H=L.data,j=H.isInterleavedBuffer===!0?H.stride:H.itemSize,ae=L.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)g(O.location+Q,H.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Q=0;Q<O.locationSize;Q++)p(O.location+Q);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Q=0;Q<O.locationSize;Q++)v(O.location+Q,oe/O.locationSize,ce,q,j*B,(ae+oe/O.locationSize*Q)*B,W)}else{if(L.isInstancedBufferAttribute){for(let H=0;H<O.locationSize;H++)g(O.location+H,L.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let H=0;H<O.locationSize;H++)p(O.location+H);i.bindBuffer(i.ARRAY_BUFFER,J);for(let H=0;H<O.locationSize;H++)v(O.location+H,oe/O.locationSize,ce,q,oe*B,oe/O.locationSize*H*B,W)}}else if(z!==void 0){let q=z[Z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(O.location,q);break;case 3:i.vertexAttrib3fv(O.location,q);break;case 4:i.vertexAttrib4fv(O.location,q);break;default:i.vertexAttrib1fv(O.location,q)}}}}_()}function S(){R();for(let C in n){let P=n[C];for(let F in P){let U=P[F];for(let k in U){let G=U[k];for(let z in G)u(G[z].object),delete G[z];delete U[k]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let F in P){let U=P[F];for(let k in U){let G=U[k];for(let z in G)u(G[z].object),delete G[z];delete U[k]}}delete n[C.id]}function x(C){for(let P in n){let F=n[P];for(let U in F){let k=F[U];if(k[C.id]===void 0)continue;let G=k[C.id];for(let z in G)u(G[z].object),delete G[z];delete k[C.id]}}}function b(C){for(let P in n){let F=n[P],U=C.isInstancedMesh===!0?C.id:0,k=F[U];if(k!==void 0){for(let G in k){let z=k[G];for(let Z in z)u(z[Z].object),delete z[Z];delete k[G]}delete F[U],Object.keys(F).length===0&&delete n[P]}}}function R(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function qx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Yx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==rn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==nn&&x!==sn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:w}}function Zx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new En,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let _=r?0:n,v=_*4,M=g.clippingState||null;l.value=M,M=u(m,f,v,d);for(let S=0;S!==v;++S)M[S]=t[S];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,M=d;v!==y;++v,M+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var bs=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new At(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:tn});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=Lt),new Zi(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},xf=256,Kx=3,jx=20,kf=256,Gf=16,Jx=3,Qx=new N,$x=new Re,gr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zi(1,10,null),this._boxMesh=new Ye(new At(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor($x));let p=new Zi(n,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xf,Eh(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===dr?this._setSize(e.image.length===0?xf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vf(e,!1,!1),n=Math.log2(e)-Kx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_s||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ev(),this._integrationMaterial=tv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Jx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(kf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function vf(i,e,t){return new bs(i,{minFilter:Jn,generateMipmaps:e,type:xt,colorSpace:Vr,depthBuffer:t})}function Eo(i,e,t){return new pt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Xt,blending:tn,depthTest:!1,depthWrite:!1})}function ev(){return Eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function tv(){return Eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gf}},`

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
	`)}function nv(){return Eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jx}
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
	`)}function yf(){return Eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(){return Eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===il||d===sl)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new bs(m.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===il||d===sl,y=d===_s||d===dr;if(m||y){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new gr(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new gr(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===il?f.mapping=_s:d===sl&&(f.mapping=dr),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function sv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Or("WebGLRenderer: "+n+" extension not supported."),s}}}function rv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function h(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=y!==null?y.array.length:p.array.length/3-1,v=p.count>=65535?us:Pi,M=new v(Math.ceil(_/3)*6,1),S=M.array;if(y!==null){let x=y.array;g=y.version;for(let b=0,R=0;b<_;b+=3){let E=x[b+0],C=x[b+1],P=x[b+2];S[R++]=E,S[R++]=C,S[R++]=C,S[R++]=P,S[R++]=P,S[R++]=E}}else{g=p.version;for(let x=0,b=0;x<_;x+=3){let R=x+0,E=x+1,C=x+2;S[b++]=R,S[b++]=E,S[b++]=E,S[b++]=C,S[b++]=C,S[b++]=R}}M.version=g;let w=r.get(m);w&&e.remove(w),r.set(m,M)}function f(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function ov(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function av(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lv(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let M=a.attributes.position.count*v,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*S*4*h),x=new Xr(w,M,S,h);x.type=sn,x.needsUpdate=!0;let b=v*4;for(let E=0;E<h;E++){let C=p[E],P=g[E],F=_[E],U=M*S*4*E;for(let k=0;k<C.count;k++){let G=k*b;d===!0&&(s.fromBufferAttribute(C,k),w[U+G+0]=s.x,w[U+G+1]=s.y,w[U+G+2]=s.z,w[U+G+3]=0),m===!0&&(s.fromBufferAttribute(P,k),w[U+G+4]=s.x,w[U+G+5]=s.y,w[U+G+6]=s.z,w[U+G+7]=0),y===!0&&(s.fromBufferAttribute(F,k),w[U+G+8]=s.x,w[U+G+9]=s.y,w[U+G+10]=s.z,w[U+G+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Le(M,S)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function cv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var hv={[uo]:"LINEAR_TONE_MAPPING",[fo]:"REINHARD_TONE_MAPPING",[po]:"CINEON_TONE_MAPPING",[ys]:"ACES_FILMIC_TONE_MAPPING",[go]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[mo]:"CUSTOM_TONE_MAPPING"};function uv(i,e,t,n,s,r){let o=new bt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Rt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let h=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ye(u,h),d=new Ii(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,_=null,v=[],M=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),l!==null&&l.setSize(S,w);for(let x=0;x<v.length;x++){let b=v[x];b.setSize&&b.setSize(S,w)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let w=o.width,x=o.height;v.length>0&&a===null&&(a=new bt(w,x,{type:xt,depthBuffer:!1,stencilBuffer:!1}),l=new bt(w,x,{type:xt,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new jn(w,x),r===!0&&(c.format=$n,c.type=Li)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<v.length;R++){let E=v[R];E.setSize&&E.setSize(w,x),b&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,w){if(p||S.toneMapping===ci&&v.length===0)return!1;if(_=w,w!==null){let x=w.width,b=w.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ci,!0},this.hasRenderPass=function(){return M},this.end=function(S,w){S.toneMapping=g,p=!0;let x=o,b=a;for(let R=0;R<v.length;R++){let E=v[R];E.enabled!==!1&&(E.render(S,b,x,w),E.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,h.defines={},ft.getTransfer(m)===St&&(h.defines.SRGB_TRANSFER="");let R=hv[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Vf=new $t,Hf=new jn(1,1),Wf=new Zr(1),Xf=new Xr,qf=new Ri,Yf=new Yr,Mf=[],Sf=[],bf=new Float32Array(16),wf=new Float32Array(9),Tf=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mf[s];if(r===void 0&&(r=new Float32Array(s),Mf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xl(i,e){let t=Sf[e];t===void 0&&(t=new Int32Array(e),Sf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),Yt(t,n)}}function xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),Yt(t,n)}}function vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;bf.set(n),i.uniformMatrix4fv(this.addr,!1,bf),Yt(t,n)}}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function ql(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(Hf):r=Vf,t.setTexture2D(e||r,s)}function Rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qf,s)}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(Wf):r=Yf,t.setTextureCube(e||r,s)}function Pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xf,s)}function Iv(i){switch(i){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return _v;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return bv;case 36294:return wv;case 36295:return Tv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Lv(i,e){i.uniform1fv(this.addr,e)}function Dv(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Nv(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Uv(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ov(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fv(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zv(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bv(i,e){i.uniform1iv(this.addr,e)}function kv(i,e){i.uniform2iv(this.addr,e)}function Gv(i,e){i.uniform3iv(this.addr,e)}function Vv(i,e){i.uniform4iv(this.addr,e)}function Hv(i,e){i.uniform1uiv(this.addr,e)}function Wv(i,e){i.uniform2uiv(this.addr,e)}function Xv(i,e){i.uniform3uiv(this.addr,e)}function qv(i,e){i.uniform4uiv(this.addr,e)}function Yv(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ql(Hf):o=Vf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Zv(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qf,r[o])}function Kv(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ql(Wf):o=Yf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function jv(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xf,r[o])}function Jv(i){switch(i){case 5126:return Lv;case 35664:return Dv;case 35665:return Nv;case 35666:return Uv;case 35674:return Ov;case 35675:return Fv;case 35676:return zv;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Hv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return jv}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iv(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jv(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Af(i,e){i.seq.push(e),i.map[e.id]=e}function Qv(i,e,t){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Af(t,c===void 0?new Gh(a,i,e):new Vh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Hh(a),Af(t,h)),t=h}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Qv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ef(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $v=37297,e2=0;function t2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Rf=new ot;function n2(i){ft._getMatrix(Rf,ft.workingColorSpace,i);let e=`mat3( ${Rf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Hr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+t2(i.getShaderSource(e),a)}else return r}function i2(i,e){let t=n2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s2={[uo]:"Linear",[fo]:"Reinhard",[po]:"Cineon",[ys]:"ACESFilmic",[go]:"AgX",[xo]:"Neutral",[mo]:"Custom"};function r2(i,e){let t=s2[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hl=new N;function o2(){ft.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function l2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ao(i){return i!==""}function Pf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function If(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(h2,u2)}function u2(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(t)}var d2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(i){return i.replace(d2,f2)}function f2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var p2={[xs]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function m2(i){return p2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g2={[dr]:"ENVMAP_MODE_REFRACTION"};function x2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":g2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v2={[nl]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function y2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v2[i.combine]||"ENVMAP_BLENDING_NONE"}function _2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=m2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=x2(t),h=y2(t),f=a2(t),d=l2(r),m=s.createProgram(),y,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ao).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ao).join(`
`),p.length>0&&(p+=`
`)):(y=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),p=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?lt.tonemapping_pars_fragment:"",t.toneMapping!==ci?r2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,i2("linearToOutputTexel",t.outputColorSpace),o2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),o=Wh(o),o=Pf(o,t),o=If(o,t),a=Wh(a),a=Pf(a,t),a=If(a,t),o=Lf(o),a=Lf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+y+o,v=g+p+a,M=Ef(s,s.VERTEX_SHADER,_),S=Ef(s,s.FRAGMENT_SHADER,v);s.attachShader(m,M),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(S)||"",U=C.trim(),k=P.trim(),G=F.trim(),z=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{let O=Cf(s,M,"vertex"),L=Cf(s,S,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+O+`
`+L)}else U!==""?$e("WebGLProgram: Program Info Log:",U):(k===""||G==="")&&(Z=!1);Z&&(E.diagnostics={runnable:z,programLog:U,vertexShader:{log:k,prefix:y},fragmentShader:{log:G,prefix:p}})}s.deleteShader(M),s.deleteShader(S),x=new mr(s,m),b=c2(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,$v)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var M2=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qh(e),t.set(e,n)),n}},qh=class{constructor(e){this.id=M2++,this.code=e,this.usedTimes=0}};function S2(i){return i===ji||i===bo||i===wo}function b2(i,e,t,n,s,r){let o=new $s,a=new Xh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,R,E,C,P){let F=E.fog,U=C.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||k,G),Z=f[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&$e("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let L=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,q=L!==void 0?L.length:0,oe=0;U.morphAttributes.position!==void 0&&(oe=1),U.morphAttributes.normal!==void 0&&(oe=2),U.morphAttributes.color!==void 0&&(oe=3);let ue,J,ce,B;if(Z){let Be=ui[Z];ue=Be.vertexShader,J=Be.fragmentShader}else{ue=x.vertexShader,J=x.fragmentShader;let Be=a.getVertexShaderStage(x),yt=a.getFragmentShaderStage(x);a.update(x,Be,yt),ce=Be.id,B=yt.id}let W=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),j=C.isInstancedMesh===!0,ae=C.isBatchedMesh===!0,Q=!!x.map,xe=!!x.matcap,he=!!z,de=he&&z.isPMREMTexture===!0,we=!!x.aoMap,De=!!x.lightMap,_e=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,He=!!x.displacementMap,Ge=!!x.emissiveMap,Ke=!!x.metalnessMap,tt=!!x.roughnessMap,et=x.anisotropy>0,K=x.clearcoat>0,ct=x.diffuseRoughness>0,Oe=x.dispersion>0,ve=x.retroreflectivity>0,ne=x.iridescence>0,Ue=x.sheen>0,be=x.transmission>0,Ie=et&&!!x.anisotropyMap,I=K&&!!x.clearcoatMap,T=K&&!!x.clearcoatNormalMap,Y=K&&!!x.clearcoatRoughnessMap,pe=ct&&!!x.diffuseRoughnessMap,D=ne&&!!x.iridescenceMap,ie=ne&&!!x.iridescenceThicknessMap,fe=Ue&&!!x.sheenColorMap,se=Ue&&!!x.sheenRoughnessMap,le=!!x.specularMap,ye=!!x.specularColorMap,X=!!x.specularIntensityMap,ge=be&&!!x.transmissionMap,me=be&&!!x.thicknessMap,Ne=!!x.gradientMap,Ee=!!x.alphaMap,Ce=x.alphaTest>0,We=!!x.alphaHash,nt=!!x.extensions,Ae=ci;x.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let je=de?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,it={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:ue,fragmentShader:J,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:B,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:ae,batchingColor:ae&&C._colorsTexture!==null,instancing:j,instancingColor:j&&C.instanceColor!==null,instancingMorph:j&&C.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:xe,envMap:he,envMapMode:he&&z.mapping,envMapPMREM:de,envMapMaxLod:de?je.length-1:null,envMapSize:de?je[0].width:null,aoMap:we,lightMap:De,bumpMap:_e,normalMap:Te,displacementMap:He,emissiveMap:Ge,normalMapObjectSpace:Te&&x.normalMapType===$d,normalMapTangentSpace:Te&&x.normalMapType===pr,packedNormalMap:Te&&x.normalMapType===pr&&S2(x.normalMap.format),metalnessMap:Ke,roughnessMap:tt,anisotropy:et,anisotropyMap:Ie,clearcoat:K,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:ct,diffuseRoughnessMap:pe,dispersion:Oe,retroreflection:ve,iridescence:ne,iridescenceMap:D,iridescenceThicknessMap:ie,sheen:Ue,sheenColorMap:fe,sheenRoughnessMap:se,specularMap:le,specularColorMap:ye,specularIntensityMap:X,transmission:be,transmissionMap:ge,thicknessMap:me,gradientMap:Ne,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ce,alphaHash:We,combine:x.combine,mapUv:Q&&d(x.map.channel),aoMapUv:we&&d(x.aoMap.channel),lightMapUv:De&&d(x.lightMap.channel),bumpMapUv:_e&&d(x.bumpMap.channel),normalMapUv:Te&&d(x.normalMap.channel),displacementMapUv:He&&d(x.displacementMap.channel),emissiveMapUv:Ge&&d(x.emissiveMap.channel),metalnessMapUv:Ke&&d(x.metalnessMap.channel),roughnessMapUv:tt&&d(x.roughnessMap.channel),anisotropyMapUv:Ie&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:D&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(x.sheenRoughnessMap.channel),specularMapUv:le&&d(x.specularMap.channel),specularColorMapUv:ye&&d(x.specularColorMap.channel),specularIntensityMapUv:X&&d(x.specularIntensityMap.channel),transmissionMapUv:ge&&d(x.transmissionMap.channel),thicknessMapUv:me&&d(x.thicknessMap.channel),alphaMapUv:Ee&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Te||et),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Q||Ee),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:H,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===en,flipSided:x.side===Xt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let b=f[x.type],R;if(b){let E=ui[b];R=Gt.clone(E.uniforms)}else R=x.uniforms;return R}function v(x,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new _2(i,b,x,s),c.push(R),u.set(b,R)),R}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:w}}function w2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,y,p,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=p,_.group=g),e++,_}function l(f,d,m,y,p,g,_){_.reversedDepth===!0&&(p=-p);let v=a(f,d,m,y,p,g);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):t.push(v)}function c(f,d,m,y,p,g){let _=a(f,d,m,y,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||T2),n.length>1&&n.sort(d||Nf),s.length>1&&s.sort(d||Nf)}function h(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function A2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Uf,i.set(n,[o])):s>=r.length?(o=new Uf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function E2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Re};break;case"SpotLight":t={position:new N,direction:new N,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function R2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C2=0;function P2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I2(i){let e=new E2,t=R2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Je,o=new Je;function a(c){let u=0,h=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,m=0,y=0,p=0,g=0,_=0,v=0,M=0,S=0,w=0,x=0,b=0,R=0,E=0;c.sort(P2);for(let P=0,F=c.length;P<F;P++){let U=c[P],k=U.color,G=U.intensity,z=U.distance,Z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ji?Z=U.shadow.map.texture:Z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=k.r*G,h+=k.g*G,f+=k.b*G;else if(U.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(U.sh.coefficients[O],G);E++}else if(U.isSunLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let L=U.shadow,q=t.get(U);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=Z;let oe=L.getViewportCount();for(let ue=0;ue<oe;ue++)n.sunShadowMatrix[y+ue]=L.getMatrix(ue),n.sunShadowCascade[y+ue]=L._cascadeData[ue];y+=oe,m++}n.sun[d]=O,d++}else if(U.isDirectionalLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let L=U.shadow,q=t.get(U);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize=L.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=U.shadow.matrix,S++}n.directional[p]=O,p++}else if(U.isSpotLight){let O=e.get(U);O.position.setFromMatrixPosition(U.matrixWorld),O.color.copy(k).multiplyScalar(G),O.distance=z,O.coneCos=Math.cos(U.angle),O.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),O.decay=U.decay,n.spot[_]=O;let L=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,L.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[_]=L.matrix,U.castShadow){let q=t.get(U);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize=L.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=Z,x++}_++}else if(U.isRectAreaLight){let O=e.get(U);O.color.copy(k).multiplyScalar(G),O.halfWidth.set(U.width*.5,0,0),O.halfHeight.set(0,U.height*.5,0),n.rectArea[v]=O,v++}else if(U.isPointLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),O.distance=U.distance,O.decay=U.decay,U.castShadow){let L=U.shadow,q=t.get(U);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize=L.mapSize,q.shadowCameraNear=L.camera.near,q.shadowCameraFar=L.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=U.shadow.matrix,w++}n.point[g]=O,g++}else if(U.isHemisphereLight){let O=e.get(U);O.skyColor.copy(U.color).multiplyScalar(G),O.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[M]=O,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==v||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==b||C.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,C.sunLength=d,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=v,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=b,C.numLightProbes=E,n.version=C2++)}function l(c,u){let h=0,f=0,d=0,m=0,y=0,p=0,g=u.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let M=c[_];if(M.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Of(i){let e=new I2(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function L2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Of(i),e.set(s,[a])):r>=o.length?(a=new Of(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N2=`uniform sampler2D shadow_pass;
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
}`,U2=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],O2=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ff=new Je,To=new N,kh=new N;function F2(i,e,t){let n=new Wi,s=new Le,r=new Le,o=new gt,a=new Ga,l=new Va,c={},u=t.maxTextureSize,h={[li]:Xt,[Xt]:li,[en]:en},f=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:D2,fragmentShader:N2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ye(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let g=this.type;this.render=function(w,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Dd&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xs);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(tn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=g!==this.type;F&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=w.length;U<k;U++){let G=w[U],z=G.shadow;if(z===void 0){$e("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===hr){if(G.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new bt(s.x,s.y,{format:ji,type:xt,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new jn(s.x,s.y,sn),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=Ei,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Pt,z.map.depthTexture.magFilter=Pt}else G.isPointLight?(z.map=new bs(s.x),z.map.depthTexture=new Zr(s.x,Qn)):(z.map=new bt(s.x,s.y),z.map.depthTexture=new jn(s.x,s.y,Qn)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=Ei,this.type===xs?(z.map.depthTexture.compareFunction=O?Sh:Mh,z.map.depthTexture.minFilter=Lt,z.map.depthTexture.magFilter=Lt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Pt,z.map.depthTexture.magFilter=Pt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let L=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,b);let q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let oe=0;oe<L;oe++){let ue=z.getCamera(oe);if(G.isPointLight){let J=z.camera,ce=z.matrix,B=G.distance||J.far;B!==J.far&&(J.far=B,J.updateProjectionMatrix()),To.setFromMatrixPosition(G.matrixWorld),J.position.copy(To),kh.copy(J.position),kh.add(U2[oe]),J.up.copy(O2[oe]),J.lookAt(kh),J.updateMatrixWorld(),ce.makeTranslation(-To.x,-To.y,-To.z),Ff.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ff,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(z.map),i.clear());let J=z.getViewport(oe);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(o)}n=z.getFrustum(oe),M(x,b,ue,G,q,this.type)}z.isPointLightShadow!==!0&&this.type===hr&&_(z,b),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,E,C)};function _(w,x){let b=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new bt(s.x,s.y,{format:ji,type:xt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,d,y,null)}function v(w,x,b,R){let E=null,C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)E=C;else if(E=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=E.uuid,F=x.uuid,U=c[P];U===void 0&&(U={},c[P]=U);let k=U[F];k===void 0&&(k=E.clone(),U[F]=k,x.addEventListener("dispose",S)),E=k}if(E.visible=x.visible,E.wireframe=x.wireframe,R===hr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:h[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=b}return E}function M(w,x,b,R,E,C){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===hr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let U=e.update(w),k=w.material;if(Array.isArray(k)){let G=U.groups;for(let z=0,Z=G.length;z<Z;z++){let O=G[z],L=k[O.materialIndex];if(L&&L.visible){let q=v(w,L,R,C);w.onBeforeShadow(i,w,x,b,U,q,O),i.renderBufferDirect(b,null,U,q,w,O),w.onAfterShadow(i,w,x,b,U,q,O)}}}else if(k.visible){let G=v(w,k,R,C);w.onBeforeShadow(i,w,x,b,U,G,null),i.renderBufferDirect(b,null,U,G,w,null),w.onAfterShadow(i,w,x,b,U,G,null)}}let F=w.children;for(let U=0,k=F.length;U<k;U++)M(F[U],x,b,R,E,C)}function S(w){w.target.removeEventListener("dispose",S);for(let b in c){let R=c[b],E=w.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function z2(i,e){function t(){let X=!1,ge=new gt,me=null,Ne=new gt(0,0,0,0);return{setMask:function(Ee){me!==Ee&&!X&&(i.colorMask(Ee,Ee,Ee,Ee),me=Ee)},setLocked:function(Ee){X=Ee},setClear:function(Ee,Ce,We,nt,Ae){Ae===!0&&(Ee*=nt,Ce*=nt,We*=nt),ge.set(Ee,Ce,We,nt),Ne.equals(ge)===!1&&(i.clearColor(Ee,Ce,We,nt),Ne.copy(ge))},reset:function(){X=!1,me=null,Ne.set(-1,0,0,0)}}}function n(){let X=!1,ge=!1,me=null,Ne=null,Ee=null;return{setReversed:function(Ce){if(ge!==Ce){let We=e.get("EXT_clip_control");Ce?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),ge=Ce;let nt=Ee;Ee=null,this.setClear(nt)}},getReversed:function(){return ge},setTest:function(Ce){Ce?H(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Ce){me!==Ce&&!X&&(i.depthMask(Ce),me=Ce)},setFunc:function(Ce){if(ge&&(Ce=uf[Ce]),Ne!==Ce){switch(Ce){case Sa:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ea:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Ce}},setLocked:function(Ce){X=Ce},setClear:function(Ce){Ee!==Ce&&(Ee=Ce,ge&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){X=!1,me=null,Ne=null,Ee=null,ge=!1}}}function s(){let X=!1,ge=null,me=null,Ne=null,Ee=null,Ce=null,We=null,nt=null,Ae=null;return{setTest:function(je){X||(je?H(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(je){ge!==je&&!X&&(i.stencilMask(je),ge=je)},setFunc:function(je,it,Be){(me!==je||Ne!==it||Ee!==Be)&&(i.stencilFunc(je,it,Be),me=je,Ne=it,Ee=Be)},setOp:function(je,it,Be){(Ce!==je||We!==it||nt!==Be)&&(i.stencilOp(je,it,Be),Ce=je,We=it,nt=Be)},setLocked:function(je){X=je},setClear:function(je){Ae!==je&&(i.clearStencil(je),Ae=je)},reset:function(){X=!1,ge=null,me=null,Ne=null,Ee=null,Ce=null,We=null,nt=null,Ae=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],y=null,p=!1,g=null,_=null,v=null,M=null,S=null,w=null,x=null,b=new Re(0,0,0),R=0,E=!1,C=null,P=null,F=null,U=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=Z>=2);let L=null,q={},oe=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),J=new gt().fromArray(oe),ce=new gt().fromArray(ue);function B(X,ge,me,Ne){let Ee=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(X,Ce),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<me;We++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ge+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ce}let W={};W[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(Ks),_e(!1),Te(ch),H(i.CULL_FACE),we(tn);function H(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function j(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function ae(X,ge){return f[X]!==ge?(i.bindFramebuffer(X,ge),f[X]=ge,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ge),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Q(X,ge){let me=m,Ne=!1;if(X){me=d.get(ge),me===void 0&&(me=[],d.set(ge,me));let Ee=X.textures;if(me.length!==Ee.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,We=Ee.length;Ce<We;Ce++)me[Ce]=i.COLOR_ATTACHMENT0+Ce;me.length=Ee.length,Ne=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(me)}function xe(X){return y!==X?(i.useProgram(X),y=X,!0):!1}let he={[Vn]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};he[Od]=i.MIN,he[Fd]=i.MAX;let de={[vs]:i.ZERO,[zd]:i.ONE,[Bd]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[ho]:i.DST_COLOR,[co]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function we(X,ge,me,Ne,Ee,Ce,We,nt,Ae,je){if(X===tn){p===!0&&(j(i.BLEND),p=!1);return}if(p===!1&&(H(i.BLEND),p=!0),X!==tl){if(X!==g||je!==E){if((_!==Vn||S!==Vn)&&(i.blendEquation(i.FUNC_ADD),_=Vn,S=Vn),je)switch(X){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",X);break}else switch(X){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",X);break}v=null,M=null,w=null,x=null,b.set(0,0,0),R=0,g=X,E=je}return}Ee=Ee||ge,Ce=Ce||me,We=We||Ne,(ge!==_||Ee!==S)&&(i.blendEquationSeparate(he[ge],he[Ee]),_=ge,S=Ee),(me!==v||Ne!==M||Ce!==w||We!==x)&&(i.blendFuncSeparate(de[me],de[Ne],de[Ce],de[We]),v=me,M=Ne,w=Ce,x=We),(nt.equals(b)===!1||Ae!==R)&&(i.blendColor(nt.r,nt.g,nt.b,Ae),b.copy(nt),R=Ae),g=X,E=!1}function De(X,ge){X.side===en?j(i.CULL_FACE):H(i.CULL_FACE);let me=X.side===Xt;ge&&(me=!me),_e(me),X.blending===ur&&X.transparent===!1?we(tn):we(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ne=X.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ge(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(X){C!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),C=X)}function Te(X){X!==Id?(H(i.CULL_FACE),X!==P&&(X===ch?i.cullFace(i.BACK):X===Ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),P=X}function He(X){X!==F&&(z&&i.lineWidth(X),F=X)}function Ge(X,ge,me){X?(H(i.POLYGON_OFFSET_FILL),(U!==ge||k!==me)&&(U=ge,k=me,o.getReversed()&&(ge=-ge,me=-me),i.polygonOffset(ge,me))):j(i.POLYGON_OFFSET_FILL)}function Ke(X){X?H(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function tt(X){X===void 0&&(X=i.TEXTURE0+G-1),L!==X&&(i.activeTexture(X),L=X)}function et(X,ge,me){me===void 0&&(L===null?me=i.TEXTURE0+G-1:me=L);let Ne=q[me];Ne===void 0&&(Ne={type:void 0,texture:void 0},q[me]=Ne),(Ne.type!==X||Ne.texture!==ge)&&(L!==me&&(i.activeTexture(me),L=me),i.bindTexture(X,ge||W[X]),Ne.type=X,Ne.texture=ge)}function K(){let X=q[L];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function ve(){try{i.texSubImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function ne(){try{i.texSubImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function Ie(){try{i.texStorage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function I(){try{i.texStorage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function T(){try{i.texImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function Y(){try{i.texImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function pe(X){return h[X]!==void 0?h[X]:i.getParameter(X)}function D(X,ge){h[X]!==ge&&(i.pixelStorei(X,ge),h[X]=ge)}function ie(X){J.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),J.copy(X))}function fe(X){ce.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ce.copy(X))}function se(X,ge){let me=c.get(ge);me===void 0&&(me=new WeakMap,c.set(ge,me));let Ne=me.get(X);Ne===void 0&&(Ne=i.getUniformBlockIndex(ge,X.name),i.uniformBlockBinding(ge,Ne,Ne),me.set(X,Ne))}function le(X,ge,me){let Ee=c.get(ge).get(X);l[Ee]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,me),l[Ee]=me)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},L=null,q={},f={},l={},d=new WeakMap,m=[],y=null,p=!1,g=null,_=null,v=null,M=null,S=null,w=null,x=null,b=new Re(0,0,0),R=0,E=!1,C=null,P=null,F=null,U=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:j,bindFramebuffer:ae,drawBuffers:Q,useProgram:xe,setBlending:we,setMaterial:De,setFlipSided:_e,setCullFace:Te,setLineWidth:He,setPolygonOffset:Ge,setScissorTest:Ke,activeTexture:tt,bindTexture:et,unbindTexture:K,compressedTexImage2D:ct,compressedTexImage3D:Oe,texImage2D:T,texImage3D:Y,pixelStorei:D,getParameter:pe,updateUBOMapping:se,uniformBlockBinding:le,texStorage2D:Ie,texStorage3D:I,texSubImage2D:ve,texSubImage3D:ne,compressedTexSubImage2D:Ue,compressedTexSubImage3D:be,scissor:ie,viewport:fe,reset:ye}}function B2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):Wr("canvas")}function _(I,T,Y){let pe=1,D=Ie(I);if((D.width>Y||D.height>Y)&&(pe=Y/Math.max(D.width,D.height)),pe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ie=Math.floor(pe*D.width),fe=Math.floor(pe*D.height);f===void 0&&(f=g(ie,fe));let se=T?g(ie,fe):f;return se.width=ie,se.height=fe,se.getContext("2d").drawImage(I,0,0,ie,fe),$e("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+ie+"x"+fe+")."),se}else return"data"in I&&$e("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),I;return I}function v(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,T,Y,pe,D,ie=!1){if(I!==null){if(i[I]!==void 0)return i[I];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe;pe&&(fe=e.get("EXT_texture_norm16"),fe||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===i.RED&&(Y===i.FLOAT&&(se=i.R32F),Y===i.HALF_FLOAT&&(se=i.R16F),Y===i.UNSIGNED_BYTE&&(se=i.R8),Y===i.UNSIGNED_SHORT&&fe&&(se=fe.R16_EXT),Y===i.SHORT&&fe&&(se=fe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.R8UI),Y===i.UNSIGNED_SHORT&&(se=i.R16UI),Y===i.UNSIGNED_INT&&(se=i.R32UI),Y===i.BYTE&&(se=i.R8I),Y===i.SHORT&&(se=i.R16I),Y===i.INT&&(se=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(se=i.RG32F),Y===i.HALF_FLOAT&&(se=i.RG16F),Y===i.UNSIGNED_BYTE&&(se=i.RG8),Y===i.UNSIGNED_SHORT&&fe&&(se=fe.RG16_EXT),Y===i.SHORT&&fe&&(se=fe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RG8UI),Y===i.UNSIGNED_SHORT&&(se=i.RG16UI),Y===i.UNSIGNED_INT&&(se=i.RG32UI),Y===i.BYTE&&(se=i.RG8I),Y===i.SHORT&&(se=i.RG16I),Y===i.INT&&(se=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Y===i.UNSIGNED_INT&&(se=i.RGB32UI),Y===i.BYTE&&(se=i.RGB8I),Y===i.SHORT&&(se=i.RGB16I),Y===i.INT&&(se=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Y===i.UNSIGNED_INT&&(se=i.RGBA32UI),Y===i.BYTE&&(se=i.RGBA8I),Y===i.SHORT&&(se=i.RGBA16I),Y===i.INT&&(se=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_SHORT&&fe&&(se=fe.RGB16_EXT),Y===i.SHORT&&fe&&(se=fe.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),T===i.RGBA){let le=ie?Hr:ft.getTransfer(D);Y===i.FLOAT&&(se=i.RGBA32F),Y===i.HALF_FLOAT&&(se=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(se=le===St?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&fe&&(se=fe.RGBA16_EXT),Y===i.SHORT&&fe&&(se=fe.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(I,T){let Y;return I?T===null||T===Qn||T===Li?Y=i.DEPTH24_STENCIL8:T===sn?Y=i.DEPTH32F_STENCIL8:T===fr&&(Y=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qn||T===Li?Y=i.DEPTH_COMPONENT24:T===sn?Y=i.DEPTH_COMPONENT32F:T===fr&&(Y=i.DEPTH_COMPONENT16),Y}function b(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pt&&I.minFilter!==Lt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);n.get(I).__ref=T,m.add(T),y.register(I,T,T)}function E(I){let T=n.get(I).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function C(I){F(I.target)}function P(I){U(I.target)}function F(I){I.removeEventListener("dispose",C),E(I),G(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function U(I){I.removeEventListener("dispose",P),E(I),Z(I)}function k(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):F(T))}m.clear(),h.clear()}function G(I){let T=n.get(I);if(T.__webglInit===void 0)return;let Y=I.source,pe=d.get(Y);if(pe){let D=pe[T.__cacheKey];D.usedTimes--,D.usedTimes===0&&z(I),Object.keys(pe).length===0&&d.delete(Y)}n.remove(I)}function z(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let Y=I.source,pe=d.get(Y);delete pe[T.__cacheKey],o.memory.textures--}function Z(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&F(Y),I.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(T.__webglFramebuffer[D]))for(let ie=0;ie<T.__webglFramebuffer[D].length;ie++)i.deleteFramebuffer(T.__webglFramebuffer[D][ie]);else i.deleteFramebuffer(T.__webglFramebuffer[D]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[D])}else{if(Array.isArray(T.__webglFramebuffer))for(let D=0;D<T.__webglFramebuffer.length;D++)i.deleteFramebuffer(T.__webglFramebuffer[D]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let D=0;D<T.__webglColorRenderbuffer.length;D++)T.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[D]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pe=I.textures;for(let D=0,ie=pe.length;D<ie;D++){let fe=n.get(pe[D]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(pe[D])}n.remove(I)}let O=0;function L(){O=0}function q(){return O}function oe(I){O=I}function ue(){let I=O;return I>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function J(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ce(I,T){let Y=n.get(I);if(I.isVideoTexture&&Ue(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let pe=I.image;if(pe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{De(Y,I,T);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function B(I,T){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){De(Y,I,T);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function W(I,T){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){De(Y,I,T);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function H(I,T){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){_e(Y,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let j={[yn]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},ae={[Pt]:i.NEAREST,[Jd]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[rl]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},Q={[tf]:i.NEVER,[bh]:i.ALWAYS,[nf]:i.LESS,[Mh]:i.LEQUAL,[sf]:i.EQUAL,[Sh]:i.GEQUAL,[rf]:i.GREATER,[of]:i.NOTEQUAL};function xe(I,T){if(T.type===sn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Lt||T.magFilter===rl||T.magFilter===vo||T.magFilter===Jn||T.minFilter===Lt||T.minFilter===rl||T.minFilter===vo||T.minFilter===Jn)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ae[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ae[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pt||T.minFilter!==vo&&T.minFilter!==Jn||T.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function he(I,T){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),R(T));let pe=T.source,D=d.get(pe);D===void 0&&(D={},d.set(pe,D));let ie=J(T);if(ie!==I.__cacheKey){D[ie]===void 0&&(D[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),D[ie].usedTimes++;let fe=D[I.__cacheKey];fe!==void 0&&(D[I.__cacheKey].usedTimes--,fe.usedTimes===0&&z(T)),I.__cacheKey=ie,I.__webglTexture=D[ie].texture}return Y}function de(I,T,Y){return Math.floor(Math.floor(I/Y)/T)}function we(I,T,Y,pe){let ie=I.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,pe,T.data);else{ie.sort((X,ge)=>X.start-ge.start);let fe=0;for(let X=1;X<ie.length;X++){let ge=ie[fe],me=ie[X],Ne=ge.start+ge.count,Ee=de(me.start,T.width,4),Ce=de(ge.start,T.width,4);me.start<=Ne+1&&Ee===Ce&&de(me.start+me.count-1,T.width,4)===Ee?ge.count=Math.max(ge.count,me.start+me.count-ge.start):(++fe,ie[fe]=me)}ie.length=fe+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let X=0,ge=ie.length;X<ge;X++){let me=ie[X],Ne=Math.floor(me.start/4),Ee=Math.ceil(me.count/4),Ce=Ne%T.width,We=Math.floor(Ne/T.width),nt=Ee,Ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Ce,We,nt,Ae,Y,pe,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function De(I,T,Y){let pe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=i.TEXTURE_3D);let D=he(I,T),ie=T.source;t.bindTexture(pe,I.__webglTexture,i.TEXTURE0+Y);let fe=n.get(ie);if(ie.version!==fe.__version||D===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ae=ft.getPrimaries(ft.workingColorSpace),je=T.colorSpace===ei?null:ft.getPrimaries(T.colorSpace),it=T.colorSpace===ei||Ae===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let le=_(T.image,!1,s.maxTextureSize);le=be(T,le);let ye=r.convert(T.format,T.colorSpace),X=r.convert(T.type),ge=w(T.internalFormat,ye,X,T.normalized,T.colorSpace,T.isVideoTexture);xe(pe,T);let me,Ne=T.mipmaps,Ee=T.isVideoTexture!==!0,Ce=fe.__version===void 0||D===!0,We=ie.dataReady,nt=b(T,le);if(T.isDepthTexture)ge=x(T.format===$n,T.type),Ce&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,ge,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,ge,le.width,le.height,0,ye,X,null));else if(T.isDataTexture)if(Ne.length>0){Ee&&Ce&&t.texStorage2D(i.TEXTURE_2D,nt,ge,Ne[0].width,Ne[0].height);for(let Ae=0,je=Ne.length;Ae<je;Ae++)me=Ne[Ae],Ee?We&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,me.width,me.height,ye,X,me.data):t.texImage2D(i.TEXTURE_2D,Ae,ge,me.width,me.height,0,ye,X,me.data);T.generateMipmaps=!1}else Ee?(Ce&&t.texStorage2D(i.TEXTURE_2D,nt,ge,le.width,le.height),We&&we(T,le,ye,X)):t.texImage2D(i.TEXTURE_2D,0,ge,le.width,le.height,0,ye,X,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ee&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ge,Ne[0].width,Ne[0].height,le.depth);for(let Ae=0,je=Ne.length;Ae<je;Ae++)if(me=Ne[Ae],T.format!==rn)if(ye!==null)if(Ee){if(We)if(T.layerUpdates.size>0){let it=Dh(me.width,me.height,T.format,T.type);for(let Be of T.layerUpdates){let yt=me.data.subarray(Be*it/me.data.BYTES_PER_ELEMENT,(Be+1)*it/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,Be,me.width,me.height,1,ye,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,le.depth,ye,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,ge,me.width,me.height,le.depth,0,me.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,le.depth,ye,X,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,ge,me.width,me.height,le.depth,0,ye,X,me.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ee&&Ce&&t.texStorage2D(i.TEXTURE_2D,nt,ge,Ne[0].width,Ne[0].height);for(let Ae=0,je=Ne.length;Ae<je;Ae++)me=Ne[Ae],T.format!==rn?ye!==null?Ee?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,me.width,me.height,ye,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,ge,me.width,me.height,0,me.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?We&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,me.width,me.height,ye,X,me.data):t.texImage2D(i.TEXTURE_2D,Ae,ge,me.width,me.height,0,ye,X,me.data)}else if(T.isDataArrayTexture)if(Ee){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ge,le.width,le.height,le.depth),We)if(T.layerUpdates.size>0){let Ae=Dh(le.width,le.height,T.format,T.type);for(let je of T.layerUpdates){let it=le.data.subarray(je*Ae/le.data.BYTES_PER_ELEMENT,(je+1)*Ae/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,le.width,le.height,1,ye,X,it)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ye,X,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,le.width,le.height,le.depth,0,ye,X,le.data);else if(T.isData3DTexture)Ee?(Ce&&t.texStorage3D(i.TEXTURE_3D,nt,ge,le.width,le.height,le.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ye,X,le.data)):t.texImage3D(i.TEXTURE_3D,0,ge,le.width,le.height,le.depth,0,ye,X,le.data);else if(T.isFramebufferTexture){if(Ce)if(Ee)t.texStorage2D(i.TEXTURE_2D,nt,ge,le.width,le.height);else{let Ae=le.width,je=le.height;for(let it=0;it<nt;it++)t.texImage2D(i.TEXTURE_2D,it,ge,Ae,je,0,ye,X,null),Ae>>=1,je>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Ae=i.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),le.parentNode!==Ae){Ae.appendChild(le),h.add(T),Ae.onpaint=je=>{let it=je.changedElements;for(let Be of h)it.includes(Be.image)&&(Be.needsUpdate=!0)},Ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,le);else{let it=i.RGBA,Be=i.RGBA,yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Be,yt,le)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Ee&&Ce){let Ae=Ie(Ne[0]);t.texStorage2D(i.TEXTURE_2D,nt,ge,Ae.width,Ae.height)}for(let Ae=0,je=Ne.length;Ae<je;Ae++)me=Ne[Ae],Ee?We&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ye,X,me):t.texImage2D(i.TEXTURE_2D,Ae,ge,ye,X,me);T.generateMipmaps=!1}else if(Ee){if(Ce){let Ae=Ie(le);t.texStorage2D(i.TEXTURE_2D,nt,ge,Ae.width,Ae.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,X,le)}else t.texImage2D(i.TEXTURE_2D,0,ge,ye,X,le);v(T)&&T.mipmapsAutoUpdate===!0&&M(pe),fe.__version=ie.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function _e(I,T,Y){if(T.image.length!==6)return;let pe=he(I,T),D=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let ie=n.get(D);if(D.version!==ie.__version||pe===!0){t.activeTexture(i.TEXTURE0+Y);let fe=ft.getPrimaries(ft.workingColorSpace),se=T.colorSpace===ei?null:ft.getPrimaries(T.colorSpace),le=T.colorSpace===ei||fe===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ye=T.isCompressedTexture||T.image[0].isCompressedTexture,X=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let Be=0;Be<6;Be++)!ye&&!X?ge[Be]=_(T.image[Be],!0,s.maxCubemapSize):ge[Be]=X?T.image[Be].image:T.image[Be],ge[Be]=be(T,ge[Be]);let me=ge[0],Ne=r.convert(T.format,T.colorSpace),Ee=r.convert(T.type),Ce=w(T.internalFormat,Ne,Ee,T.normalized,T.colorSpace),We=T.isVideoTexture!==!0,nt=ie.__version===void 0||pe===!0,Ae=D.dataReady,je=b(T,me);xe(i.TEXTURE_CUBE_MAP,T);let it;if(T.isDepthTexture){if(Ce=x(T.format===$n,T.type),nt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,me.width,me.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ce,me.width,me.height,0,Ne,Ee,null)}else if(ye){We&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Ce,me.width,me.height);for(let Be=0;Be<6;Be++){it=ge[Be].mipmaps;for(let yt=0;yt<it.length;yt++){let kt=it[yt];T.format!==rn?Ne!==null?We?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,kt.width,kt.height,Ne,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Ce,kt.width,kt.height,0,kt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,kt.width,kt.height,Ne,Ee,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Ce,kt.width,kt.height,0,Ne,Ee,kt.data)}}}else{if(it=T.mipmaps,We&&nt){it.length>0&&je++;let Be=Ie(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Ce,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(X){We?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ge[Be].width,ge[Be].height,Ne,Ee,ge[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ce,ge[Be].width,ge[Be].height,0,Ne,Ee,ge[Be].data);for(let yt=0;yt<it.length;yt++){let Xn=it[yt].image[Be].image;We?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,Xn.width,Xn.height,Ne,Ee,Xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Ce,Xn.width,Xn.height,0,Ne,Ee,Xn.data)}}else{We?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ne,Ee,ge[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ce,Ne,Ee,ge[Be]);for(let yt=0;yt<it.length;yt++){let kt=it[yt];We?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,Ne,Ee,kt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Ce,Ne,Ee,kt.image[Be])}}}v(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ie.__version=D.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Te(I,T,Y,pe,D,ie){let fe=r.convert(Y.format,Y.colorSpace),se=r.convert(Y.type),le=w(Y.internalFormat,fe,se,Y.normalized,Y.colorSpace),ye=n.get(T),X=n.get(Y);if(X.__renderTarget=T,!ye.__hasExternalTextures){let ge=Math.max(1,T.width>>ie),me=Math.max(1,T.height>>ie);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,ie,le,ge,me,T.depth,0,fe,se,null):t.texImage2D(D,ie,le,ge,me,0,fe,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,D,X.__webglTexture,0,ve(T)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,D,X.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(I,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let pe=T.depthTexture,D=pe&&pe.isDepthTexture?pe.type:null,ie=x(T.stencilBuffer,D),fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(T),ie,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(T),ie,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ie,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,I)}else{let pe=T.textures;for(let D=0;D<pe.length;D++){let ie=pe[D],fe=r.convert(ie.format,ie.colorSpace),se=r.convert(ie.type),le=w(ie.internalFormat,fe,se,ie.normalized,ie.colorSpace);ne(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(T),le,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(T),le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,le,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(I,T,Y){let pe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=n.get(T.depthTexture);D.__renderTarget=T;let ie=pe?T.depthTexture.image[0]:T.depthTexture.image;(!D.__webglTexture||ie.width!==T.width||ie.height!==T.height)&&(ie.width=T.width,ie.height=T.height,T.depthTexture.needsUpdate=!0),pe?H(T.depthTexture,0):ce(T.depthTexture,0);let fe=D.__webglTexture,se=ve(T),le=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ye=T.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ei)ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,le,fe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,le,fe,0);else if(T.depthTexture.format===$n)ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,le,fe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,le,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(I){let T=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let pe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){let D=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",D)};pe.addEventListener("dispose",D),T.__depthDisposeCallback=D}T.__boundDepthTexture=pe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let pe=0;pe<6;pe++)Ge(T.__webglFramebuffer[pe],I,pe);else I.texture.mipmaps.length>0?Ge(T.__webglFramebuffer[0],I,0):Ge(T.__webglFramebuffer,I,0);else if(Y){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=i.createRenderbuffer(),He(T.__webglDepthbuffer[pe],I,!1);else{let D=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,ie)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),He(T.__webglDepthbuffer,I,!1);else{let D=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(I,T,Y){let pe=n.get(I);T!==void 0&&Te(pe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ke(I)}function et(I){let T=I.texture,Y=n.get(I),pe=n.get(T);I.addEventListener("dispose",P),R(I);let D=I.textures,ie=I.isWebGLCubeRenderTarget===!0,fe=D.length>1;if(fe||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=T.version,o.memory.textures++),ie){Y.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){Y.__webglFramebuffer[se]=[];for(let le=0;le<T.mipmaps.length;le++)Y.__webglFramebuffer[se][le]=i.createFramebuffer()}else Y.__webglFramebuffer[se]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)Y.__webglFramebuffer[se]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(fe)for(let se=0,le=D.length;se<le;se++){let ye=n.get(D[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ne(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let se=0;se<D.length;se++){let le=D[se];Y.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[se]);let ye=r.convert(le.format,le.colorSpace),X=r.convert(le.type),ge=w(le.internalFormat,ye,X,le.normalized,le.colorSpace,I.isXRRenderTarget===!0),me=ve(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ge,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Y.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),He(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),xe(i.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)Te(Y.__webglFramebuffer[se][le],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,le);else Te(Y.__webglFramebuffer[se],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);v(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let se=0,le=D.length;se<le;se++){let ye=D[se],X=n.get(ye),ge=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,X.__webglTexture),xe(ge,ye),Te(Y.__webglFramebuffer,I,ye,i.COLOR_ATTACHMENT0+se,ge,0),v(ye)&&M(ge)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,pe.__webglTexture),xe(se,T),T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)Te(Y.__webglFramebuffer[le],I,T,i.COLOR_ATTACHMENT0,se,le);else Te(Y.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,se,0);v(T)?M(se):T.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ke(I)}function K(I){let T=I.textures;for(let Y=0,pe=T.length;Y<pe;Y++){let D=T[Y];if(v(D)&&D.mipmapsAutoUpdate===!0){let ie=S(I),fe=n.get(D).__webglTexture;t.bindTexture(ie,fe),M(ie),t.unbindTexture()}}}let ct=[];function Oe(I){if(I.samples>0){if(ne(I)===!1){let T=I.textures,Y=I.width,pe=I.height,D=i.COLOR_BUFFER_BIT,ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(I),se=T.length>1;if(se)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye]);let X=n.get(T[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,D,i.NEAREST),l===!0&&(ct.length=0,ct.push(i.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ct.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye]);let X=n.get(T[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ve(I){return Math.min(s.maxSamples,I.samples)}function ne(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ue(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function be(I,T){let Y=I.colorSpace,pe=I.format,D=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Vr&&Y!==ei&&(ft.getTransfer(Y)===St?(pe!==rn||D!==nn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Y)),T}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=L,this.getTextureUnits=q,this.setTextureUnits=oe,this.setTexture2D=ce,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=tt,this.setupRenderTarget=et,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ne,this.dispose=k}function k2(i,e){function t(n,s=ei){let r,o=ft.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===xt)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===_h)return i.RGB;if(n===rn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Ki)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===yo||n===_o||n===Mo||n===So)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===fl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===vl||n===yl||n===_l||n===bo||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Fl||n===zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===kl||n===wo||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V2=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:G2,fragmentShader:V2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",p=new Yh,g={},_=t.getContextAttributes(),v=null,M=null,S=[],w=[],x=new Le,b=null,R=null,E=new Wt;E.viewport=new gt;let C=new Wt;C.viewport=new gt;let P=[E,C],F=new $a,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=S[J];return ce===void 0&&(ce=new er,S[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=S[J];return ce===void 0&&(ce=new er,S[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=S[J];return ce===void 0&&(ce=new er,S[J]=ce),ce.getHandSpace()};function G(J){let ce=w.indexOf(J.inputSource);if(ce===-1)return;let B=S[ce];B!==void 0&&(B.update(J.inputSource,J.frame,c||o),B.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<S.length;J++){let ce=w[J];ce!==null&&(w[J]=null,S[J].disconnect(ce))}U=null,k=null,p.reset();for(let J in g)delete g[J];if(e.setRenderTarget(v),d=null,f=null,h=null,s=null,M=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),R!==null){let J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,W=null,H=null;_.depth&&(H=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=_.stencil?$n:Ei,W=_.stencil?Li:Qn);let j={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new bt(f.textureWidth,f.textureHeight,{format:rn,type:nn,depthTexture:new jn(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let B={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new bt(d.framebufferWidth,d.framebufferHeight,{format:rn,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(J){for(let ce=0;ce<J.removed.length;ce++){let B=J.removed[ce],W=w.indexOf(B);W>=0&&(w[W]=null,S[W].disconnect(B))}for(let ce=0;ce<J.added.length;ce++){let B=J.added[ce],W=w.indexOf(B);if(W===-1){for(let j=0;j<S.length;j++)if(j>=w.length){w.push(B),W=j;break}else if(w[j]===null){w[j]=B,W=j;break}if(W===-1)break}let H=S[W];H&&H.connect(B)}}function O(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ce=J.near,B=J.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(B=p.depthFar)),F.near=C.near=E.near=ce,F.far=C.far=E.far=B,(U!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,k=F.far),F.layers.mask=J.layers.mask|6,E.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;let W=J.parent,H=F.cameras;O(F,W);for(let j=0;j<H.length;j++)O(H[j],W);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),L(J,F,W)};function L(J,ce,B){B===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(B.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=cs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(J){return g[J]};let q=null;function oe(J,ce){if(u=ce.getViewerPose(c||o),m=ce,u!==null){let B=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let W=!1;B.length!==F.cameras.length&&(F.cameras.length=0,W=!0);for(let Q=0;Q<B.length;Q++){let xe=B[Q],he=null;if(d!==null)he=d.getViewport(xe);else{let we=h.getViewSubImage(f,xe);he=we.viewport,Q===0&&(e.setRenderTargetTextures(M,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(M))}let de=P[Q];de===void 0&&(de=new Wt,de.layers.enable(Q),de.viewport=new gt,P[Q]=de),de.matrix.fromArray(xe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(xe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(he.x,he.y,he.width,he.height),Q===0&&(F.matrix.copy(de.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),W===!0&&F.cameras.push(de)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Q=h.getDepthInformation(B[0]);Q&&Q.isValid&&Q.texture&&p.init(Q,s.renderState)}if(H&&H.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Q=0;Q<B.length;Q++){let xe=B[Q].camera;if(xe){let he=g[xe];he||(he=new Kr,g[xe]=he);let de=h.getCameraImage(xe);he.sourceTexture=de}}}}for(let B=0;B<S.length;B++){let W=w[B],H=S[B];W!==null&&H!==void 0&&H.update(W,ce,c||o)}q&&q(J,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let ue=new zf;ue.setAnimationLoop(oe),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}},H2=new Je,Zf=new ot;Zf.set(-1,0,0,0,1,0,0,0,1);function W2(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ph(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,_,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Xt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Xt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=e.get(g),v=_.envMap,M=_.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(H2.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=v*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X2(i,e,t,n){let s={},r={};function o(_,v){let M=v.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,v){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let S=v.program;n.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let v=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(_){let v=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,x=M.length;w<x;w++){let b=M[w];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)u(b[R],w,R,S);else u(b,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,v,M,S){if(f(_,v,M,S)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let E=x[R],C=y(E,!0);h(E,_.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function h(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function f(_,v,M,S){let w=_.value,x=v+"_"+M;if(Array.isArray(w)){S[x]===void 0&&(S[x]=[]);let b=S[x],R=!1;for(let E=0;E<w.length;E++)d(w[E],b,E)===!0&&(R=!0);return R}return d(w,S,x)}function d(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let S=v[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function m(_){let v=_.uniforms,M=0,S=16;for(let x=0,b=v.length;x<b;x++){let R=Array.isArray(v[x])?v[x]:[v[x]];for(let E=0,C=R.length;E<C;E++){let P=R[E],F=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(v[x])||Array.isArray(P.value),k=M;for(let z=0,Z=F.length;z<Z;z++){let O=F[z],L=y(O,U),q=M%S,oe=q%L.boundary,ue=q+oe;M+=oe,ue!==0&&S-ue<L.storage&&(M+=S-ue),z===0&&(k=M),M+=L.storage}let G=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new G((M-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let w=M%S;return w>0&&(M+=S-w),_.__size=M,_.__cache={},this}function y(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let v=_.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function Y2(){return hi===null&&(hi=new wn(q2,16,16,ji,xt),hi.name="DFG_LUT",hi.minFilter=Lt,hi.magFilter=Lt,hi.wrapS=zn,hi.wrapT=zn,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Wl=class{constructor(e={}){let{canvas:t=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=nn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=d,p=new Set([ul,hl,cl]),g=new Set([nn,Qn,fr,Li,al,ll]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,w=null,x=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,P=null,F=null,U=null,k=null;this._outputColorSpace=Ot;let G=0,z=0,Z=null,O=-1,L=null,q=new gt,oe=new gt,ue=null,J=new Re(0),ce=0,B=t.width,W=t.height,H=1,j=null,ae=null,Q=new gt(0,0,B,W),xe=new gt(0,0,B,W),he=!1,de=new Wi,we=new Da,De=!1,_e=!1,Te=new Je,He=new N,Ge=new gt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function et(){return Z===null?H:1}let K=n;function ct(A,V){return t.getContext(A,V)}let Oe,ve,ne,Ue,be,Ie,I,T,Y,pe,D,ie,fe,se,le,ye,X,ge,me,Ne,Ee,Ce,We;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Be,!1),K===null){let V="webgl2";if(K=ct(V,A),K===null)throw ct(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(A){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),rt("WebGLRenderer: "+A.message),A}function nt(){Oe=new sv(K),Oe.init(),Ee=new k2(K,Oe),ve=new Yx(K,Oe,e,Ee),ne=new z2(K,Oe),ve.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),F=K.createFramebuffer(),U=K.createFramebuffer(),k=K.createFramebuffer(),Ue=new av(K),be=new w2,Ie=new B2(K,Oe,ne,be,ve,Ee,Ue),I=new iv(E),T=new cg(K),Ce=new Xx(K,T),Y=new rv(K,T,Ue,Ce),pe=new cv(K,Y,T,Ce,Ue),ge=new lv(K,ve,Ie),le=new Zx(be),D=new b2(E,I,Oe,ve,Ce,le),ie=new W2(E,be),fe=new A2,se=new L2(Oe),X=new Wx(E,I,ne,pe,m,l),ye=new F2(E,pe,ve),We=new X2(K,Ue,ve,ne),me=new qx(K,Oe,Ue),Ne=new ov(K,Oe,Ue),Ue.programs=D.programs,E.capabilities=ve,E.extensions=Oe,E.properties=be,E.renderLists=fe,E.shadowMap=ye,E.state=ne,E.info=Ue}y!==nn&&(R=new uv(y,t.width,t.height,a,s,r));let Ae=new Zh(E,K);this.xr=Ae,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let A=Oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(B,W,!1))},this.getSize=function(A){return A.set(B,W)},this.setSize=function(A,V,ee=!0){if(Ae.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,W=V,t.width=Math.floor(A*H),t.height=Math.floor(V*H),ee===!0&&(t.style.width=A+"px",t.style.height=V+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(B*H,W*H).floor()},this.setDrawingBufferSize=function(A,V,ee){B=A,W=V,H=ee,t.width=Math.floor(A*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(y===nn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,V,ee,$){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,V,ee,$),ne.viewport(q.copy(Q).multiplyScalar(et()).round())},this.getScissor=function(A){return A.copy(xe)},this.setScissor=function(A,V,ee,$){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,V,ee,$),ne.scissor(oe.copy(xe).multiplyScalar(et()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(A){ne.setScissorTest(he=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){ae=A},this.getClearColor=function(A){return A.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,ee=!0){let $=0;if(A){let te=!1;if(Z!==null){let Se=Z.texture.format;te=p.has(Se)}if(te){let Se=Z.texture.type,Fe=g.has(Se),Pe=X.getClearColor(),ze=X.getClearAlpha(),Ze=Pe.r,st=Pe.g,ht=Pe.b;Fe?(_[0]=Ze,_[1]=st,_[2]=ht,_[3]=ze,K.clearBufferuiv(K.COLOR,0,_)):(v[0]=Ze,v[1]=st,v[2]=ht,v[3]=ze,K.clearBufferiv(K.COLOR,0,v))}else $|=K.COLOR_BUFFER_BIT}V&&($|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&($|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&K.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),X.dispose(),fe.dispose(),se.dispose(),Ie.dispose(),be.dispose(),I.dispose(),pe.dispose(),Y.dispose(),Ce.dispose(),We.dispose(),D.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",ts),Ae.removeEventListener("sessionend",Ar),ii.stop()};function je(A){A.preventDefault(),Th("WebGLRenderer: Context Lost."),C=!0}function it(){Th("WebGLRenderer: Context Restored."),C=!1;let A=Ue.autoReset,V=ye.enabled,ee=ye.autoUpdate,$=ye.needsUpdate,te=ye.type;nt(),Ue.autoReset=A,ye.enabled=V,ye.autoUpdate=ee,ye.needsUpdate=$,ye.type=te}function Be(A){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function yt(A){let V=A.target;V.removeEventListener("dispose",yt),kt(V)}function kt(A){Xn(A),be.remove(A)}function Xn(A){let V=be.get(A).programs;V!==void 0&&(V.forEach(function(ee){D.releaseProgram(ee)}),A.isShaderMaterial&&D.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,ee,$,te,Se){V===null&&(V=Ke);let Fe=te.isMesh&&te.matrixWorld.determinantAffine()<0,Pe=It(A,V,ee,$,te);ne.setMaterial($,Fe);let ze=ee.index,Ze=1;if($.wireframe===!0){if(ze=Y.getWireframeAttribute(ee),ze===void 0)return;Ze=2}let st=ee.drawRange,ht=ee.attributes.position,Xe=st.start*Ze,ut=(st.start+st.count)*Ze;Se!==null&&(Xe=Math.max(Xe,Se.start*Ze),ut=Math.min(ut,(Se.start+Se.count)*Ze)),ze!==null?(Xe=Math.max(Xe,0),ut=Math.min(ut,ze.count)):ht!=null&&(Xe=Math.max(Xe,0),ut=Math.min(ut,ht.count));let Nt=ut-Xe;if(Nt<0||Nt===1/0)return;Ce.setup(te,$,Pe,ee,ze);let Et,Tt=me;if(ze!==null&&(Et=T.get(ze),Tt=Ne,Tt.setIndex(Et)),te.isMesh)$.wireframe===!0?(ne.setLineWidth($.wireframeLinewidth*et()),Tt.setMode(K.LINES)):Tt.setMode(K.TRIANGLES);else if(te.isLine){let Ht=$.linewidth;Ht===void 0&&(Ht=1),ne.setLineWidth(Ht*et()),te.isLineSegments?Tt.setMode(K.LINES):te.isLineLoop?Tt.setMode(K.LINE_LOOP):Tt.setMode(K.LINE_STRIP)}else te.isPoints?Tt.setMode(K.POINTS):te.isSprite&&Tt.setMode(K.TRIANGLES);if(te.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Ht=te._multiDrawStarts,qe=te._multiDrawCounts,jt=te._multiDrawCount,mt=ze?T.get(ze).bytesPerElement:1,is=be.get($).currentProgram.getUniforms();for(let un=0;un<jt;un++)is.setValue(K,"_gl_DrawID",un),Tt.render(Ht[un]/mt,qe[un])}else if(te.isInstancedMesh)Tt.renderInstances(Xe,Nt,te.count);else if(ee.isInstancedBufferGeometry){let Ht=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qe=Math.min(ee.instanceCount,Ht);Tt.renderInstances(Xe,Nt,qe)}else Tt.render(Xe,Nt)};function Tr(A,V,ee,$){P!==null&&A.isNodeMaterial&&P.setObject($,A),De===!0&&le.setState(A,ee,!1),A.transparent===!0&&A.side===en&&A.forceSinglePass===!1?(A.side=Xt,A.needsUpdate=!0,Oi(A,V,$),A.side=li,A.needsUpdate=!0,Oi(A,V,$),A.side=en):Oi(A,V,$)}this.compile=function(A,V,ee=null){ee===null&&(ee=A),P!==null&&P.renderStart(A,V,ee),w=se.get(ee),w.init(V),b.push(w),ee.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),A!==ee&&A.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),_e=this.localClippingEnabled,De=le.init(this.clippingPlanes,_e),De===!0&&le.setGlobalState(this.clippingPlanes,V),P!==null&&ye.render(w.state.shadowsArray,ee,V);let $=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Se=te.material;if(Se)if(Array.isArray(Se))for(let Fe=0;Fe<Se.length;Fe++){let Pe=Se[Fe];Tr(Pe,ee,V,te),$.add(Pe)}else Tr(Se,ee,V,te),$.add(Se)}),w=b.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(A,V,ee=null){let $=this.compile(A,V,ee);return new Promise(te=>{function Se(){if($.forEach(function(Fe){let ze=be.get(Fe).currentProgram;(ze===void 0||ze.isReady())&&$.delete(Fe)}),$.size===0){te(A);return}setTimeout(Se,10)}Oe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Cs=null;function bn(A){Cs&&Cs(A)}function ts(){ii.stop()}function Ar(){ii.start()}let ii=new zf;ii.setAnimationLoop(bn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(A){Cs=A,Ae.setAnimationLoop(A),A===null?ii.stop():ii.start()},Ae.addEventListener("sessionstart",ts),Ae.addEventListener("sessionend",Ar),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(A,V);let ee=Ae.enabled===!0&&Ae.isPresenting===!0,$=R!==null&&(Z===null||ee)&&R.begin(E,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(V),V=Ae.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,V,Z),w=se.get(A,b.length),w.init(V),w.state.textureUnits=Ie.getTextureUnits(),b.push(w),Te.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?we.setFromArrayCamera(V):de.setFromProjectionMatrix(Te,Bn,V.reversedDepth),_e=this.localClippingEnabled,De=le.init(this.clippingPlanes,_e),S=fe.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Fe=E.xr.getDepthSensingMesh();Fe!==null&&Ps(Fe,V,-1/0,E.sortObjects)}Ps(A,V,0,E.sortObjects),S.finish(),P!==null&&P.updateLights(w.state.lightsArray),E.sortObjects===!0&&S.sort(j,ae),tt=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,tt&&X.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),De===!0&&le.beginShadows();let te=w.state.shadowsArray;if(ye.render(te,A,V),De===!0&&le.endShadows(),($&&R.hasRenderPass())===!1){let Fe=S.opaque,Pe=S.transmissive;if(w.setupLights(),V.isArrayCamera){let ze=V.cameras;if(Pe.length>0)for(let Ze=0,st=ze.length;Ze<st;Ze++){let ht=ze[Ze];Ko(Fe,Pe,A,ht)}tt&&X.render(A);for(let Ze=0,st=ze.length;Ze<st;Ze++){let ht=ze[Ze];Er(S,A,ht,ht.viewport)}}else Pe.length>0&&Ko(Fe,Pe,A,V),tt&&X.render(A),Er(S,A,V)}Z!==null&&z===0&&(Ie.updateMultisampleRenderTarget(Z),Ie.updateRenderTargetMipmap(Z)),$&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,V),Ce.resetDefaultState(),O=-1,L=null,b.pop(),b.length>0?(w=b[b.length-1],Ie.setTextureUnits(w.state.textureUnits),De===!0&&le.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,P!==null&&P.renderEnd()};function Ps(A,V,ee,$){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Fe=V.isArrayCamera?we:de;if(!A.frustumCulled||A.intersectsFrustum(Fe)){$&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let Pe=pe.update(A),ze=A.material;ze.visible&&S.push(A,Pe,ze,ee,Ge.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Fe=V.isArrayCamera?we:de;if(!A.frustumCulled||A.intersectsFrustum(Fe)){let Pe=pe.update(A),ze=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ge.copy(Pe.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(ze)){let Ze=Pe.groups;for(let st=0,ht=Ze.length;st<ht;st++){let Xe=Ze[st],ut=ze[Xe.materialIndex];ut&&ut.visible&&S.push(A,Pe,ut,ee,Ge.z,Xe,V)}}else ze.visible&&S.push(A,Pe,ze,ee,Ge.z,null,V)}}}let Se=A.children;for(let Fe=0,Pe=Se.length;Fe<Pe;Fe++)Ps(Se[Fe],V,ee,$)}function Er(A,V,ee,$){let{opaque:te,transmissive:Se,transparent:Fe}=A;w.setupLightsView(ee),De===!0&&le.setGlobalState(E.clippingPlanes,ee),$&&ne.viewport(q.copy($)),te.length>0&&Ui(te,V,ee),Se.length>0&&Ui(Se,V,ee),Fe.length>0&&Ui(Fe,V,ee),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Ko(A,V,ee,$){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let Xe=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new bt(1,1,{generateMipmaps:!0,type:Xe?xt:nn,minFilter:Jn,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Se=w.state.transmissionRenderTarget[$.id],Fe=$.viewport||q;Se.setSize(Fe.z*E.transmissionResolutionScale,Fe.w*E.transmissionResolutionScale);let Pe=E.getRenderTarget(),ze=E.getActiveCubeFace(),Ze=E.getActiveMipmapLevel();E.setRenderTarget(Se),E.getClearColor(J),ce=E.getClearAlpha(),ce<1&&E.setClearColor(16777215,.5),E.clear(),tt&&X.render(ee);let st=E.toneMapping;E.toneMapping=ci;let ht=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),De===!0&&le.setGlobalState(E.clippingPlanes,$),Ui(A,ee,$),Ie.updateMultisampleRenderTarget(Se),Ie.updateRenderTargetMipmap(Se),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ut=0,Nt=V.length;ut<Nt;ut++){let Et=V[ut],{object:Tt,geometry:Ht,material:qe,group:jt}=Et;if(qe.side===en&&Tt.layers.test($.layers)){let mt=qe.side;qe.side=Xt,qe.needsUpdate=!0,ns(Tt,ee,$,Ht,qe,jt),qe.side=mt,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ie.updateMultisampleRenderTarget(Se),Ie.updateRenderTargetMipmap(Se))}E.setRenderTarget(Pe,ze,Ze),E.setClearColor(J,ce),ht!==void 0&&($.viewport=ht),E.toneMapping=st}function Ui(A,V,ee){let $=V.isScene===!0?V.overrideMaterial:null;for(let te=0,Se=A.length;te<Se;te++){let Fe=A[te],{object:Pe,geometry:ze,group:Ze}=Fe,st=Fe.material;st.allowOverride===!0&&$!==null&&(st=$),Pe.layers.test(ee.layers)&&ns(Pe,V,ee,ze,st,Ze)}}function ns(A,V,ee,$,te,Se){P!==null&&te.isNodeMaterial&&P.setObject(A,te),A.onBeforeRender(E,V,ee,$,te,Se),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(E,V,ee,$,A,Se),te.transparent===!0&&te.side===en&&te.forceSinglePass===!1?(te.side=Xt,te.needsUpdate=!0,E.renderBufferDirect(ee,V,$,te,A,Se),te.side=li,te.needsUpdate=!0,E.renderBufferDirect(ee,V,$,te,A,Se),te.side=en):E.renderBufferDirect(ee,V,$,te,A,Se),A.onAfterRender(E,V,ee,$,te,Se)}function Rr(A){let V=0;for(let ee of A)ee.texture!==null&&V++;return V}function Oi(A,V,ee){V.isScene!==!0&&(V=Ke);let $=be.get(A),te=w.state.lights,Se=w.state.shadowsArray,Fe=te.state.version,Pe=D.getParameters(A,te.state,Se,V,ee,w.state.lightProbeGridArray),ze=D.getProgramCacheKey(Pe),Ze=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=I.get(A.envMap||$.environment,st),$.envMapRotation=$.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",yt),Ze=new Map,$.programs=Ze,$.programVariants=new Map);let ht=Ze.get(ze);if(ht!==void 0){if($.currentProgram===ht&&$.lightsStateVersion===Fe)return Ds(A,Pe),ht}else Pe.uniforms=D.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,ee,Pe),A.onBeforeCompile(Pe,E),ht=D.acquireProgram(Pe,ze),Ze.set(ze,ht),$.uniforms=Pe.uniforms;let Xe=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=le.uniform),Ds(A,Pe),$.needsLights=re(A),$.lightsStateVersion=Fe,$.needsLights&&(Xe.ambientLightColor.value=te.state.ambient,Xe.lightProbe.value=te.state.probe,Xe.sunLights.value=te.state.sun,Xe.sunLightShadows.value=te.state.sunShadow,Xe.directionalLights.value=te.state.directional,Xe.directionalLightShadows.value=te.state.directionalShadow,Xe.spotLights.value=te.state.spot,Xe.spotLightShadows.value=te.state.spotShadow,Xe.rectAreaLights.value=te.state.rectArea,Xe.ltc_1.value=te.state.rectAreaLTC1,Xe.ltc_2.value=te.state.rectAreaLTC2,Xe.pointLights.value=te.state.point,Xe.pointLightShadows.value=te.state.pointShadow,Xe.hemisphereLights.value=te.state.hemi,Xe.sunShadowMatrix.value=te.state.sunShadowMatrix,Xe.sunShadowCascade.value=te.state.sunShadowCascade,Xe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Xe.spotLightMatrix.value=te.state.spotLightMatrix,Xe.spotLightMap.value=te.state.spotLightMap,Xe.pointShadowMatrix.value=te.state.pointShadowMatrix),$.numLightProbeGrids=Rr(w.state.lightProbeGridArray),$.currentProgram=ht,$.uniformsList=null,ht}function Is(A,V,ee,$,te){let Se=be.get(A),Fe=Se.currentProgram.id+","+$+","+te,Pe=Se.programVariants.get(Fe);return Pe===void 0?(Pe=Oi(A,V,ee),Se.programVariants.set(Fe,Pe)):(Se.currentProgram=Pe,Se.uniformsList=null,Se.outputColorSpace=$,Se.toneMapping=te),Pe}function Ls(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=mr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Ds(A,V){let ee=be.get(A);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function It(A,V,ee,$,te){V.isScene!==!0&&(V=Ke),Ie.resetTextureUnits();let Se=V.fog,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,Pe=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ft.workingColorSpace,ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ze=I.get($.envMap||Fe,ze),st=$.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ht=!!ee.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!ee.morphAttributes.position,ut=!!ee.morphAttributes.normal,Nt=!!ee.morphAttributes.color,Et=ci;$.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Et=E.toneMapping);let Tt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ht=Tt!==void 0?Tt.length:0,qe=be.get($),jt=w.state.lights;if(De===!0&&(_e===!0||A!==L)){let Ut=A===L&&$.id===O;le.setState($,A,Ut)}let mt=!1,is=!1;$.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==jt.state.version||te.isBatchedMesh&&qe.batching===!1||!te.isBatchedMesh&&qe.batching===!0||te.isBatchedMesh&&qe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&qe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&qe.instancing===!1||!te.isInstancedMesh&&qe.instancing===!0||te.isSkinnedMesh&&qe.skinning===!1||!te.isSkinnedMesh&&qe.skinning===!0||te.isInstancedMesh&&qe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&qe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&qe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&qe.instancingMorph===!1&&te.morphTexture!==null||qe.envMap!==Ze||$.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==le.numPlanes||qe.numIntersection!==le.numIntersection)||qe.vertexAlphas!==st||qe.vertexTangents!==ht||qe.morphTargets!==Xe||qe.morphNormals!==ut||qe.morphColors!==Nt||qe.morphTargetsCount!==Ht||qe.numLightProbeGrids!==Rr(w.state.lightProbeGridArray)?mt=!0:(qe.outputColorSpace!==Pe||qe.toneMapping!==Et)&&(is=!0):(mt=!0,qe.__version=$.version);let un=qe.currentProgram;(mt===!0||is===!0)&&(un=is===!0?Is($,V,te,Pe,Et):Oi($,V,te),P&&$.isNodeMaterial&&P.onUpdateProgram($,un,qe));let Jo=!1,Fi=!1,ss=!1,_t=un.getUniforms(),an=qe.uniforms;if(ne.useProgram(un.program)&&(Jo=!0,Fi=!0,ss=!0),$.id!==O&&(O=$.id,Fi=!0),Jo||L!==A){ne.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(K,"projectionMatrix",A.projectionMatrix),_t.setValue(K,"viewMatrix",A.matrixWorldInverse);let Jt=_t.map.cameraPosition;Jt!==void 0&&Jt.setValue(K,He.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&_t.setValue(K,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_t.setValue(K,"isOrthographic",A.isOrthographicCamera===!0),L!==A&&(L=A,Fi=!0,ss=!0)}if(qe.needsLights&&(jt.state.sunShadowMap.length>0&&_t.setValue(K,"sunShadowMap",jt.state.sunShadowMap,Ie),jt.state.directionalShadowMap.length>0&&_t.setValue(K,"directionalShadowMap",jt.state.directionalShadowMap,Ie),jt.state.spotShadowMap.length>0&&_t.setValue(K,"spotShadowMap",jt.state.spotShadowMap,Ie),jt.state.pointShadowMap.length>0&&_t.setValue(K,"pointShadowMap",jt.state.pointShadowMap,Ie)),te.isSkinnedMesh){_t.setOptional(K,te,"bindMatrix"),_t.setOptional(K,te,"bindMatrixInverse");let Ut=te.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),_t.setValue(K,"boneTexture",Ut.boneTexture,Ie))}te.isBatchedMesh&&(_t.setOptional(K,te,"batchingTexture"),_t.setValue(K,"batchingTexture",te._matricesTexture,Ie),_t.setOptional(K,te,"batchingIdTexture"),_t.setValue(K,"batchingIdTexture",te._indirectTexture,Ie),_t.setOptional(K,te,"batchingColorTexture"),te._colorsTexture!==null&&_t.setValue(K,"batchingColorTexture",te._colorsTexture,Ie));let qn=ee.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ge.update(te,ee,un),(Fi||qe.receiveShadow!==te.receiveShadow)&&(qe.receiveShadow=te.receiveShadow,_t.setValue(K,"receiveShadow",te.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(an.envMapIntensity.value=V.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Y2()),Fi){if(_t.setValue(K,"toneMappingExposure",E.toneMappingExposure),qe.needsLights&&jo(an,ss),Se&&$.fog===!0&&ie.refreshFogUniforms(an,Se),ie.refreshMaterialUniforms(an,$,H,W,w.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Ut=M,Jt=0;for(let yi of w.state.lightProbeGridArray)yi.texture!==null&&(Ut.textures[Jt]=yi.texture,Ut.min[Jt]=yi.boundingBox.min,Ut.max[Jt]=yi.boundingBox.max,Ut.resolution[Jt]=yi.resolution,Jt++);for(let yi in Ut)Ut[yi].length=Jt;an.probesSH.value=Ut.textures,an.probesMin.value=Ut.min,an.probesMax.value=Ut.max,an.probesResolution.value=Ut.resolution}mr.upload(K,Ls(qe),an,Ie)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(mr.upload(K,Ls(qe),an,Ie),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_t.setValue(K,"center",te.center),_t.setValue(K,"modelViewMatrix",te.modelViewMatrix),_t.setValue(K,"normalMatrix",te.normalMatrix),_t.setValue(K,"modelMatrix",te.matrixWorld),$.uniformsGroups!==void 0){let Ut=$.uniformsGroups;for(let Jt=0,yi=Ut.length;Jt<yi;Jt++){let Zu=Ut[Jt];We.update(Zu,un),We.bind(Zu,un)}}return un}function jo(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function re(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,V,ee){let $=be.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),be.get(A.texture).__webglTexture=V,be.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ee,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let ee=be.get(A);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,ee=0){Z=A,G=V,z=ee;let $=null,te=!1,Se=!1;if(A){let Pe=be.get(A);if(Pe.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(K.FRAMEBUFFER,Pe.__webglFramebuffer),q.copy(A.viewport),oe.copy(A.scissor),ue=A.scissorTest,ne.viewport(q),ne.scissor(oe),ne.setScissorTest(ue),O=-1;return}else if(Pe.__webglFramebuffer===void 0)Ie.setupRenderTarget(A);else if(Pe.__hasExternalTextures)Ie.rebindTextures(A,be.get(A.texture).__webglTexture,be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(Pe.__boundDepthTexture!==st){if(st!==null&&be.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Se=!0);let Ze=be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[V])?$=Ze[V][ee]:$=Ze[V],te=!0):A.samples>0&&Ie.useMultisampledRTT(A)===!1?$=be.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?$=Ze[ee]:$=Ze,q.copy(A.viewport),oe.copy(A.scissor),ue=A.scissorTest}else q.copy(Q).multiplyScalar(H).floor(),oe.copy(xe).multiplyScalar(H).floor(),ue=he;if(ee!==0&&($=F),ne.bindFramebuffer(K.FRAMEBUFFER,$)&&ne.drawBuffers(A,$),ne.viewport(q),ne.scissor(oe),ne.setScissorTest(ue),te){let Pe=be.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,ee)}else if(Se){let Pe=V;for(let ze=0;ze<A.textures.length;ze++){let Ze=be.get(A.textures[ze]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+ze,Ze.__webglTexture,ee,Pe)}}else if(A!==null&&ee!==0){let Pe=be.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Pe.__webglTexture,ee)}O=-1};function Me(A){let V=be.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=ve.textureFormatReadable(A.format),V.__typeReadable=ve.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,ee,$,te,Se,Fe,Pe=0){if(!(A&&A.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe],Array.isArray(ze)&&(ze=ze[0])),ze){ne.bindFramebuffer(K.FRAMEBUFFER,ze);try{let Ze=A.textures[Pe],st=Ze.format,ht=Ze.type;A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Pe);let Xe=Me(Ze);if(Xe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-$&&ee>=0&&ee<=A.height-te&&K.readPixels(V,ee,$,te,Ee.convert(st),Ee.convert(ht),Se)}finally{let Ze=Z!==null?be.get(Z).__webglFramebuffer:null;ne.bindFramebuffer(K.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,V,ee,$,te,Se,Fe,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe],Array.isArray(ze)&&(ze=ze[0])),ze)if(V>=0&&V<=A.width-$&&ee>=0&&ee<=A.height-te){ne.bindFramebuffer(K.FRAMEBUFFER,ze);let Ze=A.textures[Pe],st=Ze.format,ht=Ze.type;A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Pe);let Xe=Me(Ze);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ut),K.bufferData(K.PIXEL_PACK_BUFFER,Se.byteLength,K.STREAM_READ),K.readPixels(V,ee,$,te,Ee.convert(st),Ee.convert(ht),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let Nt=Z!==null?be.get(Z).__webglFramebuffer:null;ne.bindFramebuffer(K.FRAMEBUFFER,Nt);let Et=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await hf(K,Et,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ut),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Se),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(ut),K.deleteSync(Et),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,ee=0){let $=Math.pow(2,-ee),te=Math.floor(A.image.width*$),Se=Math.floor(A.image.height*$),Fe=V!==null?V.x:0,Pe=V!==null?V.y:0;Ie.setTexture2D(A,0),K.copyTexSubImage2D(K.TEXTURE_2D,ee,0,0,Fe,Pe,te,Se),ne.unbindTexture()},this.copyTextureToTexture=function(A,V,ee=null,$=null,te=0,Se=0){let Fe,Pe,ze,Ze,st,ht,Xe,ut,Nt,Et=A.isCompressedTexture?A.mipmaps[Se]:A.image;if(ee!==null)Fe=ee.max.x-ee.min.x,Pe=ee.max.y-ee.min.y,ze=ee.isBox3?ee.max.z-ee.min.z:1,Ze=ee.min.x,st=ee.min.y,ht=ee.isBox3?ee.min.z:0;else{let _t=Math.pow(2,-te);Fe=Math.floor(Et.width*_t),Pe=Math.floor(Et.height*_t),A.isDataArrayTexture?ze=Et.depth:A.isData3DTexture?ze=Math.floor(Et.depth*_t):ze=1,Ze=0,st=0,ht=0}$!==null?(Xe=$.x,ut=$.y,Nt=$.z):(Xe=0,ut=0,Nt=0);let Tt=Ee.convert(V.format),Ht=Ee.convert(V.type),qe;V.isData3DTexture?(Ie.setTexture3D(V,0),qe=K.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ie.setTexture2DArray(V,0),qe=K.TEXTURE_2D_ARRAY):(Ie.setTexture2D(V,0),qe=K.TEXTURE_2D),ne.activeTexture(K.TEXTURE0),ne.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,V.flipY),ne.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ne.pixelStorei(K.UNPACK_ALIGNMENT,V.unpackAlignment);let jt=ne.getParameter(K.UNPACK_ROW_LENGTH),mt=ne.getParameter(K.UNPACK_IMAGE_HEIGHT),is=ne.getParameter(K.UNPACK_SKIP_PIXELS),un=ne.getParameter(K.UNPACK_SKIP_ROWS),Jo=ne.getParameter(K.UNPACK_SKIP_IMAGES);ne.pixelStorei(K.UNPACK_ROW_LENGTH,Et.width),ne.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Et.height),ne.pixelStorei(K.UNPACK_SKIP_PIXELS,Ze),ne.pixelStorei(K.UNPACK_SKIP_ROWS,st),ne.pixelStorei(K.UNPACK_SKIP_IMAGES,ht);let Fi=A.isDataArrayTexture||A.isData3DTexture,ss=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let _t=be.get(A),an=be.get(V),qn=be.get(_t.__renderTarget),Ut=be.get(an.__renderTarget);ne.bindFramebuffer(K.READ_FRAMEBUFFER,qn.__webglFramebuffer),ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Jt=0;Jt<ze;Jt++)Fi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,be.get(A).__webglTexture,te,ht+Jt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,be.get(V).__webglTexture,Se,Nt+Jt)),K.blitFramebuffer(Ze,st,Ze+Fe,st+Pe,Xe,ut,Xe+Fe,ut+Pe,K.DEPTH_BUFFER_BIT,K.NEAREST);ne.bindFramebuffer(K.READ_FRAMEBUFFER,null),ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||be.has(A)){let _t=be.get(A),an=be.get(V);ne.bindFramebuffer(K.READ_FRAMEBUFFER,U),ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,k);for(let qn=0;qn<ze;qn++)Fi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,_t.__webglTexture,te,ht+qn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,_t.__webglTexture,te),ss?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,an.__webglTexture,Se,Nt+qn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,an.__webglTexture,Se),te!==0?K.blitFramebuffer(Ze,st,Ze+Fe,st+Pe,Xe,ut,Xe+Fe,ut+Pe,K.COLOR_BUFFER_BIT,K.NEAREST):ss?K.copyTexSubImage3D(qe,Se,Xe,ut,Nt+qn,Ze,st,Fe,Pe):K.copyTexSubImage2D(qe,Se,Xe,ut,Ze,st,Fe,Pe);ne.bindFramebuffer(K.READ_FRAMEBUFFER,null),ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else ss?A.isDataTexture||A.isData3DTexture?K.texSubImage3D(qe,Se,Xe,ut,Nt,Fe,Pe,ze,Tt,Ht,Et.data):V.isCompressedArrayTexture?K.compressedTexSubImage3D(qe,Se,Xe,ut,Nt,Fe,Pe,ze,Tt,Et.data):K.texSubImage3D(qe,Se,Xe,ut,Nt,Fe,Pe,ze,Tt,Ht,Et):A.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Se,Xe,ut,Fe,Pe,Tt,Ht,Et.data):A.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Se,Xe,ut,Et.width,Et.height,Tt,Et.data):K.texSubImage2D(K.TEXTURE_2D,Se,Xe,ut,Fe,Pe,Tt,Ht,Et);ne.pixelStorei(K.UNPACK_ROW_LENGTH,jt),ne.pixelStorei(K.UNPACK_IMAGE_HEIGHT,mt),ne.pixelStorei(K.UNPACK_SKIP_PIXELS,is),ne.pixelStorei(K.UNPACK_SKIP_ROWS,un),ne.pixelStorei(K.UNPACK_SKIP_IMAGES,Jo),Se===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&K.generateMipmap(qe),ne.unbindTexture()},this.initRenderTarget=function(A){be.get(A).__webglFramebuffer===void 0&&Ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ie.setTextureCube(A,0):A.isData3DTexture?Ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ie.setTexture2DArray(A,0):Ie.setTexture2D(A,0),ne.unbindTexture()},this.resetState=function(){G=0,z=0,Z=null,ne.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Zt=Math.PI/180,Ro=180/Math.PI,ti=Object.freeze({lat:37.54,lon:127.01,tzHours:9}),hw=Object.freeze({lat:37.46,lon:126.95});function Z2(i){return i.getTime()/864e5+24405875e-1}function K2(i){if(i>85)return 0;let e=Math.tan(i*Zt),t;return i>5?t=58.1/e-.07/(e*e*e)+86e-6/(e*e*e*e*e):i>-.575?t=1735+i*(-518.2+i*(103.4+i*(-12.79+i*.711))):t=-20.772/e,t/3600}function Yl(i,e=ti.lat,t=ti.lon){let n=Z2(i),s=(n-2451545)/36525,r=((280.46646+s*(36000.76983+s*3032e-7))%360+360)%360,o=357.52911+s*(35999.05029-1537e-7*s),a=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(o*Zt)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*o*Zt)*(.019993-101e-6*s)+Math.sin(3*o*Zt)*289e-6,c=r+l,u=125.04-1934.136*s,h=c-.00569-.00478*Math.sin(u*Zt),d=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Math.cos(u*Zt),m=Math.asin(Math.sin(d*Zt)*Math.sin(h*Zt)),y=Math.tan(d/2*Zt)**2,p=4*Ro*(y*Math.sin(2*r*Zt)-2*a*Math.sin(o*Zt)+4*a*y*Math.sin(o*Zt)*Math.cos(2*r*Zt)-.5*y*y*Math.sin(4*r*Zt)-1.25*a*a*Math.sin(2*o*Zt)),_=((((n+.5)%1+1)%1*1440+p+4*t)%1440+1440)%1440,v=_/4<0?_/4+180:_/4-180,M=e*Zt,S=Math.sin(M)*Math.sin(m)+Math.cos(M)*Math.cos(m)*Math.cos(v*Zt),w=Math.acos(Math.min(1,Math.max(-1,S))),x=90-w*Ro,b=Math.cos(M)*Math.sin(w),R;if(Math.abs(b)<1e-9)R=180;else{let E=Math.acos(Math.min(1,Math.max(-1,(Math.sin(M)*Math.cos(w)-Math.sin(m))/b)));R=v>0?(E*Ro+180)%360:(540-E*Ro)%360}return{azimuth:R,elevation:x+K2(x),trueElevation:x,declination:m*Ro,eqTime:p}}function Kf(i,e){let t=i*Zt,n=e*Zt;return[Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)]}function Kh(i,e,t,n=0,s=0,r=0){return new Date(Date.UTC(i,e-1,t,n-ti.tzHours,s,r))}function di(i){let e=new Date(i.getTime()+ti.tzHours*36e5);return{year:e.getUTCFullYear(),month:e.getUTCMonth()+1,day:e.getUTCDate(),hour:e.getUTCHours(),minute:e.getUTCMinutes(),second:e.getUTCSeconds()}}var j2=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/,J2=/^(\d{4})-(\d{1,2})-(\d{1,2})$/;function Q2(i,e,t){if(e<1||e>12||t<1||t>31)return!1;let n=di(Kh(i,e,t,12));return n.year===i&&n.month===e&&n.day===t}function $2(i,e=null,t=new Date){if(i==null||i==="")return null;let n=e,s=String(i).trim(),r=s.split(/[T ]/);if(r.length===2)[n,s]=r;else if(r.length!==1)return null;let o=j2.exec(s);if(!o)return null;let a=Number(o[1]),l=Number(o[2]),c=o[3]?Number(o[3]):0;if(a>23||l>59||c>59)return null;let u,h,f;if(n){let d=J2.exec(String(n).trim());if(!d||([u,h,f]=[Number(d[1]),Number(d[2]),Number(d[3])],!Q2(u,h,f)))return null}else({year:u,month:h,day:f}=di(t));return Kh(u,h,f,a,l,c)}function Zl(i,e){if(i==null)return null;let t=String(i).trim().toLowerCase();return e.includes(t)?t:null}function jh(i){if(i==null||i==="")return null;let e=Number(i);return Number.isFinite(e)?e:null}function ey(i=""){let e=new URLSearchParams;for(let t of String(i).replace(/^#/,"").split("--")){let n=t.indexOf("-");if(n<=0)continue;let s=t.slice(0,n).toLowerCase(),r=t.slice(n+1);s==="t"&&/^\d{3,4}$/.test(r)&&(r=`${r.slice(0,-2)}:${r.slice(-2)}`),s==="date"&&/^\d{8}$/.test(r)&&(r=`${r.slice(0,4)}-${r.slice(4,6)}-${r.slice(6)}`),e.set(s,r)}return e.toString()}function jf(i="",e=""){let t=new URLSearchParams(ey(e));for(let[n,s]of new URLSearchParams(i))t.set(n,s);return t.toString()}var ty=[["q",["low","mid","high"]],["lights",["on","off"]],["door",["open","closed"]],["blinds",["open","half","closed"]],["ao",["0","1"]],["gi",["0","1"]],["post",["0","1"]],["hud",["0","1"]]];function Jf(i="",e=new Date){let t=new URLSearchParams(i),n=t.get("capture")==="1",s=t.get("t")??t.get("time"),r=$2(s,t.get("date"),e),o=jh(t.get("speed"));(o==null||o<0)&&(o=1),n&&(o=0);let a=jh(t.get("dpr"));a!=null&&(a=Math.min(3,Math.max(.25,a)));let l=[];s!=null&&r==null&&l.push(`t=${s} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD574\uC11C \uC9C0\uAE08 \uC2DC\uAC01\uC744 \uC368\uC694.`);for(let[h,f]of ty){let d=t.get(h);d!=null&&!f.includes(d)&&l.push(`${h}=${d} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(${f.join(", ")} \uAC00\uC6B4\uB370 \uD558\uB098).`)}t.get("speed")!=null&&jh(t.get("speed"))==null&&l.push(`speed=${t.get("speed")} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(0 \uC774\uC0C1\uC758 \uC22B\uC790).`);let c=t.get("clouds"),u=c!=null&&c.trim()!==""&&Number.isFinite(Number(c))&&Number(c)>=0&&Number(c)<=100?Number(c):null;return c!=null&&u==null&&l.push(`clouds=${c} \uAC12\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694(0~100). \uC2E4\uC81C \uB0A0\uC528\uB97C \uC368\uC694.`),{time:r,speed:o,cam:t.get("cam")||null,capture:n,hud:n?!1:t.get("hud")!=="0",debug:t.get("debug")==="1",quality:Zl(t.get("q"),["low","mid","high"]),dpr:a,lights:Zl(t.get("lights"),["on","off"]),door:Zl(t.get("door"),["open","closed"]),blinds:Zl(t.get("blinds"),["open","half","closed"]),gi:t.get("gi")!=="0",post:t.get("post")!=="0",ao:t.get("ao")==="0"?!1:t.get("ao")==="1"?!0:null,clouds:u,warnings:l}}var Co={};ln(Co,{BLIND:()=>cy,BOOKS:()=>yy,BOOK_HOLD:()=>_y,CAPTURE_SPOTS:()=>Sy,CAPTURE_TIMES:()=>by,CEILING_H:()=>ny,CHARACTER:()=>py,DOORS:()=>hy,DOOR_SPEC:()=>dy,ENTRANCE_DOOR_SPEC:()=>uy,FURNITURE:()=>fy,LIGHTS:()=>gy,MIRROR:()=>my,OUTLETS:()=>vy,OUTSIDE:()=>wy,PLAYER:()=>My,ROOMS:()=>Jh,SWITCHES:()=>xy,T_EXT:()=>sy,T_PART:()=>iy,T_SLAB:()=>ry,WALLS:()=>oy,WINDOWS:()=>ly,WINDOW_OPEN_SEC:()=>ay});var ny=2.4,iy=.14,sy=.22,ry=.2;var Jh={desk:{id:"desk",name:"\uCC45\uC0C1 \uBC29",x0:0,x1:3.9,z0:0,z1:3.8},bed:{id:"bed",name:"\uCE68\uB300 \uBC29",x0:-2.94,x1:-.14,z0:0,z1:4.8}},vt=Jh.desk,Ct=Jh.bed,oy=[{id:"north",note:"\uBD81\uCABD \uBCBD. \uB450 \uBC29\uC5D0 \uAC78\uCCD0 \uC788\uACE0 \uCC45\uC0C1 \uBC29 \uCABD\uC5D0 \uB098\uAC00\uB294 \uBB38\uC774 \uC788\uC5B4\uC694.",along:"x",x0:Ct.x0-.22,x1:vt.x1+.22,z0:-.22,z1:0,faces:[{side:"z1",room:"desk",a0:vt.x0,a1:vt.x1},{side:"z1",room:"bed",a0:Ct.x0,a1:Ct.x1}],exterior:!0},{id:"desk-east",note:"\uCC45\uC0C1 \uBC29 \uB3D9\uCABD \uBCBD. \uCC45\uC0C1\uC774 \uBD99\uC5B4 \uC788\uC5B4\uC694.",along:"z",x0:vt.x1,x1:vt.x1+.22,z0:0,z1:vt.z1+.22,faces:[{side:"x0",room:"desk",a0:vt.z0,a1:vt.z1}],exterior:!0},{id:"desk-south",note:"\uCC45\uC0C1 \uBC29 \uB0A8\uCABD \uBCBD. \uB0A8\uD5A5 \uCC3D\uC774 \uC788\uC5B4\uC694.",along:"x",x0:0,x1:vt.x1,z0:vt.z1,z1:vt.z1+.22,faces:[{side:"z0",room:"desk",a0:vt.x0,a1:vt.x1}],exterior:!0},{id:"partition",note:"\uB450 \uBC29 \uC0AC\uC774 \uBCBD. \uB0A8\uCABD \uB05D\uC5D0 \uC0AC\uC774 \uBB38\uC774 \uC788\uC5B4\uC694.",along:"z",x0:-.14,x1:0,z0:0,z1:vt.z1,faces:[{side:"x1",room:"desk",a0:vt.z0,a1:vt.z1},{side:"x0",room:"bed",a0:0,a1:vt.z1}],exterior:!1},{id:"bed-east-outer",note:"\uCE68\uB300 \uBC29\uC774 \uB0A8\uCABD\uC73C\uB85C 1 m \uB354 \uB098\uC628 \uBD80\uBD84\uC758 \uB3D9\uCABD \uBCBD. \uC624\uD6C4\uC5D0 \uCC45\uC0C1 \uBC29 \uCC3D\uC5D0 \uADF8\uB298\uC744 \uB4DC\uB9AC\uC6CC\uC694.",along:"z",x0:-.14,x1:-.14+.22,z0:vt.z1,z1:Ct.z1+.22,faces:[{side:"x0",room:"bed",a0:vt.z1,a1:Ct.z1}],exterior:!0},{id:"bed-south",note:"\uCE68\uB300 \uBC29 \uB0A8\uCABD \uBCBD.",along:"x",x0:Ct.x0-.22,x1:-.14,z0:Ct.z1,z1:Ct.z1+.22,faces:[{side:"z0",room:"bed",a0:Ct.x0,a1:Ct.x1}],exterior:!0},{id:"bed-west",note:"\uCE68\uB300 \uBC29 \uC11C\uCABD \uBCBD. \uC11C\uD5A5 \uCC3D\uC774 \uC788\uC5B4\uC694.",along:"z",x0:Ct.x0-.22,x1:Ct.x0,z0:0,z1:Ct.z1,faces:[{side:"x1",room:"bed",a0:Ct.z0,a1:Ct.z1}],exterior:!0}],ay=.9,ly=[{id:"south",name:"\uCC45\uC0C1 \uBC29 \uB0A8\uCABD \uCC3D",wall:"desk-south",room:"desk",a0:.35,a1:1.85,sill:1,head:2.2,facing:[0,0,1],blind:{type:"horizontal",raised:.5,tiltDeg:0}},{id:"west",name:"\uCE68\uB300 \uBC29 \uC11C\uCABD \uCC3D",wall:"bed-west",room:"bed",a0:.7,a1:2.2,sill:1,head:2.2,facing:[-1,0,0],blind:{type:"horizontal",raised:.5,tiltDeg:0}}],cy={stops:[0,.5,1],seconds:1.8,closedTiltDeg:80},hy=[{id:"exit",name:"\uD604\uAD00\uBB38",kind:"entrance",wall:"north",room:"desk",a0:.56,a1:1.46,head:2.1,hingeAt:"a0",swing:[0,0,1],openDeg:90,open:!1,locked:!0},{id:"between",name:"\uC0AC\uC774 \uBB38",kind:"room",wall:"partition",room:"bed",a0:2.86,a1:3.76,head:2.1,hingeAt:"a1",swing:[-1,0,0],openDeg:88,open:!0,locked:!1}],uy={jamb:.045,leafThickness:.045,threshold:.02,handleHeight:1,lockHeight:1.12,peepholeHeight:1.5,latchHeight:1.35,hingeHeights:[.2,1,1.85],hingeRadius:.009},dy={jamb:.04,leafThickness:.036,floorGap:.008,handleHeight:1,hingeHeights:[.2,1,1.85],hingeRadius:.007,casing:.05,casingThickness:.012},fy={desk:{name:"\uCC45\uC0C1",room:"desk",x0:vt.x1-1.9,x1:vt.x1,z0:vt.z1-.86-.6,z1:vt.z1-.86,h:.73},chair:{name:"\uBC14\uD034 \uB2EC\uB9B0 \uCC45\uC0C1 \uC758\uC790",room:"desk",x:vt.x1-.68,z:vt.z1-.47,yawDeg:12,radius:.3,seatH:.46,seatedEye:.78,standOff:.62,rollSpeed:.6},wardrobe:{name:"\uC637\uC7A5",room:"bed",x0:Ct.x1-.55,x1:Ct.x1,z0:1.55,z1:2.55,h:2.05},bookshelf:{name:"\uCC45\uC7A5",room:"bed",x0:Ct.x1-.55,x1:Ct.x1,z0:0,z1:1.55,h:1.9,books:[{row:3,col:1,ids:["hightop-physics","hightop-chemistry","hightop-biology","xistory-algebra","xistory-calculus1"]}]},laptop:{name:"\uB178\uD2B8\uBD81",room:"desk",x:vt.x1-.8,z:vt.z1-.86-.27,w:.31,d:.22,openDeg:108},bed:{name:"\uCE68\uB300",room:"bed",x0:Ct.x0,x1:Ct.x0+2,z0:0,z1:1,h:.5,head:"west",headAt:.32,lyingEye:.68,standOff:.35}},py={layer:3,headLayer:4,stride:{walk:1.3,run:2},self:{model:"mannequin",height:1.73,build:{shoulders:1,chest:1,waist:1,hips:1,limbs:1},skin:"#c3c4c6",ears:!0}},my={id:"mirror",name:"\uC804\uC2E0 \uAC70\uC6B8",room:"bed",wall:"bed-west",a0:3.06,a1:3.56,bottom:.35,top:1.85,facing:[1,0,0],frame:.02,depth:.025},gy=[{id:"desk-ceiling",name:"\uCC45\uC0C1 \uBC29 \uCC9C\uC7A5 \uB4F1",kind:"ceiling",room:"desk",x:(vt.x0+vt.x1)/2,z:(vt.z0+vt.z1)/2,size:.5,colorTempK:5700,lumens:3600},{id:"bed-ceiling",name:"\uCE68\uB300 \uBC29 \uCC9C\uC7A5 \uB4F1",kind:"ceiling",room:"bed",x:(Ct.x0+Ct.x1)/2,z:(Ct.z0+Ct.z1)/2,size:.5,colorTempK:5700,lumens:3600},{id:"desk-lamp",name:"\uCC45\uC0C1 \uC2A4\uD0E0\uB4DC",kind:"lamp",room:"desk",x:vt.x1-.22,z:vt.z1-.86-.42,colorTempK:3e3,lumens:450}],xy=[{id:"sw-desk",light:"desk-ceiling",room:"desk",x:1.66,y:1.2,z:0,face:[0,0,1]},{id:"sw-bed",light:"bed-ceiling",room:"bed",x:Ct.x1,y:1.2,z:2.705,face:[-1,0,0]}],vy=[{id:"out-desk",room:"desk",x:vt.x1,y:.3,z:3.35,face:[-1,0,0]},{id:"out-bed",room:"bed",x:Ct.x0+1.2,y:.3,z:Ct.z1,face:[0,0,-1]}],yy={"hightop-physics":{series:"hightop",subject:"\uBB3C\uB9AC\uD559",w:.215,h:.278,d:.021,pages:240},"hightop-chemistry":{series:"hightop",subject:"\uD654\uD559",w:.215,h:.278,d:.021,pages:240},"hightop-biology":{series:"hightop",subject:"\uC0DD\uBA85\uACFC\uD559",w:.215,h:.278,d:.021,pages:240},"xistory-algebra":{series:"xistory",subject:"\uB300\uC218",grade:"\uACE02",w:.21,h:.285,d:.03,pages:320},"xistory-calculus1":{series:"xistory",subject:"\uBBF8\uC801\uBD84\u2160",grade:"\uACE02",w:.21,h:.285,d:.03,pages:320}},_y={closed:{x:.08,y:-.2,z:-.46,tilt:-.5},open:{x:0,y:-.11,z:-.56,tilt:-.42},write:{x:0,y:-.07,z:-.48,tilt:-.26},scale:.3,board:.0025,takeSec:.6,openSec:.45,turnSec:.45,poseSec:.3,placeSec:.55},My={eyeHeight:1.6,radius:.22,walkSpeed:1.15,runSpeed:2.2,crouchSpeed:.6,reach:.7,start:{x:1.01,z:.55,yawDeg:180,pitchDeg:-4}},Sy=[{id:"entry",name:"\uB098\uAC00\uB294 \uBB38 \uC55E\uC5D0\uC11C \uBCF8 \uCC45\uC0C1 \uBC29",pos:[.75,1.6,.3],look:[2.6,1,3.3],fov:68},{id:"window",name:"\uB0A8\uCABD \uCC3D \uC815\uBA74",pos:[1.25,1.6,1.25],look:[1.1,1.45,3.8],fov:62},{id:"view-south",name:"\uB0A8\uCABD \uCC3D\uBC16",pos:[1.1,1.6,3.3],look:[1.1,1.52,9],fov:62},{id:"view-west",name:"\uC11C\uCABD \uCC3D\uBC16",pos:[-2.4,1.6,1.45],look:[-9,1.52,1.45],fov:62},{id:"desk",name:"\uCC45\uC0C1 \uC55E",pos:[1.45,1.6,1.55],look:[3.3,.75,2.75],fov:62},{id:"door",name:"\uCC45\uC0C1 \uBC29\uC5D0\uC11C \uC0AC\uC774 \uBB38 \uB108\uBA38",pos:[2.3,1.6,2.5],look:[-1.6,1.1,3.35],fov:62},{id:"bed",name:"\uCE68\uB300 \uCABD",pos:[-1.8,1.6,4.4],look:[-2.1,.7,.6],fov:68},{id:"mirror-self",name:"\uAC70\uC6B8 \uC55E(\uAC70\uC6B8\uC5D0 \uBE44\uCE5C \uB098)",pos:[-1.45,1.6,3.31],look:[-2.94,1.2,3.31],fov:62},{id:"look-down",name:"\uCC45\uC0C1 \uBC29\uC5D0\uC11C \uB0B4\uB824\uB2E4\uBCF8 \uB0B4 \uBAB8",pos:[1.4,1.6,2.4],look:[1.4,0,1.75],fov:68},{id:"shore",name:"\uB0A8\uCABD \uCC3D\uC5D0\uC11C \uB0B4\uB824\uB2E4\uBCF8 \uAC15\uAC00",pos:[1.1,1.6,3.35],look:[1.1,-3.2,14],fov:62},{id:"exit",name:"\uD604\uAD00\uBB38",pos:[1.35,1.6,2.7],look:[.95,1.1,0],fov:62},{id:"mirror",name:"\uAC70\uC6B8 \uC55E",pos:[-1.05,1.6,3.45],look:[-2.94,1.15,3.31],fov:62},{id:"shelves",name:"\uC637\uC7A5\uACFC \uCC45\uC7A5",pos:[-2.55,1.6,3.3],look:[-.4,1,1.35],fov:68}],by=[{id:"morning",name:"\uC544\uCE68",time:"2026-12-02T09:00"},{id:"noon",name:"\uD55C\uB0AE",time:"2026-12-02T12:20"},{id:"dusk",name:"\uD574 \uC9C8 \uB158",time:"2026-12-02T16:45"},{id:"night",name:"\uBC24",time:"2026-12-02T21:00"}],wy={floorAboveGround:5.6,radius:45e3,rings:150,segments:360,flowSpeed:{han:.8,stream:.45},hazeDistance:22e3,waterLevel:2.5,waterRisePerKmEast:.5,hillAmplitude:45,riverInFront:{window:"south",gap:10},mountains:[["\uAD00\uC545\uC0B0",37.4445,126.964,632,2600],["\uC0BC\uC131\uC0B0",37.4385,126.93,481,1800],["\uAD00\uC545 \uB2A5\uC120",37.453,126.945,380,1500],["\uD638\uC554\uC0B0",37.443,126.92,393,900],["\uAD6D\uC0AC\uBD09",37.4945,126.9405,184,700],["\uC11C\uB2EC\uC0B0",37.502,126.9615,179,700],["\uB178\uB7C9\uC9C4 \uC5B8\uB355",37.511,126.945,80,600],["\uBD09\uCC9C \uC5B8\uB355",37.48,126.96,170,900],["\uC6B0\uBA74\uC0B0",37.471,127.007,293,1500],["\uCCAD\uACC4\uC0B0",37.422,127.056,618,2500],["\uB0A8\uC0B0",37.5512,126.9882,262,1e3],["\uC778\uC655\uC0B0",37.5847,126.9573,338,900],["\uBD81\uC545\uC0B0",37.594,126.975,342,900],["\uC548\uC0B0",37.5786,126.9437,296,900],["\uBD81\uD55C\uC0B0",37.6588,126.9779,836,3500],["\uB3C4\uBD09\uC0B0",37.6988,127.0151,740,2500],["\uC218\uB77D\uC0B0",37.6976,127.0817,638,2e3],["\uBD88\uC554\uC0B0",37.6644,127.0915,508,1500],["\uC6A9\uB9C8\uC0B0",37.5735,127.088,348,1200],["\uC544\uCC28\uC0B0",37.552,127.101,287,900],["\uACC4\uC591\uC0B0",37.5553,126.7075,395,1800],["\uC218\uB9AC\uC0B0",37.356,126.905,489,2200],["\uC18C\uB798\uC0B0",37.447,126.8,299,1200],["\uC131\uC8FC\uC0B0",37.47,126.78,217,1e3],["\uAD11\uAD50\uC0B0",37.346,127.023,582,3e3],["\uBAA8\uB77D\uC0B0",37.395,126.958,385,1e3],["\uB0A8\uD55C\uC0B0\uC131",37.479,127.185,497,2500],["\uAC80\uB2E8\uC0B0",37.515,127.238,657,2e3],["\uC608\uBD09\uC0B0",37.546,127.288,683,2200],["\uAC1C\uD654\uC0B0",37.58,126.807,128,600],["\uBD09\uC81C\uC0B0",37.548,126.845,104,600],["\uC9C0\uC591\uC0B0",37.495,126.835,125,600],["\uC640\uC6B0\uC0B0",37.5536,126.9282,100,500],["\uB178\uACE0\uC0B0",37.556,126.937,106,400],["\uB355\uC591\uC0B0",37.601,126.824,125,500],["\uC6D0\uC801\uC0B0",37.518,126.73,200,1500],["\uBB38\uD559\uC0B0",37.441,126.69,217,1e3],["\uAD6C\uB8E1\uC0B0",37.473,127.065,306,1300],["\uB300\uBAA8\uC0B0",37.476,127.08,293,1200],["\uBD09\uC0B0",37.615,126.905,209,900],["\uB9E4\uBD09\uC0B0",37.548,127.016,175,600],["\uC591\uB9D0\uC0B0",37.5318,126.914,35,260,!0],["\uC120\uC720\uBD09",37.543,126.899,45,220,!0],["\uBC24\uC12C \uBC14\uC704",37.538,126.9265,20,150,!0]],graniteMountains:["\uAD00\uC545\uC0B0","\uC0BC\uC131\uC0B0","\uAD00\uC545 \uB2A5\uC120","\uD638\uC554\uC0B0","\uBD81\uD55C\uC0B0","\uB3C4\uBD09\uC0B0","\uC218\uB77D\uC0B0","\uBD88\uC554\uC0B0","\uC778\uC655\uC0B0","\uBD81\uC545\uC0B0"],islands:[["\uC5EC\uC758\uB3C4",37.5262,126.9255,1900,650,30,5],["\uB178\uB4E4\uC12C",37.5175,126.9586,194,194,0,3],["\uBC24\uC12C \uB3D9\uCABD",37.5378,126.9315,213,213,0,3],["\uBC24\uC12C \uC11C\uCABD",37.5401,126.9256,196,196,0,3],["\uC120\uC720\uB3C4",37.5435,126.9,193,193,0,4],["\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 1",37.5815,126.849,94,94,0,2.5],["\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 2",37.6102,126.7892,181,181,0,2.5],["\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 3",37.6269,126.7723,207,207,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 4",37.5507,127.2309,122,122,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 5",37.5583,127.2215,80,80,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 6",37.5625,127.2184,93,93,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 7",37.5644,127.2198,162,162,0,2.5],["\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 8",37.568,127.2161,93,93,0,2.5]],islandOutlines:{\uC5EC\uC758\uB3C4:[[37.53413,126.91036],[37.53473,126.91043],[37.53518,126.91067],[37.53546,126.91097],[37.53576,126.91157],[37.53586,126.91282],[37.53564,126.91496],[37.53512,126.91794],[37.5341,126.9223],[37.53275,126.92727],[37.53248,126.92789],[37.53218,126.92824],[37.53209,126.92898],[37.53196,126.92934],[37.53104,126.93057],[37.52958,126.93299],[37.52811,126.93501],[37.52573,126.93777],[37.52408,126.94003],[37.52174,126.94288],[37.52082,126.94387],[37.51997,126.94456],[37.51933,126.94473],[37.51866,126.9445],[37.51793,126.94358],[37.51738,126.94223],[37.51675,126.93904],[37.5156,126.93412],[37.51533,126.9322],[37.51538,126.92922],[37.51578,126.92624],[37.51636,126.92412],[37.51739,126.92158],[37.51845,126.91945],[37.51945,126.9179],[37.5201,126.91711],[37.52072,126.91661],[37.52304,126.91525],[37.52532,126.91339],[37.52777,126.91204],[37.53051,126.91103],[37.53171,126.9107]],\uB178\uB4E4\uC12C:[[37.5173,126.9616],[37.5167,126.9625],[37.5162,126.9624],[37.5161,126.9621],[37.5161,126.9605],[37.5166,126.9584],[37.5179,126.9553],[37.5182,126.9549],[37.5187,126.9549],[37.519,126.9551],[37.5192,126.9557],[37.5189,126.9574],[37.5182,126.9595]],"\uBC24\uC12C \uB3D9\uCABD":[[37.5357,126.934],[37.5362,126.932],[37.5366,126.9312],[37.5373,126.929],[37.5381,126.9284],[37.5382,126.9281],[37.5388,126.928],[37.5386,126.9289],[37.5389,126.9294],[37.5387,126.9295],[37.5383,126.9288],[37.5381,126.9293],[37.538,126.9299],[37.538,126.9301],[37.5388,126.9303],[37.539,126.9294],[37.5389,126.9283],[37.539,126.928],[37.5393,126.9282],[37.54,126.9291],[37.54,126.9294],[37.5392,126.9315],[37.5387,126.9324],[37.5385,126.9334],[37.5381,126.9335],[37.5372,126.9345],[37.5363,126.9348]],"\uBC24\uC12C \uC11C\uCABD":[[37.5406,126.9221],[37.5413,126.924],[37.5412,126.9259],[37.5414,126.927],[37.5408,126.9282],[37.54,126.9288],[37.5393,126.9279],[37.5385,126.9278],[37.5386,126.927],[37.5402,126.9217]],\uC120\uC720\uB3C4:[[37.5449,126.8959],[37.5453,126.8961],[37.5454,126.8966],[37.5446,126.8996],[37.5441,126.9007],[37.5442,126.9009],[37.544,126.9014],[37.5438,126.9013],[37.5435,126.9023],[37.5424,126.9034],[37.5417,126.9033],[37.5415,126.9026],[37.542,126.9009],[37.5442,126.8968]],"\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 1":[[37.5806,126.8499],[37.5822,126.847],[37.5826,126.847],[37.5827,126.8473],[37.5823,126.8482],[37.5808,126.8509],[37.5806,126.8509],[37.5804,126.8507]],"\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 2":[[37.6094,126.7878],[37.6111,126.7867],[37.6116,126.7868],[37.6118,126.7873],[37.6117,126.7882],[37.611,126.7903],[37.6105,126.7912],[37.61,126.7915],[37.6092,126.7915],[37.6088,126.7911],[37.6086,126.7903],[37.6089,126.7884]],"\uD55C\uAC15 \uD558\uB958 \uBAA8\uB798\uC12C 3":[[37.6282,126.7698],[37.6264,126.7772],[37.6262,126.7779],[37.6258,126.7781],[37.6254,126.777],[37.6255,126.7749],[37.6266,126.7707],[37.6275,126.7691],[37.6277,126.7668],[37.628,126.7662],[37.6282,126.766],[37.6285,126.7663],[37.6286,126.7672]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 4":[[37.5508,127.2323],[37.5501,127.2327],[37.5504,127.2319],[37.5499,127.2319],[37.5499,127.2312],[37.5493,127.2312],[37.5492,127.2308],[37.5501,127.23],[37.5515,127.2296],[37.552,127.2296],[37.5517,127.2312]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 5":[[37.5579,127.2211],[37.5598,127.2207],[37.5579,127.2223],[37.557,127.2221],[37.5571,127.2218]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 6":[[37.5616,127.2187],[37.5624,127.2173],[37.5627,127.2174],[37.5634,127.217],[37.5634,127.2178],[37.5625,127.2195],[37.5622,127.2197],[37.5619,127.2197],[37.5617,127.2193],[37.5619,127.2189]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 7":[[37.5649,127.2223],[37.5644,127.2223],[37.5638,127.2218],[37.5632,127.2219],[37.5636,127.2215],[37.5642,127.2215],[37.5643,127.2213],[37.5643,127.221],[37.5637,127.2213],[37.5637,127.221],[37.5654,127.2204],[37.5653,127.22],[37.563,127.2205],[37.5623,127.2209],[37.5619,127.2208],[37.5627,127.2201],[37.5643,127.2178],[37.565,127.2175],[37.5653,127.217],[37.5656,127.2173],[37.5654,127.2193],[37.5656,127.22],[37.5656,127.2213]],"\uBBF8\uC0AC\uB9AC \uC55E \uBAA8\uB798\uC12C 8":[[37.568,127.2176],[37.5677,127.2176],[37.5678,127.2172],[37.5673,127.2165],[37.5671,127.2156],[37.5683,127.2149],[37.5688,127.2149],[37.569,127.2152],[37.5687,127.2156],[37.5686,127.2163]]},pier:{at:[37.5322,126.92942],landward:4,length:22,width:2.2,deck:1.1,postEvery:3,postR:.11,boat:{length:8.5,beam:1.9,depth:.62,draft:.05},boatSide:1},roads:{width:4,paths:[["\uB458\uB808 \uAE38",!0,[[37.53386,126.91104],[37.53441,126.91103],[37.53484,126.91113],[37.53501,126.91123],[37.53513,126.91139],[37.53524,126.91161],[37.53531,126.91192],[37.53533,126.91279],[37.53507,126.91521],[37.53494,126.91607],[37.53455,126.91799],[37.53364,126.92188],[37.53262,126.92577],[37.53229,126.92679],[37.5322,126.92731],[37.53209,126.92749],[37.53176,126.92787],[37.53167,126.92811],[37.5317,126.92862],[37.53167,126.9288],[37.53062,126.93012],[37.53,126.93123],[37.52917,126.93256],[37.52759,126.93472],[37.52627,126.93629],[37.52534,126.93728],[37.52376,126.93948],[37.52152,126.94222],[37.52058,126.94327],[37.51974,126.94397],[37.51945,126.94413],[37.51921,126.94414],[37.51902,126.94405],[37.51868,126.94369],[37.5183,126.94309],[37.518,126.94239],[37.51788,126.94199],[37.51761,126.94078],[37.51728,126.93886],[37.51694,126.9376],[37.51664,126.93606],[37.51612,126.93396],[37.51591,126.93265],[37.51585,126.9319],[37.51587,126.93013],[37.51593,126.92916],[37.51607,126.92778],[37.51635,126.92617],[37.5166,126.92519],[37.51685,126.92438],[37.51738,126.92302],[37.51786,126.92191],[37.51871,126.92014],[37.51991,126.91825],[37.52044,126.91763],[37.52068,126.91739],[37.52096,126.91721],[37.52213,126.91662],[37.52339,126.91579],[37.52399,126.91532],[37.52506,126.91437],[37.52557,126.91398],[37.52705,126.91314],[37.52805,126.91263],[37.53083,126.91162],[37.53161,126.9114]]],["\uBD81\uC11C\uCABD \uAE38",!1,[[37.53501,126.91123],[37.53489,126.9115],[37.53404,126.91258],[37.53344,126.91358],[37.53323,126.91386],[37.5327,126.91475],[37.53167,126.91632],[37.53094,126.91764],[37.5305,126.91858],[37.53015,126.9192],[37.52923,126.92068],[37.52819,126.92309],[37.52742,126.9247]]],["\uC120\uCC29\uC7A5 \uC6D0 \uC774\uC74C \uAE38",!1,[[37.53126,126.9267],[37.53144,126.9268],[37.53145,126.92724],[37.53128,126.92736]]],["\uBD81\uCABD \uAE38",!1,[[37.53129,126.92666],[37.53063,126.92627],[37.52966,126.92584],[37.52854,126.92562],[37.52803,126.92568]]],["\uB3D9\uCABD \uAE38",!1,[[37.5267,126.92722],[37.52664,126.92763],[37.52642,126.92856],[37.52597,126.93016],[37.52539,126.93269],[37.5249,126.93444],[37.52462,126.93581],[37.52404,126.93802],[37.52392,126.93882],[37.52406,126.93909]]],["\uB0A8\uB3D9\uCABD \uAE38",!1,[[37.52608,126.92689],[37.52508,126.92825],[37.52482,126.92848],[37.52448,126.9289],[37.52368,126.92971],[37.52324,126.93023],[37.52261,126.93087],[37.52157,126.93171],[37.52091,126.93233],[37.52056,126.93278],[37.51957,126.93388],[37.51848,126.93485],[37.51674,126.93669]]],["\uB0A8\uC11C\uCABD \uAE38",!1,[[37.52598,126.92509],[37.52563,126.9248],[37.52542,126.92453],[37.52346,126.92156],[37.52242,126.92013],[37.52071,126.91808],[37.52044,126.91763]]]],circles:[["\uAC00\uC6B4\uB370 \uC6D0",37.52688,126.9259,117.4],["\uC120\uCC29\uC7A5 \uC6D0",37.53176,126.92699,57.7]]},rivers:[{name:"\uD55C\uAC15",han:!0,points:[[37.7917,126.5216,1370],[37.7907,126.5266,1370],[37.7894,126.5308,1370],[37.7816,126.5487,1370],[37.7795,126.5523,1370],[37.7722,126.5624,1370],[37.7681,126.5669,1370],[37.7641,126.5716,1950],[37.7626,126.5744,2020],[37.7618,126.5777,2020],[37.762,126.5812,1920],[37.7628,126.5857,1640],[37.7636,126.5889,1620],[37.7644,126.5945,1640],[37.7643,126.5968,1780],[37.7642,126.6016,2520],[37.7647,126.6038,2520],[37.7669,126.6077,2570],[37.7696,126.6109,2590],[37.7755,126.616,2630],[37.7808,126.6219,2530],[37.7818,126.6237,2500],[37.7825,126.6258,2470],[37.7829,126.6339,1940],[37.7836,126.6428,1860],[37.7831,126.6461,1810],[37.7817,126.6517,1710],[37.7804,126.6548,1670],[37.7789,126.6578,1670],[37.7758,126.662,1760],[37.7728,126.6649,1760],[37.7679,126.668,1760],[37.763,126.6733,1920],[37.7586,126.6755,1910],[37.752,126.6761,1650],[37.7449,126.6774,1550],[37.7386,126.678,1530],[37.7323,126.6793,1570],[37.7276,126.6793,1540],[37.723,126.6781,1520],[37.7122,126.6724,1180],[37.7037,126.6689,990],[37.7002,126.6681,960],[37.6948,126.6676,840],[37.6921,126.6669,840],[37.6885,126.6663,1280],[37.6859,126.6668,1370],[37.6834,126.668,1370],[37.6796,126.6709,1340],[37.6761,126.6744,1280],[37.668,126.685,1160],[37.6651,126.6908,1060],[37.6597,126.7039,1120],[37.656,126.7089,1460],[37.6513,126.7158,1380],[37.6426,126.7314,1060],[37.6388,126.7391,1030],[37.6337,126.7472,1100],[37.6275,126.7596,1100],[37.6257,126.7648,1090],[37.6233,126.7735,1060],[37.6221,126.7765,1130],[37.6128,126.7919,1240],[37.6113,126.7948,1230],[37.6095,126.7987,910],[37.6058,126.8037,800],[37.5966,126.8129,730],[37.5928,126.8179,850],[37.5865,126.8303,1030],[37.579,126.8458,960],[37.5744,126.8529,880],[37.5665,126.8667,900],[37.5618,126.8736,890],[37.5542,126.8877,950],[37.5403,126.9087,840],[37.5391,126.9141,860],[37.5387,126.9245,1140],[37.5361,126.9331,1150],[37.5345,126.9359,1150],[37.5281,126.9443,1170],[37.526,126.9463,1170],[37.522,126.9492,950],[37.5201,126.9515,780],[37.5166,126.9605,780],[37.5121,126.9704,910],[37.5109,126.9748,920],[37.5105,126.9794,920],[37.5107,126.9853,910],[37.5119,126.9897,870],[37.5187,127.0019,730],[37.524,127.0081,710],[37.529,127.0148,660],[37.5356,127.0207,800],[37.5371,127.0233,800],[37.5378,127.0264,770],[37.5378,127.0297,710],[37.5373,127.033,670],[37.5318,127.0522,650],[37.5307,127.0553,650],[37.5257,127.0648,800],[37.5241,127.0699,850],[37.523,127.0766,870],[37.5226,127.0812,880],[37.5229,127.0869,890],[37.5238,127.0902,890],[37.5264,127.095,950],[37.5302,127.0999,1e3],[37.5411,127.11,680],[37.5456,127.1133,680],[37.5567,127.118,730],[37.5592,127.1195,740],[37.5623,127.1221,740],[37.5661,127.127,700],[37.5692,127.1327,690],[37.5706,127.1369,700],[37.5712,127.1403,760],[37.5715,127.1472,770],[37.5725,127.1504,740],[37.5738,127.1535,650],[37.5803,127.1659,600],[37.5832,127.1742,570],[37.5856,127.1791,610],[37.5871,127.1822,840],[37.5878,127.1844,850],[37.5881,127.1867,850],[37.588,127.1914,840],[37.5871,127.1961,820],[37.5853,127.2002,750],[37.5829,127.2036,700],[37.5759,127.2109,700],[37.5725,127.2147,980],[37.5675,127.2196,1040],[37.5588,127.2268,1040],[37.5501,127.2329,750],[37.5479,127.2349,620],[37.546,127.2374,490],[37.544,127.2412,410],[37.5406,127.2504,330],[37.5324,127.2654,250],[37.5274,127.2774,340],[37.525,127.2821,430],[37.5237,127.2835,430],[37.5221,127.2846,430],[37.5137,127.2884,430],[37.5122,127.2896,430],[37.511,127.2911,430],[37.5103,127.2929,430],[37.51,127.2962,430],[37.5103,127.2995,430],[37.5113,127.3023,430],[37.5125,127.3037,430],[37.514,127.3048,430],[37.5236,127.3099,430]]},{name:"\uC0DB\uAC15",slope:.3,points:[[37.5359,126.9088,150],[37.5315,126.9094,150],[37.5288,126.9103,150],[37.5261,126.9115,150],[37.5235,126.9133,150],[37.5214,126.9148,150],[37.519,126.9167,150],[37.5172,126.9195,150],[37.5159,126.9225,150],[37.5148,126.9259,150],[37.5144,126.9293,150],[37.5144,126.9328,150],[37.5151,126.9365,150],[37.5158,126.9396,150],[37.5165,126.9429,150],[37.5207,126.9476,150]]},{name:"\uC548\uC591\uCC9C",slope:1.2,points:[[37.5588,126.8785,130],[37.5548,126.8768,130],[37.5533,126.877,130],[37.5517,126.8779,130],[37.5477,126.8809,125],[37.5438,126.8852,125],[37.5353,126.8897,125],[37.5337,126.8897,120],[37.5314,126.8888,120],[37.5298,126.8873,120],[37.5284,126.885,120],[37.5271,126.8815,120],[37.5262,126.8805,120],[37.5247,126.8798,120],[37.5179,126.8799,115],[37.5165,126.8796,115],[37.515,126.8789,115],[37.508,126.8732,115],[37.4993,126.87,110],[37.4968,126.8696,110],[37.4891,126.8712,110],[37.4827,126.8731,105],[37.4779,126.8755,105],[37.4733,126.8782,105],[37.4606,126.8892,100],[37.4576,126.8914,100],[37.4522,126.8941,95],[37.4392,126.9,95],[37.4375,126.9003,95],[37.4357,126.9002,95],[37.4344,126.8999,90],[37.4308,126.898,90],[37.4298,126.8977,90],[37.4285,126.8976,90],[37.4243,126.8984,90],[37.4232,126.8983,90],[37.4219,126.8978,90],[37.4196,126.8964,90],[37.4178,126.8951,90],[37.4148,126.8923,85],[37.4116,126.8906,85],[37.4107,126.8906,85],[37.4094,126.8919,85],[37.4077,126.8941,85],[37.404,126.8955,85],[37.4034,126.8968,85],[37.4034,126.8977,85],[37.405,126.9034,80],[37.4075,126.9069,80],[37.4097,126.9146,80],[37.4099,126.9157,80],[37.4098,126.9164,80],[37.4095,126.9173,80],[37.4055,126.9216,75],[37.4042,126.9238,75],[37.3995,126.9296,75],[37.3973,126.9316,75],[37.394,126.939,70],[37.3934,126.9398,70],[37.392,126.9409,70],[37.3912,126.9411,70],[37.3894,126.9413,70],[37.388,126.9408,70],[37.3859,126.9412,70],[37.384,126.9402,70],[37.3818,126.9392,70],[37.3812,126.939,70],[37.3804,126.9393,70],[37.3788,126.9418,65],[37.3778,126.944,65],[37.3766,126.9459,65],[37.3761,126.9464,65],[37.3753,126.9466,65],[37.3737,126.9455,65],[37.3733,126.9455,65],[37.3726,126.9457,65],[37.371,126.947,65],[37.3699,126.947,65],[37.3686,126.9491,65],[37.3662,126.9517,60],[37.3661,126.9521,60],[37.3661,126.955,60],[37.3657,126.9558,60],[37.365,126.9561,60],[37.363,126.9563,60],[37.3605,126.9562,60],[37.3587,126.957,60],[37.3575,126.9586,60],[37.356,126.9612,60],[37.3555,126.9624,60],[37.3553,126.9648,60],[37.3543,126.9661,55],[37.3533,126.9686,55],[37.353,126.9689,55],[37.3509,126.9705,55],[37.3487,126.9708,55],[37.3482,126.9723,55],[37.3466,126.974,55],[37.3459,126.9741,55],[37.3453,126.9745,55],[37.3422,126.9768,55],[37.3412,126.9779,55],[37.3404,126.9782,50],[37.3401,126.9797,50],[37.3395,126.9799,50],[37.3389,126.9809,50],[37.3377,126.981,50],[37.3372,126.9806,50],[37.3359,126.9808,50],[37.3349,126.9801,50],[37.3341,126.9801,50],[37.3335,126.9804,50]]},{name:"\uB3C4\uB9BC\uCC9C",slope:2,points:[[37.5165,126.8796,40],[37.516,126.881,40],[37.5121,126.8896,40],[37.5103,126.8914,40],[37.5088,126.8925,40],[37.5071,126.8935,40],[37.5064,126.8936,40],[37.5029,126.8932,35],[37.5018,126.8929,35],[37.4974,126.8936,35],[37.4885,126.8969,35],[37.4872,126.8981,35],[37.4856,126.9007,35],[37.4852,126.9021,35],[37.485,126.9058,35],[37.4865,126.911,35],[37.4882,126.9144,35],[37.4894,126.9162,35],[37.4897,126.9173,30],[37.4894,126.92,30],[37.4886,126.9216,30],[37.4861,126.9235,30],[37.4816,126.9289,30],[37.4783,126.9324,30],[37.4778,126.9336,30],[37.4772,126.9366,30],[37.4769,126.9371,30],[37.4758,126.937,30],[37.4748,126.9361,30],[37.4743,126.9354,30],[37.4738,126.9337,30],[37.4734,126.9334,30],[37.4725,126.9333,30],[37.4717,126.9338,30],[37.4711,126.9354,30],[37.4706,126.9394,30],[37.4708,126.9424,25],[37.4707,126.9432,25],[37.4703,126.944,25],[37.4678,126.9472,25],[37.4652,126.9482,25],[37.4642,126.9481,25],[37.4616,126.949,25],[37.4611,126.9488,25],[37.4595,126.9474,25],[37.4571,126.9477,25]]},{name:"\uD64D\uC81C\uCC9C",slope:2,points:[[37.5551,126.8853,50],[37.5577,126.8909,50],[37.5592,126.8931,50],[37.5614,126.8978,45],[37.5616,126.8987,45],[37.5627,126.901,45],[37.5667,126.9151,45],[37.5753,126.926,40],[37.5785,126.9323,40],[37.5798,126.9357,35],[37.5807,126.9372,35],[37.5812,126.9376,35],[37.5816,126.9377,35],[37.5843,126.936,35],[37.5859,126.9354,35],[37.5876,126.9358,35],[37.5886,126.9367,35],[37.5907,126.9401,35],[37.5914,126.9414,35],[37.5925,126.9447,35],[37.5933,126.9458,30],[37.5949,126.9472,30],[37.597,126.9464,30],[37.5982,126.947,30],[37.5985,126.9475,30],[37.5984,126.9486,30],[37.5978,126.95,30],[37.5974,126.9504,30],[37.5961,126.9508,30],[37.5958,126.9512,30],[37.5959,126.9521,30],[37.5968,126.9535,30],[37.596,126.9548,30],[37.5959,126.9556,30],[37.5965,126.9562,30],[37.5985,126.9562,30],[37.5989,126.9565,30],[37.6006,126.9583,25],[37.6008,126.9588,25],[37.6009,126.9595,25],[37.6008,126.9603,25],[37.6002,126.962,25],[37.6002,126.9626,25],[37.6006,126.9626,25],[37.6014,126.9617,25],[37.6021,126.9615,25],[37.6032,126.9619,25],[37.6039,126.963,25]]},{name:"\uC911\uB791\uCC9C",slope:1,points:[[37.5375,127.023,130],[37.5415,127.0252,130],[37.5427,127.0265,130],[37.5458,127.0319,125],[37.5509,127.0379,125],[37.5522,127.0406,125],[37.5527,127.043,125],[37.553,127.0456,125],[37.5531,127.0484,125],[37.5527,127.0507,125],[37.5499,127.0607,120],[37.5498,127.0617,120],[37.5502,127.0631,120],[37.5509,127.064,120],[37.5571,127.0693,120],[37.5603,127.0723,115],[37.5707,127.0781,115],[37.5729,127.0784,115],[37.5801,127.0776,110],[37.5815,127.0767,110],[37.5882,127.0712,110],[37.5924,127.0704,110],[37.5958,127.0693,110],[37.5973,127.0696,105],[37.6007,127.0722,105],[37.6023,127.0726,105],[37.608,127.0716,105],[37.6154,127.0715,105],[37.62,127.0711,100],[37.6229,127.0703,100],[37.6244,127.0697,100],[37.6284,127.0652,100],[37.6323,127.0637,100],[37.6351,127.0605,95],[37.6375,127.0589,95],[37.6396,127.0562,95],[37.6408,127.0552,95],[37.642,127.0549,95],[37.6453,127.0557,95],[37.6465,127.0558,95],[37.6502,127.0543,95],[37.6557,127.054,90],[37.6605,127.0515,90],[37.6639,127.0512,90],[37.6648,127.0509,90],[37.6668,127.0496,90],[37.6685,127.0489,90],[37.6736,127.0492,85],[37.6778,127.0506,85],[37.6842,127.0522,85],[37.6849,127.0521,85],[37.6879,127.0501,85],[37.6887,127.0499,85],[37.6911,127.0501,85],[37.6929,127.0491,80],[37.6979,127.0485,80],[37.7009,127.0487,80],[37.704,127.0514,80],[37.7053,127.052,80],[37.707,127.0517,80],[37.7106,127.0503,80],[37.7117,127.0502,75],[37.7145,127.0508,75],[37.717,127.05,75],[37.718,127.0491,75],[37.7201,127.0491,75],[37.7228,127.05,75],[37.7246,127.0515,75],[37.7267,127.0522,75],[37.7284,127.0524,75],[37.7299,127.0539,70],[37.7304,127.0541,70],[37.7348,127.054,70],[37.7372,127.0532,70],[37.7407,127.0541,70],[37.7435,127.0544,70],[37.7446,127.0539,70],[37.7492,127.0504,65],[37.7517,127.0474,65],[37.7525,127.0467,65],[37.7556,127.0454,65],[37.7573,127.0453,65],[37.7599,127.0444,65],[37.7626,127.0451,65],[37.7656,127.0467,65],[37.7703,127.0462,60],[37.7719,127.0458,60],[37.7729,127.0462,60],[37.7746,127.0478,60],[37.7756,127.0484,60],[37.781,127.0488,60],[37.7821,127.0483,60],[37.7826,127.0477,60],[37.7832,127.0476,60],[37.7844,127.0489,60],[37.7856,127.0496,60],[37.7863,127.0498,60],[37.7877,127.0495,55],[37.7882,127.0497,55],[37.7892,127.0505,55],[37.7907,127.0504,55],[37.7928,127.0494,55],[37.794,127.0493,55],[37.7954,127.0487,55],[37.798,127.0484,55],[37.7985,127.0473,55],[37.7991,127.0471,55],[37.8028,127.0465,55],[37.8038,127.0447,55],[37.8041,127.0428,50],[37.8045,127.0417,50],[37.8042,127.0403,50],[37.8044,127.0398,50],[37.8044,127.0374,50],[37.8046,127.0362,50],[37.805,127.0353,50],[37.8049,127.0339,50],[37.8055,127.0326,50],[37.8063,127.0319,50]]},{name:"\uCCAD\uACC4\uCC9C",slope:1.5,points:[[37.5527,127.0507,40],[37.5543,127.0518,40],[37.5565,127.0522,40],[37.5582,127.0519,40],[37.568,127.0471,35],[37.5694,127.0463,35],[37.5701,127.0457,35],[37.5711,127.0437,35],[37.5722,127.0406,35],[37.5724,127.037,35],[37.572,127.0355,35],[37.5715,127.0346,35],[37.5702,127.0326,35],[37.5697,127.0309,35],[37.5699,127.0296,35],[37.5718,127.0228,30],[37.5719,127.0219,30],[37.5716,127.0203,30],[37.5702,127.0175,30],[37.5697,127.0156,30],[37.5698,127.0093,30],[37.5696,127.0018,30],[37.5687,126.9968,30],[37.5681,126.9887,25],[37.5681,126.9867,25],[37.5688,126.9834,25],[37.5691,126.9786,25]]},{name:"\uD0C4\uCC9C",slope:1,points:[[37.5243,127.0674,120],[37.5195,127.0672,120],[37.5059,127.0693,115],[37.5048,127.0696,115],[37.5037,127.0702,115],[37.5031,127.0708,115],[37.5017,127.0733,115],[37.5016,127.077,115],[37.5009,127.0809,115],[37.4998,127.0851,110],[37.4991,127.0863,110],[37.4975,127.0903,110],[37.4978,127.0915,110],[37.4962,127.0965,110],[37.4952,127.0992,110],[37.4942,127.1007,110],[37.4932,127.1025,110],[37.4921,127.1054,110],[37.4914,127.1063,110],[37.4892,127.1079,105],[37.4878,127.1093,105],[37.4843,127.1121,105],[37.4826,127.1125,105],[37.4811,127.1134,105],[37.4808,127.1142,105],[37.4799,127.115,105],[37.479,127.1157,105],[37.478,127.116,105],[37.4767,127.1176,105],[37.4755,127.1186,105],[37.4739,127.1188,105],[37.4688,127.1226,100],[37.4678,127.123,100],[37.4664,127.1225,100],[37.4641,127.1203,100],[37.4596,127.118,100],[37.4579,127.1175,100],[37.4557,127.1174,100],[37.4545,127.1176,100],[37.4499,127.1175,95],[37.4471,127.1178,95],[37.4447,127.1176,95],[37.4426,127.1178,95],[37.4386,127.1194,95],[37.4335,127.1179,95],[37.4313,127.1179,95],[37.4285,127.1171,90],[37.4237,127.1177,90],[37.4212,127.1177,90],[37.417,127.1191,90],[37.4109,127.1232,90],[37.407,127.1247,85],[37.4001,127.1247,85],[37.3995,127.1249,85],[37.3941,127.1246,85],[37.3856,127.1169,80],[37.3824,127.1155,80],[37.3794,127.1116,80],[37.3774,127.1094,80],[37.3754,127.1089,80],[37.3716,127.1088,80],[37.3699,127.109,75],[37.3602,127.1087,75],[37.3587,127.1089,75],[37.3573,127.1108,75],[37.3563,127.1129,75],[37.3532,127.118,75],[37.3523,127.1204,70],[37.3514,127.1211,70],[37.3462,127.121,70],[37.3453,127.1206,70],[37.3431,127.1202,70],[37.3421,127.1193,70],[37.3416,127.1185,70],[37.341,127.1154,70],[37.3404,127.1141,70],[37.3393,127.1127,70],[37.338,127.1123,70],[37.3371,127.1123,70],[37.3321,127.1134,65],[37.3314,127.1132,65],[37.3281,127.1112,65],[37.3273,127.1111,65],[37.3264,127.1114,65],[37.3262,127.1112,65],[37.3253,127.1115,65],[37.3245,127.1112,65],[37.324,127.1105,65],[37.323,127.1098,65],[37.3212,127.1079,65],[37.3204,127.1059,65],[37.3198,127.1053,65],[37.3188,127.1048,65],[37.3153,127.1048,60],[37.312,127.1042,60],[37.3028,127.1042,60],[37.3014,127.1055,60],[37.2979,127.1073,60],[37.2959,127.1089,55],[37.2949,127.1112,55],[37.2944,127.1119,55],[37.2936,127.1123,55],[37.2922,127.1154,55],[37.2916,127.1229,55],[37.2911,127.1236,55],[37.2906,127.1267,55],[37.2916,127.1291,55],[37.2917,127.1305,55],[37.2899,127.1336,50],[37.2904,127.1365,50],[37.29,127.1376,50],[37.2901,127.1394,50],[37.2903,127.1402,50],[37.2902,127.1411,50],[37.2898,127.1424,50],[37.2905,127.1446,50]]},{name:"\uC591\uC7AC\uCC9C",slope:2,points:[[37.5017,127.0733,40],[37.5004,127.0732,40],[37.5,127.073,40],[37.4974,127.0738,40],[37.4955,127.0735,40],[37.4937,127.0719,40],[37.4916,127.0695,40],[37.4908,127.0683,40],[37.4903,127.0668,40],[37.4891,127.0599,40],[37.4888,127.0588,40],[37.4883,127.0577,40],[37.4806,127.0447,35],[37.475,127.0399,35],[37.4739,127.0376,35],[37.473,127.0339,35],[37.4719,127.0324,35],[37.4704,127.031,35],[37.4679,127.029,35],[37.4642,127.0302,35],[37.4584,127.0258,35],[37.456,127.0201,35],[37.4553,127.0159,30],[37.4556,127.0136,30],[37.4555,127.0123,30],[37.4551,127.0089,30],[37.4548,127.0079,30],[37.4533,127.0055,30],[37.4527,127.0037,30],[37.4522,127.0033,30],[37.4505,127.0037,30],[37.4498,127.0032,30],[37.449,127.0003,30],[37.4484,126.9993,30],[37.4466,126.998,30],[37.4454,126.9966,30]]},{name:"\uCC3D\uB989\uCC9C",slope:1.5,points:[[37.5891,126.8249,50],[37.5921,126.8307,50],[37.5954,126.8322,50],[37.5965,126.8333,50],[37.5971,126.8333,50],[37.5973,126.8338,50],[37.5973,126.8405,50],[37.597,126.8417,50],[37.597,126.8428,45],[37.5971,126.8444,45],[37.5975,126.845,45],[37.5976,126.8464,45],[37.5978,126.8469,45],[37.5982,126.8472,45],[37.5996,126.8477,45],[37.6021,126.8499,45],[37.6026,126.8513,45],[37.604,126.8532,45],[37.605,126.854,45],[37.6051,126.8544,45],[37.6064,126.8559,45],[37.6067,126.856,45],[37.608,126.8578,45],[37.6085,126.8582,45],[37.6093,126.8584,45],[37.6097,126.8589,45],[37.6099,126.8595,45],[37.6113,126.8615,45],[37.6119,126.8619,45],[37.6126,126.8629,45],[37.6135,126.8647,45],[37.6148,126.8663,45],[37.6157,126.869,45],[37.6177,126.8706,45],[37.6187,126.8725,45],[37.6193,126.8729,45],[37.6201,126.8727,40],[37.621,126.8734,40],[37.6226,126.8741,40],[37.6231,126.8739,40],[37.6245,126.8743,40],[37.6254,126.8749,40],[37.6295,126.8763,40],[37.6337,126.8748,40],[37.6412,126.8768,40],[37.644,126.8796,40],[37.6478,126.8855,40],[37.6484,126.8878,40],[37.6499,126.8913,35],[37.6503,126.893,35],[37.6505,126.8932,35],[37.6513,126.8955,35],[37.6515,126.8969,35],[37.6511,126.8991,35],[37.6502,126.9021,35],[37.6502,126.9025,35],[37.6491,126.9059,35],[37.6488,126.9075,35],[37.6481,126.9098,35],[37.6477,126.9108,35],[37.6451,126.9142,35],[37.6451,126.9153,35],[37.6457,126.9219,35],[37.6459,126.923,35],[37.647,126.9249,35],[37.6477,126.9258,35],[37.6493,126.9273,35],[37.6502,126.9286,35],[37.6505,126.9293,35],[37.6506,126.931,30],[37.6505,126.9333,30],[37.6509,126.9358,30],[37.6525,126.9372,30],[37.6559,126.9394,30],[37.6568,126.9403,30],[37.6578,126.9424,30],[37.6588,126.9462,30],[37.6589,126.9473,30]]},{name:"\uAD74\uD3EC\uCC9C",slope:.5,points:[[37.617,126.7855,50],[37.6099,126.786,50],[37.6092,126.7855,50],[37.608,126.7855,50],[37.6072,126.7852,50],[37.6055,126.7869,50],[37.6048,126.7879,50],[37.6013,126.784,50],[37.5998,126.7815,45],[37.5988,126.7795,45],[37.5981,126.7789,45],[37.5971,126.7787,45],[37.5962,126.7791,45],[37.5957,126.7796,45],[37.5942,126.7824,45],[37.5933,126.7826,45],[37.5893,126.7773,45],[37.5876,126.779,45],[37.5869,126.7801,45],[37.582,126.7782,45],[37.5798,126.7763,45],[37.5778,126.7758,45],[37.5747,126.7725,45],[37.5723,126.7708,40],[37.5708,126.7692,40],[37.5684,126.7686,40],[37.5677,126.7673,40],[37.5659,126.768,40],[37.5646,126.7681,40],[37.5546,126.7669,40],[37.5536,126.7666,40],[37.5515,126.7652,40],[37.5474,126.7635,40],[37.5439,126.7628,40],[37.5392,126.761,40],[37.5372,126.7605,35],[37.5288,126.76,35],[37.5194,126.7601,35],[37.5192,126.7604,35],[37.5188,126.7603,35],[37.5179,126.7594,35],[37.5172,126.7581,35],[37.5147,126.7491,35],[37.5146,126.7476,35],[37.5153,126.7444,35],[37.5152,126.7427,35],[37.5132,126.7393,30],[37.5121,126.7355,30],[37.5109,126.7343,30],[37.5104,126.7334,30],[37.5089,126.7268,30],[37.5088,126.7222,30],[37.5078,126.721,30]]}]};var Qh=Object.freeze({cover:.25,low:.15,mid:.1,high:.15,code:1,windSpeed:3,windDir:290}),Ty=1800*1e3,Ay=300*1e3,Ey=60*1e3;function Ry(i){return`https://api.open-meteo.com/v1/forecast?latitude=${i.lat.toFixed(2)}&longitude=${i.lon.toFixed(2)}&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,weather_code,wind_speed_10m,wind_direction_10m&past_days=2&forecast_days=3&wind_speed_unit=ms&timezone=Asia%2FSeoul`}function Qf(i,e){let t=i&&i.hourly;if(!t||!Array.isArray(t.time))return null;let n=-1,s=1/0;for(let l=0;l<t.time.length;l++){let c=Math.abs(Date.parse(`${t.time[l]}:00+09:00`)-e);c<s&&(s=c,n=l)}if(n<0||!(s<=5400*1e3))return null;let r=l=>{let c=t[l]?.[n];return Number.isFinite(c)?Math.max(0,Math.min(1,c/100)):null},o=(l,c)=>Number.isFinite(t[l]?.[n])?t[l][n]:c,a=r("cloud_cover");return a==null?null:{cover:a,low:r("cloud_cover_low")??a,mid:r("cloud_cover_mid")??0,high:r("cloud_cover_high")??0,code:o("weather_code",0),windSpeed:o("wind_speed_10m",3),windDir:o("wind_direction_10m",270)}}function Cy(i){let e=Math.max(0,Math.min(1,i/100));return{...Qh,cover:e,low:e,mid:e*.6,high:e*.4,code:e>.85?3:e>.4?2:e>.1?1:0}}function $f({params:i,time:e,site:t,fetchFn:n=globalThis.fetch}){let s={...Qh,source:"default",update:f},r={...Qh},o=null,a=0,l=0,c=!0,u=i.clouds==null&&!i.capture&&typeof n=="function";i.clouds!=null&&(r=Cy(i.clouds),Object.assign(s,r,{source:"param"}));async function h(){a=Date.now()+Ay;try{let d=await n(Ry(t),{cache:"no-store"});if(!d.ok)return;let m=await d.json();if(!Qf(m,e.now().getTime()))return;o=m,a=Date.now()+Ty,l=0}catch{}}function f(d){if(u&&Date.now()>=a&&h(),o&&Date.now()>=l){l=Date.now()+Ey;let p=Qf(o,e.now().getTime());p&&(r=p,s.source="live",s.code=p.code,c&&(Object.assign(s,p),c=!1))}let m=1-Math.exp(-Math.max(0,d)/20);for(let p of["cover","low","mid","high","windSpeed"])s[p]+=(r[p]-s[p])*m;let y=(r.windDir-s.windDir+540)%360-180;s.windDir=(s.windDir+y*m+360)%360}return s}function ep(i={}){let e=new Map(Object.entries(i)),t=new Map,n=[];function s(r,o){let a=t.get(r);if(a)for(let l of[...a])l(o,r);for(let l of[...n])r.startsWith(l.prefix)&&l.fn(o,r)}return{get(r){return e.get(r)},has(r){return e.has(r)},set(r,o){return e.has(r)&&Object.is(e.get(r),o)?!1:(e.set(r,o),s(r,o),!0)},on(r,o){if(r.endsWith("*")){let l={prefix:r.slice(0,-1),fn:o};return n.push(l),()=>{let c=n.indexOf(l);c>=0&&n.splice(c,1)}}let a=t.get(r);return a||t.set(r,a=new Set),a.add(o),()=>a.delete(o)},keys(r=""){return[...e.keys()].filter(o=>o.startsWith(r))}}}var Py=3;function tp(i,e={},t=90){let n={};for(let o of i.DOORS){let a=!!o.open,l=i.WALLS.find(c=>c.id===o.wall);e.door&&l&&!l.exterior&&!o.locked&&(a=e.door==="open"),n[`door.${o.id}.open`]=a,n[`door.${o.id}.locked`]=!!o.locked,n[`door.${o.id}.t`]=a?1:0}let s=t<Py,r=e.lights?e.lights==="on":s;for(let o of i.LIGHTS)n[`light.${o.id}.on`]=r;for(let o of i.WINDOWS){if(!o.blind)continue;let a={open:1,half:.5,closed:0}[e.blinds];n[`blind.${o.id}.raised`]=a??o.blind.raised,n[`blind.${o.id}.tiltDeg`]=o.blind.tiltDeg}return n}var Iy=3e4;function np({start:i=null,speed:e=1,clock:t=()=>Date.now()}={}){let n=i==null&&e===1,s=i?i.getTime():t(),r=e,o=t(),a=new Set,l=()=>{let c=new Date(n?t():s);for(let u of[...a])u(c)};return{now(){return new Date(n?t():s)},set(c){s=c.getTime(),n=!1,l()},followReal(){n=!0,r=1,o=t(),l()},get speed(){return r},set speed(c){let u=Number.isFinite(c)?c:1;u!==r&&(n&&(s=t(),n=!1),r=u)},get isReal(){return n},update(c){if(n){let u=t();Math.abs(u-o)>Iy&&l(),o=u;return}r!==0&&c>0&&(s+=c*r*1e3)},onJump(c){return a.add(c),()=>a.delete(c)}}}var ws=i=>String(i).padStart(2,"0");function ip(i,e=!1){let t=di(i),n=t.hour<12?"\uC624\uC804":"\uC624\uD6C4",s=t.hour%12===0?12:t.hour%12;return`${n} ${s}:${ws(t.minute)}${e?":"+ws(t.second):""}`}function sp(i,e=!1){let t=di(i),n=`${t.year}-${ws(t.month)}-${ws(t.day)}T${ws(t.hour)}:${ws(t.minute)}`;return e?`${n}:${ws(t.second)}`:n}var Ly={low:{pixelRatio:1,maxPixels:14e5,minPixelRatio:.75,antialias:!1,sunShadowSize:2048,lampShadowSize:512},mid:{pixelRatio:1.5,maxPixels:32e5,minPixelRatio:1,antialias:!0,sunShadowSize:4096,lampShadowSize:1024},high:{pixelRatio:2,maxPixels:6e6,minPixelRatio:1,antialias:!0,sunShadowSize:4096,lampShadowSize:1024}};function Dy(i,e=globalThis.navigator){return i.quality?i.quality:i.capture?"high":!!e&&(e.maxTouchPoints||0)>1?"mid":"high"}function rp(i,e){let t=Dy(e),n={tier:t,...Ly[t]},s=new Wl({canvas:i,antialias:n.antialias&&e.post===!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.capture});s.outputColorSpace=Ot,s.toneMapping=ys,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=xs,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let r=s.getContext(),o=new Le,a=1,l=1,c=0,u=0,h=!0,f=!1;function d(S,w){if(e.dpr!=null)return Math.min(e.dpr,3);if(e.capture)return 1;let x=globalThis.devicePixelRatio||1,b=Math.sqrt(n.maxPixels/Math.max(1,S*w)),R=Math.min(x,n.pixelRatio,2,b)*l;return Math.max(Math.min(n.minPixelRatio,x),R)}function m(S=!1){let w=Math.max(1,Math.floor(i.clientWidth||globalThis.innerWidth||1)),x=Math.max(1,Math.floor(i.clientHeight||globalThis.innerHeight||1)),b=d(w,x);return!S&&w===c&&x===u&&b===a?!1:(c=w,u=x,a=b,s.setPixelRatio(b),s.setSize(w,x,!1),!0)}let y=()=>{h=!0};globalThis.addEventListener?.("resize",y),globalThis.addEventListener?.("orientationchange",y);let p=typeof ResizeObserver<"u"?new ResizeObserver(y):null;p?.observe(i);let g=new Set;i.addEventListener("webglcontextlost",S=>{S.preventDefault(),f=!0}),i.addEventListener("webglcontextrestored",()=>{f=!1,h=!0,s.shadowMap.needsUpdate=!0;for(let S of g)S()});let _=0,v=0,M=0;return{renderer:s,quality:n,gl:r,get pixelRatio(){return a},get contextLost(){return f},get cssSize(){return{width:c,height:u}},render(S,w){if(f)return;h&&(h=!1,m());let x=c/u;w.isPerspectiveCamera&&Math.abs(w.aspect-x)>1e-6&&(w.aspect=x,w.updateProjectionMatrix()),s.render(S,w)},resize:m,requestShadowUpdate(){s.shadowMap.needsUpdate=!0},stats(){let S=s.info;return{calls:S.render.calls,triangles:S.render.triangles,geometries:S.memory.geometries,textures:S.memory.textures,programs:S.programs?S.programs.length:0}},adapt(S){if(e.capture||e.dpr!=null||e.quality||(v+=S,M++,v<1e3))return;let w=v/M;v=0,M=0,_=w>36?_+1e3:0,_>=3e3&&l>.5&&(_=0,l=Math.max(.5,l*.85),h=!0)},onContextRestored(S){return g.add(S),()=>g.delete(S)},getDrawingBufferSize(){return s.getDrawingBufferSize(o).clone()},dispose(){globalThis.removeEventListener?.("resize",y),globalThis.removeEventListener?.("orientationchange",y),p?.disconnect(),s.dispose()}}}var $h={wall:{color:15526886,roughness:.92,dithering:!0},ceiling:{color:15855852,roughness:.96,dithering:!0,shadowSide:en},floor:{color:13216384,roughness:.48,dithering:!0},baseboard:{color:14473940,roughness:.4},moulding:{color:15658473,roughness:.6},exterior:{color:12170152,roughness:.9,shadowSide:en},doorLeaf:{color:15790058,roughness:.5},doorFrame:{color:15658472,roughness:.5},metalHandle:{color:13224390,roughness:.38,metalness:1},chrome:{color:15132390,roughness:.08,metalness:1},windowFrame:{color:15921902,roughness:.38},glass:{color:263942,roughness:.03,metalness:0,transparent:!0,opacity:.08,depthWrite:!1,side:en,envMapIntensity:1},blindSlat:{color:15658730,roughness:.55,side:en},furnitureWhite:{color:15790059,roughness:.5},mirrorFrame:{color:11842221,roughness:.45},mattress:{color:15328990,roughness:.95},bedding:{color:14803942,roughness:.95},pillow:{color:15921645,roughness:.95},chairFabric:{color:3882563,roughness:.96},plasticDark:{color:2039843,roughness:.5},plasticWhite:{color:15592938,roughness:.42},lampBody:{color:15724524,roughness:.42},bookCover:{color:16777215,roughness:.78},laptopBody:{color:11119535,roughness:.38,metalness:.25},laptopScreen:{color:789776,roughness:.18},laptopKeys:{color:2829617,roughness:.6},ledDiffuser:{color:16053490,roughness:.6,emissive:16777215,emissiveIntensity:0},lampFrame:{color:14605526,roughness:.45},gasket:{color:5593180,roughness:.8},latch:{color:13224389,roughness:.32,metalness:.3},insectScreen:{color:2763822,roughness:.9,transparent:!0,opacity:.3,depthWrite:!1,side:en},switchPlate:{color:15987696,roughness:.38},switchLed:{color:3811868,roughness:.5,emissive:16751178,emissiveIntensity:0}},op=Object.freeze(Object.keys($h));function ap(){let i=new Map,e=new Set;function t(n){let s=$h[n];if(!s)throw new Error(`'${n}'\uC774\uB77C\uB294 \uC7AC\uC9C8\uC740 \uC5C6\uC5B4\uC694. \uC4F8 \uC218 \uC788\uB294 \uC774\uB984: ${op.join(", ")}`);let r=new Pn(s);return r.name=n,r}return{get(n){let s=i.get(n);return s||(s=t(n),i.set(n,s)),s},clone(n){let s=this.get(n).clone();return s.name=`${n} (\uC0AC\uBCF8)`,e.add(s),s},has(n){return n in $h},names(){return op},dispose(){for(let n of i.values())n.dispose();for(let n of e)n.dispose();i.clear(),e.clear()}}}var Ny=["\uC77C\uC694\uC77C","\uC6D4\uC694\uC77C","\uD654\uC694\uC77C","\uC218\uC694\uC77C","\uBAA9\uC694\uC77C","\uAE08\uC694\uC77C","\uD1A0\uC694\uC77C"];function lp(i){let e=di(i),t=Ny[new Date(Date.UTC(e.year,e.month-1,e.day)).getUTCDay()],n=e.hour<12?"\uC624\uC804":"\uC624\uD6C4",s=e.hour%12===0?12:e.hour%12;return`${e.month}\uC6D4 ${e.day}\uC77C ${t} ${n} ${s}:${String(e.minute).padStart(2,"0")}`}function cp({fromUrl:i,isReal:e,speed:t}){if(e)return null;let n=[];return i&&n.push("\uC8FC\uC18C\uB85C \uC815\uD55C \uC2DC\uAC01\uC774\uC5D0\uC694"),t===0?n.push("\uC2DC\uAC04\uC774 \uBA48\uCDB0 \uC788\uC5B4\uC694"):t!==1&&Number.isFinite(t)&&n.push(`\uC2DC\uAC04\uC774 ${Number(t.toFixed(2))}\uBC30\uB85C \uD758\uB7EC\uC694`),n.length===0&&n.push("\uC2E4\uC81C \uC2DC\uAC01\uACFC \uB2EC\uB77C\uC694"),n.join(" \xB7 ")}var hp="room-hud-style",Uy=`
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
`;function up(i=document){if(i.getElementById(hp))return;let e=i.createElement("style");e.id=hp,e.textContent=Uy,i.head.appendChild(e)}var Oy="\uC67C\uCABD \uC544\uB798 \uC774\uB3D9 \uB9C9\uB300\uB97C \uB04C\uBA74 \uAC78\uC5B4\uC694 \xB7 \uB2EC\uB9AC\uB824\uBA74 \uB2EC\uB9AC\uAE30 \uBC84\uD2BC\uC744 \uCF1C\uC694 \xB7 \uADF8 \uBC16\uC758 \uD654\uBA74\uC744 \uB04C\uBA74 \uB458\uB7EC\uBD10\uC694 \xB7 \uBB3C\uAC74\uC744 \uD1A1 \uB204\uB974\uBA74 \uC4F8 \uC218 \uC788\uC5B4\uC694",Fy="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uC2DC\uC791\uD574\uC694 \xB7 W A S D\uB85C \uAC78\uC5B4\uC694 \xB7 Shift\uB97C \uB204\uB978 \uCC44 \uAC78\uC73C\uBA74 \uB2EC\uB824\uC694 \xB7 \uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBD10\uC694 \xB7 \uB204\uB974\uAC70\uB098 E \uD0A4\uB85C \uBB3C\uAC74\uC744 \uC368\uC694 \xB7 C \uC218\uADF8\uB9AC\uAE30 \xB7 \uC2A4\uD398\uC774\uC2A4 \uC810\uD504",zy=1500,By=600,ky=350;function eu(i=window){let e=n=>typeof i.matchMedia=="function"&&i.matchMedia(n).matches;return e("(pointer: coarse)")?!0:(i.navigator?.maxTouchPoints??0)>0&&!e("(pointer: fine)")}function Dn(i,e,t,n="div"){let s=i.createElement(n);return s.className=e,t?.appendChild(s),s}function Gy(){return{toast(){},setPrompt(){},setVisible(){},update(){},setCrosshair(){},setStick(){},noteInput(){},setActions(){}}}function dp(i){let e=i.params??{};if(e.capture===!0||e.hud===!1||typeof document>"u")return Gy();let n=document;up(n);let s=n.getElementById("ui")??n.body,r=Dn(n,"room-hud",s);s===n.body&&(r.style.position="fixed");let o=Dn(n,"room-hud-clock",r),a=Dn(n,"room-hud-clock-text room-hud-pill",o),l=Dn(n,"room-hud-clock-note room-hud-pill",o),c="";function u(){let P=i.time;if(!P)return;let F=P.now(),U=cp({fromUrl:e.time!=null,isReal:P.isReal!==!1,speed:P.speed??1})??"",k=`${Math.floor(F.getTime()/6e4)}|${U}`;k!==c&&(c=k,a.textContent=lp(F),l.textContent=U)}let h=Dn(n,"room-hud-crosshair",r),f=Dn(n,"room-hud-prompt room-hud-pill",r),d=null,m=Dn(n,"room-hud-bottom",r),y=Dn(n,"room-hud-actions",m),p="",g=new Map,_=Dn(n,"room-hud-toast room-hud-pill",m);_.setAttribute("role","status"),_.setAttribute("aria-live","polite");let v=0,M=0,S=Dn(n,"room-hud-hint room-hud-pill is-on",m);S.textContent=eu()?Oy:Fy;let w="shown",x=0,b=Dn(n,"room-hud-stick",r),R=Dn(n,"room-hud-stick-base",b),E=Dn(n,"room-hud-stick-knob",b),C=0;return u(),{toast(P,F=2200){if(clearTimeout(v),clearTimeout(M),P==null||P===""){_.classList.remove("is-on"),_.textContent="";return}_.textContent=String(P),_.offsetWidth,_.classList.add("is-on"),v=setTimeout(()=>{_.classList.remove("is-on"),M=setTimeout(()=>_.textContent="",ky+50)},Math.max(300,F))},setActions(P,F="default"){Array.isArray(P)&&P.length?g.set(F,P):g.delete(F);let U=[...g.values()].flat(),k=JSON.stringify(U.map(G=>[G.text,G.label,G.dot,!!G.active,!!G.disabled]));if(k===p){U.forEach((G,z)=>{y.children[z]&&(y.children[z]._press=G.onPress)});return}p=k,y.replaceChildren();for(let G of U){let z=n.createElement("button");if(z.type="button",z.className="room-hud-action room-hud-pill"+(G.active?" is-active":""),z.disabled=!!G.disabled,G.dot){let Z=n.createElement("span");Z.className="room-hud-action-dot",Z.style.background=G.dot,z.appendChild(Z)}z.appendChild(n.createTextNode(G.text)),z.setAttribute("aria-label",G.label??G.text),z._press=G.onPress,z.addEventListener("pointerdown",Z=>{Z.preventDefault(),Z.stopPropagation(),z.disabled||z._press?.()}),y.appendChild(z)}},setPrompt(P){let F=P==null||P===""?null:String(P);F!==d&&(d=F,F!=null&&(f.textContent=F),f.classList.toggle("is-on",F!=null))},setVisible(P){r.hidden=!P},update(P){u()},setCrosshair(P){h.classList.toggle("is-on",!!P)},setStick(P){if(!P){b.classList.remove("is-on");return}if(P.radius!==C){C=P.radius;let U=`${P.radius*2}px`;R.style.width=U,R.style.height=U,R.style.margin=`${-P.radius}px 0 0 ${-P.radius}px`}let F=r.getBoundingClientRect();b.style.transform=`translate3d(${P.x-F.left}px, ${P.y-F.top}px, 0)`,E.style.transform=`translate3d(${P.dx}px, ${P.dy}px, 0)`,b.classList.add("is-on")},noteInput(){w==="shown"&&(w="leaving",x=setTimeout(()=>{S.classList.remove("is-on"),x=setTimeout(()=>{S.hidden=!0,w="gone"},By+50)},zy))}}}function Vy(i,e,t,n){let s=e<i.x0?i.x0:e>i.x1?i.x1:e,r=t<i.z0?i.z0:t>i.z1?i.z1:t,o=e-s,a=t-r,l=o*o+a*a;if(l>1e-18){let u=Math.sqrt(l);return n.x=o/u,n.z=a/u,u}let c=e-i.x0;return n.x=-1,n.z=0,i.x1-e<c&&(c=i.x1-e,n.x=1,n.z=0),t-i.z0<c&&(c=t-i.z0,n.x=0,n.z=-1),i.z1-t<c&&(c=i.z1-t,n.x=0,n.z=1),-c}function Hy(i,e,t,n){let s=e-i.x,r=t-i.z,o=s*s+r*r;if(o>1e-18){let a=Math.sqrt(o);return n.x=s/a,n.z=r/a,a-i.r}return n.x=1,n.z=0,-i.r}function Wy(i,e,t,n){let s=(e-i.x0)*i.ux+(t-i.z0)*i.uz;s=s<0?0:s>i.len?i.len:s;let r=e-(i.x0+i.ux*s),o=t-(i.z0+i.uz*s),a=r*r+o*o;if(a>1e-18){let l=Math.sqrt(a);return n.x=r/l,n.z=o/l,l-i.half}return n.x=-i.uz,n.z=i.ux,-i.half}var yr=(i,e,t,n,s)=>({id:i,type:"box",dist:Vy,x0:e,x1:t,z0:n,z1:s}),fp=(i,e,t,n)=>({id:i,type:"circle",dist:Hy,x:e,z:t,r:n});function Xy(i,e,t,n,s,r){let o=Math.hypot(n-e,s-t),a=o>0?(n-e)/o:1,l=o>0?(s-t)/o:0;return{id:i,type:"segment",dist:Wy,x0:e,z0:t,x1:n,z1:s,half:r/2,len:o,ux:a,uz:l}}var vr=(...i)=>i.every(e=>Number.isFinite(e));function qy(i,e){if(e&&e.type==="segment"&&vr(e.x0,e.z0,e.x1,e.z1))return Xy(i,e.x0,e.z0,e.x1,e.z1,Number.isFinite(e.thickness)?Math.max(0,e.thickness):0);if(e&&e.type==="box"&&vr(e.x0,e.x1,e.z0,e.z1))return yr(i,Math.min(e.x0,e.x1),Math.max(e.x0,e.x1),Math.min(e.z0,e.z1),Math.max(e.z0,e.z1));if(e&&e.type==="circle"&&vr(e.x,e.z,e.radius))return fp(i,e.x,e.z,Math.max(0,e.radius));throw new TypeError(`collision.setDynamic('${i}'): \uBAA8\uC591\uC744 \uC54C \uC218 \uC5C6\uC5B4\uC694. { type: 'segment', x0, z0, x1, z1, thickness } \uAF34\uC774\uC5B4\uC57C \uD574\uC694.`)}function Yy(i,e,t){let n=i.along==="x",s=n?i.x0:i.z0,r=n?i.x1:i.z1,o=e.map(u=>[u.a0+t,u.a1-t]).filter(([u,h])=>h>u).sort((u,h)=>u[0]-h[0]),a=[],l=s,c=(u,h)=>{if(h-u<=1e-9)return;let f=`wall:${i.id}:${a.length}`;a.push(n?yr(f,u,h,i.z0,i.z1):yr(f,i.x0,i.x1,u,h))};for(let[u,h]of o)c(l,Math.min(u,r)),l=Math.max(l,h);return c(l,r),a}function Zy(i,e){let t=i.along==="x",n=new Set((i.faces??[]).map(h=>h.side)),[s,r]=t?["z0","z1"]:["x0","x1"];if(n.has(s)===n.has(r))return null;let o=n.has(s)?r:s,a=(i[s]+i[r])/2,l=o===s?i[s]:a,c=o===s?a:i[r],u=`guard:${e.id}`;return t?yr(u,e.a0,e.a1,l,c):yr(u,l,c,e.a0,e.a1)}function Ky(i,e){let t=[],n=i.DOORS??[],s=i.DOOR_SPEC?.jamb??0;for(let r of i.WALLS??[]){let o=n.filter(a=>a.wall===r.id);if(t.push(...Yy(r,o,s)),e.guardLocked&&r.exterior)for(let a of o){let l=a.locked?Zy(r,a):null;l&&t.push(l)}}for(let[r,o]of Object.entries(i.FURNITURE??{})){let a=`furniture:${r}`,l=vr(o.x0,o.x1,o.z0,o.z1)?yr(a,o.x0,o.x1,o.z0,o.z1):vr(o.x,o.z,o.radius)?fp(a,o.x,o.z,o.radius):null;l&&(Number.isFinite(o.h)&&(l.top=o.h),t.push(l))}return t}function pp(i,e={}){let t=Ky(i,{guardLocked:e.guardLocked!==!1}),n=new Map,s=new Set,r=t,o=()=>{let v=s.size?t.filter(M=>!s.has(M.id)):t;r=n.size?[...v,...n.values()]:v},a={x:0,z:0},l={shape:null,depth:0,nx:0,nz:0},c={x:0,z:0},u=-1/0,h=(v,M)=>{let S=u;u=Number.isFinite(v)?v:-1/0;try{return M()}finally{u=S}};function f(v,M,S){l.shape=null,l.depth=0;for(let w=0;w<r.length;w++){if(r[w].top!==void 0&&r[w].top<=u)continue;let x=S-r[w].dist(r[w],v,M,a);x>l.depth&&(l.shape=r[w],l.depth=x,l.nx=a.x,l.nz=a.z)}return l.depth}function d(v,M,S,w,x){let b=S,R=w;for(let E=0;E<12;E++){let C=x-v.dist(v,S,w,a),P=a.x,F=a.z,U=x-M.dist(M,S,w,a),k=a.x,G=a.z;if(Math.abs(C)<=1e-9&&Math.abs(U)<=1e-9)return c.x=S,c.z=w,!0;let z=P*G-F*k;if(Math.abs(z)<.05||(S+=(C*G-U*F)/z,w+=(U*P-C*k)/z,Math.hypot(S-b,w-R)>x))return!1}return!1}function m(v,M,S){for(let w=0;w<24&&!(f(v,M,S)<=1e-9);w++){let x=l.shape;if(v+=l.nx*l.depth,M+=l.nz*l.depth,f(v,M,S)<=1e-9)break;let b=l.shape;b!==x&&d(x,b,v,M,S)&&(v=c.x,M=c.z)}return c.x=v,c.z=M,f(v,M,S)<=1e-6}function y(v,M,S){return f(v,M,S)<=1e-6}function p(v,M,S=0){let w=0;for(let x of r)x.top===void 0||x.top>S||x.top<=w||x.dist(x,v,M,a)<0&&(w=x.top);return w}function g(v,M,S){if(m(v,M,S))return{x:c.x,z:c.z};for(let w=1;w<=200;w++){let x=w*.02;for(let b=0;b<24;b++){let R=b/24*Math.PI*2+w*.37,E=v+Math.cos(R)*x,C=M+Math.sin(R)*x;if(y(E,C,S))return{x:E,z:C}}}return{x:c.x,z:c.z}}function _(v,M,S,w,x){let b=v,R=M;if(!y(b,R,x)){let G=g(b,R,x);b=G.x,R=G.z}let E=S-v,C=w-M,P=Math.hypot(E,C);if(!(P>0))return{x:b,z:R};let F=Math.ceil(P/Math.max(x*.25,.01));if(F>240)return g(S,w,x);let U=E/F,k=C/F;for(let G=0;G<F&&m(b+U,R+k,x);G++)b=c.x,R=c.z;return{x:b,z:R}}return{setDynamic(v,M){M==null?n.delete(v):n.set(v,qy(v,M)),o()},moveFurniture(v,M,S){let w=t.find(x=>x.id===v);w&&w.type==="circle"&&vr(M,S)&&(w.x=M,w.z=S)},ignore(v,M){M?s.add(v):s.delete(v),o()},resolve:(v,M,S,w)=>h(w,()=>g(v,M,S)),isFree:(v,M,S,w)=>h(w,()=>y(v,M,S)),move:(v,M,S,w,x,b)=>h(b,()=>_(v,M,S,w,x)),groundAt:p,debugShapes(){return r.map(({dist:v,...M})=>({...M}))}}}var jy=6;function mp(i){let e=i.layout?.PLAYER?.reach??.9,t=new Map,n=new gs;n.layers.enable(1);let s=new Le,r=[];function o(m){if(!m.visible||m.userData.noRaycast||m.isMesh&&m.layers.test(n.layers)&&m.raycast(n,r)===!1)return;let y=m.children;for(let p=0;p<y.length;p++)o(y[p])}function a(m){for(let y=m;y;y=y.parent){let p=t.get(y);if(p)return{entry:p,target:y}}return null}function l(m,y){if(t.size===0)return null;let{camera:p,scene:g}=i;if(p.updateMatrixWorld(),s.set(m,y),n.setFromCamera(s,p),n.near=0,n.far=jy,r.length=0,o(g),r.length===0)return null;let _=r[0];for(let w=1;w<r.length;w++)r[w].distance<_.distance&&(_=r[w]);let v=a(_.object);if(r.length=0,!v)return null;let M=p.matrixWorld.elements,S=Math.hypot(_.point.x-M[12],_.point.z-M[14]);return{...v,point:_.point,distance:S,reachable:S<=v.entry.reach}}function c(m,y){let p=i.canvas.getBoundingClientRect();return p.width>0&&p.height>0?{x:(m-p.left)/p.width*2-1,y:-((y-p.top)/p.height)*2+1,px:2/p.width,py:2/p.height}:null}function u(m,y,p=0){let g=c(m,y);if(!g)return null;let _=l(g.x,g.y);if(_?.reachable||!(p>0))return _;let v=_;for(let M of[.5,1])for(let S=0;S<8;S++){let w=S/8*Math.PI*2+M,x=l(g.x+Math.cos(w)*p*M*g.px,g.y+Math.sin(w)*p*M*g.py);if(x?.reachable)return x;v??(v=x)}return v}let h=()=>l(0,0);function f(m){if(!m||!m.reachable)return null;let{label:y}=m.entry,p=typeof y=="function"?y({point:m.point,distance:m.distance}):y;return p==null||p===""?null:String(p)}function d(m){if(!m)return!1;let{entry:y,target:p,point:g,distance:_}=m;return m.reachable?(y.onUse?.({id:y.id,object:p,point:g,distance:_}),!0):!1}return{add(m,{id:y,label:p=null,onUse:g,reach:_=e}={}){if(!m?.isObject3D)throw new TypeError("interact.add: \uCCAB \uBC88\uC9F8 \uAC12\uC740 three\uC758 \uBB3C\uCCB4(Object3D)\uC5EC\uC57C \uD574\uC694.");let v={id:y,label:p,onUse:g,reach:_>0?_:e};return t.set(m,v),()=>{t.get(m)===v&&t.delete(m)}},useAt(m,y,p=0){return d(u(m,y,p))},useCenter(){return d(h())},hoverAt(m,y){return f(u(m,y))},hoverCenter(){return f(h())},update(m){}}}var gp=.95,Jy=.4,xp=9.8,vp=85*Math.PI/180,fi=64,Qy=1.7,$y=.14,e_=.003,tu=.0022,yp=12,t_=450,Sp="room-pose",n_=.75,_p=1.25,i_=.7,s_=1.25,Mp=64;function r_(){try{let i=JSON.parse(localStorage.getItem(Sp)||"null");if(i&&[i.x,i.z,i.yaw,i.pitch].every(Number.isFinite))return{x:i.x,z:i.z,yaw:i.yaw,pitch:i.pitch}}catch{}return null}function o_(i,e){let t=Math.PI/180,n=2*Math.atan(Math.tan(i*t/2)*e)/t;return!(e>0)||n>=Mp?i:2*Math.atan(Math.tan(Mp*t/2)/e)/t}function bp(i){let e=i.layout.PLAYER,t=i.canvas,n=e.start,s={x:n.x,z:n.z,yaw:n.yawDeg*Math.PI/180,pitch:n.pitchDeg*Math.PI/180},r=i.params.cam||i.params.capture?null:r_();r&&i.collision?.isFree(r.x,r.z,e.radius)&&Object.assign(s,r);let o=0,a="",l={x:0,z:0},c=e.eyeHeight,u=!1,h=!1,f=i.camera.fov,d=i.camera.fov,m=0,y=0,p=0,g=()=>m<=p+1e-4&&y<=0,_=.06,v=.3,M=()=>m+(g()?_:v),S=new Set,w=!1,x=!1,b=null,R=null,E=new Map,C=new Set,P=0,F=null,U=null,k=null,G=null,z=typeof document<"u"&&eu()&&!i.params.capture,Z=z&&i.params.hud!==!1,O={x:0,y:0},L=null,q=null,oe=new _n(0,0,0,"YXZ"),ue=new Mt,J=new Mt,ce=new Je,B=new N(0,1,0),W=new N,H=new N,j=new N;function ae(D,ie,fe){return H.crossVectors(B,D),ie===0?W.copy(B):W.copy(H).multiplyScalar(ie),H.crossVectors(W,D),j.copy(W).negate(),fe.setFromRotationMatrix(ce.makeBasis(H,D,j))}function Q(D=0){let ie=i.camera.position,fe=i.camera.quaternion;if(L)if(L.kind==="sit")ie.set(L.x,L.eyeY,L.z),fe.setFromEuler(oe.set(s.pitch,s.yaw,0,"YXZ"));else{let se=1-Math.abs(L.body.dot(ae(L.head,0,J)));ie.set(L.x,L.eyeY+Math.min(1,se*3)*.07,L.z),fe.copy(L.body).multiply(ue.setFromEuler(oe.set(L.headPitch,L.headYaw,0,"YXZ")))}else{let se=i.layout.CEILING_H-.12;ie.set(s.x,Math.min(m+c,se),s.z),fe.setFromEuler(oe.set(s.pitch,s.yaw,0,"YXZ"))}if(q){q.t=Math.min(1,q.t+D/n_);let se=q.t*q.t*(3-2*q.t);ie.lerpVectors(q.pos,ie,se),ue.copy(fe),fe.copy(q.quat).slerp(ue,se),q.t>=1&&(q=null)}}Q();function xe(){q={pos:i.camera.position.clone(),quat:i.camera.quaternion.clone(),t:0}}function he(){let D=L?L.kind==="sit"?[{text:"\uC77C\uC5B4\uB098\uAE30",onPress:De}]:[{text:"\u25C0 \uB3CC\uC544\uB215\uAE30",label:"\uC67C\uCABD\uC73C\uB85C \uB3CC\uC544\uB215\uAE30",onPress:()=>_e(-1),disabled:L.side<0},{text:"\uB3CC\uC544\uB215\uAE30 \u25B6",label:"\uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uC544\uB215\uAE30",onPress:()=>_e(1),disabled:L.side>0},{text:"\uC77C\uC5B4\uB098\uAE30",onPress:De}]:null;i.hud.setActions?.(D,"rest"),G&&(G.textContent=L?L.kind==="sit"?"\uC549\uC74C":"\uB204\uC6C0":u?"\uC218\uADF8\uB824 \uAC77\uAE30":h?"\uB2EC\uB9AC\uAE30":"\uAC77\uAE30")}function de(D){He()&&(xe(),S.clear(),R=null,l.x=l.z=0,u=!1,h=!1,L={...D,before:{x:s.x,z:s.z}},Ie(),he())}function we(D,ie,fe){let se=Math.sin(s.yaw),le=Math.cos(s.yaw),ye=(-se*ie+le*fe)*L.roll,X=(-le*ie-se*fe)*L.roll,ge=1-Math.exp(-D*(ie||fe?4:6));if(l.x+=(ye-l.x)*ge,l.z+=(X-l.z)*ge,Math.hypot(l.x,l.z)<.001)return;let me=Math.max(e.radius,L.radius||0),Ne=Math.max(1,Math.ceil(Math.hypot(l.x,l.z)*D/.05)),Ee=L.x,Ce=L.z;for(let We=0;We<Ne;We++){let nt=i.collision.resolve(Ee+l.x*D/Ne,Ce+l.z*D/Ne,me);Ee=nt.x,Ce=nt.z}L.x=s.x=Ee,L.z=s.z=Ce,L.onMove?.(Ee,Ce)}function De(){if(!L)return;let D=L;D.onStand?.();let fe=(D.standAt?D.standAt(s.yaw):[]).find(se=>i.collision.isFree(se.x,se.z,e.radius))||D.before;xe(),s.x=fe.x,s.z=fe.z,D.kind==="lie"&&(s.yaw=Number.isFinite(D.standYaw)?D.standYaw:s.yaw,s.pitch=-.08),m=p=i.collision.groundAt(s.x,s.z,0),y=0,l.x=l.z=0,c=e.eyeHeight,L=null,S.clear(),R=null,he(),ne()}function _e(D){if(L?.kind!=="lie")return;let ie=Math.max(-1,Math.min(1,L.side+D));ie!==L.side&&(L.side=ie,L.headYaw*=.3,L.headPitch=ie===0?-.3:0,he())}let Te={enabled:!0,get crouching(){return u},get running(){return et()},get airborne(){return!g()},get feet(){return m},update:ct,get stickHome(){return Z?{...O}:null},getPose:()=>({...s}),get bodyState(){return{rest:L?L.kind:null,x:s.x,z:s.z,feet:m,yaw:s.yaw,pitch:s.pitch,crouch:Math.max(0,Math.min(1,(e.eyeHeight-c)/(e.eyeHeight-gp))),lieBody:L?.kind==="lie"?L.body:null,headYaw:L?.kind==="lie"?L.headYaw:0,headPitch:L?.kind==="lie"?L.headPitch:0}},get resting(){return L?L.kind:null},get lyingSide(){return L?.kind==="lie"?L.side:null},sit(D){de({kind:"sit",...D})},lie(D){de({kind:"lie",...D,side:0,headYaw:0,headPitch:-.3,body:ae(D.head,0,new Mt)})},standUp:De,roll:_e,lookBy(D,ie){He()&&Ke(D,ie,tu)},setPose(D){L&&(L=null,q=null,he()),Object.assign(s,D),l.x=l.z=0,m=p=i.collision.groundAt(s.x,s.z,Number.isFinite(D.feet)?D.feet:0),y=0,Q()},jump:tt,setCrouch(D){L||(u=!!D,u&&(h=!1),Ie())},setRun(D){L||(h=!!D,h&&(u=!1),Ie())}},He=()=>Te.enabled&&!i.params.capture,Ge=D=>{try{t.setPointerCapture(D)}catch{}};function Ke(D,ie,fe){if(L?.kind==="lie"){L.headYaw=Math.max(-_p,Math.min(_p,L.headYaw-D*fe)),L.headPitch=Math.max(-s_,Math.min(i_,L.headPitch-ie*fe));return}s.yaw-=D*fe,s.pitch=Math.max(-vp,Math.min(vp,s.pitch-ie*fe))}function tt(){if(L){De();return}if(!(!He()||!g())){if(u){u=!1,Ie();return}y=Math.sqrt(2*xp*Jy)}}function et(){return u?!1:S.has("ShiftLeft")||S.has("ShiftRight")?!0:h}function K(){let D=0,ie=0;if((S.has("KeyW")||S.has("ArrowUp"))&&(D+=1),(S.has("KeyS")||S.has("ArrowDown"))&&(D-=1),(S.has("KeyD")||S.has("ArrowRight"))&&(ie+=1),(S.has("KeyA")||S.has("ArrowLeft"))&&(ie-=1),R){let se=R.dx/fi,le=R.dy/fi;Math.hypot(se,le)>$y&&(ie+=se,D-=le)}let fe=Math.hypot(D,ie);return fe>1&&(D/=fe,ie/=fe),{f:D,r:ie}}function ct(D){if(!He()){Q();return}if(L){Oe(D);return}let{f:ie,r:fe}=K(),se=u?e.crouchSpeed:et()?e.runSpeed:e.walkSpeed,le=Math.sin(s.yaw),ye=Math.cos(s.yaw),X=(-le*ie+ye*fe)*se,ge=(-ye*ie-le*fe)*se,me=1-Math.exp(-D*(ie||fe?9:12));l.x+=(X-l.x)*me,l.z+=(ge-l.z)*me;let Ne=Math.hypot(l.x,l.z)*D,Ee=Math.max(1,Math.ceil(Ne/.08));for(let Ae=0;Ae<Ee;Ae++){let je=s.x+l.x*D/Ee,it=s.z+l.z*D/Ee,Be=i.collision.resolve(je,it,e.radius,M());s.x=Be.x,s.z=Be.z}p=i.collision.groundAt(s.x,s.z,M()),m<p&&(m=p,y=0),(m>p||y>0)&&(y-=xp*D,m+=y*D,m<=p&&(m=p,y=0));let Ce=u?gp:e.eyeHeight;c+=(Ce-c)*(1-Math.exp(-D*9)),Q(D);let nt=(i.params.capture?d:o_(d,i.camera.aspect))+(et()&&Math.hypot(l.x,l.z)>e.walkSpeed*1.1?5:0);if(Math.abs(nt-f)>.02&&(f+=(nt-f)*(1-Math.exp(-D*6)),i.camera.fov=f,i.camera.updateProjectionMatrix()),ve(D),o-=D,o<=0&&!i.params.capture){o=2;let Ae=JSON.stringify({x:+s.x.toFixed(3),z:+s.z.toFixed(3),yaw:+s.yaw.toFixed(3),pitch:+s.pitch.toFixed(3)});if(Ae!==a){a=Ae;try{localStorage.setItem(Sp,Ae)}catch{}}}}function Oe(D){let{f:ie,r:fe}=K();if(L.kind==="sit")L.onYaw?.(s.yaw,D),L.roll&&we(D,ie,fe);else{if(R&&ie>.6){De(),Q(D);return}ae(L.head,L.side,J),L.body.slerp(J,1-Math.exp(-D*5))}Q(D),ve(D)}function ve(D){if(P-=D,(w||Z)&&P<=0){P=w?.12:.2;let ie=i.interact.hoverCenter();i.hud.setPrompt(ie),w||i.hud.setCrosshair(!!ie)}}if(i.params.capture||typeof document>"u")return Te;function ne(){if(!Z){i.hud.setStick(null);return}i.hud.setStick({x:O.x,y:O.y,dx:R?R.dx:0,dy:R?R.dy:0,radius:fi}),k?.classList.toggle("is-moving",!!R),k?.classList.toggle("is-running",et())}function Ue(D,ie){let fe=D-O.x,se=ie-O.y,le=Math.hypot(fe,se);le>fi&&(fe*=fi/le,se*=fi/le),R.dx=fe,R.dy=se,ne()}function be(){let D=document.createElement("div");D.style.cssText="position:fixed;left:0;bottom:0;width:0;height:0;visibility:hidden;padding-left:env(safe-area-inset-left,0px);padding-bottom:env(safe-area-inset-bottom,0px)",document.body.appendChild(D);let ie=getComputedStyle(D),fe=parseFloat(ie.paddingLeft)||0,se=parseFloat(ie.paddingBottom)||0;D.remove(),O.x=fe+44+fi,O.y=window.innerHeight-se-58-fi,G&&(G.style.left=`${O.x}px`,G.style.top=`${O.y+fi+10}px`),ne()}if(Z){let D=document.createElement("style");D.textContent=`
      .room-hud-stick.is-on { opacity: 0.6; }
      .room-hud-stick.is-on.is-moving { opacity: 1; }
      .room-hud-stick.is-running .room-hud-stick-knob { background: rgba(255, 205, 96, 0.95); }
      .room-move-label.is-running { background: rgba(255, 205, 96, 0.92); color: #17181b; }
      .room-move-label { position: fixed; transform: translateX(-50%); padding: 3px 9px; border-radius: 10px; background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12px/1.2 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; pointer-events: none; white-space: nowrap; }
    `,document.head.appendChild(D),G=document.createElement("div"),G.className="room-move-label",G.textContent="\uAC77\uAE30",(document.getElementById("ui")??document.body).appendChild(G),k=document.querySelector(".room-hud-stick"),be(),window.addEventListener("resize",be),window.addEventListener("orientationchange",()=>setTimeout(be,250))}else z&&(be(),window.addEventListener("resize",be));function Ie(){F&&F.classList.toggle("is-on",u),U&&U.classList.toggle("is-on",h),G&&(G.textContent=u?"\uC218\uADF8\uB824 \uAC77\uAE30":h?"\uB2EC\uB9AC\uAE30":"\uAC77\uAE30",G.classList.toggle("is-running",h&&!u)),Z&&ne()}if(Z){let D=document.createElement("style");D.textContent=`
      .room-actions { position: absolute; right: calc(18px + env(safe-area-inset-right, 0px)); bottom: calc(22px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; gap: 12px; pointer-events: none; }
      .room-actions button { pointer-events: auto; touch-action: none; width: 68px; height: 68px; border-radius: 50%; white-space: nowrap; padding: 0; border: 1px solid rgba(255,255,255,0.35); background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12.5px/1 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); -webkit-user-select: none; user-select: none; }
      .room-actions button.is-on { background: rgba(244,243,239,0.86); color: #17181b; }
    `,document.head.appendChild(D);let ie=document.createElement("div");ie.className="room-actions";let fe=(se,le,ye)=>{let X=document.createElement("button");return X.type="button",X.textContent=se,X.setAttribute("aria-label",le),X.addEventListener("pointerdown",ge=>{ge.preventDefault(),ge.stopPropagation(),i.hud.noteInput(),ye()}),ie.appendChild(X),X};fe("\uC810\uD504","\uB6F0\uC5B4\uC624\uB974\uAE30",tt),F=fe("\uC218\uADF8\uB9AC\uAE30","\uC218\uADF8\uB9AC\uAE30",()=>Te.setCrouch(!u)),U=fe("\uB2EC\uB9AC\uAE30","\uB2EC\uB9AC\uAE30 \uCF1C\uACE0 \uB044\uAE30",()=>Te.setRun(!h)),(document.getElementById("ui")??document.body).appendChild(ie)}let I=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);window.addEventListener("keydown",D=>{if(!(!He()||D.metaKey||D.ctrlKey||D.altKey)){if(L?.kind==="lie"&&I.has(D.code)){if(D.preventDefault(),D.repeat)return;D.code==="KeyA"||D.code==="ArrowLeft"?_e(-1):D.code==="KeyD"||D.code==="ArrowRight"?_e(1):(D.code==="KeyW"||D.code==="ArrowUp")&&De();return}if(I.has(D.code)){S.add(D.code),i.hud.noteInput(),D.preventDefault();return}D.repeat||(D.code==="KeyC"?(Te.setCrouch(!u),D.preventDefault()):D.code==="Space"?(tt(),D.preventDefault()):D.code==="KeyE"&&(i.interact.useCenter(),D.preventDefault()))}}),window.addEventListener("keyup",D=>S.delete(D.code));let T=()=>{S.clear(),R=null,E.clear(),b=null,ne()};window.addEventListener("blur",T),document.addEventListener("visibilitychange",()=>{document.hidden&&T()}),document.addEventListener("pointerlockchange",()=>{w=document.pointerLockElement===t,i.hud.setCrosshair(w),w||i.hud.setPrompt(null)}),document.addEventListener("pointerlockerror",()=>{x=!0}),document.addEventListener("mousemove",D=>{w&&He()&&Ke(D.movementX,D.movementY,tu)}),t.addEventListener("pointerdown",D=>{if(He()){if(i.hud.noteInput(),!(D.pointerType==="mouse"&&w)&&i.pen?.down(D)){D.preventDefault(),Ge(D.pointerId),C.add(D.pointerId);return}if(D.pointerType==="mouse"){if(D.button!==0)return;if(w){i.interact.useCenter();return}b={id:D.pointerId,x:D.clientX,y:D.clientY,sx:D.clientX,sy:D.clientY,t:performance.now()},Ge(D.pointerId);return}D.preventDefault(),Ge(D.pointerId),z&&!R&&Math.hypot(D.clientX-O.x,D.clientY-O.y)<=fi*Qy?(R={id:D.pointerId,dx:0,dy:0},Ue(D.clientX,D.clientY)):E.set(D.pointerId,{x:D.clientX,y:D.clientY,sx:D.clientX,sy:D.clientY,t:performance.now()})}}),t.addEventListener("pointermove",D=>{if(!He())return;if(C.has(D.pointerId)){i.pen.move(D);return}if(b&&D.pointerId===b.id){Ke(D.clientX-b.x,D.clientY-b.y,tu*1.6),b.x=D.clientX,b.y=D.clientY;return}if(R&&D.pointerId===R.id){Ue(D.clientX,D.clientY);return}let ie=E.get(D.pointerId);ie&&(Ke(D.clientX-ie.x,D.clientY-ie.y,e_),ie.x=D.clientX,ie.y=D.clientY)});let Y=D=>{if(C.has(D.pointerId)){C.delete(D.pointerId),i.pen?.up(D);return}if(b&&D.pointerId===b.id){let fe=Math.hypot(D.clientX-b.sx,D.clientY-b.sy)<yp,se=performance.now()-b.t<450;if(b=null,D.type==="pointerup"&&fe&&se&&He()&&!i.interact.useAt(D.clientX,D.clientY)&&!x&&t.requestPointerLock)try{let ye=t.requestPointerLock();ye&&ye.catch&&ye.catch(()=>{x=!0})}catch{x=!0}return}if(R&&D.pointerId===R.id){R=null,ne();return}let ie=E.get(D.pointerId);if(ie){E.delete(D.pointerId);let fe=Math.hypot(D.clientX-ie.sx,D.clientY-ie.sy)<yp;D.type==="pointerup"&&fe&&performance.now()-ie.t<t_&&He()&&i.interact.useAt(D.clientX,D.clientY,14)}};t.addEventListener("pointerup",Y),t.addEventListener("pointercancel",Y),t.addEventListener("contextmenu",D=>D.preventDefault());for(let D of["gesturestart","gesturechange","gestureend"])document.addEventListener(D,ie=>ie.preventDefault());t.addEventListener("touchmove",D=>D.preventDefault(),{passive:!1});let pe=0;return document.addEventListener("touchend",D=>{let ie=performance.now();ie-pe<320&&D.preventDefault(),pe=ie},{passive:!1}),Te}var nu=68,a_=.04,l_=6e4,c_=["shadows","gi","env"];function wp({canvas:i,params:e}){let t=np({start:e.time,speed:e.speed}),n=Yl(t.now()),s=ep(tp(Co,e,n.elevation)),r=rp(i,e),o=new Ci;o.name="\uBC29";let a=new Wt(nu,4/3,a_,l_);a.rotation.order="YXZ",a.name="\uB208",o.add(a);let l=new Set,c=new Set,u={shadows:0,gi:0,env:0},h=new Map,f=0,d={params:e,layout:Co,canvas:i,renderer:r.renderer,view:r,quality:r.quality,scene:o,camera:a,state:s,time:t,sun:{azimuth:n.azimuth,elevation:n.elevation,dir:new N(0,1,0),illuminance:0,color:new Re(1,1,1),isUp:n.elevation>0},materials:ap(),weather:$f({params:e,time:t,site:ti}),hud:null,collision:null,interact:null,player:null,versions:u,invalidate(m="all"){let y=m==="all"?c_:[m];for(let p of y)p in u&&u[p]++;for(let p of[...c])p(m)},onInvalidate(m){return c.add(m),()=>c.delete(m)},onUpdate(m){return l.add(m),()=>l.delete(m)},runUpdaters(m){for(let y of[...l])y(m,d)},busy(m="\uC900\uBE44"){let y=++f;return h.set(y,m),()=>h.delete(y)},get busyCount(){return h.size},get busyList(){return[...h.values()]}};return r.onContextRestored(()=>d.invalidate("all")),d.hud=dp(d),d.collision=pp(Co),d.interact=mp(d),d.player=bp(d),d}var su={};ln(su,{create:()=>g_});var Po=new N;function Hn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Po.copy(e),Po[n]=0,Po.normalize();let c=.5*o/(o+a),u=1-Po.angleTo(i)/l;return Math.sign(Po[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Kl=class i extends At{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,u=new N(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,y=new N,p=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:y.set(1,0,0),d[_+0]=Hn(y,c,"z","y",r,n),d[_+1]=1-Hn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[_+0]=1-Hn(y,c,"z","y",r,n),d[_+1]=1-Hn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[_+0]=1-Hn(y,c,"x","z",r,e),d[_+1]=Hn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[_+0]=1-Hn(y,c,"x","z",r,e),d[_+1]=1-Hn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[_+0]=1-Hn(y,c,"x","y",r,e),d[_+1]=1-Hn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[_+0]=Hn(y,c,"x","y",r,e),d[_+1]=1-Hn(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function ke(i,e,t,n,s,r,o,a,l={}){let c=t-e,u=s-n,h=o-r,f=l.r?Math.min(l.r,c/2.01,u/2.01,h/2.01):0,d=f>0?new Kl(c,u,h,3,f):new At(c,u,h),m=(e+t)/2,y=(n+s)/2,p=(r+o)/2,g=d.attributes.position,_=d.attributes.normal,v=d.attributes.uv;for(let S=0;S<g.count;S++){let w=Math.abs(_.getX(S)),x=Math.abs(_.getY(S)),b=Math.abs(_.getZ(S)),R=m+g.getX(S),E=y+g.getY(S),C=p+g.getZ(S);w>=x&&w>=b?v.setXY(S,C,E):x>=b?v.setXY(S,R,C):v.setXY(S,R,E)}let M=new Ye(d,a);return M.position.set(m,y,p),M.castShadow=l.cast!==!1,M.receiveShadow=l.recv!==!1,l.name&&(M.name=l.name),l.moving||(M.userData.static=!0),i.add(M),M}function cn(i,e,t,n,s,r,o,a,l={}){let c=new Ye(new Cn(e,t,n,l.segments??24),s);return c.position.set(r,o,a),c.castShadow=l.cast!==!1,c.receiveShadow=l.recv!==!1,l.name&&(c.name=l.name),l.moving||(c.userData.static=!0),i.add(c),c}var jl=i=>Object.fromEntries(i.WALLS.map(e=>[e.id,e]));function Jl(i,e){if(i.along==="x"){let s=e[2]>0?i.z0:i.z1,r=e[2]>0?1:-1;return(o,a,l,c,u,h)=>[o,a,l,c,Math.min(s+r*u,s+r*h),Math.max(s+r*u,s+r*h)]}let t=e[0]>0?i.x0:i.x1,n=e[0]>0?1:-1;return(s,r,o,a,l,c)=>[Math.min(t+n*l,t+n*c),Math.max(t+n*l,t+n*c),o,a,s,r]}function Tp(i,e){return[...i.WINDOWS.filter(t=>t.wall===e).map(t=>({a0:t.a0,a1:t.a1,y0:t.sill,y1:t.head,kind:"window"})),...i.DOORS.filter(t=>t.wall===e).map(t=>({a0:t.a0,a1:t.a1,y0:0,y1:t.head,kind:"door"}))].sort((t,n)=>t.a0-n.a0)}var Nn=.06,wt=.04,Ap=.05,Ji=.004,Io=.05,h_=1.45,Ql=.0215,iu=.025,u_=.0022,$l=.002,ec=.022,d_=24,f_=.12,{clamp:Ep,lerp:p_,smoothstep:Rp}=Ln;function m_(i){let e=new mn(i,iu,1,6);e.rotateX(-Math.PI/2);let t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getZ(n)/(iu/2);t.setY(n,u_*(1-s*s))}return e.computeVertexNormals(),e}function g_(i){let e=i.layout,t=jl(e),n=new Qe;n.name="\uCC3D";let s=i.materials.get("windowFrame"),r=new Rn({visible:!1}),o=new zt;o.rotation.order="YXZ";let a=[];for(let l of e.WINDOWS){let c=t[l.wall],u=Jl(c,l.facing),h=(ve,ne,Ue,be,Ie,I,T,Y)=>ke(n,...u(ve,ne,Ue,be,Ie,I),T,{name:l.name,...Y}),f=(l.a0+l.a1)/2;h(l.a0,l.a1,l.sill,l.sill+Nn,.06,.17,s),h(l.a0,l.a1,l.head-Nn,l.head,.06,.17,s),h(l.a0,l.a0+Nn,l.sill,l.head,.06,.17,s),h(l.a1-Nn,l.a1,l.sill,l.head,.06,.17,s);let d=l.sill+Nn,m=l.head-Nn,y=(ve,ne,Ue,be,Ie=[])=>{let I=(...fe)=>{let se=p(...fe);return Ie.push(se),se};I(ve,ne,d,d+wt,Ue,be,s),I(ve,ne,m-wt,m,Ue,be,s),I(ve,ve+wt,d+wt,m-wt,Ue,be,s),I(ne-wt,ne,d+wt,m-wt,Ue,be,s);let T=(Ue+be)/2;I(ve+wt,ne-wt,d+wt,m-wt,T-.002,T+.002,i.materials.get("glass"),{cast:!1,recv:!1}).userData.noAO=!0;let Y=i.materials.get("gasket"),pe=T-.006,D=T-.002,ie={cast:!1};return I(ve+wt,ne-wt,d+wt,d+wt+Ji,pe,D,Y,ie),I(ve+wt,ne-wt,m-wt-Ji,m-wt,pe,D,Y,ie),I(ve+wt,ve+wt+Ji,d+wt+Ji,m-wt-Ji,pe,D,Y,ie),I(ne-wt-Ji,ne-wt,d+wt+Ji,m-wt-Ji,pe,D,Y,ie),Ie},p=(ve,ne,Ue,be,Ie,I,T,Y)=>h(ve,ne,Ue,be,Ie,I,T,{moving:!0,...Y}),g=f+Ap/2,_=y(l.a0+Nn,g,.07,.105);y(f-Ap/2,l.a1-Nn,.115,.15);let v=i.materials.get("latch"),M=Math.min(h_,(d+m)/2);_.push(p(g-wt+.004,g-.004,M-.02,M+.02,.058,.07,v,{cast:!1,r:.003})),_.push(p(g-wt-.012,g-wt+.016,M-.007,M+.007,.05,.058,v,{cast:!1,r:.004}));let S=`window.${l.id}.open`,w=Math.min(g-(l.a0+Nn)-.03,l.a1-Nn-g),x=c.along==="x"?"x":"z",b=p(g-wt-.045,g+.005,M-.12,M+.12,-.008,.05,r,{cast:!1,recv:!1});b.name=`${l.name} \uC5EC\uB2EB\uB294 \uC190\uC7A1\uC774`,b.userData.noAO=!0,_.push(b);let R=_.map(ve=>ve.position[x]),E=i.state.get(S)?1:0,C=()=>{let ve=Rp(E,0,1);_.forEach((ne,Ue)=>{ne.position[x]=R[Ue]+w*ve})};C(),i.interact.add(b,{id:`window.${l.id}`,label:()=>i.state.get(S)?"\uCC3D \uB2EB\uAE30":"\uCC3D \uC5F4\uAE30",onUse:()=>i.state.set(S,!i.state.get(S))}),a.push(ve=>{let ne=i.state.get(S)?1:0;if(E===ne)return;let Ue=ve/e.WINDOW_OPEN_SEC;E=E<ne?Math.min(ne,E+Ue):Math.max(ne,E-Ue),C(),E===ne?i.invalidate("all"):i.invalidate("shadows")});let P=h(l.a0+Nn,g,d,m,.156,.158,i.materials.get("insectScreen"),{cast:!1,recv:!1,name:`${l.name} \uBC29\uCDA9\uB9DD`});P.userData.noAO=!0,h(l.a0+Nn,g,d,d+.015,.152,.162,s,{cast:!1}),h(l.a0+Nn,g,m-.015,m,.152,.162,s,{cast:!1}),h(g-.015,g,d+.015,m-.015,.152,.162,s,{cast:!1}),h(l.a0-.06,l.a1+.06,l.sill-.03,l.sill+.002,-.05,.06,s);let F=i.materials.get("moulding"),U={cast:!1};if(h(l.a0-Io,l.a1+Io,l.head,l.head+Io,-.01,0,F,U).userData.noAO=!0,h(l.a0-Io,l.a0,l.sill+.002,l.head,-.01,0,F,U).userData.noAO=!0,h(l.a1,l.a1+Io,l.sill+.002,l.head,-.01,0,F,U).userData.noAO=!0,!l.blind)continue;let k=`blind.${l.id}.raised`,G=`blind.${l.id}.t`,z=l.head-l.sill,Z=l.head-.045,O=.003/z,L=Math.floor((Z-(l.sill+.003+ec+.004))/Ql)+1,q=(l.head-.033-(ec+L*$l)-l.sill)/z,oe=ve=>Ep(ve,O,q),ue=ve=>l.sill+z*ve,J=ve=>Ep(Math.floor((Z+Ql-ue(ve)-ec-.004-L*$l)/(Ql-$l)),0,L);h(l.a0+.01,l.a1-.01,l.head-.03,l.head,.005,.04,s);let ce=h(l.a0+.012,l.a1-.012,0,1,.006,.035,s,{moving:!0}),B=c.along==="x",W=new Mn(m_(l.a1-l.a0-.024),i.materials.get("blindSlat"),L);W.name=`${l.name} \uBE14\uB77C\uC778\uB4DC`,W.castShadow=!0,W.receiveShadow=!0;let[H,j,,,ae,Q]=u(l.a0,l.a1,0,1,.008,.033),xe=(i.state.get(`blind.${l.id}.tiltDeg`)??l.blind.tiltDeg)+d_,he=B?l.facing[2]:-l.facing[0];n.add(W);let de=i.materials.get("blindSlat"),we=l.a1-l.a0-.024,De=[];for(let ve of[1/6,1/2,5/6]){let ne=l.a0+.012+we*ve;for(let Ue of[-1,1]){let be=h(ne-.001,ne+.001,0,1,.02,.022,de,{cast:!1,moving:!0});De.push({mesh:be,u:ne,side:Ue})}}let _e=(.008+.033)/2,Te=l.a1-.03,He=l.a0+.03;h(Te-.001,Te+.001,l.sill+.3,l.head-.03,.001,.003,de,{cast:!1}),h(Te-.005,Te+.005,l.sill+.27,l.sill+.3,-.003,.007,i.materials.get("plasticWhite"),{cast:!1,r:.004}),h(He-.003,He+.003,l.head-.03-.7,l.head-.03,.001,.007,i.materials.get("plasticWhite"),{cast:!1,r:.0025});let Ge=oe(i.state.get(k)??l.blind.raised),Ke=()=>{let ve=J(Ge),ne=ec+(L-ve)*$l;ce.scale.y=ne,ce.position.y=ue(Ge)+ne/2;let Ue=1-Rp(Ge,O,f_);o.rotation.y=B?0:Math.PI/2,o.rotation.x=Ln.degToRad(p_(xe,e.BLIND.closedTiltDeg,Ue))*he;for(let T=0;T<ve;T++)o.position.set((H+j)/2,Z-T*Ql,(ae+Q)/2),o.updateMatrix(),W.setMatrixAt(T,o.matrix);W.count=ve,W.visible=ve>0;let be=l.head-.03,Ie=ce.position.y+ne/2,I=iu/2*Math.cos(o.rotation.x);for(let T of De){let[Y,pe,,,D,ie]=u(T.u,T.u,0,1,_e+T.side*I,_e+T.side*I);T.mesh.visible=ve>0&&be>Ie,T.mesh.scale.y=Math.max(.001,be-Ie),T.mesh.position.set((Y+pe)/2,(be+Ie)/2,(D+ie)/2)}W.instanceMatrix.needsUpdate=!0,W.boundingSphere=null,W.boundingBox=null};Ke(),i.state.set(G,Ge);let tt=e.BLIND.stops,et=()=>{let ve=i.state.get(k)??l.blind.raised,ne=0;for(let Ue=1;Ue<tt.length;Ue++)Math.abs(tt[Ue]-ve)<Math.abs(tt[ne]-ve)&&(ne=Ue);return ne},K=ve=>{let ne=et();return ne>=tt.length-1?ne-1:ne<=0?ne+1:ve&&ve.y<ue(Ge)?ne-1:ne+1},ct=h(l.a0,l.a1,l.sill,l.head,-.004,.045,r,{cast:!1,recv:!1,moving:!0});ct.name=`${l.name} \uBE14\uB77C\uC778\uB4DC \uB204\uB974\uB294 \uC790\uB9AC`,ct.userData.noAO=!0,i.interact.add(ct,{id:`blind.${l.id}`,label:({point:ve}={})=>K(ve)>et()?"\uBE14\uB77C\uC778\uB4DC \uC62C\uB9AC\uAE30":"\uBE14\uB77C\uC778\uB4DC \uB0B4\uB9AC\uAE30",onUse:({point:ve}={})=>i.state.set(k,tt[K(ve)])});let Oe=0;a.push(ve=>{let ne=oe(i.state.get(k)??l.blind.raised);if(Ge===ne)return;let Ue=ve/e.BLIND.seconds;Ge=Ge<ne?Math.min(ne,Ge+Ue):Math.max(ne,Ge-Ue),Ke(),i.state.set(G,Ge),Ge===ne?i.invalidate("all"):Oe++%3===0&&i.invalidate("shadows")})}return{object3d:n,update:l=>a.forEach(c=>c(l))}}var ru={};ln(ru,{create:()=>v_});var Cp=.85,x_=i=>i*i*(3-2*i);function v_(i){let e=i.layout,t=jl(e),n=new Qe;n.name="\uBB38";let s=[];for(let r of e.DOORS){let o=t[r.wall],a=r.kind==="entrance",l=a?e.ENTRANCE_DOOR_SPEC:e.DOOR_SPEC,c=l.jamb,u=l.leafThickness,h=o.along==="x"?o.z1-o.z0:o.x1-o.x0,f=Jl(o,[-r.swing[0],0,-r.swing[2]]),d=i.materials.get("doorFrame"),m=i.materials.get("doorLeaf"),y=d;a&&(m=i.materials.clone("doorLeaf"),m.color.set(14473422),m.roughness=.42,y=i.materials.clone("doorFrame"),y.color.set(9409173),y.roughness=.45);let p=(B,W,H,j,ae,Q,xe,he)=>ke(n,...f(B,W,H,j,ae,Q),xe,{name:`${r.name} \uD2C0`,...he});if(p(r.a0,r.a0+c,0,r.head,-.012,h+(a?0:.012),y),p(r.a1-c,r.a1,0,r.head,-.012,h+(a?0:.012),y),p(r.a0,r.a1,r.head-c,r.head,-.012,h+(a?0:.012),y),a&&p(r.a0,r.a1,0,l.threshold,-.012,h,y),l.casing){let B=o.faces??[],W=Math.max(...B.map(he=>he.a0)),H=Math.min(...B.map(he=>he.a1)),j=Math.min(l.casing,r.a0-W-.005),ae=Math.min(l.casing,H-r.a1-.005),Q=l.casingThickness,xe=r.head+l.casing;for(let[he,de]of[[-Q,0],[h,h+Q]])j>.01&&p(r.a0-j,r.a0,0,xe,he,de,d,{name:`${r.name} \uBB38\uC120`}),ae>.01&&p(r.a1,r.a1+ae,0,xe,he,de,d,{name:`${r.name} \uBB38\uC120`}),p(r.a0-Math.max(j,0),r.a1+Math.max(ae,0),r.head,xe,he,de,d,{name:`${r.name} \uBB38\uC120`})}let g=r.hingeAt==="a0"?r.a0+c:r.a1-c,_=r.hingeAt==="a0"?1:-1,v=r.a1-r.a0-2*c,[M,S,,,w,x]=f(g,g,0,0,0,0),b=new Qe;b.name=r.name,b.position.set((M+S)/2,0,(w+x)/2),n.add(b);for(let B of l.hingeHeights??[])cn(n,l.hingeRadius,l.hingeRadius,.1,i.materials.get("latch"),b.position.x,B,b.position.z,{cast:!1,segments:16,name:`${r.name} \uACBD\uCCA9`});let R=o.along==="x",E=r.swing[0],C=r.swing[2],P=Math.min(0,_*v),F=Math.max(0,_*v),U=R?ke(b,P,F,a?.02:l.floorGap,r.head-c-.003,Math.min(0,-C*u),Math.max(0,-C*u),m,{moving:!0,name:`${r.name} \uBB38\uC9DD`}):ke(b,Math.min(0,-E*u),Math.max(0,-E*u),l.floorGap??.02,r.head-c-.003,P,F,m,{moving:!0,name:`${r.name} \uBB38\uC9DD`}),k=i.materials.get("metalHandle"),G=i.materials.get("plasticDark"),z=(B,W,H,j,ae,Q,xe,he={})=>{let de=Math.min(_*B,_*W),we=Math.max(_*B,_*W);for(let De of a?[1]:[1,-1]){let _e=R?C:E,Te=De>0?_e*ae:-_e*u-_e*ae,He=De>0?_e*Q:-_e*u-_e*Q;R?ke(b,de,we,H,j,Math.min(Te,He),Math.max(Te,He),xe,{moving:!0,cast:!1,...he}):ke(b,Math.min(Te,He),Math.max(Te,He),H,j,de,we,xe,{moving:!0,cast:!1,...he})}},Z=l.handleHeight;if(z(v-.2,v-.06,Z-.012,Z+.008,.04,.058,k),z(v-.085,v-.06,Z-.014,Z+.01,0,.045,k),a){z(v-.135,v-.06,l.lockHeight-.08,l.lockHeight+.14,0,.042,G,{r:.01}),z(.04,.3,r.head-c-.1,r.head-c-.04,0,.06,k),z(.28,.6,r.head-c-.047,r.head-c-.032,.03,.045,k);let B=R?C:E;for(let[W,H,j,ae]of[[.0175,0,.008,i.materials.get("latch")],[.0075,.008,.011,G]]){let Q=new Ye(new Cn(W,W,j-H,24),ae),xe=B*(H+j)/2,he=_*v/2;R?(Q.position.set(he,l.peepholeHeight,xe),Q.rotation.x=Math.PI/2):(Q.position.set(xe,l.peepholeHeight,he),Q.rotation.z=Math.PI/2),b.add(Q)}z(v-.14,v-.05,l.latchHeight-.02,l.latchHeight+.02,0,.03,k),z(v-.122,v-.088,l.lockHeight-.065,l.lockHeight-.031,.042,.058,k),z(v-.146,v-.064,l.lockHeight+.028,l.lockHeight+.031,.042,.0435,k),z(v-.118,v-.092,l.lockHeight+.062,l.lockHeight+.074,.042,.046,k),z(v-.105,v-.04,Z-.04,Z+.036,0,.006,k),z(.01,v-.01,.02,.035,0,.004,G)}let O=Math.sign(R?-C*_:E*_),L=(r.openDeg??90)*Math.PI/180,q=i.state.get(`door.${r.id}.open`)?1:0,oe=0,ue=!1,J=0,ce=(B=!0)=>{let W=O*L*x_(q)+(oe>0?Math.sin(oe*40)*.012*oe:0);b.rotation.y=W;let H=Math.cos(b.rotation.y),j=Math.sin(b.rotation.y),ae=R?_*v:0,Q=R?0:_*v;if(!B){i.collision.setDynamic(r.id,null);return}i.collision.setDynamic(r.id,{type:"segment",x0:b.position.x,z0:b.position.z,x1:b.position.x+ae*H+Q*j,z1:b.position.z-ae*j+Q*H,thickness:u})};ce(),i.state.set(`door.${r.id}.t`,q),i.interact.add(b,{id:`door.${r.id}`,label:()=>i.state.get(`door.${r.id}.locked`)?"\uC7A0\uAE34 \uBB38":i.state.get(`door.${r.id}.open`)?"\uBB38 \uB2EB\uAE30":"\uBB38 \uC5F4\uAE30",onUse:()=>{if(i.state.get(`door.${r.id}.locked`)){oe=1,i.hud.toast("\uBB38\uC774 \uC7A0\uACA8 \uC788\uC5B4\uC694");return}i.state.set(`door.${r.id}.open`,!i.state.get(`door.${r.id}.open`))}}),s.push(B=>{let W=i.state.get(`door.${r.id}.open`)&&!i.state.get(`door.${r.id}.locked`)?1:0;if(!(q!==W||oe>0))return;q<W?q=Math.min(W,q+B/Cp):q>W&&(q=Math.max(W,q-B/Cp)),oe>0&&(oe=Math.max(0,oe-B/.4)),ce(q===W),i.state.set(`door.${r.id}.t`,q),q===W&&oe===0?(i.invalidate(ue?"all":"shadows"),ue=!1):q!==W&&(ue=!0,J++%3===0&&i.invalidate("shadows"))})}return{object3d:n,update:r=>s.forEach(o=>o(r))}}var ou={};ln(ou,{create:()=>S_});var y_=1.15,__=.015,M_=.93;function S_(i){let e=i.layout,t=e.CEILING_H,n=new Qe;n.name="\uB4F1\uACFC \uC2A4\uC704\uCE58";for(let s of e.LIGHTS.filter(r=>r.kind==="ceiling")){let r=s.size/2,o=i.materials.clone("ledDiffuser"),a=o.color.clone(),l=i.materials.get("lampFrame"),c=__,u=t-.04;ke(n,s.x-r,s.x+r,u,t-.001,s.z-r,s.z-r+c,l,{cast:!1}),ke(n,s.x-r,s.x+r,u,t-.001,s.z+r-c,s.z+r,l,{cast:!1}),ke(n,s.x-r,s.x-r+c,u,t-.001,s.z-r+c,s.z+r-c,l,{cast:!1}),ke(n,s.x+r-c,s.x+r,u,t-.001,s.z-r+c,s.z+r-c,l,{cast:!1}),ke(n,s.x-r+c,s.x+r-c,t-.032,t-.002,s.z-r+c,s.z+r-c,o,{cast:!1,name:s.name});let h=f=>{o.emissiveIntensity=f?y_:0,o.color.copy(a),f||o.color.multiplyScalar(M_)};h(i.state.get(`light.${s.id}.on`)),i.state.on(`light.${s.id}.on`,h)}for(let s of e.SWITCHES){let r=new Qe;r.name="\uC2A4\uC704\uCE58",r.position.set(s.x,s.y,s.z),r.rotation.y=Math.atan2(s.face[0],s.face[2]),n.add(r),ke(r,-.035,.035,-.06,.06,0,.008,i.materials.get("switchPlate"),{cast:!1,moving:!0,r:.003});let o=ke(r,-.028,.028,-.037,.037,.006,.014,i.materials.get("plasticWhite"),{cast:!1,moving:!0,r:.002}),a=i.materials.clone("switchLed");ke(r,-.004,.004,-.05,-.04,.008,.0095,a,{cast:!1,moving:!0});let l=`light.${s.light}.on`,c=u=>{o.rotation.x=u?-.14:.14,a.emissiveIntensity=u?0:.7};c(i.state.get(l)),i.state.on(l,c),i.interact.add(r,{id:s.id,label:()=>i.state.get(l)?"\uBD88 \uB044\uAE30":"\uBD88 \uCF1C\uAE30",onUse:()=>i.state.set(l,!i.state.get(l))})}for(let s of e.OUTLETS){let r=new Qe;r.name="\uCF58\uC13C\uD2B8",r.position.set(s.x,s.y,s.z),r.rotation.y=Math.atan2(s.face[0],s.face[2]),n.add(r),ke(r,-.035,.035,-.06,.06,0,.008,i.materials.get("switchPlate"),{cast:!1,moving:!0,r:.003});let o=(a,l,c,u,h=0,f=0)=>{let d=cn(r,a,a,l,u,h,f,c,{cast:!1,moving:!0,segments:24});d.rotation.x=Math.PI/2};for(let a of[-.026,.026]){o(.019,.002,.0085,i.materials.get("gasket"),0,a),o(.0165,.002,.0089,i.materials.get("plasticWhite"),0,a);for(let l of[-.0095,.0095])o(.0025,.0012,.0097,i.materials.get("plasticDark"),l,a)}}return{object3d:n}}var au={};ln(au,{create:()=>b_});function b_(i){let e=i.layout.FURNITURE.desk,t=i.materials.get("furnitureWhite"),n=new Qe;return n.name=e.name,ke(n,e.x0,e.x1,e.h-.028,e.h,e.z0,e.z1,t,{r:.004}),ke(n,e.x0+.04,e.x0+.065,0,e.h-.028,e.z0+.04,e.z1-.04,t),ke(n,e.x1-.065,e.x1-.04,0,e.h-.028,e.z0+.04,e.z1-.04,t),ke(n,e.x0+.065,e.x1-.065,e.h-.33,e.h-.028,e.z0+.06,e.z0+.078,t),{object3d:n}}var lu={};ln(lu,{create:()=>w_});function w_(i){let e=i.layout.FURNITURE.chair,t=i.materials.clone("chairFabric");t.color.set(12896204);let n=i.materials.get("plasticDark"),s=new Qe;s.name=e.name,s.position.set(e.x,0,e.z),s.rotation.y=e.yawDeg*Math.PI/180;let r={moving:!0};ke(s,-.23,.23,e.seatH-.07,e.seatH,-.23,.23,t,{r:.03,...r});let o=new Ye(T_(),t);o.position.set(0,e.seatH+.13,.225),o.castShadow=o.receiveShadow=!0,s.add(o),ke(s,-.02,.02,e.seatH-.02,e.seatH+.2,.2,.235,n,r),cn(s,.026,.026,e.seatH-.15,i.materials.get("chrome"),0,(e.seatH-.07+.08)/2+.01,0,r),cn(s,.05,.05,.05,n,0,.0825,0,r),ke(s,-.1,.1,e.seatH-.11,e.seatH-.07,-.1,.1,n,r);let a=new fs(.03,12,8);for(let h=0;h<5;h++){let f=new Qe;f.rotation.y=h*Math.PI*2/5,s.add(f),ke(f,-.022,.022,.065,.1,0,.3,n,r);let d=new Ye(a,n);d.position.set(0,.035,.29),d.castShadow=!0,f.add(d)}let l="furniture:chair",c=0,u=h=>{c-=h,c<=0&&(c=.1,i.invalidate("shadows"))};return i.interact.add(s,{id:"chair",label:()=>i.player?.resting?null:"\uC758\uC790\uC5D0 \uC549\uAE30",onUse:()=>{i.player?.resting||(i.collision.ignore(l,!0),i.player.sit({x:s.position.x,z:s.position.z,eyeY:e.seatH+e.seatedEye,roll:e.rollSpeed,radius:e.radius,onMove(h,f){s.position.x=h,s.position.z=f,u(1/60)},onStand(){i.collision.moveFurniture(l,s.position.x,s.position.z),i.collision.ignore(l,!1)},onYaw(h,f){let d=h-s.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),!(Math.abs(d)<1e-4)&&(s.rotation.y+=d*(1-Math.exp(-f*10)),u(f))},standAt(h){let f=[];for(let d of[0,1,-1,2,-2,3,-3,4]){let m=h+d*Math.PI/4;f.push({x:s.position.x-Math.sin(m)*e.standOff,z:s.position.z-Math.cos(m)*e.standOff})}return f}}))}}),{object3d:s}}function T_(){let s=new At(.42,.48,.03,20,16,1),r=s.attributes.position,o=s.attributes.uv;for(let a=0;a<r.count;a++){let l=r.getX(a),c=r.getY(a)+.48/2,u=r.getZ(a),h=c/.48;l*=.78+.22*Math.sqrt(h);let f=.42/2*(.78+.22*Math.sqrt(h)),d=Math.abs(l)-(f-.12);d>0&&(c=Math.min(c,.48-.12+Math.sqrt(Math.max(0,.12*.12-d*d)))),u-=.9*l*l+.018*Math.sin(Math.PI*Math.min(1,h*1.6)),r.setXYZ(a,l,c,u),o.setXY(a,l,c)}return s.computeVertexNormals(),s}var cu={};ln(cu,{create:()=>R_});var A_=95,Pp=.7,E_=i=>i*i*(3-2*i);function R_(i){let e=i.layout.FURNITURE.wardrobe,t=i.materials.get("furnitureWhite"),n=i.materials.get("metalHandle"),s=.018,r=.07,o=.02,a=e.x0+o,l=new Qe;l.name=e.name;let c=new Qe;c.name="\uC637\uC7A5 \uBAB8\uD1B5",l.add(c),ke(c,a,e.x1,r,e.h,e.z0,e.z0+s,t),ke(c,a,e.x1,r,e.h,e.z1-s,e.z1,t),ke(c,a,e.x1,e.h-s,e.h,e.z0+s,e.z1-s,t),ke(c,a,e.x1,r,r+s,e.z0+s,e.z1-s,t),ke(c,e.x1-.008,e.x1,r+s,e.h-s,e.z0+s,e.z1-s,t),ke(c,a+.03,e.x1,0,r,e.z0+.01,e.z1-.01,t),ke(c,a+.01,e.x1-.008,1.74,1.74+s,e.z0+s,e.z1-s,t),cn(c,.012,.012,e.z1-e.z0-2*s,n,(a+e.x1)/2,1.64,(e.z0+e.z1)/2).rotation.x=Math.PI/2;let u=(e.z1-e.z0)/2-.0035,h=["north","south"].map(m=>{let y=m==="north"?1:-1,p=m==="north"?e.z0+.002:e.z1-.002,g=new Qe;g.name=`\uC637\uC7A5 \uBB38 (${m==="north"?"\uBD81\uCABD":"\uB0A8\uCABD"})`,g.position.set(a,0,p),l.add(g);let _={moving:!0};ke(g,-o,0,r+.01,e.h-.004,Math.min(0,y*u),Math.max(0,y*u),t,{..._,r:.003});let v=i.materials.get("latch");for(let C of[.25,1.85]){cn(g,.0175,.0175,.004,v,.002,C,y*.03,{..._,cast:!1,segments:16}).rotation.z=Math.PI/2;let P=m==="north"?e.z0+s:p-.032,F=m==="north"?p+.032:e.z1-s;ke(c,a+.004,a+.045,C-.01,C+.01,P,F,v,{cast:!1})}let M=y*(u-.045),S=y*(u-.03);ke(g,-o-.02,-o,.95,1.2,Math.min(M,S),Math.max(M,S),n,_);let w=`wardrobe.${m}.open`,x=`wardrobe.${m}`,b=i.state.get(w)?1:0,R=0,E=(C=!0)=>{let P=-y*(A_*Math.PI/180)*E_(b);if(g.rotation.y=P,!C||b===0){i.collision.setDynamic(x,null);return}i.collision.setDynamic(x,{type:"segment",x0:a,z0:p,x1:a+y*u*Math.sin(P),z1:p+y*u*Math.cos(P),thickness:o})};return E(),i.interact.add(g,{id:x,label:()=>i.state.get(w)?"\uC637\uC7A5 \uB2EB\uAE30":"\uC637\uC7A5 \uC5F4\uAE30",onUse:()=>i.state.set(w,!i.state.get(w))}),C=>{let P=i.state.get(w)?1:0;if(b===P)return;b=b<P?Math.min(P,b+C/Pp):Math.max(P,b-C/Pp);let F=b===P;E(F),F?i.invalidate("all"):R++%3===0&&i.invalidate("shadows")}}),f=["wardrobe.north.open","wardrobe.south.open"],d=()=>f.some(m=>i.state.get(m));return i.interact.add(c,{id:"wardrobe.body",reach:i.layout.PLAYER.reach+(e.x1-e.x0),label:()=>d()?"\uC637\uC7A5 \uB2EB\uAE30":"\uC637\uC7A5 \uC5F4\uAE30",onUse:()=>{let m=!d();for(let y of f)i.state.set(y,m)}}),{object3d:l,update:m=>h.forEach(y=>y(m))}}var hu={};ln(hu,{create:()=>C_});function C_(i){let e=i.layout.FURNITURE.bookshelf,t=i.materials.get("furnitureWhite"),n=.018,s=(e.z0+e.z1)/2,r=new Qe;r.name=e.name;for(let a of[e.z0,s-n/2,e.z1-n])ke(r,e.x0,e.x1,0,e.h,a,a+n,t);ke(r,e.x1-.008,e.x1,0,e.h,e.z0,e.z1,t),ke(r,e.x0+.01,e.x0+.028,0,.06,e.z0+n,e.z1-n,t);let o=(e.h-.06-n)/5;for(let a=0;a<=5;a++){let l=.06+a*o;ke(r,e.x0+.002,e.x1-.008,l,l+n,e.z0+n,s-n/2,t),ke(r,e.x0+.002,e.x1-.008,l,l+n,s+n/2,e.z1-n,t)}return{object3d:r}}var uu={};ln(uu,{create:()=>P_});function P_(i){let e=i.layout.FURNITURE.bed,t=i.materials.get("furnitureWhite"),n=new Qe;n.name=e.name;let s=e.head==="east",r=h=>s?e.x1-h:e.x0+h,o=(h,f)=>[Math.min(r(h),r(f)),Math.max(r(h),r(f))],a=e.x1-e.x0;ke(n,...o(.04,a),.1,.27,e.z0+.005,e.z1,t,{r:.006}),ke(n,...o(.04,a-.05),0,.1,e.z0+.05,e.z1-.05,t,{r:.004}),ke(n,...o(0,.04),0,.92,e.z0+.005,e.z1,t,{r:.006}),ke(n,...o(.05,a-.012),.27,.48,e.z0+.015,e.z1-.012,i.materials.get("mattress"),{r:.05}),ke(n,...o(.62,a+.03),.33,.545,e.z0+.012,e.z1+.035,i.materials.get("bedding"),{r:.04}),ke(n,...o(.56,.7),.33,.565,e.z0+.012,e.z1+.035,i.materials.get("bedding"),{r:.045});let[l,c]=o(.1,.5),u=new Ye(I_(c-l,.13,e.z1-e.z0-.32),i.materials.get("pillow"));return u.position.set((l+c)/2,.47,(e.z0+e.z1)/2),u.castShadow=u.receiveShadow=!0,u.userData.static=!0,n.add(u),i.interact.add(n,{id:"bed",label:()=>i.player?.resting?null:"\uCE68\uB300\uC5D0 \uB215\uAE30",onUse:()=>{if(i.player?.resting)return;let h=(e.z0+e.z1)/2,f=e.z1+e.standOff;i.player.lie({x:r(e.headAt),z:h,eyeY:e.lyingEye,head:new N(s?1:-1,0,0),standAt:()=>[r(.7),r(1.2),r(.3),r(1.7)].map(d=>({x:d,z:f})).concat([{x:s?e.x0-e.standOff:e.x1+e.standOff,z:h}]),standYaw:Math.PI})}}),{object3d:n}}function I_(i,e,t){let n=new At(i,e,t,10,4,14),s=n.attributes.position,r=n.attributes.uv;for(let o=0;o<s.count;o++){let a=s.getX(o),l=s.getY(o),c=s.getZ(o),u=2*a/i,h=2*c/t,f=.35+.65*Math.sqrt(Math.max(0,1-u*u))*Math.sqrt(Math.max(0,1-h*h)),d=l/e*f*e+e*f/2;s.setXYZ(o,a*(1-.05*h*h),d,c*(1-.04*u*u)),r.setXY(o,a+c,d)}return n.computeVertexNormals(),n}var du={};ln(du,{create:()=>L_});function L_(i){let e=i.layout,t=e.LIGHTS.find(d=>d.id==="desk-lamp");if(!t)return null;let n=i.materials.get("lampBody"),s=i.materials.clone("ledDiffuser"),r=new Qe;r.name=t.name,r.position.set(t.x,e.FURNITURE.desk.h,t.z);let o={moving:!0};cn(r,.075,.08,.016,n,0,.008,0,o),cn(r,.008,.008,.36,n,0,.19,0,o),cn(r,.007,.007,.22,n,-.09,.39,0,o).rotation.z=1.15;let a=cn(r,.03,.075,.1,n,-.2,.39,0,o);a.rotation.z=-.25,cn(a,.06,.06,.006,s,0,-.053,0,{...o,cast:!1});for(let[d,m]of[[0,.345],[-.19,.435]])cn(r,.012,.012,.02,n,d,m,0,o).rotation.x=Math.PI/2;let l=`light.${t.id}.on`,c=d=>{s.emissiveIntensity=d?2.2:0};c(i.state.get(l)),i.state.on(l,c),i.interact.add(r,{id:t.id,label:()=>i.state.get(l)?"\uC2A4\uD0E0\uB4DC \uB044\uAE30":"\uC2A4\uD0E0\uB4DC \uCF1C\uAE30",onUse:()=>i.state.set(l,!i.state.get(l))});let u=new Qe;u.name=t.name,u.add(r);let h=e.FURNITURE.desk,f=e.OUTLETS.find(d=>d.room==="desk");if(f){let d=f.x+f.face[0]*.012,m=h.h+.003,y=f.y-.026,p=[[t.x+.05,m,t.z+.04],[d-.03,m,t.z+.12],[d,m,h.z1-.12],[d,m,h.z1-.01],[d,h.h-.05,h.z1+.03],[d,.2,h.z1+.04],[d,.004,h.z1+.09],[d,.004,f.z-.12],[d,y-.06,f.z-.01],[d,y-.012,f.z]].map(([_,v,M])=>new N(_,v,M)),g=new Ye(new eo(new rr(p,!1,"centripetal"),140,.002,6),i.materials.get("plasticWhite"));g.name="\uC2A4\uD0E0\uB4DC \uC804\uC120",g.userData.static=!0,u.add(g),ke(u,Math.min(d,f.x)-.004,Math.max(d,f.x),y-.012,y+.012,f.z-.012,f.z+.012,i.materials.get("plasticWhite"),{cast:!1,r:.003})}return{object3d:u}}var fu={};ln(fu,{create:()=>D_});var Lo=class i extends Ye{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Re(t.color):new Re(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new En,h=new N,f=new N,d=new N,m=new Je,y=new N(0,0,-1),p=new gt,g=new N,_=new N,v=new gt,M=new Je,S=new bt(r,o,{samples:c,type:xt}),w=new pt({name:l.name!==void 0?l.name:"unspecified",uniforms:Gt.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=S.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=M,this.material=w,this.onBeforeRender=function(x,b,R){let E=this.getReflectionCamera(R);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(R.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),m.extractRotation(R.matrixWorld),y.set(0,0,-1),y.applyMatrix4(m),y.add(d),_.subVectors(f,y),_.reflect(h).negate(),_.add(f),E.position.copy(g),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(h),E.lookAt(_),E.far=R.far,E.updateMatrixWorld(),E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(E.projectionMatrix),M.multiply(E.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(E.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let P=E.projectionMatrix;E.isOrthographicCamera?(v.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],v.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],v.z=-R.far,v.w=1):(v.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],v.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],v.z=-1,v.w=(1+P.elements[10])/P.elements[14]),p.multiplyScalar(2/p.dot(v)),P.elements[2]=p.x,P.elements[6]=p.y,E.isOrthographicCamera?(P.elements[10]=p.z-a,P.elements[14]=p.w-1):(P.elements[10]=p.z+1-a,P.elements[14]=p.w),n.visible=!1;let F=x.getRenderTarget(),U=x.xr.enabled,k=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(S),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,E),x.xr.enabled=U,x.shadowMap.autoUpdate=k,x.setRenderTarget(F);let G=R.viewport;G!==void 0&&x.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};Lo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function D_(i){let e=i.layout,t=e.MIRROR;if(!t)return null;let n=e.WALLS.find(x=>x.id===t.wall),s=e.ROOMS[t.room],r=new Qe;r.name=t.name;let o=t.facing[0],a=o>0?n.x1:n.x0,l=Math.min(a,a+o*t.depth),c=Math.max(a,a+o*t.depth),u=i.materials.get("mirrorFrame"),h={r:.004,name:"\uAC70\uC6B8 \uD2C0"};ke(r,l,c,t.bottom+.001,t.top-.001,t.a0+.001,t.a1-.001,u,{name:"\uAC70\uC6B8 \uD2C0"});let f=Math.min(a,a+o*(t.depth+.007)),d=Math.max(a,a+o*(t.depth+.007));ke(r,f,d,t.bottom,t.bottom+t.frame,t.a0,t.a1,u,h),ke(r,f,d,t.top-t.frame,t.top,t.a0,t.a1,u,h),ke(r,f,d,t.bottom+t.frame,t.top-t.frame,t.a0,t.a0+t.frame,u,h),ke(r,f,d,t.bottom+t.frame,t.top-t.frame,t.a1-t.frame,t.a1,u,h);let m=i.quality.tier,y=m==="high"?1:m==="mid"?.75:.5,p=t.a1-t.a0-2*t.frame,g=t.top-t.bottom-2*t.frame,_=new Lo(new mn(p,g),{textureWidth:Math.round(720*y),textureHeight:Math.round(720*y*g/p),color:new Re().setRGB(.45,.465,.46),clipBias:.002,multisample:0});_.name="\uAC70\uC6B8 \uC720\uB9AC",_.rotation.y=o*Math.PI/2,_.position.set(a+o*(t.depth+.001),(t.bottom+t.top)/2,(t.a0+t.a1)/2),_.userData.noAO=!0,_.userData.skipGI=!0,r.add(_);let v=_.getReflectionCamera(i.camera);v.layers.enable(e.CHARACTER.layer),v.layers.enable(e.CHARACTER.headLayer);let M=e.DOORS.filter(x=>!e.WALLS.find(b=>b.id===x.wall).exterior),S=()=>{let x=i.camera.position;return x.x>=s.x0-.2&&x.x<=s.x1+.2&&x.z>=s.z0-.2&&x.z<=s.z1+.2?!0:M.some(b=>(i.state.get(`door.${b.id}.t`)??1)>.02)},w=_.onBeforeRender;return _.onBeforeRender=function(x,b,R){i.metering||b.overrideMaterial||R!==i.camera||!S()||w.call(this,x,b,R)},{object3d:r}}var wu={};ln(wu,{create:()=>G_});function N_(i,e,t,n,s){let r=(i-n[0])/s[0],o=(e-n[1])/s[1],a=(t-n[2])/s[2],l=Math.sqrt(r*r+o*o+a*a),c=r/s[0],u=o/s[1],h=a/s[2],f=Math.sqrt(c*c+u*u+h*h);return f<1e-9?-Math.min(s[0],s[1],s[2]):l*(l-1)/f}function U_(i,e,t,n,s,r,o){let a=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],u=a*a+l*l+c*c,h=r-o,f=u-h*h,d=1/u,m=i-n[0],y=e-n[1],p=t-n[2],g=m*a+y*l+p*c,_=g-u,v=m*u-a*g,M=y*u-l*g,S=p*u-c*g,w=v*v+M*M+S*S,x=g*g*u,b=_*_*u,R=Math.sign(h)*h*h*w;return Math.sign(_)*f*b>R?Math.sqrt(w+b)*d-o:Math.sign(g)*f*x<R?Math.sqrt(w+x)*d-r:(Math.sqrt(w*f*d)+g*h)*d-r}function Ip(i,e,t){if(t<=1e-6)return Math.min(i,e);let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25}var pu=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Lp=1;function Bt(i,e,t,n){let s=Math.max(e[0],e[1],e[2])*.1+n+.03;return{f:(r,o,a)=>N_(r,o,a,i,e),box:[i[0]-e[0]-s,i[1]-e[1]-s,i[2]-e[2]-s,i[0]+e[0]+s,i[1]+e[1]+s,i[2]+e[2]+s],k:n,bone:t}}function pi(i,e,t,n,s,r){let o=Math.max(t,n)+r+.03;return{f:(a,l,c)=>U_(a,l,c,i,e,t,n),box:[Math.min(i[0],e[0])-o,Math.min(i[1],e[1])-o,Math.min(i[2],e[2])-o,Math.max(i[0],e[0])+o,Math.max(i[1],e[1])+o,Math.max(i[2],e[2])+o],k:r,bone:s}}var Dp=(i,e,t,n)=>e>i.box[0]&&t>i.box[1]&&n>i.box[2]&&e<i.box[3]&&t<i.box[4]&&n<i.box[5];function tc(i,e,t,n){let s=Lp;for(let r of i)Dp(r,e,t,n)&&(s=Ip(s,r.f(e,t,n),r.k));return s}function mu(i,e,t,n){let s=Math.ceil((t[0]-e[0])/n)+1,r=Math.ceil((t[1]-e[1])/n)+1,o=Math.ceil((t[2]-e[2])/n)+1,a=[s,r,o],l=new Float32Array(s*r*o);for(let v=0,M=0;v<o;v++)for(let S=0;S<r;S++)for(let w=0;w<s;w++,M++)l[M]=i(e[0]+w*n,e[1]+S*n,e[2]+v*n);let c=(v,M,S)=>l[v+s*(M+r*S)],u=s-1,h=r-1,f=new Int32Array(u*h*(o-1)).fill(-1),d=[],m=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],y=new Float32Array(8);for(let v=0;v<o-1;v++)for(let M=0;M<r-1;M++)for(let S=0;S<s-1;S++){let w=0;for(let C=0;C<8;C++)y[C]=c(S+(C&1),M+(C>>1&1),v+(C>>2&1)),y[C]<0&&w++;if(w===0||w===8)continue;let x=0,b=0,R=0,E=0;for(let[C,P]of m){let F=y[C],U=y[P];if(F<0==U<0)continue;let k=F/(F-U);x+=(C&1)+((P&1)-(C&1))*k,b+=(C>>1&1)+((P>>1&1)-(C>>1&1))*k,R+=(C>>2&1)+((P>>2&1)-(C>>2&1))*k,E++}f[S+u*(M+h*v)]=d.length/3,d.push(e[0]+(S+x/E)*n,e[1]+(M+b/E)*n,e[2]+(v+R/E)*n)}let p=[],g=v=>f[v[0]+u*(v[1]+h*v[2])],_=[0,0,0];for(let v=0;v<3;v++){let M=(v+1)%3,S=(v+2)%3;for(let w=0;w<o;w++)for(let x=0;x<r;x++)for(let b=0;b<s;b++){if(_[0]=b,_[1]=x,_[2]=w,_[v]>=a[v]-1||_[M]<1||_[S]<1||_[M]>a[M]-2||_[S]>a[S]-2)continue;let R=c(b,x,w),E=[b,x,w];E[v]++;let C=c(E[0],E[1],E[2]);if(R<0==C<0)continue;let P=[..._];P[M]--,P[S]--;let F=[..._];F[S]--;let U=[..._];U[M]--;let k=g(P),G=g(F),z=g(_),Z=g(U);k<0||G<0||z<0||Z<0||(R<0?p.push(k,G,z,k,z,Z):p.push(k,z,G,k,Z,z))}}return{pos:d,tris:p}}function gu(i,e,t){let n=new Float32Array(e.length),s=[[1,-1,-1],[-1,-1,1],[-1,1,-1],[1,1,1]];for(let r=0;r<e.length;r+=3){let o=0,a=0,l=0;for(let[u,h,f]of s){let d=i(e[r]+u*t,e[r+1]+h*t,e[r+2]+f*t);o+=u*d,a+=h*d,l+=f*d}let c=Math.hypot(o,a,l)||1;n[r]=o/c,n[r+1]=a/c,n[r+2]=l/c}return n}function Np({look:i,k:e,at:t,index:n,parent:s}){let r=i.build,o=r.limbs,a=(O,L,q)=>[O*e,L*e,q*e],l=O=>{let L=t(O);return[L.x,L.y,L.z]},c=(O,L)=>[O[0]+L[0],O[1]+L[1],O[2]+L[2]],u=(O,L,q)=>[O[0]+(L[0]-O[0])*q,O[1]+(L[1]-O[1])*q,O[2]+(L[2]-O[2])*q],h=O=>O*e,f=[Bt(a(0,.905,.024),[h(.142*r.hips),h(.105),h(.084)],"hips",h(.05)),Bt(a(0,1.06,.014),[h(.133*r.waist),h(.13),h(.072*r.waist)],"spine",h(.07)),Bt(a(0,1.245,.016),[h(.142*r.chest),h(.165),h(.09*r.chest)],"chest",h(.06)),pi(a(0,1.42,.016),a(0,1.565,.01),h(.057),h(.048),"neck",h(.05)),Bt(a(0,1.315,-.004),[h(.13*r.chest),h(.075),h(.062)],"chest",h(.05))];for(let O of[1,-1])f.push(Bt(a(O*.064*r.hips,.872,.048),[h(.076*r.hips),h(.092),h(.07)],"hips",h(.05)),pi(a(O*.035,1.47,.022),a(O*.158*r.shoulders,1.418,.014),h(.036),h(.04),O>0?"clavicleR":"clavicleL",h(.05)));let d=(O,L)=>{let q=l(`upperArm${O}`),oe=l(`foreArm${O}`),ue=l(`hand${O}`),J=`upperArm${O}`,ce=`foreArm${O}`;return[Bt(c(q,a(L*.012,-.03,.004)),[h(.05*o),h(.075),h(.054*o)],J,h(.03)),pi(c(q,a(0,-.015,0)),oe,h(.045*o),h(.034*o),J,h(.02)),Bt(c(u(q,oe,.52),a(0,0,-.012)),[h(.036*o),h(.08),h(.034*o)],J,h(.03)),Bt(c(u(q,oe,.45),a(0,0,.016)),[h(.036*o),h(.085),h(.034*o)],J,h(.03)),Bt(c(oe,a(0,0,.006)),[h(.033*o),h(.036),h(.034*o)],ce,h(.02)),pi(oe,ue,h(.035*o),h(.023*o),ce,h(.02)),Bt(c(u(oe,ue,.25),a(0,0,-.002)),[h(.039*o),h(.07),h(.034*o)],ce,h(.03))]},m=(O,L)=>{let q=l(`thigh${O}`),oe=l(`shin${O}`),ue=l(`foot${O}`),J=`thigh${O}`,ce=`shin${O}`,B=`foot${O}`,W=ue[0];return[pi(c(q,a(0,0,.006)),c(oe,a(0,.03,0)),h(.08*o),h(.055*o),J,h(.03)),Bt(c(u(q,oe,.8),a(-L*.02,0,-.012)),[h(.04*o),h(.075),h(.042*o)],J,h(.04)),Bt(c(u(q,oe,.45),a(L*.006,0,-.022)),[h(.068*o),h(.16),h(.058*o)],J,h(.04)),Bt(c(u(q,oe,.38),a(-L*.004,0,.03)),[h(.064*o),h(.15),h(.054*o)],J,h(.04)),Bt(c(oe,a(0,.004,-.012)),[h(.04*o),h(.056),h(.044*o)],ce,h(.035)),pi(oe,c(ue,a(0,.01,0)),h(.048*o),h(.03*o),ce,h(.03)),Bt(c(u(oe,ue,.28),a(0,0,.026)),[h(.048*o),h(.1),h(.046*o)],ce,h(.03)),Bt(c(ue,a(0,-.004,.004)),[h(.032*o),h(.032),h(.034)],B,h(.02)),Bt([W,h(.036),ue[2]+h(.032)],[h(.032),h(.038),h(.034)],B,h(.025)),Bt([W+L*h(.002),h(.03),ue[2]-h(.045)],[h(.042),h(.032),h(.1)],B,h(.03)),Bt([W+L*h(.004),h(.019),ue[2]-h(.148)],[h(.044),h(.02),h(.048)],B,h(.02))]},y=[{prims:d("R",1),kind:"arm"},{prims:d("L",-1),kind:"arm"},{prims:m("R",1),kind:"leg"},{prims:m("L",-1),kind:"leg"}],p=[...f,...y.flatMap(O=>O.prims)],g=O=>h(.05)*pu(1.28*e,1.36*e,O),_=O=>h(.05)*pu(.72*e,.84*e,O),v=(O,L,q)=>{let oe=tc(f,O,L,q);for(let ue of y){let J=tc(ue.prims,O,L,q);J>=Lp||(oe=Ip(oe,J,ue.kind==="arm"?g(L):_(L)))}return Math.max(oe,-L)},M=.0095*e,S=[1/0,-.02*e,1/0],w=[-1/0,1.66*e,-1/0];for(let O of p)for(let L of[0,2])S[L]=Math.min(S[L],O.box[L]),w[L]=Math.max(w[L],O.box[L+3]);let x=mu(v,S,w,M),b={pos:x.pos,nrm:Array.from(gu(v,x.pos,M*.5)),idx:x.tris,si:[],sw:[]},R=(O,L)=>{let q=[O],oe=O;for(let ue=0;ue<L&&s(oe);ue++)oe=s(oe),q.push(oe);return q},E=(O,L)=>L===O||R(L,2).includes(O)||R(O,2).includes(L),C=.016*e,P=(O,L,q,oe)=>{let ue=null,J=1/0,ce=[];for(let j of O){if(!Dp(j,L,q,oe))continue;let ae=j.f(L,q,oe);ce.push([j,ae]),ae<J&&(J=ae,ue=j)}let B={};for(let[j,ae]of ce){if(!E(ue.bone,j.bone))continue;let Q=Math.exp(-(ae-J)/C);Q<.001||(B[j.bone]=(B[j.bone]||0)+Q)}let W=Object.entries(B).sort((j,ae)=>ae[1]-j[1]).slice(0,4),H=W.reduce((j,[,ae])=>j+ae,0);return W.map(([j,ae])=>[n[j],ae/H])},F=(O,L)=>{for(let q=0;q<4;q++)O.si.push(L[q]?L[q][0]:0),O.sw.push(L[q]?L[q][1]:0)};for(let O=0;O<b.pos.length;O+=3)F(b,P(p,b.pos[O],b.pos[O+1],b.pos[O+2]));for(let[O,L]of[["R",1],["L",-1]]){let q=t(`foreArm${O}`),oe=t(`hand${O}`),ue=new N().subVectors(oe,q).normalize(),J=new N(ue.y*L,-ue.x*L,0).normalize(),ce=_e=>oe.clone().addScaledVector(ue,_e*e),B=_e=>[_e.x,_e.y,_e.z],W=[pi(B(ce(-.04)),B(ce(.015)),h(.024*o),h(.022*o),`hand${O}`,h(.012)),Bt(B(ce(.052)),[h(.0165*o),h(.046),h(.041*o)],`hand${O}`,h(.014))],H=new N().crossVectors(ue,J).normalize(),j=(_e,Te,He,Ge,Ke,tt)=>{let et=_e.clone(),K=Te.clone().normalize(),ct=[1,.94,.86,.78];He.forEach((Oe,ve)=>{K.applyAxisAngle(tt,Ke[ve]);let ne=et.clone().addScaledVector(K,Oe*e*(i.proportions?.fingers||1));W.push(pi(B(et),B(ne),Ge*o*ct[ve]*e,Ge*o*ct[ve+1]*e,`hand${O}`,h(.006))),et=ne})};for(let[_e,Te,He,Ge]of[[-.026,[.044,.025,.019],.0088,1],[-.0088,[.047,.028,.02],.0092,1.08],[.0088,[.044,.026,.019],.0087,1.15],[.026,[.035,.021,.017],.0077,1.25]]){let Ke=ce(.078).add(new N(0,0,_e*e*o)).addScaledVector(J,.002*e);j(Ke,ue.clone().add(new N(0,0,_e*1.2)),Te,He,[.14*Ge,.34*Ge,.24*Ge],H)}{let _e=ce(.018).add(new N(0,0,-.022*e)).addScaledVector(J,.006*e),Te=ue.clone().multiplyScalar(.85).add(new N(0,0,-.38)).addScaledVector(J,.12);j(_e,Te,[.034,.028,.023],.0118,[.04,.12,.1],new N().crossVectors(Te,J).normalize())}let ae=(_e,Te,He)=>tc(W,_e,Te,He),Q=[1/0,1/0,1/0],xe=[-1/0,-1/0,-1/0];for(let _e of W)for(let Te=0;Te<3;Te++)Q[Te]=Math.min(Q[Te],_e.box[Te]),xe[Te]=Math.max(xe[Te],_e.box[Te+3]);let he=.0034*e,de=mu(ae,Q,xe,he),we=gu(ae,de.pos,he*.5),De=b.pos.length/3;for(let _e=0;_e<de.pos.length;_e+=3){b.pos.push(de.pos[_e],de.pos[_e+1],de.pos[_e+2]),b.nrm.push(we[_e],we[_e+1],we[_e+2]);let Te=(de.pos[_e]-oe.x)*ue.x+(de.pos[_e+1]-oe.y)*ue.y+(de.pos[_e+2]-oe.z)*ue.z,He=pu(-.02*e,.015*e,Te);F(b,He>.999?[[n[`hand${O}`],1]]:[[n[`hand${O}`],He],[n[`foreArm${O}`],1-He]])}for(let _e of de.tris)b.idx.push(_e+De)}let U=[Bt(a(0,1.642,.018),[h(.075),h(.088),h(.097)],"head",h(.06)),pi(a(0,1.628,-.004),a(0,1.536,-.033),h(.074),h(.032),"head",h(.05)),Bt(a(0,1.562,.014),[h(.058),h(.046),h(.058)],"head",h(.05)),pi(a(0,1.5,.012),a(0,1.6,.004),h(.05),h(.05),"head",h(.04))];if(i.ears!==!1)for(let O of[1,-1])U.push(Bt(a(O*.075,1.618,.014),[h(.011),h(.029),h(.019)],"head",h(.012)));let k=(O,L,q)=>tc(U,O,L,q),G=.005*e,z=mu(k,[-.105*e,1.47*e,-.125*e],[.105*e,1.75*e,.13*e],G),Z={pos:z.pos,nrm:Array.from(gu(k,z.pos,G*.5)),idx:z.tris};return{body:b,head:Z}}function xu(i,e,t){let n=new Rt;n.setAttribute("position",new at(i.pos,3)),n.setAttribute("normal",new at(i.nrm,3));let s=i.pos.length/3,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3]=e.r,r[o*3+1]=e.g,r[o*3+2]=e.b;return n.setAttribute("color",new at(r,3)),t&&(n.setAttribute("skinIndex",new Pi(i.si,4)),n.setAttribute("skinWeight",new at(i.sw,4))),n.setIndex(s>65535?new us(i.idx,1):i.idx),n}var _r={model:"tube",height:1.73,build:{shoulders:1,chest:1,waist:1,hips:1,limbs:1},skin:"#d9b294",top:{color:"#5b6f86",sleeves:"short",style:"tee",shirt:"#f1f0ec",tie:"#101012"},bottom:{color:"#3a3d44"},shoes:"#d8d8d4",soles:"#f4f3ef",hair:{style:"short",color:"#2a221d"},ears:!0,proportions:{arms:1,fingers:1}},O_=16;function F_(i,e,t){let n=.178*e.shoulders,s=.09*e.hips,r=1.405-.3*t.arms,o=r-.243*t.arms,a=[["root",null,[0,0,0]],["hips","root",[0,.95,0]],["spine","hips",[0,1.06,0]],["chest","spine",[0,1.24,0]],["neck","chest",[0,1.46,0]],["head","neck",[0,1.555,.004]]];for(let[l,c]of[[1,"R"],[-1,"L"]])a.push([`clavicle${c}`,"chest",[l*.03,1.42,0]],[`upperArm${c}`,`clavicle${c}`,[l*n,1.405,0]],[`foreArm${c}`,`upperArm${c}`,[l*(n+.03*t.arms),r,.012]],[`hand${c}`,`foreArm${c}`,[l*(n+.05*t.arms),o,.004]],[`thigh${c}`,"hips",[l*s,.9,0]],[`shin${c}`,`thigh${c}`,[l*(s+.005),.49,0]],[`foot${c}`,`shin${c}`,[l*(s+.01),.08,.005]]);return a.map(([l,c,u])=>({name:l,parent:c,p:new N(u[0]*i,u[1]*i,u[2]*i)}))}function vu(){return{pos:[],col:[],idx:[],si:[],sw:[]}}function Di(i,e,t,n=null,s={}){let r=s.sides||O_,o=i.pos.length/3,a=new N,l=new N,c=new N,u=new N;e.forEach((f,d)=>{let m=e[Math.max(0,d-1)].p,y=e[Math.min(e.length-1,d+1)].p;a.subVectors(y,m).normalize(),l.crossVectors(t,a).normalize(),c.crossVectors(a,l).normalize();for(let p=0;p<r;p++){let g=p/r*Math.PI*2,_=f.fold?f.fold(g):1;u.copy(f.p).addScaledVector(l,f.rx*_*Math.cos(g)).addScaledVector(c,f.rz*_*Math.sin(g)-(f.cz||0)),s.warp&&s.warp(u,g),i.pos.push(u.x,u.y,u.z);let v=n?n(f,p,u):f.color,M=_===1?1:Math.min(1.07,Math.max(.74,1+(_-1)*3));i.col.push(v.r*M,v.g*M,v.b*M),sc(i,f.w)}});let h=z_(i,o,r)?0:1;for(let f=0;f<e.length-1;f++)for(let d=0;d<r;d++){let m=o+f*r+d,y=o+f*r+(d+1)%r,p=m+r,g=y+r;h?i.idx.push(m,p,y,y,p,g):i.idx.push(m,y,p,y,g,p)}for(let[f,d]of[[0,-1],[e.length-1,1]]){let m=e[f],y=i.pos.length/3,p=e[Math.max(0,Math.min(e.length-1,f-d))].p;u.subVectors(m.p,p).normalize().multiplyScalar(Math.min(m.rx,m.rz)*(f===0&&s.startCap!=null?s.startCap:.5)).add(m.p),i.pos.push(u.x,u.y,u.z);let g=m.color;i.col.push(g.r,g.g,g.b),sc(i,m.w);for(let _=0;_<r;_++){let v=o+f*r+_,M=o+f*r+(_+1)%r;d>0!=!!h?i.idx.push(v,M,y):i.idx.push(M,v,y)}}}function z_(i,e,t){let n=c=>new N(i.pos[c*3],i.pos[c*3+1],i.pos[c*3+2]),s=n(e),r=n(e+1),o=n(e+t),a=new N().subVectors(r,s).cross(new N().subVectors(o,s)),l=new N;for(let c=0;c<t;c++)l.add(n(e+c));return l.divideScalar(t),a.dot(new N().subVectors(s,l))>0}function yu(i,e,t,n=null,s=!0){let r=i.pos.length/3,o=e[0].pts.length;for(let d of e)d.pts.forEach((m,y)=>{i.pos.push(m.x,m.y,m.z);let p=d.cols[y];i.col.push(p.r,p.g,p.b),sc(i,d.w)});let a=d=>new N(i.pos[d*3],i.pos[d*3+1],i.pos[d*3+2]),l=a(r),c=a(r+1),u=a(r+o),f=new N().subVectors(c,l).cross(new N().subVectors(u,l)).dot(new N().subVectors(l,t))<0;for(let d=0;d<e.length-1;d++)for(let m=0;m<(s?o:o-1);m++){let y=r+d*o+m,p=r+d*o+(m+1)%o,g=y+o,_=p+o;f?i.idx.push(y,g,p,p,g,_):i.idx.push(y,p,g,p,_,g)}if(n){let d=i.pos.length/3;i.pos.push(n.p.x,n.p.y,n.p.z),i.col.push(n.col.r,n.col.g,n.col.b),sc(i,e[0].w);for(let m=0;m<o;m++){let y=r+m,p=r+(m+1)%o;f?i.idx.push(y,p,d):i.idx.push(p,y,d)}}}function sc(i,e){let t=(e||[[0,1]]).slice(0,4),n=t.reduce((s,[,r])=>s+r,0)||1;for(let s=0;s<4;s++)i.si.push(t[s]?t[s][0]:0),i.sw.push(t[s]?t[s][1]/n:0)}function _u(i,e){let t=new Rt;return t.setAttribute("position",new at(i.pos,3)),t.setAttribute("color",new at(i.col,3)),e&&(t.setAttribute("skinIndex",new Pi(i.si,4)),t.setAttribute("skinWeight",new at(i.sw,4))),t.setIndex(i.idx),t.computeVertexNormals(),t}var xn=(i,e,t)=>i+(e-i)*t,Mu=i=>Math.min(1,Math.max(0,i)),mi=(i,e,t)=>{let n=Mu((t-i)/(e-i));return n*n*(3-2*n)},nc=(i,e)=>Math.exp(-(i*i)/(e*e)),ic=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e));function Up(i={}){let e={..._r,...i,build:{..._r.build,...i.build||{}},top:{..._r.top,...i.top||{}},bottom:{..._r.bottom,...i.bottom||{}},hair:{..._r.hair,...i.hair||{}},proportions:{..._r.proportions,...i.proportions||{}}},t=e.top.style==="suit",n=e.height/1.73,s=e.build,r=new Re(e.skin),o=new Re(e.top.color),a=new Re(e.bottom.color),l=new Re(e.shoes),c=new Re(e.hair.color),u=new Re(e.top.shirt),h=new Re(e.top.tie),f=e.proportions,d=F_(n,s,f),m={},y=[],p={};for(let B of d){let W=new ir;if(W.name=B.name,p[B.name]=y.length,y.push(W),m[B.name]=W,B.parent){let H=d.find(j=>j.name===B.parent);W.position.subVectors(B.p,H.p),m[B.parent].add(W)}else W.position.copy(B.p)}let g=B=>d.find(W=>W.name===B).p,_=(...B)=>B.map(([W,H])=>[p[W],H]),v=(B,W,H)=>new N(B*n,W*n,H*n),M=(B,W,H,j,ae,Q=0)=>({p:B,rx:W*n,rz:H*n,cz:Q*n,w:j,color:ae});if(e.model==="mannequin"){let B=_e=>d.find(Te=>Te.name===_e)?.parent||null;m.upperArmR.rotation.z+=.16,m.upperArmL.rotation.z-=.16,y[0].updateMatrixWorld(!0);let j=Np({look:e,k:n,at:_e=>m[_e].getWorldPosition(new N),index:p,parent:B}),ae=new Pn({vertexColors:!0,roughness:.5,metalness:0});ae.name="\uB9C8\uB124\uD0B9";let Q=new nr(xu(j.body,r,!0),ae);Q.name="\uBAB8",Q.frustumCulled=!1,Q.add(y[0]),Q.updateMatrixWorld(!0),Q.bind(new sr(y)),m.upperArmR.rotation.z-=.16,m.upperArmL.rotation.z+=.16,Q.updateMatrixWorld(!0);let xe=g("head"),he=xu(j.head,r,!1);he.translate(-xe.x,-xe.y,-xe.z);let de=ae.clone();de.name="\uB9C8\uB124\uD0B9 \uBA38\uB9AC";let we=new Ye(he,de);we.name="\uBA38\uB9AC",m.head.add(we);let De=new Qe;return De.name="\uC0AC\uB78C",De.add(Q),{root:De,bones:m,meshes:[Q,we],look:e,eye:v(0,1.612,-.07).sub(xe),ankle:g("footR").y}}let S=vu(),w=new N(0,0,-1),x=[[.795,.02,.02,.012,_(["hips",1]),"hips",!1],[.81,.065,.062,.006,_(["hips",1]),"hips",!1],[.835,.12,.08,.008,_(["hips",1]),"hips",!1],[.87,.16,.095,.014,_(["hips",1]),"hips",!1],[.92,.17,.106,.016,_(["hips",1]),"hips",!1],[.965,.167,.106,.01,_(["hips",.8],["spine",.2]),"hips",!1],[.995,.162,.102,.006,_(["hips",.7],["spine",.3]),"hips",!1],[.997,.169,.108,.006,_(["hips",.7],["spine",.3]),"hips",!0],[1.02,.164,.104,.004,_(["hips",.5],["spine",.5]),"waist",!0],[1.07,.149,.097,0,_(["spine",1]),"waist",!0],[1.13,.152,.1,-.002,_(["spine",1]),"waist",!0],[1.2,.163,.108,-.006,_(["spine",.5],["chest",.5]),"chest",!0],[1.27,.173,.115,-.01,_(["chest",1]),"chest",!0],[1.33,.177,.112,-.008,_(["chest",1]),"shoulders",!0],[1.38,.18,.102,-.002,_(["chest",1]),"shoulders",!0],[1.41,.172,.09,.004,_(["chest",1]),"shoulders",!0],[1.435,.145,.077,.008,_(["chest",1]),"shoulders",!0],[1.455,.108,.068,.008,_(["chest",.7],["neck",.3]),"shoulders",!0],[1.468,.08,.063,.006,_(["chest",.5],["neck",.5]),"shoulders",!0],[1.478,.064,.06,.006,_(["chest",.4],["neck",.6]),"shoulders",!0]].map(([B,W,H,j,ae,Q,xe])=>M(v(0,B,0),W*s[Q],H*(Q==="shoulders"?1:s[Q]),ae,xe?o:a,j)),b=(B,W,H)=>H*(nc(ic(B,W),.2)+nc(ic(B,Math.PI-W),.2)),R={.997:B=>1+.03*Math.sin(5*B+.7),1.02:B=>1+.018*Math.sin(5*B+.7),1.07:B=>1+.006*Math.sin(5*B+.7)-b(B,1,.024),1.13:B=>1-b(B,.72,.022),1.2:B=>1-b(B,.42,.016)};t||x.forEach(B=>{let W=R[+(B.p.y/n).toFixed(3)];W&&(B.fold=W)});let E=(B,W)=>{B.y+=.012*n*mi(1.38*n,1.468*n,B.y)*Math.max(0,-Math.sin(W))},C=32;Di(S,x,w,t?(B,W,H)=>H.y>1.44*n&&Math.sin(W/C*Math.PI*2)>.3?u:B.color:null,{sides:C,warp:E}),Di(S,[M(v(0,1.44,.004),.066,.063,_(["chest",.6],["neck",.4]),r),M(v(0,1.49,.008),.058,.058,_(["neck",1]),r),M(v(0,1.535,.014),.055,.056,_(["neck",.5],["head",.5]),r),M(v(0,1.57,.018),.05,.05,_(["head",1]),r)],w);let F=(B,W,H)=>{let j=1;for(;j<x.length-1&&x[j].p.y<B;)j++;let ae=x[j-1],Q=x[j],xe=Mu((B-ae.p.y)/(Q.p.y-ae.p.y)),he=xn(ae.rx,Q.rx,xe),de=xn(ae.rz,Q.rz,xe),we=xn(ae.cz,Q.cz,xe),De=Math.cos(W),_e=Math.sin(W),Te=De/he,He=-_e/de,Ge=Math.hypot(Te,He),Ke=new N(he*De+H*Te/Ge,B,we-de*_e+H*He/Ge);return E(Ke,W),Ke};{let B=t?u:o.clone().multiplyScalar(.86),W=ae=>(1.462-.022*Math.sin(ae)+.01*Math.cos(ae)**2)*n,j=(t?[[-.012,-.002,u],[-.006,.004,u],[.012,.004,u],[.018,-.004,u]]:[[-.012,-.002,o],[-.006,.0035,B],[.002,.0035,B],[.006,-.004,B]]).map(([ae,Q,xe])=>{let he=[],de=[];for(let we=0;we<C;we++){let De=we/C*Math.PI*2;he.push(F(W(De)+ae*n,De,Q*n)),de.push(xe)}return{pts:he,cols:de,w:_(["chest",.7],["neck",.3])}});yu(S,j,v(0,1.455,0))}if(t){let B=H=>x.reduce((j,ae)=>Math.abs(ae.p.y-H)<Math.abs(j.p.y-H)?ae:j).w,W=(H,j,ae,Q,xe)=>{let he=[];for(let de=0;de<=22;de++){let we=xn(H,j,de/22)*n,De=1;for(;De<x.length-1&&x[De].p.y<we;)De++;let _e=xn(x[De-1].rx,x[De].rx,Mu((we-x[De-1].p.y)/(x[De].p.y-x[De-1].p.y))),Te=Math.min(1.2,ae(we/n)*n/_e),He=[],Ge=[];for(let Ke=0;Ke<=8;Ke++){let tt=Math.PI/2+xn(-Te,Te,Ke/8);He.push(F(we,tt,Q(we/n)*n)),Ge.push(xe(we/n))}he.push({pts:He,cols:Ge,w:B(we)})}yu(S,he,v(0,1.3,0),null,!1)};W(1.13,1.47,H=>.072*mi(1.13,1.44,H)**.8,()=>.0015,()=>u),W(1.12,1.445,H=>H>1.42?.012:xn(.02,.011,mi(1.2,1.42,H))*mi(1.12,1.17,H),H=>H>1.42?.0075:.004,H=>H>1.42?h.clone().multiplyScalar(1.4):h)}for(let[B,W]of[[1,"R"],[-1,"L"]]){let H=g(`upperArm${W}`),j=g(`foreArm${W}`),ae=g(`hand${W}`),Q=s.limbs,xe=T=>T<=1?H.clone().lerp(j,Math.max(0,T)):j.clone().lerp(ae,T-1),he=[[-.04,.042,.047,_([`upperArm${W}`,.6],[`clavicle${W}`,.4])],[.08,.05,.051,_([`upperArm${W}`,.9],[`clavicle${W}`,.1])],[.17,.052,.052,_([`upperArm${W}`,1])],[.3,.05,.05,_([`upperArm${W}`,1])],[.55,.046,.047,_([`upperArm${W}`,1])],[.8,.041,.042,_([`upperArm${W}`,1])],[.95,.038,.039,_([`upperArm${W}`,.7],[`foreArm${W}`,.3])],[1,.037,.038,_([`upperArm${W}`,.5],[`foreArm${W}`,.5])],[1.12,.041,.04,_([`foreArm${W}`,.8],[`upperArm${W}`,.2])],[1.3,.042,.038,_([`foreArm${W}`,1])],[1.6,.036,.03,_([`foreArm${W}`,1])],[1.85,.03,.024,_([`foreArm${W}`,1])],[2,.027,.021,_([`foreArm${W}`,.5],[`hand${W}`,.5])]],de=e.top.sleeves==="long"?1.88:.42,we=(T,Y)=>{for(let pe=1;pe<he.length;pe++)if(T<=he[pe][0]){let D=he[pe-1],ie=he[pe];return xn(D[Y+1],ie[Y+1],(T-D[0])/(ie[0]-D[0]))}return he[he.length-1][Y+1]},De=T=>he.reduce((Y,pe)=>Math.abs(pe[0]-T)<Math.abs(Y[0]-T)?pe:Y)[3],_e=[],Te=!1;for(let[T,Y,pe,D]of he){if(T>de&&!Te){let le=M(xe(de),we(de,0)*1.1*Q,we(de,1)*1.1*Q,De(de),o);t||(le.fold=ye=>1+.03*Math.sin(4*ye+.5)),_e.push(le),t&&(_e.push(M(xe(de+.006),we(de,0)*.99*Q,we(de,1)*.99*Q,De(de),u)),_e.push(M(xe(de+.03),we(de,0)*.97*Q,we(de,1)*.97*Q,De(de),u)),de+=.032),_e.push(M(xe(de+.008),we(de,0)*.97*Q,we(de,1)*.97*Q,De(de),r)),Te=!0}let ie=T<0?H.clone().add(v(-B*.012,.004,0)):xe(T),fe=T<de&&T>0?1.03:1,se=M(ie,Y*Q*fe,pe*Q*fe,D,T<de?o:r);!t&&T>0&&T<de&&(se.fold=le=>1+.035*Math.sin(3*le+T*9)*(.5+.5*Math.cos(le))),_e.push(se)}Di(S,_e,w,null,{startCap:.2});let He=new N().subVectors(ae,j).normalize(),Ge=new N(-B,0,0),Ke=T=>ae.clone().addScaledVector(He,T*n),tt=_([`hand${W}`,1]);Di(S,[M(Ke(-.01),.027*Q,.02*Q,_([`hand${W}`,.6],[`foreArm${W}`,.4]),r),M(Ke(.025),.037*Q,.022*Q,tt,r),M(Ke(.06),.042*Q,.021*Q,tt,r),M(Ke(.088),.043*Q,.017*Q,tt,r),M(Ke(.098).addScaledVector(Ge,.002*n),.039*Q,.013*Q,tt,r)],Ge);let et=new N().crossVectors(He,Ge).normalize(),K=(T,Y,pe,D,ie,fe)=>{let se=T.clone(),le=Y.clone().normalize(),ye=[se.clone()];pe.forEach((ge,me)=>{le.applyAxisAngle(fe,ie[me]),se=se.clone().addScaledVector(le,ge*n*f.fingers),ye.push(se)});let X=[1.06,1,.92,.8];Di(S,ye.map((ge,me)=>M(ge,D*Q*X[me],D*Q*X[me]*.88,tt,r)),Ge)};for(let[T,Y,pe,D]of[[-.025,[.042,.025,.019],.0092,1],[-.0085,[.045,.027,.02],.0096,1.08],[.0085,[.042,.025,.019],.009,1.15],[.025,[.033,.02,.017],.0079,1.25]]){let ie=Ke(.09).add(v(0,0,T*Q)).addScaledVector(Ge,.002*n),fe=He.clone().add(new N(0,0,T*1.2));K(ie,fe,Y,pe,[.12*D,.3*D,.22*D],et)}{let T=Ke(.022).add(v(0,0,-.022)).addScaledVector(Ge,.007*n),Y=He.clone().multiplyScalar(.85).add(new N(0,0,-.38)).addScaledVector(Ge,.12),pe=new N().crossVectors(Y,Ge).normalize();K(T,Y,[.032,.027,.022],.0122,[.04,.12,.1],pe)}let ct=g(`thigh${W}`).x/n,Oe=g(`shin${W}`).x/n,ve=g(`foot${W}`).x/n,ne=T=>T>.49?xn(Oe,ct,(T-.49)/.41):xn(ve,Oe,(T-.08)/.41),Ue=[[1,.07,.075,0,_(["hips",.7],[`thigh${W}`,.3])],[.93,.09,.1,-.008,_(["hips",.35],[`thigh${W}`,.65])],[.85,.089,.097,-.006,_([`thigh${W}`,1])],[.74,.079,.082,0,_([`thigh${W}`,1])],[.62,.067,.07,0,_([`thigh${W}`,.9],[`shin${W}`,.1])],[.53,.059,.062,0,_([`thigh${W}`,.65],[`shin${W}`,.35])],[.49,.057,.06,-.002,_([`thigh${W}`,.5],[`shin${W}`,.5])],[.45,.056,.059,.004,_([`thigh${W}`,.3],[`shin${W}`,.7])],[.38,.059,.065,.012,_([`shin${W}`,1])],[.3,.055,.061,.01,_([`shin${W}`,1])],[.2,.047,.049,.004,_([`shin${W}`,1])],[.168,.048,.05,.002,_([`shin${W}`,1])],[.147,.049,.051,0,_([`shin${W}`,.95],[`foot${W}`,.05])],[.13,.047,.049,0,_([`shin${W}`,.85],[`foot${W}`,.15])],[.1,.046,.048,0,_([`shin${W}`,.6],[`foot${W}`,.4])]].map(([T,Y,pe,D,ie])=>{let fe=T>.8?s.hips:1,se=M(v(ne(T),T,0),Y*Q*fe,pe*Q,ie,a,D),le=ye=>nc(ic(ye,Math.PI*1.5),.7);return T>.44&&T<.54&&(se.fold=ye=>1-.04*le(ye)*(.6+.4*Math.sin(5*ye+T*60))),T>.14&&T<.18&&(se.fold=ye=>1+.06*Math.sin(3*ye+T*90)),se});Di(S,Ue,w);let be=ve,Ie=[[.062,.045,.03,.035],[.045,.052,.046,.05],[0,.05,.053,.05],[-.06,.045,.054,.045],[-.12,.036,.051,.036],[-.175,.029,.045,.029],[-.215,.025,.033,.024],[-.235,.022,.016,.012]].map(([T,Y,pe,D])=>M(v(be,Y,T),pe*Q,D,_([`foot${W}`,1]),l)),I=new Re(e.soles);Di(S,Ie,new N(0,1,0),(T,Y,pe)=>pe.y<.014*n?I:l)}let U=new Pn({vertexColors:!0,roughness:.82,metalness:0});U.name="\uC0AC\uB78C \uBAB8";let k=_u(S,!0),G=new nr(k,U);G.name="\uBAB8",G.frustumCulled=!1,G.add(y[0]),G.updateMatrixWorld(!0),G.bind(new sr(y));let z=g("head"),Z=vu(),O=(B,W,H,j)=>M(v(0,B,0),W,H,null,r,j),L=[O(1.508,.014,.01,-.07),O(1.515,.026,.018,-.07),O(1.528,.042,.038,-.047),O(1.545,.056,.062,-.022),O(1.565,.066,.083,-.008),O(1.59,.073,.096,-.004),O(1.615,.078,.101,-.002),O(1.65,.08,.103,0),O(1.69,.078,.1,.004),O(1.72,.068,.088,.008),O(1.742,.048,.062,.01),O(1.752,.016,.016,.01)];Di(Z,L,w);for(let B of e.ears?[1,-1]:[])Di(Z,[M(v(B*.072,1.6,.012),.004,.012,null,r),M(v(B*.08,1.625,.014),.008,.02,null,r),M(v(B*.079,1.652,.016),.006,.016,null,r)],new N(0,0,-1));let q=_u(Z,!1);q.translate(-z.x,-z.y,-z.z);let oe=new Pn({vertexColors:!0,roughness:.7,metalness:0});oe.name="\uC5BC\uAD74";let ue=new Ye(q,oe);ue.name="\uBA38\uB9AC",m.head.add(ue);let J=[G,ue];if(e.hair.style!=="none"){let B=vu(),W=v(0,1.645,.004),H=Oe=>{if(Oe<L[0].p.y||Oe>L[L.length-1].p.y)return null;let ve=1;for(;L[ve].p.y<Oe;)ve++;let ne=L[ve-1],Ue=L[ve],be=(Oe-ne.p.y)/(Ue.p.y-ne.p.y);return{rx:xn(ne.rx,Ue.rx,be),rz:xn(ne.rz,Ue.rz,be),zc:xn(ne.cz,Ue.cz,be)}},j=Oe=>{let ve=H(Oe.y);if(!ve)return!1;let ne=Oe.x/ve.rx,Ue=(Oe.z-ve.zc)/ve.rz;return ne*ne+Ue*Ue<=1},ae=(Oe,ve)=>new N(Math.sin(Oe)*Math.sin(ve),Math.cos(Oe),-Math.sin(Oe)*Math.cos(ve)),Q=(Oe,ve)=>{let ne=ae(Oe,ve),Ue=0,be=.2*n;for(let Ie=0;Ie<22;Ie++){let I=(Ue+be)/2;j(W.clone().addScaledVector(ne,I))?Ue=I:be=I}return W.clone().addScaledVector(ne,Ue)},xe=Oe=>Math.abs(ic(Oe,0)),he=22,de=Oe=>{let ve=xe(Oe),ne=[[0,1.664],[.55,1.655],[.95,1.642],[1.4,1.627],[1.85,1.61],[2.4,1.583],[Math.PI,1.565]],Ue=ne[ne.length-1][1];for(let T=1;T<ne.length;T++)if(ve<=ne[T][0]){let Y=(ve-ne[T-1][0])/(ne[T][0]-ne[T-1][0]);Ue=xn(ne[T-1][1],ne[T][1],Y*Y*(3-2*Y));break}let be=Oe*he/(Math.PI*2),Ie=Math.abs(be-Math.floor(be)-.5)*2,I=.006*Math.sin(Oe)*nc(ve,.9);return(Ue+I+(ve<1.1?.013:.006)*Ie)*n},we=Oe=>{let ve=de(Oe),ne=0,Ue=2.9;for(let be=0;be<20;be++){let Ie=(ne+Ue)/2;Q(Ie,Oe).y>ve?ne=Ie:Ue=Ie}return ne},De=(Oe,ve)=>{let ne=xe(ve),Ue=xn(.016,.009,mi(.4,1.5,ne))+.003*mi(1.8,3,ne),be=xn(.026,Ue,mi(0,.7,Oe))*(1-.7*mi(.72,1,Oe)),Ie=1+.14*Math.sin(3*ve+.6)*Math.sin(5*Oe+.4)+.08*Math.sin(7*ve+Oe*4);return be*Ie*(1+.2*Math.sin(ve*he+Oe*2.5)*mi(.25,1,Oe))*n},_e=(Oe,ve)=>.86+.13*Math.sin(Oe*he+ve*2.5)*mi(.2,1,ve)+.05*Math.sin(Oe*9+1.3)+.06*(1-ve),Te=66,He=14,Ge=[];for(let Oe=0;Oe<Te;Oe++)Ge.push(we(Oe/Te*Math.PI*2));let Ke=[];for(let Oe=1;Oe<=He+1;Oe++){let ve=[],ne=[];for(let Ue=0;Ue<Te;Ue++){let be=Ue/Te*Math.PI*2,Ie=Oe===He+1,I=Ie?.97:(Oe/He)**.9,T=Q(Ge[Ue]*I,be),Y=T.clone().sub(W).normalize();ve.push(T.addScaledVector(Y,Ie?-.003*n:De(I,be))),ne.push(c.clone().multiplyScalar(Ie?.55:_e(be,I)))}Ke.push({pts:ve,cols:ne,w:null})}let tt=Q(0,0).add(v(0,.027,0));yu(B,Ke,W,{p:tt,col:c.clone().multiplyScalar(.9)});let et=_u(B,!1);et.translate(-z.x,-z.y,-z.z);let K=new Pn({vertexColors:!0,roughness:.6,metalness:0});K.name="\uBA38\uB9AC\uCE74\uB77D";let ct=new Ye(et,K);ct.name="\uBA38\uB9AC\uCE74\uB77D",m.head.add(ct),J.push(ct)}let ce=new Qe;return ce.name="\uC0AC\uB78C",ce.add(G),{root:ce,bones:m,meshes:J,look:e,eye:v(0,1.612,-.07).sub(z),ankle:g("footR").y}}var rc=i=>{let e={...i};for(let[t,[n,s,r]]of Object.entries(i))t.endsWith("R")&&(e[t.slice(0,-1)+"L"]=[n,-s,-r]);return e},Op={stand:rc({upperArmR:[.04,0,.07],foreArmR:[.22,0,0],handR:[.06,0,-.08]}),crouch:rc({spine:[-.35,0,0],chest:[-.12,0,0],neck:[.2,0,0],head:[.2,0,0],upperArmR:[.55,0,.12],foreArmR:[.75,0,0],thighR:[1.75,0,.18],shinR:[-2.25,0,0],footR:[.5,0,0]}),sit:rc({spine:[.04,0,0],upperArmR:[.32,0,.06],foreArmR:[.95,0,0],handR:[.1,0,0],thighR:[1.57,0,.07],shinR:[-1.5,0,0],footR:[-.05,0,0]}),lie:rc({upperArmR:[.05,0,.1],foreArmR:[.2,0,0],thighR:[.05,0,.04],shinR:[-.08,0,0],footR:[-.5,0,0]})},B_=[...new Set(Object.values(Op).flatMap(i=>Object.keys(i)))],gi=Math.PI/180,Su=Math.PI*2;function xi(i,e,t){let n=(i-e)%Su;return n>Math.PI&&(n-=Su),n<-Math.PI&&(n+=Su),Math.exp(-(n*n)/(2*t*t))}function k_(i,e=0){let t=5.5+17.7*Math.cos(i)-3.8*Math.sin(i)-3.4*Math.cos(2*i)-.9*Math.sin(2*i),n=5+15*xi(i,.95,.45)+58*xi(i,4.5,.7),s=18*xi(i,0,.3)-32*xi(i,3.7,.4)+10*xi(i,5.7,.45);if(e<=0)return{hip:t,knee:n,foot:s};let r=10+32*Math.cos(i+.4),o=12+30*xi(i,.7,.45)+95*xi(i,4.2,.8),a=8*xi(i,0,.3)-30*xi(i,2.6,.5)+6*xi(i,5.6,.5);return{hip:t+(r-t)*e,knee:n+(o-n)*e,foot:s+(a-s)*e}}function bu(i,e,t={}){for(let a of Object.values(i))a?.rotation?.set(0,0,0);for(let a of B_){let l=i[a];if(!l)continue;let c=0,u=0,h=0;for(let[f,d]of Object.entries(e)){let m=d&&Op[f]?.[a];m&&(c+=m[0]*d,u+=m[1]*d,h+=m[2]*d)}l.rotation.set(c,u,h)}let n=Math.max(-1.1,Math.min(1,t.pitch||0)),s=Math.max(-1.3,Math.min(1.3,t.yaw||0)),r=n<0?.55:1;i.neck.rotation.x+=n*.35*r,i.head.rotation.x+=n*.65*r,i.neck.rotation.y+=s*.4,i.head.rotation.y+=s*.6;let o=t.walk;if(o&&o.amount>.001){let a=o.amount,l=o.run||0,c=o.phase;for(let[p,g]of[["R",c],["L",c+Math.PI]]){let _=k_(g,l);i[`thigh${p}`].rotation.x+=_.hip*gi*a,i[`shin${p}`].rotation.x-=_.knee*gi*a,i[`foot${p}`].rotation.x+=(_.foot-_.hip+_.knee)*gi*a}let u=(4+2*l)*Math.cos(c)*gi*a,h=-(3+4*l)*Math.cos(c)*gi*a,f=3.5*Math.sin(c+.6)*gi*a;i.hips.rotation.y+=u,i.spine.rotation.y-=u*.6,i.chest.rotation.y+=h-u*.4,i.neck.rotation.y-=h,i.hips.rotation.z+=f,i.spine.rotation.z-=f,i.spine.rotation.x-=(1.5+6*l)*gi*a,i.neck.rotation.x+=(1+4*l)*gi*a;let d=-Math.cos(c+.25),m=13+25*l,y=2+6*l;for(let[p,g]of[["R",d],["L",-d]]){i[`upperArm${p}`].rotation.x+=(y+m*g)*gi*a;let _=(4+8*(g+1)/2)*(1-l)+(72+16*(g+1)/2)*l;i[`foreArm${p}`].rotation.x+=_*gi*a}}}function G_(i){let e=i.layout.CHARACTER,t=Up(e.self),n=t.root;n.name="\uB098(\uAC70\uC6B8\uC5D0 \uBE44\uCE58\uB294 \uBAB8)",n.userData.skipGI=!0,n.userData.noRaycast=!0,n.userData.noAO=!0,n.traverse(C=>C.layers.set(C.isSkinnedMesh?e.layer:e.headLayer)),i.camera.layers.enable(e.layer);let s={stand:1,crouch:0,sit:0,lie:0},r={};for(let C of["stand","crouch"])bu(t.bones,{stand:0,crouch:0,sit:0,lie:0,[C]:1},{pitch:0}),n.position.set(0,0,0),n.quaternion.identity(),n.updateMatrixWorld(!0),r[C]=t.bones.head.localToWorld(t.eye.clone());let o=.9,a=1.4,l=2.8,c=.15,u=.1,h=null,f=!1,d=0,m=0,y=new N,p=new Mt,g=new N(0,1,0),_=new N,v=new N,M=!0,S=null,w=null,x=0,b=0,R={phase:0,amount:0,run:0};function E(C){let F=i.player?.bodyState;if(!F)return;let U={sit:F.rest==="sit"?1:0,lie:F.rest==="lie"?1:0,crouch:F.rest?0:F.crouch};U.stand=Math.max(0,1-U.sit-U.lie-U.crouch);let k=M?1:1-Math.exp(-C*5);for(let ce of Object.keys(s))s[ce]+=(U[ce]-s[ce])*k;let G=s.lie,z=Math.min(1,s.sit+s.lie),Z=0,O=!1;if(C>0&&S!==null){let ce=Math.hypot(F.x-S,F.z-w);O=ce>.5,Z=O?0:Math.min(3,ce/C)}S=F.x,w=F.z;let L=ce=>Math.atan2(Math.sin(ce),Math.cos(ce));if(h===null||O||F.rest)h=F.yaw,f=!1,d=0;else{let ce=h;if(Z>.15)h+=L(F.yaw-h)*(1-Math.exp(-C*6));else{let W=L(F.yaw-h);if(Math.abs(W)>o&&(f=!0),f){let H=Math.sign(W)*Math.min(Math.abs(W),l*C);h+=H,Math.abs(W-H)<.08&&(f=!1)}}let B=L(F.yaw-h);Math.abs(B)>a&&(h=F.yaw-Math.sign(B)*a),d=C>0?Math.abs(L(h-ce))/C:0}if(C>0){let ce=1-Math.exp(-C*8);x+=(Z-x)*ce,m+=(Math.min(.5,d*c)-m)*ce}R.run=Math.max(0,Math.min(1,(x-1.3)/.8)),b+=Math.max(x,m)/(e.stride.walk+(e.stride.run-e.stride.walk)*R.run)*Math.PI*2*C,R.phase=b,R.amount=Math.max(Math.min(1,x/.45),Math.min(.3,m))*Math.max(0,1-s.sit-s.lie);let q=F.rest==="lie"?{pitch:F.headPitch,yaw:F.headYaw}:{pitch:F.pitch};q.walk=R,bu(t.bones,s,q);let oe=L(F.yaw-h)*(1-z);t.bones.spine.rotation.y+=oe*.25,t.bones.chest.rotation.y+=oe*.35,t.bones.neck.rotation.y+=oe*.4,p.setFromAxisAngle(g,h),G>.001&&F.lieBody?n.quaternion.copy(p).slerp(F.lieBody,G):n.quaternion.copy(p);let ue=s.stand+s.crouch;y.copy(r.stand).multiplyScalar(ue>0?s.stand/ue:1).addScaledVector(r.crouch,ue>0?s.crouch/ue:0),y.y=0,y.applyQuaternion(p),n.position.set(F.x-y.x*(1-z),F.feet,F.z-y.z*(1-z)),n.updateMatrixWorld(!0);let J=Math.min(t.bones.footR.getWorldPosition(_).y,t.bones.footL.getWorldPosition(v).y);if(n.position.y+=F.feet+t.ankle-J,n.updateMatrixWorld(!0),t.bones.head.localToWorld(_.copy(t.eye)),v.subVectors(i.camera.position,_),n.position.x+=v.x*z,n.position.z+=v.z*z,n.position.y+=v.y*z,z<1){n.updateMatrixWorld(!0),t.bones.head.localToWorld(_.copy(t.eye));let ce=_.x-F.x,B=_.z-F.z,W=Math.hypot(ce,B);W>u&&(ce*=u/W,B*=u/W);let H=i.camera.position;H.x+=(F.x+ce-H.x)*(1-z),H.z+=(F.z+B-H.z)*(1-z)}M=!1}return E(0),{object3d:n,afterPlayer:E}}var Pu={};ln(Pu,{create:()=>J_});var Un="'Apple SD Gothic Neo', 'Noto Sans KR', 'Noto Sans CJK KR', 'Malgun Gothic', 'WenQuanYi Zen Hei', sans-serif",V_=3200,Gp=1600,Tu="#efebe2",Fp="#f8f6f0",zp=900,ni={hightop:{name:"\uD558\uC774\uD0D1",cover:"#1e2a4c",accent:"#f0679a",roughness:.6,spine:H_,front:X_},xistory:{name:"\uC790\uC774\uC2A4\uD1A0\uB9AC",cover:"#f2f2ef",accent:"#1769c2",roughness:.32,spine:W_,front:q_}},Bp=i=>`${ni[i.series]?.name??""} ${i.subject}`.trim();function Vp(i){let e=Math.min(4,i.renderer?.capabilities?.getMaxAnisotropy?.()??1),t=new Map,n=o=>{let a=new Sn(o);return a.colorSpace=Ot,a.anisotropy=e,a},s=(o,a,l=null)=>{let c=i.materials.clone("bookCover");return c.map=o,c.roughness=a,l&&c.color.set(l),c};function r(o){let a=t.get(o);if(!a){let l=ni[o.series];a={spine:n(l.spine(o)),front:n(l.front(o)),edge:n(kp(o.d,o.h,l.cover,"u")),top:n(kp(o.w,o.d,l.cover,"v"))},t.set(o,a)}return a}return{material:s,spine:o=>r(o).spine,front:o=>r(o).front,shelfMaterials(o){let a=ni[o.series],l=r(o);return[s(l.edge,.85),s(l.spine,a.roughness),s(l.top,.85),s(l.top,.85),s(l.front,a.roughness),s(null,a.roughness,a.cover)]},pageCanvas(o){let a=document.createElement("canvas");a.width=zp,a.height=Math.round(zp*o.h/o.w);let l=new Sn(a);return l.colorSpace=Ot,l.generateMipmaps=!1,l.minFilter=Lt,{canvas:a,g:a.getContext("2d"),texture:l}}}}function oc(i,e,t){let n=document.createElement("canvas");return n.width=Math.max(8,Math.round(i*t)),n.height=Math.max(8,Math.round(e*t)),[n,n.getContext("2d")]}function kp(i,e,t,n){let[s,r]=oc(i,e,1600);r.fillStyle=Tu,r.fillRect(0,0,s.width,s.height),r.globalAlpha=.08,r.fillStyle="#8a8070";let o=n==="u"?s.width:s.height;for(let l=0;l<o;l+=2)n==="u"?r.fillRect(l,0,1,s.height):r.fillRect(0,l,s.width,1);r.globalAlpha=1,r.fillStyle=t;let a=2;return n==="u"?(r.fillRect(0,0,a,s.height),r.fillRect(s.width-a,0,a,s.height)):(r.fillRect(0,0,s.width,a),r.fillRect(0,s.height-a,s.width,a),r.fillRect(0,0,a,s.height)),s}function Hp(i,e,t,n,s,r){let o=ni[n.series],a=s%2===0,l=a?e:0,c=a?e*.08:e*.92;i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.fillStyle=Fp,i.fillRect(0,0,e,t);let u=i.createLinearGradient(l,0,a?e*.9:e*.1,0);if(u.addColorStop(0,"rgba(90, 80, 60, 0.16)"),u.addColorStop(1,"rgba(90, 80, 60, 0)"),i.fillStyle=u,i.fillRect(0,0,e,t),s===0||s===r-1){i.fillStyle="rgba(120, 130, 150, 0.08)",i.fillRect(0,0,e,t);return}let h=t*.115,f=t*.93,d=t*.0275;i.fillStyle="rgba(120, 150, 190, 0.45)";for(let m=h;m<=f;m+=d)i.fillRect(e*.06,Math.round(m),e*.88,Math.max(1,e/600));i.fillStyle="rgba(120, 150, 190, 0.8)",i.fillRect(e*.06,Math.round(h-d),e*.88,Math.max(1.5,e/400)),i.fillStyle="#8a8f98",i.font=`500 ${t*.018}px ${Un}`,i.textBaseline="alphabetic",i.textAlign=a?"left":"right",i.fillText(Bp(n),c,h-d-t*.012),i.fillText(String(s),c,t*.965),i.textAlign=a?"right":"left",i.fillText("DATE  .    .",a?e*.92:e*.08,h-d-t*.012),s===1&&(i.fillStyle=Fp,i.fillRect(e*.06,h-d*.5,e*.88,d*6),i.textAlign="center",i.fillStyle=o.accent,i.font=`800 ${t*.045}px ${Un}`,i.fillText(Bp(n),e*.5,h+d*2.2),i.fillStyle="#5b6170",i.font=`500 ${t*.022}px ${Un}`,i.fillText("\uD544\uAE30 \uB178\uD2B8",e*.5,h+d*3.4),i.fillText("\uC774\uB984 ______________",e*.5,h+d*4.8))}function Au(i,e,t,n,s,r,o=0){let a=n.p,l=1e4;if(a.length<3)return;i.setTransform(1,0,0,1,0,0),i.strokeStyle=i.fillStyle=s[n.c]??s[0],i.lineCap="round",i.lineJoin="round";let c=r*e;if(a.length===3){i.beginPath(),i.arc(a[0]/l*e,a[1]/l*t,c*(a[2]/100)/2,0,Math.PI*2),i.fill();return}for(let u=Math.max(3,o-o%3);u<a.length;u+=3)i.lineWidth=c*((a[u-1]+a[u+2])/200),i.beginPath(),i.moveTo(a[u-3]/l*e,a[u-2]/l*t),i.lineTo(a[u]/l*e,a[u+1]/l*t),i.stroke()}function Wp(i,e){let[t,n]=oc(i.d,i.h,V_);n.fillStyle=e,n.fillRect(0,0,t.width,t.height),n.translate(t.width/2,0),n.rotate(Math.PI/2),n.textBaseline="middle";let s=(o,a,l=700)=>(n.font=`${l} ${a}px ${Un}`,o.reduce((c,[u])=>c+n.measureText(u).width,0));return{c:t,g:n,write:(o,a,l,c=700,u="left")=>{let h=s(o,l,c),f=u==="right"?a-h:u==="center"?a-h/2:a;for(let[d,m]of o)n.fillStyle=m,n.fillText(d,f,0),f+=n.measureText(d).width;return f},measure:s,len:t.height,wide:t.width}}function H_(i){let{c:e,write:t,len:n,wide:s}=Wp(i,ni.hightop.cover),r="#f0679a",o="#f4f4f6";return t([["HIGH TOP",r]],s*.5,s*.36,800),t([["\uD558\uC774\uD0D1 ",r],[i.subject,o]],n*.5,s*.42,800,"center"),t([["\uB3D9\uC544\uCD9C\uD310",o]],n-s*.5,s*.26,600,"right"),e}function W_(i){let{c:e,write:t,measure:n,len:s,wide:r}=Wp(i,ni.xistory.cover),o="#8d7b4c",a="#1769c2",l="#222428",c=t([["Xi",o],[" story",a]],r*.45,r*.42,800);c=t([["2027 \uC790\uC774\uC2A4\uD1A0\uB9AC","#6f6a5c"]],c+r*.35,r*.2,600);let u=[[`${i.grade??""} ${i.subject}`.trim(),l]],h=r*.4,f=n(u,h,800);return t(u,Math.max(c+r*.5,s*.6-f/2),h,800),t([["\uC218\uACBD\uCD9C\uD310\uC0AC","#3a6f3a"]],s-r*.45,r*.2,600,"right"),e}function X_(i){let[e,t]=oc(i.w,i.h,Gp),n=e.width,s=e.height;t.fillStyle=ni.hightop.cover,t.fillRect(0,0,n,s),t.textAlign="center",t.textBaseline="alphabetic",t.fillStyle="#f0679a",t.font=`700 ${s*.13}px ${Un}`,t.save(),t.translate(n*.53,s*.2),t.scale(.82,1.25),t.fillText("HIGH TOP",0,0),t.restore(),t.fillStyle="#f4f4f6",t.font=`600 ${s*.028}px ${Un}`,t.fillText("\uACFC\uD559 \uACE0\uC218\uB4E4\uC758 \uD544\uB3C5\uC11C",n*.5,s*.25);let r=n*.5,o=s*.52,a=n*.3;t.lineWidth=1;for(let c=0;c<160;c++){let u=c/160*Math.PI*2,h=a/(Math.abs(Math.cos(u))+Math.abs(Math.sin(u))),f=250+80*Math.sin(u*2);t.strokeStyle=`hsla(${f}, 60%, 78%, 0.75)`,t.beginPath(),t.moveTo(r+Math.cos(u)*a*.14,o+Math.sin(u)*a*.14),t.lineTo(r+Math.cos(u)*h*(.85+.15*(c*37%7)/7),o+Math.sin(u)*h*(.85+.15*(c*53%5)/5)),t.stroke()}for(let[c,u,h,f]of[[.3,.38,.045,"#e8e6e0"],[.48,.34,.024,"#7aa7d8"],[.66,.38,.05,"#a9c98f"],[.7,.54,.035,"#8fb6e0"],[.62,.7,.045,"#c9b8e8"]])t.fillStyle=f,t.beginPath(),t.arc(n*c,s*u,n*h,0,Math.PI*2),t.fill();for(let[c,u,h,f,d]of[[.3,.5,.09,.025,"#e0566a"],[.34,.68,.16,.03,"#6fcfb5"]])t.fillStyle=d,t.beginPath(),t.ellipse(n*c,s*u,n*h,s*f,-.08,0,Math.PI*2),t.fill();t.textAlign="right",t.fillStyle="#f4f4f6",t.font=`600 ${s*.026}px ${Un}`,t.fillText("\uACE0\uB4F1\uD559\uAD50",n*.9,s*.79),t.font=`800 ${s*.052}px ${Un}`,t.fillText(i.subject,n*.9,s*.85);let l=t.measureText(i.subject).width;return t.fillStyle="#f0679a",t.fillText("\uD558\uC774\uD0D1 ",n*.9-l,s*.85),t.textAlign="left",t.fillStyle="#f4f4f6",t.font=`700 ${s*.028}px ${Un}`,t.fillText("\uB3D9\uC544\uCD9C\uD310",n*.06,s*.95),e}function q_(i){let[e,t]=oc(i.w,i.h,Gp),n=e.width,s=e.height;t.fillStyle=ni.xistory.cover,t.fillRect(0,0,n,s),t.textBaseline="alphabetic",t.textAlign="left",t.fillStyle="#9a8a5e",t.font=`900 ${s*.2}px Georgia, 'Times New Roman', serif`,t.fillText("Xi",n*.08,s*.3),t.fillStyle="#1769c2",t.font=`900 ${s*.085}px ${Un}`,t.fillText("story",n*.09,s*.4),t.textAlign="right",t.fillStyle="#6f6a5c",t.font=`800 ${s*.032}px ${Un}`,t.fillText("2027",n*.6,s*.15),t.fillStyle="#1769c2",t.fillText("\uC790\uC774\uC2A4\uD1A0\uB9AC",n*.9,s*.15),t.fillStyle="#8c8c88";for(let o=0;o<9;o++)t.fillRect(n*.1,s*(.47+o*.022),n*(.26+o*7%5*.03),s*.006);t.textAlign="left",t.fillStyle="#222428",t.font=`800 ${s*.05}px ${Un}`,t.fillText(`${i.grade??""} ${i.subject}`.trim(),n*.09,s*.75);let r=(o,a,l,c)=>{t.fillStyle=o,t.beginPath(),t.moveTo(n*.35,s*a),t.quadraticCurveTo(n*.7,s*(a-c),n*.95,s*(a-.12)),t.lineTo(n*.95,s*(l-.12)),t.quadraticCurveTo(n*.7,s*(l-c),n*.35,s*l),t.closePath(),t.fill()};return t.globalAlpha=.75,r("#e7a8c6",.84,.86,.02),r("#cc2f78",.82,.835,.06),r("#7fb7e6",.8,.815,.12),r("#2a63b8",.86,.875,.08),t.globalAlpha=1,t.textAlign="center",t.fillStyle="#3a6f3a",t.font=`700 ${s*.028}px ${Un}`,t.fillText("\uC218\uACBD\uCD9C\uD310\uC0AC",n*.5,s*.95),e}var Do=["#1c1d22","#1f4fb5","#c8322f"],qp=["\uAC80\uC815","\uD30C\uB791","\uBE68\uAC15"];var ac="room-notes-v1:";function Yp(i=0){return{c:i,p:[]}}function Zp(i,e,t,n=1){let s=i.p,r=Math.round(Xp(e)*1e4),o=Math.round(Xp(t)*1e4),a=Math.round(Math.max(.2,Math.min(2,n))*100),l=s.length;return l>=3&&Math.abs(s[l-3]-r)+Math.abs(s[l-2]-o)<6?!1:(s.push(r,o,a),!0)}function Y_(i,e,t,n,s=1){let r=i.p,o=e*1e4,a=t*1e4*s,l=n*1e4;for(let c=0;c<r.length;c+=3){let u=r[c],h=r[c+1]*s;if(c+3>=r.length){if(Math.hypot(u-o,h-a)<=l)return!0;break}let f=r[c+3],d=r[c+4]*s,m=f-u,y=d-h,p=m*m+y*y,g=p>0?Math.max(0,Math.min(1,((o-u)*m+(a-h)*y)/p)):0;if(Math.hypot(u+g*m-o,h+g*y-a)<=l)return!0}return!1}function Kp(i){let e=new Map;function t(n){let s=e.get(n);if(!s){s={};try{let r=i?.getItem(ac+n),o=r?JSON.parse(r):null;if(o&&typeof o.pages=="object")for(let[a,l]of Object.entries(o.pages))Array.isArray(l)&&(s[a]=l.filter(c=>c&&Array.isArray(c.p)&&c.p.length>=3))}catch{}e.set(n,s)}return s}return{strokes(n,s){let r=t(n);return r[s]??(r[s]=[])},add(n,s,r){this.strokes(n,s).push(r)},remove(n,s,r){let o=this.strokes(n,s),a=o.lastIndexOf(r);return a<0?!1:(o.splice(a,1),!0)},eraseAt(n,s,r,o,a,l=1){let c=this.strokes(n,s),u=[];for(let h=c.length-1;h>=0;h--)Y_(c[h],r,o,a,l)&&u.push({index:h,stroke:c.splice(h,1)[0]});return u.reverse()},restore(n,s,r){let o=this.strokes(n,s);for(let{index:a,stroke:l}of r)o.splice(Math.min(a,o.length),0,l)},save(n){if(!i)return!1;let s=t(n),r={};for(let[o,a]of Object.entries(s))a.length&&(r[o]=a);try{return Object.keys(r).length?i.setItem(ac+n,JSON.stringify({v:1,pages:r})):i.removeItem?.(ac+n),!0}catch{return!1}},count(n){return Object.values(t(n)).reduce((s,r)=>s+r.length,0)}}}function jp(){try{let i=globalThis.localStorage;if(!i)return null;let e=ac+"__test";return i.setItem(e,"1"),i.removeItem(e),i}catch{return null}}function Xp(i){return i<0?0:i>1?1:i}var Eu=1,Qp=24,$p=.12,K_=8,j_=i=>i*i*(3-2*i);function e0(i,{art:e,books:t,slots:n}){let s=i.layout.BOOK_HOLD,r=Kp(jp());i.camera.layers.enable(Eu);let o=new Qe;o.name="\uC190\uC5D0 \uB4E0 \uCC45",o.visible=!1;let a=new Qe,l=new Qe,c=new Qe;o.add(a),a.add(l,c);let u=new At(1,1,1),h=e.material(null,.9,Tu),f=e.material(null,.5,"#888888"),d=e.material(null,.5),m=e.material(null,.5),y=e.material(null,.92),p=e.material(null,.92),g=e.material(null,.92),_=e.material(null,.92);g.side=li,_.side=Xt;let v=new Ye(u,[h,h,h,h,y,h]),M=new Ye(u,[f,f,f,f,f,d]),S=new Ye(u,[h,h,h,h,p,h]),w=new Ye(u,[f,f,f,f,f,f]),x=new Ye(u,[f,m,f,f,f,f]);l.add(v,M),c.add(S,w),a.add(x);let b=new mn(1,1,Qp,1),R=new Rt;R.setIndex(b.index),R.setAttribute("position",b.attributes.position),R.setAttribute("normal",b.attributes.normal);let E=b.attributes.uv.clone();for(let re=0;re<E.count;re++)E.setX(re,1-E.getX(re));R.setAttribute("uv",E);let C=new Ye(b,g),P=new Ye(R,_);for(let re of[C,P])re.visible=!1,re.frustumCulled=!1,a.add(re);let F=(()=>{let re=document.createElement("canvas");re.width=re.height=64;let Me=re.getContext("2d"),A=Me.createImageData(64,64);for(let V=0;V<64;V++)for(let ee=0;ee<64;ee++){let $=Math.max(0,Math.abs(ee-31.5)/31.5*1.25-.25),te=Math.max(0,Math.abs(V-31.5)/31.5*1.25-.25),Se=Math.max(0,1-Math.hypot($,te)*1.15);A.data[(V*64+ee)*4+3]=Math.round(255*Se*Se)}return Me.putImageData(A,0,0),new Sn(re)})(),U=new Ye(new mn(1,1),new Rn({color:0,map:F,transparent:!0,opacity:.42,depthWrite:!1}));U.visible=!1,U.renderOrder=-1,a.add(U),o.traverse(re=>{re.layers.set(Eu),re.isMesh&&(re.castShadow=!1,re.receiveShadow=!0)});let k=i.layout.FURNITURE.desk,G=new Ye(new At(k.x1-k.x0,.004,k.z1-k.z0),new Rn({visible:!1}));G.name="\uCC45\uC0C1 \uC717\uBA74(\uCC45 \uB193\uAE30)",G.position.set((k.x0+k.x1)/2,k.h+.002,(k.z0+k.z1)/2),G.userData.noAO=!0,G.userData.skipGI=!0,i.interact.add(G,{id:"desk-top-book",label:()=>z&&O==="hand"&&!ue&&!j&&(Z==="closed"||Z==="open")?"\uCC45 \uB0B4\uB824\uB193\uAE30":null,onUse:({point:re}={})=>nt(re)});let z=null,Z="idle",O="hand",L=0,q=new N,oe=!1,ue=!1,J="pen",ce=0,B=0,W=new Map,H=[],j=null,ae=Math.PI,Q=0,xe=1,he={pos:new N,quat:new Mt},de=1,we=new Map,De=()=>z.pages/2-1,_e=()=>({pos:he.pos.clone(),quat:he.quat.clone()});function Te(re,Me,A,V=0){he.pos.lerpVectors(re.pos,Me.pos,A),he.pos.y+=Math.sin(Math.PI*A)*V,he.quat.slerpQuaternions(re.quat,Me.quat,A)}let He=new _n;function Ge(re){let Me=s[re],A=Me.x-(re==="closed"?z.b.w/2:0);return{pos:new N(A,Me.y,Me.z),quat:new Mt().setFromEuler(He.set(Me.tilt,0,0))}}function Ke(re,Me){if(re.map===Me)return;let A=!!re.map;re.map=Me,A||(re.needsUpdate=!0)}function tt(re,Me,A){j={t:0,dur:re,step:Me,done:A},Me(0,0)}function et(){let{w:re,h:Me,d:A}=z.b,V=s.board,ee=Math.max(.002,A-2*V),$=De()>0?B/De():0,te=Math.max(6e-4,ee*$),Se=Math.max(6e-4,ee-te);v.scale.set(re,Me,te),v.position.set(-re/2,0,-te/2),M.scale.set(re+.003,Me+.006,V),M.position.set(-(re+.003)/2,0,-te-V/2),S.scale.set(re,Me,Se),S.position.set(re/2,0,-Se/2),w.scale.set(re+.003,Me+.006,V),w.position.set((re+.003)/2,0,-Se-V/2);let Fe=V+(ee+V)*xe;x.scale.set(.003,Me+.006,Fe),x.position.set(-.0015,0,-Se-V+Fe/2),z.tl=te,z.tr=Se}let K=new Je,ct=new Je,Oe=new N,ve=new Mt,ne=new N(1,1,1),Ue=new N;function be(re){let{slot:Me,b:A}=z;Me.updateWorldMatrix(!0,!1);let V=Me.matrixWorld.elements;Oe.set(V[12]-A.w/2,V[13],V[14]+A.d/2-z.tl-s.board),K.compose(Oe,ve.identity(),ne),ct.copy(o.matrixWorld).invert(),K.premultiply(ct).decompose(re.pos,re.quat,Ue)}function Ie(){i.camera.updateMatrixWorld(),O==="desk"?(o.position.set(0,0,0),o.quaternion.identity()):i.camera.matrixWorld.decompose(o.position,o.quaternion,Ue),o.updateMatrixWorld(!0)}let I=new N,T=new Mt;function Y(){i.camera.updateMatrixWorld(),i.camera.matrixWorld.decompose(I,T,Ue)}function pe(re){return Y(),{pos:re.pos.clone().applyQuaternion(T).add(I),quat:T.clone().multiply(re.quat)}}let D=i.layout.FURNITURE.desk,ie=.025,fe=new _n(0,0,0,"YXZ");function se(re){let{w:Me}=z.b,A=s.board,{tl:V,tr:ee}=z,$,te,Se;if(re==="closed")$=D.h+ee+A,te=Math.PI,Se=0;else{let Fe=Math.max(V,ee);$=D.h+Fe+A,Se=Math.asin(Math.min(1,(Fe-ee)/Me)),te=-Math.asin(Math.min(1,(Fe-V)/Me))}return{pos:new N(q.x,$+8e-4,q.z),quat:new Mt().setFromEuler(fe.set(-Math.PI/2,L,0)),phiL:te,phiR:Se}}function le(re,Me){Y();let A=new N(0,0,-1).applyQuaternion(T);L=Math.atan2(-A.x,-A.z);let{w:V,h:ee}=z.b,$=Math.cos(L),te=-Math.sin(L),Se=-Math.sin(L),Fe=-Math.cos(L),Pe=re.x-(Me?$*V/2:0),ze=re.z-(Me?te*V/2:0),Ze=1/0,st=-1/0,ht=1/0,Xe=-1/0;for(let Ht of[-V,V])for(let qe of[-ee/2,ee/2]){let jt=Pe+$*Ht+Se*qe,mt=ze+te*Ht+Fe*qe;Ze=Math.min(Ze,jt),st=Math.max(st,jt),ht=Math.min(ht,mt),Xe=Math.max(Xe,mt)}let ut=D.x0+ie,Nt=D.x1-ie,Et=D.z0+ie,Tt=D.z1-ie;Ze<ut?Pe+=ut-Ze:st>Nt&&(Pe-=st-Nt),ht<Et?ze+=Et-ht:Xe>Tt&&(ze-=Xe-Tt),q.set(Pe,0,ze)}function ye(re,Me){let{canvas:A,g:V}=Me;Hp(V,A.width,A.height,z.b,re,z.pages);for(let ee of r.strokes(z.id,re))Au(V,A.width,A.height,ee,Do,.0034);Me.dirty=!0}function X(re){let Me=we.get(re);if(Me)return we.delete(re),we.set(re,Me),Me;for(Me=e.pageCanvas(z.b),ye(re,Me),we.set(re,Me);we.size>K_;){let[A,V]=we.entries().next().value;we.delete(A),V.texture.dispose()}return Me}function ge(){for(let re of we.values())re.texture.dispose();we.clear()}function me(){Ke(y,X(2*B).texture),Ke(p,X(2*B+1).texture)}function Ne(re){let Me=t[re];if(z||!Me||!n.get(re))return;let A=2*Math.max(2,Math.round((Me.pages??200)/2));z={id:re,b:Me,slot:n.get(re),pages:A,tl:0,tr:0},O="hand",B=Math.min(W.get(re)??0,De()),ae=Math.PI,Q=0,xe=1,ue=!1,H.length=0;let V=ni[Me.series];Ke(d,e.front(Me)),Ke(m,e.spine(Me)),f.color.set(V.cover),f.roughness=d.roughness=m.roughness=V.roughness,et(),me();for(let te of z.slot.material)te.visible=!1;o.visible=!0,Ie(),Z="taking";let ee={pos:new N,quat:new Mt},$=Ge("closed");tt(s.takeSec,te=>{be(ee),Te(ee,$,te,.03),de=1+(s.scale-1)*te},()=>{Z="closed",It()}),jo(),It()}function Ee(){if(!z)return;if(O==="desk")return Ae(Ee);if(Z==="open"){ue=!1,We(Ee);return}if(Z!=="closed")return;Is(),Z="returning";let re=_e(),Me={pos:new N,quat:new Mt};tt(s.takeSec,A=>{be(Me),Te(re,Me,A,.03),de=s.scale+(1-s.scale)*A},()=>{for(let A of z.slot.material)A.visible=!0;o.visible=!1,z=null,Z="idle",ge(),It()}),It()}function Ce(){if(Z!=="closed")return;if(O==="desk"){Z="opening";let A=_e(),V=se("open");tt(s.openSec,ee=>{Te(A,V,ee),ae=Math.PI+(V.phiL-Math.PI)*ee,Q=V.phiR*ee,xe=1-ee,et()},()=>{Z="open",It()}),It();return}Z="opening";let re=_e(),Me=Ge(ue?"write":"open");tt(s.openSec,A=>{Te(re,Me,A),ae=Math.PI+($p-Math.PI)*A,Q=-$p*A,xe=1-A,et()},()=>{Z="open",It()}),It()}function We(re){if(Z!=="open")return;ue=!1,Z="closing";let Me=_e(),A=O==="desk"?se("closed"):Ge("closed"),V=ae,ee=Q;tt(s.openSec,$=>{Te(Me,A,$),ae=V+(Math.PI-V)*$,Q=ee*(1-$),xe=$,et()},()=>{Z="closed",It(),typeof re=="function"&&re()}),It()}function nt(re){if(!z||O!=="hand"||ue||j||!(Z==="closed"||Z==="open")||!re)return!1;let Me=Z==="open";le(re,!Me);let A=pe(he);O="desk",he.pos.copy(A.pos),he.quat.copy(A.quat),Ie();let V=se(Me?"open":"closed"),ee=ae,$=Q,te=de;return Z="placing",tt(s.placeSec,Se=>{Te(A,V,Se,.05),de=te+(1-te)*Se,ae=ee+(V.phiL-ee)*Se,Q=$+(V.phiR-$)*Se},()=>{Z=Me?"open":"closed",je(!0)}),It(),!0}function Ae(re){if(!z||O!=="desk"||j)return;if(Z==="open"){ue=!1,We(()=>Ae(re));return}if(Z!=="closed")return;ue=!1,Z="lifting";let Me=_e();tt(s.placeSec,A=>{let V=pe(Ge("closed"));Te(Me,V,A,.05),de=1+(s.scale-1)*A},()=>{O="hand";let A=Ge("closed");he.pos.copy(A.pos),he.quat.copy(A.quat),de=s.scale,Z="closed",Ie(),It(),typeof re=="function"&&re()}),It()}function je(re=!1){let Me=!1;if(z&&O==="desk"){Y();let{w:A,h:V}=z.b,ee=I.x-q.x,$=I.z-q.z,te=ee*Math.cos(L)-$*Math.sin(L),Se=-ee*Math.sin(L)-$*Math.cos(L),Fe=Math.max(0,Math.abs(te)-A),Pe=Math.max(0,Math.abs(Se)-V/2);Me=Math.hypot(Fe,Pe)<=(i.layout.PLAYER?.reach??.7)+.05}(Me!==oe||re)&&(oe=Me,!Me&&ue&&(ue=!1),It())}function it(re){if(Z!=="open")return;let Me=B+re;if(Me<0||Me>De())return;Z="turning";let A=re>0?2*B+1:2*B-1;Ke(g,X(A).texture),Ke(_,X(A+1).texture),re>0?Ke(p,X(2*B+3).texture):Ke(y,X(2*B-2).texture),C.visible=P.visible=!0;let V=-Q,ee=Math.PI-ae,$=re>0?V:ee,te=re>0?ee:V;tt(s.turnSec,(Se,Fe)=>Be($+(te-$)*Se,Math.sin(Math.PI*Fe)*.55*re),()=>{if(B=Me,W.set(z.id,B),C.visible=P.visible=!1,et(),me(),O==="desk"){let Se=se("open");ae=Se.phiL,Q=Se.phiR,he.pos.copy(Se.pos)}Z="open",It()}),It()}function Be(re,Me){let{w:A,h:V}=z.b,ee=b.attributes.position,$=Qp,te=A/$,Se=0,Fe=.0012;for(let Pe=0;Pe<=$;Pe++){ee.setXYZ(Pe,Se,V/2,Fe),ee.setXYZ($+1+Pe,Se,-V/2,Fe);let ze=re+Me*(Pe/$);Se+=Math.cos(ze)*te,Fe+=Math.sin(ze)*te}ee.needsUpdate=!0,b.computeVertexNormals()}function yt(re){if(!z||Z!=="open"||ue===re)return;if(ue=re,re&&document.pointerLockElement&&document.exitPointerLock?.(),O==="desk"){It();return}Z="posing";let Me=_e(),A=Ge(re?"write":"open");tt(s.poseSec,V=>Te(Me,A,V),()=>{Z="open",It()}),It()}let kt=new gs;kt.layers.set(Eu);let Xn=new Le;function Tr(re,Me){let A=i.canvas.getBoundingClientRect();if(!(A.width>0))return null;Xn.set((re-A.left)/A.width*2-1,-((Me-A.top)/A.height)*2+1),o.updateMatrixWorld(!0),kt.setFromCamera(Xn,i.camera);for(let V of kt.intersectObjects([v,S],!1))if(!(V.face?.materialIndex!==4||!V.uv))return{page:2*B+(V.object===v?0:1),x:V.uv.x,y:1-V.uv.y};return null}let Cs=!1,bn=null,ts=!1;function Ar(re,Me){let A=Yp(ce);r.add(z.id,re.page,A),H.push({type:"add",page:re.page,stroke:A}),bn={page:re.page,stroke:A,drawn:0},ii(re,Me)}function ii(re,Me){let A=Me.pointerType==="pen"&&Me.pressure>0?.45+Me.pressure*1.1:1;if(!Zp(bn.stroke,re.x,re.y,A))return;let V=X(bn.page);Au(V.g,V.canvas.width,V.canvas.height,bn.stroke,Do,.0034,bn.drawn),bn.drawn=bn.stroke.p.length,V.dirty=!0}function Ps(re){let Me=r.eraseAt(z.id,re.page,re.x,re.y,.022,z.b.h/z.b.w);Me.length&&(H.push({type:"erase",page:re.page,removed:Me}),ye(re.page,X(re.page)))}function Er(){let re=H.pop();!re||!z||(re.type==="add"?r.remove(z.id,re.page,re.stroke):r.restore(z.id,re.page,re.removed),we.has(re.page)&&ye(re.page,we.get(re.page)),Oi(),It())}function Ko(){(bn||ts)&&Oi(),bn=null,ts=!1,It()}i.pen={down(re){if(!z||Z!=="open"||!ue||O==="desk"&&!oe||re.pointerType==="mouse"&&re.button!==0)return!1;if(re.pointerType==="pen")Cs=!0;else if(Cs&&re.pointerType==="touch")return!1;let Me=Tr(re.clientX,re.clientY);return Me?(J==="eraser"?(ts=!0,Ps(Me)):Ar(Me,re),!0):!1},move(re){if(!z||!ue)return;let Me=typeof re.getCoalescedEvents=="function"?re.getCoalescedEvents():[];for(let A of Me.length?Me:[re]){let V=Tr(A.clientX,A.clientY);if(J==="eraser"){V&&ts&&Ps(V);continue}V?!bn||bn.page!==V.page?Ar(V,A):ii(V,A):bn=null}},up(){Ko()}};let Ui=0,ns=null,Rr=!1;function Oi(){ns=z?.id??ns,clearTimeout(Ui),Ui=setTimeout(Is,600)}function Is(){clearTimeout(Ui);let re=ns??z?.id;ns=null,re&&!r.save(re)&&!Rr&&r.count(re)>0&&(Rr=!0,i.hud.toast("\uD544\uAE30\uB97C \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uCC3D\uC744 \uB2EB\uC73C\uBA74 \uC0AC\uB77C\uC9C8 \uC218 \uC788\uC5B4\uC694.",4500))}typeof window<"u"&&(window.addEventListener("pagehide",Is),document.addEventListener("visibilitychange",()=>{document.hidden&&Is()}));function Ls(re){if(!(!z||ue)){if(Z==="closed")return Ce();if(Z==="open")return re==="left"?B>0?it(-1):We():B<De()?it(1):We()}}function Ds(re){return!z||ue?null:Z==="closed"?"\uCC45 \uD3B4\uAE30":Z!=="open"?null:re==="left"?B>0?"\uC55E \uCABD\uC73C\uB85C":"\uCC45 \uB36E\uAE30":B<De()?"\uB2E4\uC74C \uCABD\uC73C\uB85C":"\uCC45 \uB36E\uAE30"}i.interact.add(l,{id:"held-book-left",label:()=>Ds("left"),onUse:()=>Ls("left")}),i.interact.add(c,{id:"held-book-right",label:()=>Ds("right"),onUse:()=>Ls("right")}),i.interact.add(x,{id:"held-book-spine",label:()=>Ds("right"),onUse:()=>Ls("right")});function It(){let re=i.hud;if(!re.setActions)return;if(!z||Z==="taking"||Z==="returning"||Z==="placing"||Z==="lifting"||O==="desk"&&!oe)return re.setActions(null);let Me=O==="desk"?[{text:"\uCC45 \uB4E4\uAE30",label:"\uCC45\uC744 \uB2E4\uC2DC \uC190\uC5D0 \uB4E4\uAE30",onPress:()=>Ae()}]:[];if(!ue)return Z==="closed"||Z==="opening"?re.setActions([{text:"\uCC45 \uD3B4\uAE30",onPress:Ce},...Me]):re.setActions([{text:"\uD544\uAE30",label:"\uD544\uAE30\uD558\uAE30",onPress:()=>yt(!0)},{text:"\uCC45 \uB36E\uAE30",onPress:()=>We()},...Me]);re.setActions([{text:"\u25C0",label:"\uC55E \uCABD\uC73C\uB85C",onPress:()=>it(-1),disabled:B<=0},{text:"\u25B6",label:"\uB2E4\uC74C \uCABD\uC73C\uB85C",onPress:()=>it(1),disabled:B>=De()},{text:"\uD39C",label:`\uD39C(${qp[ce]}). \uB2E4\uC2DC \uB204\uB974\uBA74 \uC0C9\uC744 \uBC14\uAFD4\uC694`,dot:Do[ce],active:J==="pen",onPress:()=>{J==="pen"&&(ce=(ce+1)%Do.length),J="pen",It()}},{text:"\uC9C0\uC6B0\uAC1C",active:J==="eraser",onPress:()=>{J="eraser",It()}},{text:"\uB418\uB3CC\uB9AC\uAE30",disabled:H.length===0,onPress:Er},{text:"\uD544\uAE30 \uB05D",onPress:()=>yt(!1)}])}function jo(){O==="desk"?(Y(),a.position.copy(he.pos).sub(I).multiplyScalar(de).add(I)):a.position.copy(he.pos).multiplyScalar(de),a.quaternion.copy(he.quat),a.scale.setScalar(de),l.rotation.y=ae,c.rotation.y=Q;let re=O==="desk"&&Z!=="placing"&&Z!=="lifting";if(U.visible=re,re){let{w:Me,h:A}=z.b,V=1-xe;U.position.set(Me/2*(1-V),0,-(he.pos.y-D.h)+4e-4),U.scale.set(Me*(1+V)+.05,A+.05,1)}}return i.onUpdate(re=>{if(z){if(Ie(),j){j.t+=re;let Me=Math.min(1,j.t/j.dur),A=j;A.step(j_(Me),Me),Me>=1&&j===A&&(j=null,A.done?.())}if(z){jo(),O==="desk"&&je();for(let Me of we.values())Me.dirty&&(Me.texture.needsUpdate=!0,Me.dirty=!1)}}}),{root:o,extras:[G],shelfLabel(re){return z&&O==="desk"?null:z?z.id===re&&!ue&&(Z==="closed"||Z==="open")?"\uCC45 \uAF42\uAE30":null:`${t[re]?ni[t[re].series].name+" "+t[re].subject:"\uCC45"} \uAEBC\uB0B4\uAE30`},shelfUse(re){z&&O==="desk"||(z?z.id===re&&!ue&&Ee():Ne(re))},api:{state:()=>({held:z?.id??null,mode:Z,writing:ue,spread:B,tool:J,color:ce,onDesk:O==="desk",nearDesk:oe,spot:O==="desk"?[+q.x.toFixed(3),+q.z.toFixed(3)]:null,strokes:z?r.count(z.id):0,saved:(()=>{try{return Object.keys(localStorage).filter(re=>re.startsWith("room-notes-v1:")).length}catch{return-1}})()}),take:Ne,open:Ce,close:We,turn:it,putBack:Ee,undo:Er,pickUp:Ae,place:(re,Me)=>nt(new N(re,D.h,Me)),write:yt,tool:re=>{J=re,It()},screenOf(re,Me,A){o.updateMatrixWorld(!0);let V=re==="left"?v:S,ee=new N(Me-.5,.5-A,.5).applyMatrix4(V.matrixWorld).project(i.camera),$=i.canvas.getBoundingClientRect();return{x:$.left+(ee.x+1)/2*$.width,y:$.top+(1-ee.y)/2*$.height}}}}}var t0="room-book-places-v1",Ru=5,Cu=.0012;function J_(i){let e=i.layout,t=e.FURNITURE.bookshelf;if(!t.books?.length||!e.BOOKS)return null;let n=.018,s=(t.z0+t.z1)/2,r=(t.h-.06-n)/Ru,o=Vp(i),a=new Qe;a.name="\uCC45";let l=new Qe;a.add(l);let c=new Map,u=new Map,h=(v,M)=>({floor:.06+v*r+n,zLo:(M===0?t.z0+n:s+n/2)+.006,zHi:(M===0?s-n/2:t.z1-n)-.004}),f=(v,M,S,w,x)=>{v.position.set(t.x0+.014+M.w/2,h(S,w).floor+M.h/2,x+M.d/2),v.updateMatrix(),v.updateMatrixWorld(),u.set(v.name,{row:S,col:w})};for(let v of t.books){let M=h(v.row,v.col).zLo;for(let S of v.ids){let w=e.BOOKS[S];if(!w)continue;let x=new Ye(new At(w.w,w.h,w.d),o.shelfMaterials(w));x.name=S,x.castShadow=x.receiveShadow=!0,x.userData.static=!0,f(x,w,v.row,v.col,M),l.add(x),c.set(S,x),M+=w.d+Cu}}function d(v,M,S,w,x){let b=h(v,M),R=[];for(let[P,F]of c){let U=u.get(P);if(P===x||!U||U.row!==v||U.col!==M)continue;let k=e.BOOKS[P].d;R.push([F.position.z-k/2-Cu,F.position.z+k/2+Cu])}R.sort((P,F)=>P[0]-F[0]);let E=null,C=b.zLo;for(let[P,F]of[...R,[b.zHi,b.zHi]]){if(P-C>=w){let U=Math.min(Math.max(S,C),P-w);(E===null||Math.abs(U-S)<Math.abs(E-S))&&(E=U)}C=Math.max(C,F)}return E}try{let v=JSON.parse(localStorage.getItem(t0)||"{}");for(let[M,S]of Object.entries(v)){let w=c.get(M),x=e.BOOKS[M];if(!w||!S||!(S.row>=0&&S.row<Ru)||!(S.col===0||S.col===1))continue;let b=d(S.row,S.col,S.z,x.d,M);b!==null&&Math.abs(b-S.z)<.002&&f(w,x,S.row,S.col,b)}}catch{}let m=()=>{try{let v={};for(let[M,S]of c){let w=u.get(M);v[M]={row:w.row,col:w.col,z:Math.round((S.position.z-e.BOOKS[M].d/2)*1e4)/1e4}}localStorage.setItem(t0,JSON.stringify(v))}catch{}},y=e0(i,{art:o,books:e.BOOKS,slots:c});a.add(y.root,...y.extras);let p=()=>{let v=y.api.state();return v.held&&!v.onDesk&&!v.writing&&(v.mode==="closed"||v.mode==="open")?v.held:null};function g(v,M,S){let w=p();if(!w)return!1;let x=e.BOOKS[w],b=c.get(w),R=d(v,M,S-x.d/2,x.d,w);return R===null?!1:(f(b,x,v,M,R),m(),i.invalidate?.("all"),y.shelfUse(w),!0)}for(let[v,M]of c)i.interact.add(M,{id:`book-${v}`,label:()=>y.shelfLabel(v)??(p()&&p()!==v?"\uC5EC\uAE30\uC5D0 \uAF42\uAE30":null),onUse:({point:S}={})=>{let w=p();if(w&&w!==v&&S){let x=u.get(v);g(x.row,x.col,S.z)}else y.shelfUse(v)}});let _=new Rn({visible:!1});for(let v=0;v<Ru;v++)for(let M=0;M<2;M++){let S=h(v,M),w=r-n-.01,x=new Ye(new At(.01,w,S.zHi-S.zLo),_);x.name=`\uCC45\uC7A5 \uCE78 ${v}-${M}`,x.position.set(t.x0+.26,S.floor+w/2,(S.zLo+S.zHi)/2),x.userData.noAO=!0,x.userData.skipGI=!0,l.add(x),i.interact.add(x,{id:`shelf-${v}-${M}`,label:({point:b}={})=>{let R=p();return!R||!b||d(v,M,b.z-e.BOOKS[R].d/2,e.BOOKS[R].d,R)===null?null:"\uC5EC\uAE30\uC5D0 \uAF42\uAE30"},onUse:({point:b}={})=>b&&g(v,M,b.z)})}return i.books=y.api,{object3d:a}}var Iu={};ln(Iu,{create:()=>Q_});function Q_(i){let e=i.layout,t=e.FURNITURE.laptop;if(!t)return null;let n=i.materials.get("laptopBody"),s=i.materials.get("laptopKeys"),r=i.materials.clone("laptopBody");r.color.multiplyScalar(.9);let o=new Qe;o.name=t.name,o.position.set(t.x,e.FURNITURE.desk.h,t.z);let a=t.w/2,l=t.d/2,c=.015;ke(o,-a,a,0,c,-l,l,n,{r:.004}),ke(o,-a+.02,a-.02,c,c+.0012,-l+.015,-l+.115,s,{cast:!1}),ke(o,-.055,.055,c,c+6e-4,-l+.13,l-.012,r,{cast:!1});let u=new Qe;return u.position.set(0,c,-l),u.rotation.x=-Ln.degToRad(t.openDeg),o.add(u),ke(u,-a,a,.001,.006,0,t.d,n,{r:.003}),ke(u,-a+.002,a-.002,0,.001,.002,t.d-.002,s,{cast:!1}),ke(u,-a+.012,a-.012,-4e-4,0,.014,t.d-.01,i.materials.get("laptopScreen"),{cast:!1}),{object3d:o}}var zu={};ln(zu,{create:()=>yM,placeByRiver:()=>A0});function Qi(i,e,t){let n=111320*Math.cos(i.lat*Math.PI/180);return{x:(t-i.lon)*n,z:-(e-i.lat)*110950}}function lc(i,e){let t=i*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function n0(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=lc(t,n),c=lc(t+1,n),u=lc(t,n+1),h=lc(t+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+h)*o*a}function Kt(i,e,t=4){let n=0,s=.5,r=1;for(let o=0;o<t;o++)n+=s*n0(i*r,e*r),r*=2.03,s*=.5;return n/(1-Math.pow(.5,t))}function Lu(i,e){let t=0,n=.5,s=1;for(let r=0;r<4;r++){let o=1-Math.abs(n0(i*s,e*s)*2-1);t+=n*o*o,s*=2.1,n*=.5}return t/.9375}var on=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function i0(i,e){let t=new Set(i.graniteMountains||[]),n=i.mountains.map(([f,d,m,y,p,g])=>({name:f,...Qi(e,d,m),h:y,r:p,island:!!g,granite:t.has(f)})),s=i.islands.map(([f,d,m,y,p,g,_])=>{let v=Qi(e,d,m),M=g*Math.PI/180,S=i.islandOutlines?.[f]?.map(([x,b])=>Qi(e,x,b)),w=null;if(S){w={x0:1/0,z0:1/0,x1:-1/0,z1:-1/0};for(let x of S)w.x0=Math.min(w.x0,x.x),w.x1=Math.max(w.x1,x.x),w.z0=Math.min(w.z0,x.z),w.z1=Math.max(w.z1,x.z)}return{name:f,x:v.x,z:v.z,a:y,b:p,c:Math.cos(M),s:Math.sin(M),h:_,outline:S,box:w}});function r(f,d,m){let y=f.outline,p=1/0,g=0,_=0,v=!1;for(let M=0,S=y.length-1;M<y.length;S=M++){let w=y[S],x=y[M];w.z>m!=x.z>m&&d<(x.x-w.x)*(m-w.z)/(x.z-w.z)+w.x&&(v=!v);let b=x.x-w.x,R=x.z-w.z,E=Math.max(0,Math.min(1,((d-w.x)*b+(m-w.z)*R)/(b*b+R*R))),C=d-(w.x+b*E),P=m-(w.z+R*E),F=Math.hypot(C,P);F<p&&(p=F,g=C/(F||1),_=P/(F||1))}return v?{d:p,nx:-g,nz:-_}:{d:-p,nx:g,nz:_}}let o=[];for(let f of i.rivers){let d=0,m=f.points.map(([y,p,g])=>({...Qi(e,y,p),w:g}));for(let y=0;y<m.length-1;y++){let p=m[y],g=m[y+1],_=g.x-p.x,v=g.z-p.z,M=Math.hypot(_,v),S=Math.max(p.w,g.w)/2+1500;o.push({han:!!f.han,slope:(f.slope||0)/1e3,along:d,x0:p.x,z0:p.z,dx:_,dz:v,len:M,w0:p.w,w1:g.w,minX:Math.min(p.x,g.x)-S,maxX:Math.max(p.x,g.x)+S,minZ:Math.min(p.z,g.z)-S,maxZ:Math.max(p.z,g.z)+S}),d+=M}}let a=f=>i.waterLevel+Math.max(0,f)*i.waterRisePerKmEast/1e3;function l(f,d){let m=1/0,y=i.waterLevel,p=!1,g=null,_=1/0,v=null;for(let w of o){if(f<w.minX||f>w.maxX||d<w.minZ||d>w.maxZ)continue;let x=((f-w.x0)*w.dx+(d-w.z0)*w.dz)/(w.len*w.len);x=x<0?0:x>1?1:x;let b=w.x0+w.dx*x,R=w.z0+w.dz*x,E=Math.hypot(f-b,d-R)-(w.w0+(w.w1-w.w0)*x)/2;E<m?(_=m,v=g,m=E,g=w,p=w.han,y=w.han?a(b):i.waterLevel+w.slope*(w.along+w.len*x)):E<_&&(_=E,v=w)}let M=0,S=0;if(g&&(M=-g.dx/g.len,S=-g.dz/g.len,v)){let w=Math.max(0,1-(_-m)/200)*.5;M+=-v.dx/v.len*w,S+=-v.dz/v.len*w;let x=Math.hypot(M,S)||1;M/=x,S/=x}return{d:m,level:y,han:p,fx:M,fz:S}}function c(f,d){let m=null,y=0;for(let p of s){let g=f-p.x,_=d-p.z,v,M,S,w;if(p.outline){if(f<p.box.x0-1e3||f>p.box.x1+1e3||d<p.box.z0-1e3||d>p.box.z1+1e3)continue;let b=r(p,f,d);v=1-b.d/p.b,M=b.nx,S=b.nz,w=on(1.06,.93,v+(Kt(f/220,d/220,2)-.5)*.08)}else{let x=(g*p.c+_*p.s)/p.a,b=(-g*p.s+_*p.c)/p.b;v=Math.hypot(x,b),M=x*p.c/p.a-b*p.s/p.b,S=x*p.s/p.a+b*p.c/p.b;let R=Math.hypot(M,S)||1;M/=R,S/=R,w=on(1.08,.86,v+(Kt(f/220,d/220,2)-.5)*.18)}w>y&&(y=w,m={i:p,e:v,nx:M,nz:S})}return m?{k:y,h:m.i.h,e:m.e,i:m.i,nx:m.nx,nz:m.nz}:null}function u(f,d,m){let y=0,p=0,g=0;for(let _ of n){if(_.island!==m)continue;let v=f-_.x,M=d-_.z,S=v*v+M*M;if(S>9*_.r*_.r)continue;let w=Math.sqrt(S)/_.r,x=Math.exp(-2.2*w*w),R=1+((_.h>250?.72+.36*Lu(f/900+_.r,d/900):.9+.15*Kt(f/300,d/300,2))-1)*on(0,.3,w),E=(_.h-i.waterLevel-6)*x*R;y+=E,E>p&&(p=E),_.granite?g=Math.max(g,on(.4,.8,E/_.h)*on(.42,.7,Lu(f/180,d/180)*.7+Kt(f/90,d/90,2)*.45)):_.h>300&&(g=Math.max(g,on(.45,.85,E/_.h)*on(.25,.6,Lu(f/250,d/250))))}return{h:p+.15*(y-p),rock:g}}function h(f,d){let m=l(f,d),y=m.d,p=on(250,2600,y),g=m.level+4+3*Kt(f/600,d/600,3)+i.hillAmplitude*p*(Kt(f/2400+7,d/2400,4)-.25),_=u(f,d,!1),v=Math.max(g,m.level+3)+_.h,M=m.level+.8+Math.max(0,y)*.07+Math.max(0,y-90)*.6;y<0?v=m.level-2.5+2.5*on(-25,0,y):v=Math.min(v,M);let S=y<0?1:0,w=on(160,20,y)*(1-p),x=22+45*Kt(f/700+3,d/700-9,2),b=on(x,6,y)*(1-p),R=_.rock,E=c(f,d);if(E&&E.k>0){let U=m.level+.6+E.h*(.55+.45*(1-Math.min(1,E.e*E.e)))+1.2*Kt(f/120,d/120,2),k=u(f,d,!0),G=m.level-2.5+(U-m.level+2.5)*E.k+k.h*E.k;G>v&&(v=G,S=G<m.level+.05?1:0,w=Math.max(on(.72,.98,E.e),.12)*(1-on(8,25,k.h)),b=on(.84,1,E.e)*(1-on(8,25,k.h)),R=Math.max(R,on(10,30,k.h)*.5))}let C=m.fx,P=m.fz;if(E&&E.e<1.6){let{nx:U,nz:k}=E,G=on(1.6,1,E.e),z=C*U+P*k;C-=U*z*G,P-=k*z*G;let Z=Math.hypot(C,P)||1;C/=Z,P/=Z}let F=S?(m.han?i.flowSpeed.han:i.flowSpeed.stream)*on(.2,2.2,m.level-v):0;return{h:v,surface:Math.max(v,m.level),depth:v-m.level,water:S,sand:w,beach:b,rock:R,shore:y,level:m.level,flowX:C*F,flowZ:P*F}}return{sample:h,mountains:n,islands:s,segs:o}}function s0(i,e,t,n){let s=Math.log(n/t)/(i-1),r=new Float32Array(1+i*e),o=new Float32Array(r.length),a=1;for(let c=0;c<i;c++){let u=t*Math.exp(s*c),h=c%2*.5;for(let f=0;f<e;f++){let d=(f+h)/e*Math.PI*2;r[a]=Math.cos(d)*u,o[a]=Math.sin(d)*u,a++}}let l=[];for(let c=0;c<e;c++)l.push(0,1+(c+1)%e,1+c);for(let c=0;c<i-1;c++){let u=1+c*e,h=u+e;for(let f=0;f<e;f++){let d=(f+1)%e;l.push(u+f,u+d,h+f),l.push(u+d,h+d,h+f)}}return{xs:r,zs:o,index:l}}function Ts(i){return i*i*.87/(2*6371e3)}function r0(i,e,t,n,s,r,o=6e3){let a=u=>i.sample(e+n*u,t+s*u).water>.5,l=0;for(;l<o&&!a(l);)l+=4;if(l>=o)return{x:0,z:0};let c=Math.max(0,l-4);for(;l-c>.1;){let u=(c+l)/2;a(u)?l=u:c=u}return{x:n*(l-r),z:s*(l-r)}}function o0(i,e){return!e.x&&!e.z?i:{...i,shift:e,sample:(t,n)=>i.sample(t+e.x,n+e.z)}}var l0=[[15,{grass:"#9d916c",reed:"#9f8e68",decid:"#6f6457",pine:"#37452f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}],[75,{grass:"#9a8f66",reed:"#9d8c6a",decid:"#6d6152",pine:"#3a4a31",sand:"#c4b797",rock:"#a29e95",water:"#4f5e62"}],[105,{grass:"#8fa45c",reed:"#a7a87a",decid:"#93a466",pine:"#3e5233",sand:"#c4b797",rock:"#a29e95",water:"#4d6063"}],[135,{grass:"#6f9a45",reed:"#86a05c",decid:"#5f8a3e",pine:"#3a5230",sand:"#c2b593",rock:"#9f9b92",water:"#4a5e60"}],[200,{grass:"#5f8a3a",reed:"#6f9248",decid:"#3f6a2f",pine:"#344a2c",sand:"#c2b593",rock:"#9f9b92",water:"#4b5f5c"}],[260,{grass:"#79904a",reed:"#93995c",decid:"#4f7134",pine:"#354b2d",sand:"#c2b593",rock:"#9f9b92",water:"#4b5d5e"}],[292,{grass:"#ad9a5c",reed:"#c2ad78",decid:"#a5713a",pine:"#3a4c2f",sand:"#c4b797",rock:"#a29e95",water:"#4b5a5f"}],[318,{grass:"#a49470",reed:"#a2906c",decid:"#87674a",pine:"#384a2f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}],[345,{grass:"#9e926d",reed:"#a08f6a",decid:"#716558",pine:"#37452f",sand:"#c4b797",rock:"#a29e95",water:"#4c5a60"}]],c0=Object.keys(l0[0][1]),cc=l0.map(([i,e])=>[i,Object.fromEntries(c0.map(t=>[t,new Re(e[t])]))]);function h0(i,e,t){return Math.round((Date.UTC(i,e-1,t)-Date.UTC(i,0,1))/864e5)+1}function u0(i){let e=cc.length,t=e-1;for(let h=0;h<e;h++)cc[h][0]<=i&&(t=h);let[n,s]=cc[t],[r,o]=cc[(t+1)%e],a=r<=n?r+365:r,l=i<n?i+365:i,c=Math.min(1,Math.max(0,(l-n)/(a-n))),u={};for(let h of c0)u[h]=s[h].clone().lerp(o[h],c);return u}var Mr=[[15,"#8c8660"],[70,"#9c975e"],[100,"#a7bf5a"],[140,"#7fa046"],[260,"#7d9a44"],[300,"#b3a54a"],[335,"#8c8660"]];function $_(i){let e=Mr.length-1;for(let l=0;l<Mr.length;l++)Mr[l][0]<=i&&(e=l);let[t,n]=Mr[e],[s,r]=Mr[(e+1)%Mr.length],o=s<=t?s+365:s,a=i<t?i+365:i;return new Re(n).lerp(new Re(r),Math.min(1,Math.max(0,(a-t)/(o-t))))}var d0={oak:[[20,"#8a6c4e",.22],[104,"#8a6c4e",.16],[114,"#a9b868",.45],[132,"#6e9846",.95],[170,"#46702f",1],[262,"#4f6d31",1],[292,"#93803c",1],[306,"#9d6c3a",.85],[322,"#8a6646",.45],[340,"#8a6c4e",.25]],zelkova:[[20,"#7a6a55",0],[102,"#7a6a55",0],[110,"#b3c66a",.5],[126,"#7aa24a",1],[200,"#4a7533",1],[272,"#617a3a",1],[292,"#c48a3c",1],[304,"#b86d36",.75],[316,"#9c6c45",.25],[326,"#7a6a55",0]],alder:[[20,"#6f6050",0],[104,"#6f6050",0],[114,"#93b05a",.6],[128,"#5d893e",1],[200,"#3d6531",1],[300,"#56693b",1],[314,"#6f6c45",.55],[328,"#6f6050",0]],maple:[[20,"#76604f",0],[100,"#76604f",0],[108,"#b49a5a",.4],[122,"#86a64c",1],[200,"#4d7a35",1],[280,"#6b7a36",1],[294,"#c4582f",1],[306,"#b8352a",1],[316,"#9a3a2c",.55],[326,"#76604f",0]],cherry:[[20,"#6e5a4c",0],[97,"#6e5a4c",0],[101,"#f1dde0",.7],[109,"#efd9d6",.75],[116,"#90874e",.8],[132,"#5c8540",1],[250,"#56703a",1],[274,"#bb6431",1],[288,"#a34c31",.6],[300,"#6e5a4c",0]],azalea:[[20,"#6c5a4c",0],[91,"#6c5a4c",0],[96,"#d66aa2",.85],[110,"#cf6aa0",.85],[122,"#7f9e4e",1],[200,"#4f7a37",1],[284,"#9a5b34",1],[300,"#8c4b33",.5],[312,"#6c5a4c",0]],lespedeza:[[20,"#7d6c57",0],[110,"#7d6c57",0],[126,"#82a453",1],[222,"#557f3a",1],[236,"#8f6a9e",1],[258,"#6f8243",1],[290,"#b39a4a",1],[308,"#8c7752",.4],[320,"#7d6c57",0]]},a0=Object.fromEntries(Object.entries(d0).map(([i,e])=>[i,e.map(([t,n,s])=>[t,new Re(n),s])]));function Du(i,e,t){if(i==="pine")return{color:t.pine.clone(),amount:1};if(i==="willow")return{color:$_(e),amount:1};let n=a0[i]||a0.oak,s=n.length,r=s-1;for(let y=0;y<s;y++)n[y][0]<=e&&(r=y);let[o,a,l]=n[r],[c,u,h]=n[(r+1)%s],f=c<=o?c+365:c,d=e<o?e+365:e,m=Math.min(1,Math.max(0,(d-o)/(f-o)));return{color:a.clone().lerp(u,m),amount:l+(h-l)*m}}var HT=["pine","willow",...Object.keys(d0)];function f0(i){let e=i*2654435761>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}var eM={broad:{trunk:3,radius:.27,depth:3,kids:[3,4],spread:40,ratio:.72,up:.22,bend:.18,leaf:2,leafSize:1.9,twig:1,twigSize:2.4,bark:[.33,.29,.25]},vase:{trunk:2.4,radius:.3,depth:3,kids:[3,4],spread:30,ratio:.74,up:.38,bend:.14,leaf:2,leafSize:1.8,twig:1,twigSize:2.3,bark:[.36,.33,.29]},pine:{trunk:7.2,radius:.24,pine:!0,bark:[.45,.27,.18]},alder:{trunk:3.6,radius:.24,depth:3,kids:[3,3],spread:30,ratio:.66,up:.34,bend:.14,leaf:2,leafSize:1.6,twig:1,twigSize:2,bark:[.3,.28,.26]},maple:{trunk:2,radius:.2,depth:3,kids:[3,4],spread:44,ratio:.7,up:.2,bend:.2,leaf:2,leafSize:1.5,twig:1,twigSize:2,bark:[.4,.38,.34]},cherry:{trunk:2.6,radius:.25,depth:3,kids:[3,4],spread:46,ratio:.72,up:.18,bend:.2,leaf:2,leafSize:1.7,twig:1,twigSize:2.2,bark:[.36,.26,.24]},willow:{trunk:2.6,radius:.34,depth:3,kids:[3,4],spread:38,ratio:.7,up:.3,bend:.22,willow:!0,bark:[.34,.31,.26]}},hc=new N(0,1,0);function p0(i,e){let t=eM[i],n=f0(e+i.length*101),s={pos:[],nor:[],col:[]},r={pos:[],nor:[],uv:[],card:[]},o=[],a=new N,l=new N,c=new N,u=new N;function h(v,M,S,w,x,b){u.subVectors(M,v).normalize(),c.copy(Math.abs(u.y)<.9?hc:a.set(1,0,0)).cross(u).normalize();let R=l.copy(u).cross(c).normalize(),E=(C,P,F)=>{let U=F/x*Math.PI*2,k=c.x*Math.cos(U)+R.x*Math.sin(U),G=c.y*Math.cos(U)+R.y*Math.sin(U),z=c.z*Math.cos(U)+R.z*Math.sin(U);return[C.x+k*P,C.y+G*P,C.z+z*P,k,G,z]};for(let C=0;C<x;C++){let P=E(v,S,C),F=E(v,S,C+1),U=E(M,w,C),k=E(M,w,C+1);for(let G of[P,U,F,F,U,k])s.pos.push(G[0],G[1],G[2]),s.nor.push(G[3],G[4],G[5]),s.col.push(t.bark[0]*b,t.bark[1]*b,t.bark[2]*b)}}function f(v,M,S,w,x,b,R,E){let C=b%2*.5,P=b<2?.5:0,F=n(),k=[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]].map(([G,z,Z,O])=>({p:[v.x+w.x*G*M+x.x*z*S,v.y+w.y*G*M+x.y*z*S,v.z+w.z*G*M+x.z*z*S],uv:[C+Z*.5,P+O*.5]}));for(let G of[0,1,2,0,2,3])r.pos.push(...k[G].p),r.uv.push(...k[G].uv),r.nor.push(0,0,0),r.card.push(R,F,E)}function d(){let v=new N(n()-.5,n()-.5,n()-.5).normalize(),M=new N(n()-.5,n()-.5,n()-.5).cross(v).normalize();return[v,M]}function m(v,M,S,w,x){let b=x<=1?2:1,R=v.clone(),E=M.clone(),C=x===0?7:x===1?5:4;for(let F=0;F<b;F++){E.add(new N((n()-.5)*t.bend,t.up*.5,(n()-.5)*t.bend)).normalize();let U=R.clone().addScaledVector(E,S/b),k=w*(1-.35*(F/b)),G=w*(1-.35*((F+1)/b));h(R,U,k,G,C,.85+.3*n()),R=U}if(x>=t.depth){o.push({p:R,d:E});return}let P=t.kids[0]+Math.floor(n()*(t.kids[1]-t.kids[0]+1));for(let F=0;F<P;F++){let U=x===0?1:.55+.45*n(),k=v.clone().lerp(R,U),G=F*2.39996+n()*.6,z=(t.spread+(n()-.5)*16)*Math.PI/180,Z=E.clone(),O=new N().copy(Math.abs(Z.y)<.9?hc:new N(1,0,0)).cross(Z).normalize(),L=Z.clone().cross(O).normalize(),q=Z.clone().multiplyScalar(Math.cos(z)).addScaledVector(O,Math.sin(z)*Math.cos(G)).addScaledVector(L,Math.sin(z)*Math.sin(G)).normalize();m(k,q,S*(t.ratio+(n()-.5)*.12),w*.62,x+1)}}if(t.pine){let v=n()*Math.PI*2,M=new N(Math.cos(v),0,Math.sin(v)),S=new N(Math.cos(v+2.2+n()),0,Math.sin(v+2.2+n())),w=new N(0,-.3,0),x=new N(0,1,0).addScaledVector(M,.28+n()*.2).normalize(),b=7,R=t.trunk+1.2;for(let E=0;E<b;E++){let C=E/b;x.addScaledVector(C<.45?M:S,.09).add(new N((n()-.5)*.12,.12,(n()-.5)*.12)).normalize();let P=w.clone().addScaledVector(x,R/b),F=.62+.55*C;if(h(w,P,t.radius*(1-.72*C),t.radius*(1-.72*(E+1)/b),E<3?7:5,F),E>=3){let U=E===b-1?3:2+Math.floor(n()*2);for(let k=0;k<U;k++){let G=E*2.39996+k*(Math.PI*2/U)+(n()-.5)*.8,z=(E-3)/(b-4),Z=new N(Math.cos(G),-.08+z*.55+n()*.2,Math.sin(G)).normalize(),O=(2.6+n()*1.2)*(1.05-z*.6),L=P.clone().addScaledVector(Z,O*.6);h(P,L,t.radius*.32*(1-z*.3),t.radius*.18,4,.9);for(let q=0;q<2;q++){let oe=G+(q?.55:-.55)+(n()-.5)*.3,ue=new N(Math.cos(oe),Z.y+.25+n()*.15,Math.sin(oe)).normalize(),J=L.clone().addScaledVector(ue,O*(.42+n()*.15));h(L,J,t.radius*.16,.03,4,.95),o.push({p:J,d:ue,w:1.25-z*.35})}}}w=P}for(let E=0;E<3;E++){let C=v+E*2.1;o.push({p:w.clone().add(new N(Math.cos(C)*.7,.2+n()*.3,Math.sin(C)*.7)),d:hc.clone(),w:.85})}for(let E of o){let C=E.w||1,P=E.p.clone().add(new N(0,.25,0));for(let F=0;F<2;F++){let U=new N(n()-.5,(n()-.5)*.25,n()-.5).normalize(),k=new N(n()-.5,.18+n()*.2,n()-.5).cross(U).normalize();f(P.clone().add(new N((n()-.5)*.5,F*.35,(n()-.5)*.5)),(1.7+n()*.6)*C,(1.3+n()*.4)*C,U,k,2,2,.5)}for(let F=0;F<2;F++){let U=n()*Math.PI,k=new N(Math.cos(U),0,Math.sin(U)),G=new N(-Math.sin(U)*.6,.8,Math.cos(U)*.6).normalize();f(P.clone().add(new N(0,.1,0)),(1.4+n()*.5)*C,(.8+n()*.3)*C,k,G,2,2,.5)}}}else{m(new N(0,-.3,0),new N((n()-.5)*.12,1,(n()-.5)*.12).normalize(),t.trunk+.3,t.radius,0);for(let v of o){if(t.willow){let M=new N(v.p.x,0,v.p.z),S=M.length();for(let w=0;w<2;w++){let x=S>.1?Math.atan2(M.z,M.x)+Math.PI/2+(n()-.5)*1.2:n()*Math.PI*2,b=new N(Math.cos(x),0,Math.sin(x)),R=1.8+n()*1.4,E=v.p.clone().add(new N((n()-.5)*.6,-R/2+.3,(n()-.5)*.6));f(E,.9+n()*.4,R,b,hc,3,3,1.4)}continue}for(let M=0;M<t.twig;M++){let[S,w]=d();f(v.p.clone().addScaledVector(v.d,.6),t.twigSize,t.twigSize,S,w,1,0,.6)}for(let M=0;M<t.leaf;M++){let[S,w]=d(),x=v.p.clone().add(new N((n()-.5)*1.2,(n()-.2)*.9,(n()-.5)*1.2));f(x,t.leafSize*(.85+.3*n()),t.leafSize*(.85+.3*n()),S,w,0,1,1)}}}let y=new N;for(let v of o)y.add(v.p);y.divideScalar(Math.max(1,o.length)),y.y-=.8;let p=new N;for(let v=0;v<r.pos.length;v+=3)p.set(r.pos[v]-y.x,r.pos[v+1]-y.y,r.pos[v+2]-y.z).normalize(),p.y=p.y*.7+.3,p.normalize(),r.nor[v]=p.x,r.nor[v+1]=p.y,r.nor[v+2]=p.z;let g=new Rt;g.setAttribute("position",new at(s.pos,3)),g.setAttribute("normal",new at(s.nor,3)),g.setAttribute("color",new at(s.col,3));let _=new Rt;return _.setAttribute("position",new at(r.pos,3)),_.setAttribute("normal",new at(r.nor,3)),_.setAttribute("uv",new at(r.uv,2)),_.setAttribute("aCard",new at(r.card,3)),g.computeBoundingSphere(),_.computeBoundingSphere(),{bark:g,cards:_}}function m0(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i*2;let t=e.getContext("2d"),n=f0(7),s=a=>`rgb(${a},${a},${a})`;t.save(),t.translate(0,0);for(let a=0;a<420;a++){let l=n()*Math.PI*2,c=Math.sqrt(n())*i*.44,u=i/2+Math.cos(l)*c,h=i/2+Math.sin(l)*c*.9,f=(h-i*.1)/(i*.8);t.fillStyle=s(Math.round(150+105*(1-f*.6)*(.75+.25*n()))),t.beginPath(),t.ellipse(u,h,4+n()*5,2+n()*2.5,n()*Math.PI,0,Math.PI*2),t.fill()}t.restore(),t.save(),t.translate(i,0),t.strokeStyle=s(225),t.lineCap="round";let r=(a,l,c,u,h,f)=>{let d=a+Math.cos(c)*u,m=l-Math.sin(c)*u;if(t.lineWidth=h,t.beginPath(),t.moveTo(a,l),t.lineTo(d,m),t.stroke(),f>=5)return;let y=2+(n()<.4?1:0);for(let p=0;p<y;p++)r(d,m,c+(n()-.5)*1.3,u*(.62+n()*.15),Math.max(.6,h*.65),f+1)};for(let a=0;a<4;a++)r(i/2+(n()-.5)*30,i-4,Math.PI/2+(n()-.5)*.9,i*.22,3,0);t.restore(),t.save(),t.translate(0,i),t.lineCap="round";for(let a=0;a<46;a++){let l=i*.12+n()*i*.76,c=i*.2+n()*i*.6;t.strokeStyle=s(Math.round(150+n()*100)),t.lineWidth=1.4;for(let u=0;u<26;u++){let h=n()*Math.PI*2,f=10+n()*14;t.beginPath(),t.moveTo(l,c),t.lineTo(l+Math.cos(h)*f,c+Math.sin(h)*f*.6),t.stroke()}}t.restore(),t.save(),t.translate(i,i);for(let a=0;a<64;a++){let l=10+n()*(i-20),c=2+n()*i*.3,u=(i-c)*(.45+n()*.5),h=(n()-.5)*.25;t.strokeStyle=s(Math.round(170+n()*80)),t.fillStyle=t.strokeStyle,t.lineWidth=2,t.beginPath(),t.moveTo(l,c);for(let d=0;d<u;d+=6)l+=h*6+(n()-.5)*1.5,c+=6,t.lineTo(l,c);t.stroke();let f=c-u;for(let d=0;d<u;d+=5)t.fillRect(l-h*(u-d)-1.5+(n()-.5)*4,f+d,2.5,4)}t.restore();let o=new Sn(e);return o.colorSpace=Ot,o.anisotropy=2,o}var g0=4e3,tM=6500,nM=45,iM=900,x0=i=>Math.max(4.5,i*.015),sM=i=>Math.max(7,i*.03),rM=520,oM=400,aM={oak:[["broad",1],["broad",2]],zelkova:[["vase",3]],alder:[["alder",1]],maple:[["maple",1]],cherry:[["cherry",1]],pine:[["pine",1],["pine",2]],willow:[["willow",1],["willow",2]]},lM={pine:1.2,willow:1.05,maple:1,cherry:1.05};function vn(i,e){let t=Math.imul(i^2654435769,2246822507)^Math.imul(e+17,3266489909);return t=Math.imul(t^t>>>15,668265263),((t^t>>>13)>>>0)/4294967295}function Nu(i){let e=i.getAttribute("position").count;return i.setAttribute("color",new Ft(new Float32Array(e*3).fill(1),3)),i}function v0(i){let e=new or(1,i),t=e.getAttribute("position"),n=new N;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=.82+.3*Kt(n.x*2.3+5,n.z*2.3+n.y*1.7,2);t.setXYZ(s,n.x*r,n.y*r*.85,n.z*r)}return e.computeVertexNormals(),Nu(e)}function y0(i){let e=i?new $r(1,0):new or(1,0),t=e.getAttribute("position"),n=new N;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let r=.8+.35*Kt(n.x*2.1+3,n.z*2.1-n.y*1.3,2),o=n.y<0?.62:1;t.setXYZ(s,n.x*r*.46*o,.62+n.y*.38*r,n.z*r*.46*o)}return e.computeVertexNormals(),Nu(e)}function _0(i,{model:e,groundY:t,siteH:n,shading:s}){let r=[],o=i?.quality?.tier==="low"?1.4:1,a=0;for(let H=nM;H<tM;H+=x0(H)*o){let j=x0(H)*o,ae=Math.min(1,(j/sM(H))**2),Q=Math.max(8,Math.round(Math.PI*2*H/j));for(let xe=0;xe<Q;xe++){a++;let he=(xe+vn(a,1))/Q*Math.PI*2,de=H+(vn(a,2)-.5)*j,we=Math.cos(he)*de,De=Math.sin(he)*de,_e=e.sample(we,De);if(_e.water>.5||_e.rock>.5||(_e.beach||0)>.6)continue;let Te=_e.h-_e.level,He=Math.max(0,(Te-7)/16+(Kt(we/160,De/160,3)-.5)*.8),Ge=Math.max(0,(Kt(we/420+13,De/420-5,3)-.6)*4),Ke=Math.min(1,He+Ge)*(1-_e.sand*.9),tt=_e.shore>0&&_e.shore<70?1-_e.shore/70:0,et=null,K=vn(a,3),ct=Math.min(1,Ke*1.6)*.96,Oe=K<ct;if(Oe)if(Kt(we/260+31,De/260,3)*.7+Kt(we/900,De/900+7,2)*.3>.4+vn(a,4)*.14)et="pine";else{let T=vn(a,13);Te<6?et=T<.22?"alder":T<.42?"zelkova":T<.5?"cherry":"oak":et=T<.1?"maple":T<.18?"cherry":"oak"}else if(de<g0&&K<ct+(tt*.6+_e.sand*.05)*ae)et=vn(a,14)<.78?"willow":"alder";else if(de<g0&&vn(a,10)<.07*ae){let T=vn(a,5);et=T<.45?"zelkova":T<.62?"oak":T<.7?"cherry":"willow"}let ve=!1;if(!et&&de<iM&&vn(a,12)<.1*ae*(1-_e.sand*.7)&&(et=vn(a,15)<.25+Ke*1.5?"azalea":"lespedeza",ve=!0),!et)continue;let ne=de<rM&&!ve,Ue=ne?1:1+de/2200,be=t+(_e.h-n)-Ts(de)-(ne?.1:.4),Ie=(ve?.3+.18*vn(a,6):.8+.4*vn(a,6))*Ue,I=Oe&&!ne?Math.max(3.1*Ie,.62*j*(.9+.25*vn(a,11))):0;r.push({kind:et,near:ne,bush:ve,x:we,y:be,z:De,size:Ie,clump:I,tone:vn(a,7),turn:vn(a,8)*Math.PI*2,pick:vn(a,9)})}}if(r.length===0)return null;let l=r.filter(H=>H.near).sort((H,j)=>H.x*H.x+H.z*H.z-j.x*j.x-j.z*j.z);for(let H=oM;H<l.length;H++)l[H].near=!1;let c=new Je,u=new Mt,h=new N,f=new N,d=new N(0,1,0),m=new Qe;m.name="outside-trees";let y=[],p=(H,j)=>(H.count=j,H.frustumCulled=!1,H.instanceMatrix.needsUpdate=!0,y.push(H),m.add(H),H),g=m0();s.card.uniforms.uAtlas.value=g;let _=g?r.filter(H=>H.near):[],v=[];for(let[H,j]of Object.entries(aM))j.forEach(([ae,Q],xe)=>{let he=_.filter(Te=>Te.kind===H&&Math.floor(Te.pick*j.length)===xe);if(!he.length)return;let de=p0(ae,Q);de.cards.setAttribute("aLeaf",new ds(new Float32Array(he.length*4),4));let we=p(new Mn(de.bark,s.bark,he.length),he.length),De=p(new Mn(de.cards,s.card,he.length),he.length),_e=lM[H]||1.15;he.forEach((Te,He)=>{u.setFromAxisAngle(d,Te.turn),c.compose(h.set(Te.x,Te.y,Te.z),u,f.setScalar(Te.size*_e)),we.setMatrixAt(He,c),De.setMatrixAt(He,c)}),v.push({kind:H,mine:he,bark:we,cards:De,leaf:de.cards.getAttribute("aLeaf")})});let M=g?r.filter(H=>!H.near):r,S=7,w=M.filter(H=>H.clump<S),x=M.filter(H=>H.kind==="pine"),b=M.filter(H=>H.kind!=="pine"),R=2e3,E=x.filter(H=>Math.hypot(H.x,H.z)<R),C=x.filter(H=>Math.hypot(H.x,H.z)>=R),P=H=>!H.bush&&Math.hypot(H.x,H.z)<900,F=b.filter(P),U=b.filter(H=>!P(H)),k=p(new Mn(Nu(new Cn(.16,.24,1,5).translate(0,.5,0)),s.bark,Math.max(1,w.length)),w.length),G=p(new Mn(v0(1),s.bark,Math.max(1,F.length)),F.length),z=p(new Mn(v0(0),s.bark,Math.max(1,U.length)),U.length),Z=p(new Mn(y0(!1),s.bark,Math.max(1,E.length)),E.length),O=p(new Mn(y0(!0),s.bark,Math.max(1,C.length)),C.length);w.forEach((H,j)=>{let ae=H.kind==="pine"?4.2:H.kind==="willow"?2.6:3.6;u.setFromAxisAngle(d,H.turn),c.compose(h.set(H.x,H.y,H.z),u,f.set(H.size*1.3,ae*H.size,H.size*1.3)),k.setMatrixAt(j,c)});let L=H=>(j,ae)=>{let Q=j.kind==="willow";if(u.setFromAxisAngle(d,j.turn),j.clump>=S){let xe=Math.max(5,j.clump*.45),he=(10+5*j.tone)*(1+Math.hypot(j.x,j.z)/6e3);c.compose(h.set(j.x,j.y+he-xe,j.z),u,f.set(j.clump,xe,j.clump))}else{let xe=Math.max((Q?3.6:3.1)*j.size,j.clump),he=(Q?2.6:3.6)*j.size+xe*(Q?.55:.7);c.compose(h.set(j.x,j.y+he,j.z),u,f.set(xe,xe*(Q?.9:1.15),xe))}H.setMatrixAt(ae,c)};F.forEach(L(G)),U.forEach(L(z));let q=H=>(j,ae)=>{if(u.setFromAxisAngle(d,j.turn),j.clump>=S){let Q=(13+5*j.tone)*(1+Math.hypot(j.x,j.z)/6e3),xe=j.clump/.42;c.compose(h.set(j.x,j.y-1.5,j.z),u,f.set(xe,Q,xe))}else{let Q=11*j.size;c.compose(h.set(j.x,j.y+2.2*j.size,j.z),u,f.set(Q*.55,Q,Q*.55))}H.setMatrixAt(ae,c)};E.forEach(q(Z)),C.forEach(q(O));let oe=new Re,ue=new Re("#4a3f36"),J=new Re().setRGB(.36,.31,.27),ce=new Re("#6f6457"),B=new Map;function W(H,j){B.clear();let ae=he=>(B.has(he)||B.set(he,Du(he,j,H)),B.get(he));for(let he of v)he.mine.forEach((de,we)=>{let De=.82+.36*de.tone;he.bark.setColorAt(we,oe.setScalar(De)),he.cards.setColorAt(we,oe.setScalar(De));let _e=Du(he.kind,j+(de.pick-.5)*8,H);he.leaf.setXYZW(we,_e.color.r,_e.color.g,_e.color.b,_e.amount)}),he.leaf.needsUpdate=!0,he.bark.instanceColor.needsUpdate=!0,he.cards.instanceColor.needsUpdate=!0;s.card.uniforms.uTwigColor.value.copy(J),w.forEach((he,de)=>k.setColorAt(de,oe.copy(ue).multiplyScalar(.8+.4*he.tone)));let Q=he=>(de,we)=>{let De=ae(de.kind);de.kind==="willow"?oe.copy(De.color).lerp(H.decid,.4):oe.copy(ce).lerp(De.color,Math.min(1,De.amount*1.15)),he.setColorAt(we,oe.multiplyScalar(de.clump>=S?.62+.55*de.tone:.8+.4*de.tone))};F.forEach(Q(G)),U.forEach(Q(z));let xe=he=>(de,we)=>he.setColorAt(we,oe.copy(H.pine).multiplyScalar(de.clump>=S?.7+.5*de.tone:.85+.3*de.tone));E.forEach(xe(Z)),C.forEach(xe(O));for(let he of[k,G,z,Z,O])he.instanceColor&&(he.instanceColor.needsUpdate=!0)}return{object3d:m,paint:W,count:r.length,near:_.length}}var M0=`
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
}`,Uu=`
uniform vec3 uSunDir;
uniform vec3 uSun;
uniform vec3 uAmb;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform float uHazeDist;
uniform float uTime;
${M0}
vec3 lightAt(vec3 n) {
  float ndl = max(dot(n, uSunDir), 0.0);
  return (uAmb * (0.62 + 0.38 * n.y) + uSun * ndl) * RECIPROCAL_PI;
}
// \uBA3C \uACF3\uC77C\uC218\uB85D \uC9C0\uD3C9\uC120 \uD558\uB298\uC0C9\uC73C\uB85C \uD750\uB824\uC838\uC694.
vec3 aerial(vec3 c, float d) {
  float h = 1.0 - exp(-d / uHazeDist);
  return mix(c, uHorizon * vec3(0.95, 0.98, 1.03), h * 0.96);
}`,cM=`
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
}`,hM=`
#include <common>
${Uu}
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
}`,uM=`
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
}`,dM=`
#include <common>
${Uu}
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  float d = length(vWorld - cameraPosition);
  vec3 c = vColor * lightAt(normalize(vN));
  gl_FragColor = vec4(aerial(c, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,fM=`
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
}`,pM=`
#include <common>
${Uu}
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
}`,mM=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww; // \uAC00\uC7A5 \uBA3C \uACF3\uC5D0 \uADF8\uB824\uC694
}`,gM=`
#include <common>
${M0}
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
}`;function S0(i){let e={uSunDir:{value:new N(0,1,0)},uSun:{value:new Re},uAmb:{value:new Re},uHorizon:{value:new Re},uZenith:{value:new Re},uHazeDist:{value:i},uTime:{value:0}},t=(u,h,f={},d={})=>new pt({uniforms:{...e,...f},vertexShader:u,fragmentShader:h,...d}),n=new wn(new Uint8Array([0]),1,1,Ki);n.needsUpdate=!0;let s=t(cM,hM,{uWater:{value:new Re(5003872)},uRoadMap:{value:n},uRoadMin:{value:new Le},uRoadSize:{value:new Le(1,1)},uRoadOn:{value:0},uRoadReach:{value:3},uRoadHalf:{value:2},uRoadColor:{value:new Re("#8d7859")}},{vertexColors:!0}),r=t(uM,dM,{},{vertexColors:!0}),o=t(fM,pM,{uAtlas:{value:null},uTwigColor:{value:new Re}},{side:en}),a=t(mM,gM,{uCloud:{value:new gt},uWind:{value:new Le}},{depthWrite:!1,side:1}),l=new Re(.55,.68,.95);function c(u,h){let f=u.sun;e.uSunDir.value.copy(f.dir),e.uSunDir.value.y<.02&&(e.uSunDir.value.y=.02),e.uSunDir.value.normalize(),e.uSun.value.copy(f.color).multiplyScalar(f.illuminance);let d=u.scene.background;d&&d.isColor&&(e.uHorizon.value.copy(d),e.uZenith.value.copy(d).multiply(l),e.uAmb.value.copy(d).multiplyScalar(3)),e.uTime.value=(e.uTime.value+h)%3600;let m=u.weather;if(m){a.uniforms.uCloud.value.set(m.low,m.mid,m.high,m.cover);let y=(m.windDir+180)*Math.PI/180,p=Math.min(25,Math.max(2,m.windSpeed*2.5)),g=a.uniforms.uWind.value;g.x=(g.x-Math.sin(y)*p*h)%2e5,g.y=(g.y+Math.cos(y)*p*h)%2e5}}return{terrain:s,bark:r,card:o,sky:a,uniforms:e,update:c}}function b0(i,e,t={x:0,z:0}){let n=i.roads;if(!n)return[];let s=([o,a])=>{let l=Qi(e,o,a);return[l.x-t.x,l.z-t.z]},r=n.paths.map(([o,a,l])=>{let c=l.map(s);return a&&c.push(c[0]),{name:o,pts:c}});for(let[o,a,l,c]of n.circles??[]){let[u,h]=s([a,l]),f=Math.max(24,Math.ceil(2*Math.PI*c/8)),d=[];for(let m=0;m<=f;m++){let y=m/f*Math.PI*2;d.push([u+Math.cos(y)*c,h+Math.sin(y)*c])}r.push({name:o,pts:d})}return r}function w0(i,e,t=2){if(!i.length)return null;let n=e/2+1,s=1/0,r=1/0,o=-1/0,a=-1/0;for(let{pts:d}of i)for(let[m,y]of d)s=Math.min(s,m),o=Math.max(o,m),r=Math.min(r,y),a=Math.max(a,y);s-=n+t,r-=n+t,o+=n+t,a+=n+t;let l=Math.ceil((o-s)/t)+1,c=Math.ceil((a-r)/t)+1,u=new Float32Array(l*c).fill(n);for(let{pts:d}of i)for(let m=1;m<d.length;m++){let[y,p]=d[m-1],[g,_]=d[m],v=g-y,M=_-p,S=v*v+M*M||1,w=Math.max(0,Math.floor((Math.min(y,g)-n-s)/t)),x=Math.min(l-1,Math.ceil((Math.max(y,g)+n-s)/t)),b=Math.max(0,Math.floor((Math.min(p,_)-n-r)/t)),R=Math.min(c-1,Math.ceil((Math.max(p,_)+n-r)/t));for(let E=b;E<=R;E++){let C=r+E*t;for(let P=w;P<=x;P++){let F=s+P*t,U=Math.max(0,Math.min(1,((F-y)*v+(C-p)*M)/S)),k=Math.hypot(F-y-v*U,C-p-M*U),G=E*l+P;k<u[G]&&(u[G]=k)}}}let h=new Uint8Array(l*c);for(let d=0;d<h.length;d++)h[d]=Math.round(255*(1-u[d]/n));let f=new wn(h,l,c,Ki,nn);return f.wrapS=f.wrapT=zn,f.magFilter=Lt,f.minFilter=Jn,f.generateMipmaps=!0,f.needsUpdate=!0,{texture:f,min:new Le(s-t/2,r-t/2),size:new Le(l*t,c*t),reach:n,half:e/2}}function Ou(){let i=[],e=[],t=[],n=new Re;return{add:(o,a,l,c=0,u=0)=>{let h=(o.index?o.toNonIndexed():o).applyMatrix4(a),f=h.getAttribute("position").array,d=h.getAttribute("normal").array;n.set(l);let m=1+c*(Math.sin(u*12.9898)*43758.5453%1);for(let y=0;y<f.length;y+=3)i.push(f[y],f[y+1],f[y+2]),e.push(d[y],d[y+1],d[y+2]),t.push(n.r*m,n.g*m,n.b*m)},build:()=>{let o=new Rt;return o.setAttribute("position",new Ft(new Float32Array(i),3)),o.setAttribute("normal",new Ft(new Float32Array(e),3)),o.setAttribute("color",new Ft(new Float32Array(t),3)),o.computeBoundingSphere(),o}}}var Fu=new N(0,1,0);function xM(i,e,t,n){let{xs:s,zs:r,index:o,y:a,depth:l}=i,c=[];for(let u=0;u<o.length;u+=3){let h=o[u],f=o[u+1],d=o[u+2],m=Math.min(s[h],s[f],s[d]),y=Math.max(s[h],s[f],s[d]),p=Math.min(r[h],r[f],r[d]),g=Math.max(r[h],r[f],r[d]);y<e-n||m>e+n||g<t-n||p>t+n||c.push(h,f,d)}return(u,h)=>{for(let f=0;f<c.length;f+=3){let d=c[f],m=c[f+1],y=c[f+2],p=s[d],g=r[d],_=(r[m]-r[y])*(p-s[y])+(s[y]-s[m])*(g-r[y]),v=((r[m]-r[y])*(u-s[y])+(s[y]-s[m])*(h-r[y]))/_,M=((r[y]-g)*(u-s[y])+(p-s[y])*(h-r[y]))/_,S=1-v-M;if(!(v<-1e-6||M<-1e-6||S<-1e-6))return{y:v*a(d)+M*a(m)+S*a(y),depth:v*l(d)+M*l(m)+S*l(y)}}return null}}var Ni=(i,e,t,n=new Mt,s=new N(1,1,1))=>new Je().compose(new N(i,e,t),n,s);function vM(i,e,t){let s=[];for(let h=0;h<=18;h++){let f=h/18*2-1,d=Math.abs(f),m=e/2*(1-.42*d**3),y=m*.72*(1-.35*d**4),p=.28*Math.max(0,(d-.55)/.45)**2,g=t+.3*d*d,_=f*i/2;s.push([[_,g,-m],[_,p+.1,-y],[_,p+.1,y],[_,g,m]])}let r=[],o=(h,f,d,m)=>r.push(h,f,d,h,d,m);for(let h=0;h<18;h++){let f=s[h],d=s[h+1];for(let m=0;m<3;m++)o(f[m],d[m],d[m+1],f[m+1])}o(s[0][0],s[0][1],s[0][2],s[0][3]);let a=s[18];o(a[3],a[2],a[1],a[0]);let l=[];for(let h=0;h<r.length;h+=3)l.push(r[h+2],r[h+1],r[h]);let c=r.concat(l),u=new Rt;return u.setAttribute("position",new Ft(new Float32Array(c.flat()),3)),u.computeVertexNormals(),{geometry:u,sec:s}}function T0(i,{model:e,groundY:t,siteH:n,shading:s,mesh:r}){let o=i.layout.OUTSIDE.pier;if(!o)return null;let a=e.shift||{x:0,z:0},l=Qi(ti,o.at[0],o.at[1]),c=l.x-a.x,u=l.z-a.z,h=r?xM(r,c,u,900):null,f=h?(I,T)=>(h(I,T)?.depth??1)<0:(I,T)=>e.sample(I,T).water>.5,d=f(c,u),m=null;for(let I=0;I<72;I++){let T=I/72*Math.PI*2,Y=Math.sin(T),pe=-Math.cos(T);for(let D=1;D<400;D+=1)if(f(c+Y*D,u+pe*D)!==d){(!m||D<m.s)&&(m={s:D,ux:Y,uz:pe});break}}if(!m)return null;let y=m.s-1;for(;y<m.s&&f(c+m.ux*y,u+m.uz*y)===d;)y+=.1;let p=c+m.ux*y,g=u+m.uz*y,_=d?-m.ux:m.ux,v=d?-m.uz:m.uz,M=p,S=g,w=Ts(Math.hypot(M,S)),x=I=>t+(I-n)-w,b=(I,T)=>h?.(I,T)?.y??x(e.sample(I,T).surface),R=b(M+_*1.5,S+v*1.5),E=o.landward,C=M-_*E,P=S-v*E,F=Math.max(R+o.deck,b(C,P)+.12),U=Math.atan2(_,v)-Math.PI/2,k=new Mt().setFromAxisAngle(Fu,U),G=(I,T)=>[_*I-v*T,v*I+_*T],z=(I,T)=>{let[Y,pe]=G(I,T),D=C+Y,ie=P+pe;return b(D,ie)-(f(D,ie)?2.5:0)},Z=Ou(),O=o.width,L=o.length,q=new Cn(o.postR,o.postR*1.1,1,8),oe=[];for(let I=.4;I<=L+.01;I+=o.postEvery)oe.push(I);L-oe[oe.length-1]>.5&&oe.push(L-.15),oe.forEach((I,T)=>{for(let D of[-O/2+.08,O/2-.08]){let ie=z(I,D)-.3,fe=F+(T===oe.length-1?.55:-.05),[se,le]=G(I,D);Z.add(q,Ni(se,(ie+fe)/2,le,new Mt,new N(1,fe-ie,1)),"#4d4033",.12,I*7+D)}let[Y,pe]=G(I,0);Z.add(new At(.14,.16,O),Ni(Y,F-.2,pe,k),"#54463a",.1,I)});for(let I of[-O/2+.25,O/2-.25]){let[T,Y]=G(L/2,I);Z.add(new At(L,.16,.1),Ni(T,F-.1,Y,k),"#5a4b3d",.08,I)}let ue=new At(.22,.05,O);for(let I=.12,T=0;I<L;I+=.245,T++){let[Y,pe]=G(I,0);Z.add(ue,Ni(Y,F-.025,pe,k),"#8b7860",.16,T+.5)}let J=new Qe;J.name="outside-pier";let ce=new Ye(Z.build(),s.bark);ce.position.set(C,0,P),ce.userData.static=!0,J.add(ce);let B=o.boat,W=o.boatSide,H=L-B.length/2-1.2,j=W*(O/2+B.beam/2+.25),ae=Ou(),Q=vM(B.length,B.beam,B.depth),xe=B.draft,he=k.clone(),de=Ni(0,-xe,0,he);ae.add(Q.geometry,de,"#5f4c39",0,0);for(let I=0;I<Q.sec.length-1;I++)for(let T of[0,3]){let Y=new N(...Q.sec[I][T]),pe=new N(...Q.sec[I+1][T]),D=Y.clone().add(pe).multiplyScalar(.5),ie=Y.distanceTo(pe),fe=pe.clone().sub(Y).normalize(),se=new Mt().setFromUnitVectors(new N(1,0,0),fe);ae.add(new At(ie+.02,.05,.07),new Je().multiplyMatrices(de,Ni(D.x,D.y+.02,D.z,se)),"#6e5944",0,I)}for(let I of[-.55,0,.5]){let T=Math.abs(I),Y=B.beam/2*(1-.42*T**3);ae.add(new At(.24,.05,Y*2-.06),new Je().multiplyMatrices(de,Ni(I*B.length/2,B.depth-.14+.3*T*T,0)),"#7a6650",0,I)}let we=new Mt().setFromUnitVectors(Fu,new N(1,.06,.12).normalize());ae.add(new Cn(.03,.035,B.length*.62,6),new Je().multiplyMatrices(de,Ni(0,B.depth*.55,-B.beam*.12,we)),"#6a5a45",0,0);let De=new Ye(ae.build(),s.bark),[_e,Te]=G(H,j),He=b(C+_e,P+Te);De.position.set(C+_e,He,P+Te),J.add(De);let Ge=Ou(),[Ke,tt]=G(oe[oe.length-1],W*(O/2-.08)),et=new N(C+Ke,F+.5,P+tt),K=new N(B.length/2-.3,B.depth+.25-xe,0).applyQuaternion(he),ct=new N(C+_e,He,P+Te).add(K),Oe=et.distanceTo(ct),ve=new Mt().setFromUnitVectors(Fu,et.clone().sub(ct).normalize()),ne=et.clone().add(ct).multiplyScalar(.5);Ge.add(new Cn(.018,.018,Oe,5),Ni(ne.x,ne.y,ne.z,ve),"#8a7b5e",0,0);let Ue=new Ye(Ge.build(),s.bark);J.add(Ue);let be=0;function Ie(I){be+=I;let T=Math.sin(be*1.3)*.025+Math.sin(be*.47+1)*.015;De.position.y=He+T}return{object3d:J,update:Ie,info:{rootX:C,rootZ:P,dx:_,dz:v,deckTop:F,waterY:R,shoreFromMark:d?-y:y}}}function A0(i,e,t){let n=e.riverInFront,s=n&&t.WINDOWS.find(h=>h.id===n.window),r=s&&t.WALLS.find(h=>h.id===s.wall);if(!r)return i;let o=(s.a0+s.a1)/2,[a,,l]=s.facing,c=r.along==="x"?o:a>0?r.x1:r.x0,u=r.along==="x"?l>0?r.z1:r.z0:o;return o0(i,r0(i,c,u,a,l,n.gap))}function yM(i){let e=i.layout.OUTSIDE,t=new Qe;t.name="outside",t.userData.skipGI=!0,t.userData.noRaycast=!0,t.userData.noAO=!0;let n=A0(i0(e,ti),e,i.layout),s=-e.floorAboveGround,r=n.sample(0,0).h,o=s0(e.rings,e.segments,6,e.radius),a=o.xs.length,l=new Float32Array(a*3),c=new Float32Array(a*6),u=new Float32Array(a*2),h=S0(e.hazeDistance);for(let L=0;L<a;L++){let q=o.xs[L],oe=o.zs[L],ue=n.sample(q,oe),J=Math.hypot(q,oe);l[L*3]=q,l[L*3+1]=s+(ue.surface-r)-Ts(J),l[L*3+2]=oe,c[L*6]=Math.max(-5,Math.min(5,ue.depth)),c[L*6+1]=ue.sand,c[L*6+2]=ue.rock,c[L*6+5]=ue.beach||0,u[L*2]=ue.flowX||0,u[L*2+1]=ue.flowZ||0,c[L*6+3]=Kt(q/160,oe/160,3),c[L*6+4]=Kt(q/260+31,oe/260,3)*.7+Kt(q/900,oe/900+7,2)*.3}let f=new Rt;f.setAttribute("position",new Ft(l,3)),f.setIndex(o.index),f.computeVertexNormals();let d=new Float32Array(a*3);f.setAttribute("color",new Ft(d,3));let m=f.getAttribute("normal").array,y=new Float32Array(a*3),p=new Float32Array(a),g=new Float32Array(a);for(let L=0;L<a;L++){let q=c[L*6+1],oe=c[L*6+2],ue=c[L*6+3],J=c[L*6+4],ce=c[L*6+5],B=l[L*3+1]-s+r+Ts(Math.hypot(l[L*3],l[L*3+2])),W=1-m[L*3+1],H=Math.min(1,Math.max(0,(B-18)/25+W*6+(ue-.5)*.8))*(1-q*.9);p[L]=H,g[L]=Math.min(1,Math.max(0,(J-.4)*4+.3+W*1.5)),y[L*3]=c[L*6],y[L*3+1]=H*(1-oe),y[L*3+2]=(1-H)*(1-oe)*(1-ce*.9)}f.setAttribute("aInfo",new Ft(y,3)),f.setAttribute("aFlow",new Ft(u,2));let _=b0(e,ti,n.shift),v=e.roads&&w0(_,e.roads.width);if(v){let L=h.terrain.uniforms;L.uRoadMap.value=v.texture,L.uRoadMin.value.copy(v.min),L.uRoadSize.value.copy(v.size),L.uRoadReach.value=v.reach,L.uRoadHalf.value=v.half,L.uRoadOn.value=1}let M=new Ye(f,h.terrain);M.name="outside-ground",M.frustumCulled=!1,t.add(M);let S=new Re,w=new Re;function x(L){for(let q=0;q<a;q++){let oe=c[q*6+1],ue=c[q*6+2],J=c[q*6+3],ce=c[q*6+5],B=p[q];w.copy(L.decid).lerp(L.pine,g[q]),S.copy(L.grass).lerp(w,B),S.lerp(L.reed,oe*.6),S.lerp(L.sand,ce*.85*(1-B)),S.lerp(L.rock,ue),S.multiplyScalar(.86+.28*J),d[q*3]=S.r,d[q*3+1]=S.g,d[q*3+2]=S.b}f.getAttribute("color").needsUpdate=!0}let b=i.layout,R=b.ROOMS.desk,E=b.ROOMS.bed,C=i.materials.get("exterior"),P=(L,q,oe,ue)=>{let J=new At(q-L,e.floorAboveGround+.5,ue-oe),ce=new Ye(J,C);return ce.position.set((L+q)/2,s+(e.floorAboveGround+.5)/2-.52,(oe+ue)/2),ce.userData.static=!0,ce};t.add(P(-b.T_PART,R.x1+b.T_EXT,-b.T_EXT,R.z1+b.T_EXT)),t.add(P(E.x0-b.T_EXT,-b.T_PART,-b.T_EXT,E.z1+b.T_EXT));let F=null;try{F=_0(i,{model:n,groundY:s,siteH:r,shading:h}),F&&t.add(F.object3d)}catch(L){console.warn("\uB098\uBB34\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",L)}let U=null;try{let L={xs:o.xs,zs:o.zs,index:o.index,y:q=>l[q*3+1],depth:q=>c[q*6]};U=T0(i,{model:n,groundY:s,siteH:r,shading:h,mesh:L}),U&&t.add(U.object3d)}catch(L){console.warn("\uC120\uCC29\uC7A5\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694:",L)}let k=new Ye(new fs(1e3,32,16),h.sky);k.name="outside-sky",k.frustumCulled=!1,k.renderOrder=-1,t.add(k);let G=-1;function z(){let L=di(i.time.now()),q=h0(L.year,L.month,L.day);if(q===G)return;G=q;let oe=u0(q);x(oe),h.terrain.uniforms.uWater.value.copy(oe.water),F?.paint(oe,q)}z();let Z=0;function O(L){h.update(i,L),U?.update(L),k.position.copy(i.camera.position),Z+=L,Z>2&&(Z=0,z())}return{object3d:t,update:O}}var E0=[su,ru,ou,au,lu,cu,hu,uu,du,fu,Pu,Iu,zu,wu];var dc={};ln(dc,{create:()=>bM});function R0(){let i=()=>{let h=document.createElement("canvas");return h.width=h.height=1024,h},e=i(),t=i(),n=i(),s=e.getContext("2d"),r=t.getContext("2d"),o=n.getContext("2d"),a=7,l=()=>(a=a*16807%2147483647)/2147483647,c=64;r.fillStyle="#b4b4b4",r.fillRect(0,0,1024,1024);for(let h=0;h<16;h++){let f=-l()*400;for(;f<1024;){let d=420+l()*260;s.fillStyle=`hsl(${33+l()*4} ${30+l()*7}% ${71+l()*6}%)`,s.fillRect(h*c,f,c,d);let m=170+l()*20,y=100+l()*36;r.fillStyle=`rgb(${m},${m},${m})`,r.fillRect(h*c,f,c,d),o.fillStyle=`rgb(${y},${y},${y})`,o.fillRect(h*c,f,c,d);for(let p=0;p<16;p++){let g=h*c+l()*c,_=1+l()*2,v=.02+l()*.03;s.fillStyle=`rgba(120,80,40,${v})`,s.fillRect(g,f,_,d),r.fillStyle=`rgba(0,0,0,${v*2.2})`,r.fillRect(g,f,_,d)}s.fillStyle="rgba(70,45,20,0.28)",s.fillRect(h*c,f+d-1.5,c,1.5),r.fillStyle="rgb(40,40,40)",r.fillRect(h*c,f+d-2,c,2.5),o.fillStyle="rgb(215,215,215)",o.fillRect(h*c,f+d-2,c,2.5),f+=d}s.fillStyle="rgba(70,45,20,0.24)",s.fillRect(h*c,0,1.3,1024),r.fillStyle="rgb(40,40,40)",r.fillRect(h*c-.8,0,2.2,1024),o.fillStyle="rgb(215,215,215)",o.fillRect(h*c-.8,0,2.2,1024)}let u=(h,f)=>{let d=new Sn(h);return d.wrapS=d.wrapT=yn,f&&(d.colorSpace=Ot),d.anisotropy=8,d};return{map:u(e,!0),bump:u(t,!1),roughness:u(n,!1)}}function C0(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=7,n=()=>(t=t*16807%2147483647)/2147483647,s=64;for(let o=0;o<16;o++){let a=-n()*400;for(;a<1024;){let l=420+n()*260;e.fillStyle=`hsl(${33+n()*4} ${30+n()*7}% ${71+n()*6}%)`,e.fillRect(o*s,a,s,l);for(let c=0;c<16;c++)e.fillStyle=`rgba(120,80,40,${.02+n()*.03})`,e.fillRect(o*s+n()*s,a,1+n()*2,l);e.fillStyle="rgba(70,45,20,0.28)",e.fillRect(o*s,a+l-1.5,s,1.5),a+=l}e.fillStyle="rgba(70,45,20,0.24)",e.fillRect(o*s,0,1.3,1024)}let r=new Sn(i);return r.wrapS=r.wrapT=yn,r.colorSpace=Ot,r.anisotropy=8,r}var uc=.07,_M=.012,MM=.05,SM=.015;function bM(i){let e=i.layout,t=e.CEILING_H,n=new Qe;n.name="\uAECD\uB370\uAE30";let s=i.materials.get("wall"),r=i.materials.get("floor");!r.map&&typeof document<"u"&&(r.map=C0(),r.color.set(16777215),r.needsUpdate=!0);let o=(p,g,_,v,M)=>{let S=new mn(g-p,v-_),w=(p+g)/2,x=(_+v)/2,b=S.attributes.position,R=S.attributes.uv;for(let C=0;C<b.count;C++)R.setXY(C,(w+b.getX(C))/2,(x-b.getY(C))/2);let E=new Ye(S,r);E.rotation.x=-Math.PI/2,E.position.set(w,0,x),E.receiveShadow=!0,E.name=M,E.userData.static=!0,n.add(E)};for(let p of Object.values(e.ROOMS))o(p.x0,p.x1,p.z0,p.z1,`${p.name} \uBC14\uB2E5`);for(let p of e.DOORS){let g=e.WALLS.find(_=>_.id===p.wall);g.exterior||(g.along==="z"?o(g.x0,g.x1,p.a0,p.a1,`${p.name} \uC544\uB798 \uBC14\uB2E5`):o(p.a0,p.a1,g.z0,g.z1,`${p.name} \uC544\uB798 \uBC14\uB2E5`))}let a=i.materials.get("exterior"),l={x1:0,x0:1,z1:4,z0:5},c=p=>{if(!p.exterior)return s;let g=new Set((p.faces??[]).map(v=>v.side)),_=Array(6).fill(s);for(let v of p.along==="x"?["z0","z1"]:["x0","x1"])g.has(v)||(_[l[v]]=a);return _};for(let p of e.WALLS){let g=p.along==="x",_=c(p),v=(S,w,x,b)=>{w-S<1e-4||b-x<1e-4||(g?ke(n,S,w,x,b,p.z0,p.z1,_,{name:p.id}):ke(n,p.x0,p.x1,x,b,S,w,_,{name:p.id}))},M=g?p.x0:p.z0;for(let S of Tp(e,p.id))v(M,S.a0,0,t),v(S.a0,S.a1,0,S.y0),v(S.a0,S.a1,S.y1,t),M=S.a1;v(M,g?p.x1:p.z1,0,t);for(let S of p.faces??[]){let w=e.DOORS.filter(k=>k.wall===p.id).sort((k,G)=>k.a0-G.a0),x=S.a0,b=(k,G)=>{if(G-k<.02)return;let z=_M,Z=i.materials.get("baseboard"),O;S.side==="z1"?O=ke(n,k,G,0,uc,p.z1,p.z1+z,Z,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):S.side==="z0"?O=ke(n,k,G,0,uc,p.z0-z,p.z0,Z,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):S.side==="x1"?O=ke(n,p.x1,p.x1+z,0,uc,k,G,Z,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}):O=ke(n,p.x0-z,p.x0,0,uc,k,G,Z,{cast:!1,name:"\uAC78\uB808\uBC1B\uC774"}),O.userData.noAO=!0},R=k=>k.kind==="entrance"?0:e.DOOR_SPEC.casing??0;for(let k of w)k.a1<=S.a0||k.a0>=S.a1||(b(x,k.a0-R(k)),x=k.a1+R(k));b(x,S.a1);let E=SM,C=i.materials.get("moulding"),P=t-MM,F={cast:!1,name:"\uCC9C\uC7A5 \uBAB0\uB529"},U;S.side==="z1"?U=ke(n,S.a0,S.a1,P,t,p.z1,p.z1+E,C,F):S.side==="z0"?U=ke(n,S.a0,S.a1,P,t,p.z0-E,p.z0,C,F):S.side==="x1"?U=ke(n,p.x1,p.x1+E,P,t,S.a0,S.a1,C,F):U=ke(n,p.x0-E,p.x0,P,t,S.a0,S.a1,C,F),U.userData.noAO=!0}}let u=e.WALLS.flatMap(p=>[p.x0,p.x1]),h=e.WALLS.flatMap(p=>[p.z0,p.z1]),f=Math.min(...u),d=Math.max(...u),m=Math.min(...h),y=Math.max(...h);return ke(n,f,d,t,t+e.T_SLAB,m,y,i.materials.get("ceiling"),{name:"\uCC9C\uC7A5"}),ke(n,f,d,-e.T_SLAB,-.002,m,y,s,{name:"\uBC14\uB2E5 \uC544\uB798 \uD310",recv:!1}),{object3d:n}}var gc={};ln(gc,{create:()=>ZM});var fc=class extends Ci{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new At;e.deleteAttribute("uv");let t=new Pn({side:Xt}),n=new Pn,s=new ps(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Mn(e,n,6),a=new zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ye(e,Sr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ye(e,Sr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ye(e,Sr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ye(e,Sr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Ye(e,Sr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ye(e,Sr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Sr(i){return new no({color:0,emissive:16777215,emissiveIntensity:i})}var Bu=new pn,ku=new kn,P0=new N,I0=new WeakMap;function L0(i){let e=[];if(i.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&e.push(r)}),e.length===0)return null;Bu.makeEmpty(),i.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&Bu.expandByObject(r)}),Bu.getBoundingSphere(ku);let t=ku.center,n=Math.max(ku.radius,1),s=[];for(let r of e){let o=I0.get(r);o===void 0&&(o=new ms,o.castShadow=!0,I0.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);let a=o.shadow.camera;a.left=-n,a.right=n,a.top=n,a.bottom=-n,a.near=n*.5,a.far=n*3.5,a.updateProjectionMatrix(),P0.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(t),o.position.copy(t).addScaledVector(P0,n*2),i.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function D0(i,e){for(let{sunLight:t,bakeLight:n}of e)i.remove(n,n.target),t.visible=!0}var Es=null,No=null,Uo=null,Oo=null,N0=0,Fo=null,br=null,Vu=null,U0=0,O0=0,F0=0,Rs=null,z0=0,B0=new N,k0=new N,Gu=new pn,As=null,pc=1,zo=class extends ai{constructor(e=1,t=1,n=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=e,this.height=t,this.depth=n,this.resolution=new N(s!==void 0?s:Math.max(1,Math.round(e)),r!==void 0?r:Math.max(1,Math.round(t)),o!==void 0?o:Math.max(1,Math.round(n))),this.boundingBox=new pn,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(e,t,n,s){let r=this.position,o=this.resolution,a=this.width,l=this.height,c=this.depth;return s.set(r.x-a/2+(e+.5)*a/o.x,r.y-l/2+(t+.5)*l/o.y,r.z-c/2+(n+.5)*c/o.z),s}updateBoundingBox(){k0.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,k0)}bake(e,t,n={}){let s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:a=0,count:l=r-a,pass:c=0}=n,u=a+l;if(!Number.isInteger(a)||!Number.isInteger(l)||a<0||l<0||u>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&l!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(l===0)return;if(c>0&&a>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),AM(n),EM(r),TM();let h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.autoClear,y=e.xr.enabled,p=e.shadowMap.autoUpdate,g=t.matrixWorldAutoUpdate,_=this.visible,v=this.texture,M=this._renderTarget,S=M.viewport.clone(),w=null;try{this.visible=!0,g===!0&&(t.updateMatrixWorld(!0),t.matrixWorldAutoUpdate=!1),w=L0(t),e.shadowMap.autoUpdate=!1,n.updateShadows!==!1&&(e.shadowMap.needsUpdate=!0);for(let x=c;x<=c+o;x++)this._updateBakeTexture(e,x,a),this._captureProbes(e,t,a,u),this._repackProbes(e,a,u)}finally{M.viewport.copy(S),e.setRenderTarget(h,f,d),e.autoClear=m,e.xr.enabled=y,e.shadowMap.autoUpdate=p,w!==null&&D0(t,w),t.matrixWorldAutoUpdate=g,this.visible=_,this.texture=v}}_updateBakeTexture(e,t,n){if(t===0){this.texture=As,n===0&&(this._bouncePass=-1);return}if(n===0){let s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),e.initRenderTarget(s),e.initRenderTarget(this._bounceTarget),Gu.min.set(0,0,0),Gu.max.set(s.width,s.height,s.depth),e.copyTextureToTexture(s.texture,this._bounceTarget.texture,Gu),this._bouncePass=t}this.texture=this._bounceTarget.texture}_captureProbes(e,t,n,s){let{x:r,y:o,z:a}=this.resolution,l=r*a;Uo.material=Oo,Oo.uniforms.envMap.value=br.texture;for(let c=n;c<s;c++){let u=c%r,h=Math.floor(c/l),f=Math.floor(c/r)%a;this.getProbePosition(u,h,f,B0),Vu.position.copy(B0),e.autoClear=!0,Vu.update(e,t);let d=u+h*r+f*r*o;e.autoClear=!1,Rs.viewport.set(0,d,9,1),e.setRenderTarget(Rs),e.render(Es,No)}}_repackProbes(e,t,n){let{x:s,y:r,z:o}=this.resolution,a=s*o,l=Math.floor(t/a),c=Math.floor(n/a),u=o+2*pc,h=this._renderTarget;for(let f of Fo)f.uniforms.batchTexture.value=Rs.texture,f.uniforms.resolution.value.copy(this.resolution);for(let f=0;f<o;f++){let d=l*s+Ln.clamp(t%a-f*s,0,s),m=c*s+Ln.clamp(n%a-f*s,0,s);for(let y=d;y<m;){let p=y%s,g=Math.floor(y/s),_=Math.min(s-p,m-y),v=1;_===s&&(v=Math.min(r-g,Math.floor((m-y)/s))),h.viewport.set(p,g,_,v);for(let M=0;M<7;M++){Uo.material=Fo[M],Uo.material.uniforms.sliceZ.value=f;let S=M*u;e.setRenderTarget(h,S+pc+f),e.render(Es,No),f===0&&(e.setRenderTarget(h,S),e.render(Es,No)),f===o-1&&(e.setRenderTarget(h,S+pc+o),e.render(Es,No))}y+=_*v}}}_ensureTextures(){if(this._renderTarget!==null)return;let e=this.resolution,t=e.x,n=e.y,r=7*(e.z+2*pc),o=new qr(t,n,r,{format:rn,type:globalThis.__ROOM_GI_HALF?xt:sn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}};function G0(){Es===null&&(No=new Ii(-1,1,1,-1,0,1),Uo=new Ye(new mn(2,2)),Es=new Ci,Es.add(Uo))}function wM(i){G0(),i!==N0&&(Oo!==null&&Oo.dispose(),Oo=new pt({precision:"highp",defines:{CUBEMAP_SIZE:i},uniforms:{envMap:{value:null}},vertexShader:`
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
			`}),N0=i)}function TM(){if(Fo!==null)return;G0();let i=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;Fo=[];for(let e=0;e<7;e++)Fo[e]=new pt({precision:"highp",defines:{TEXTURE_INDEX:e},uniforms:{batchTexture:{value:null},resolution:{value:new N},sliceZ:{value:0}},vertexShader:i,fragmentShader:`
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
			`})}function AM(i){As===null&&(As=new Ri(new Uint16Array(4),1,1,1),As.type=xt,As.minFilter=Lt,As.magFilter=Lt,As.needsUpdate=!0);let{cubemapSize:e=8,near:t=.1,far:n=100}=i;(br===null||e!==U0||t!==O0||n!==F0)&&(br!==null&&br.dispose(),br=new bs(e,{type:xt}),Vu=new Zi(t,n,br),U0=e,O0=t,F0=n),wM(e)}function EM(i){(Rs===null||z0!==i)&&(Rs!==null&&Rs.dispose(),Rs=new bt(9,i,{type:globalThis.__ROOM_GI_HALF?xt:sn,minFilter:Pt,magFilter:Pt,depthBuffer:!1}),z0=i)}var RM=new Re(.82,.9,1),CM=.47,PM=16,IM=1,Hu=6,V0=5,LM=2,DM=6,NM=5,UM=10;function H0(i){let e=i.view.gl,t=!!e.getExtension("EXT_color_buffer_float")&&!!e.getExtension("OES_texture_float_linear"),n=!!e.getExtension("EXT_color_buffer_half_float")||!!e.getExtension("EXT_color_buffer_float");if(!t&&!n)return null;t||(globalThis.__ROOM_GI_HALF=!0);let s=i.layout,r=s.CEILING_H,o=i.renderer,a=i.scene,l={cubemapSize:PM,near:.04,far:80,updateShadows:!1},c=0,u=Object.values(s.ROOMS).map(B=>{let H=B.x1-B.x0+.14,j=B.z1-B.z0+2*.07,ae=we=>Math.max(3,Math.round(we/CM)),Q=()=>{let we=new zo(H,r,j,ae(H),ae(r),ae(j));return we.position.set((B.x0+B.x1)/2,r/2,(B.z0+B.z1)/2),we.updateBoundingBox(),we.name=`${B.name} \uBC18\uC0AC\uAD11`,we._ensureTextures(),a.add(we),we},xe=Q(),he=Q();xe.priority=++c,he.priority=0;let de=xe.resolution.x*xe.resolution.y*xe.resolution.z;return{room:B,front:xe,back:he,total:de}}),h=s.WALLS.flatMap(B=>[B.x0,B.x1]),f=s.WALLS.flatMap(B=>[B.z0,B.z1]),d=Math.min(...h)-.3,m=Math.max(...h)+.3,y=Math.min(...f)-.3,p=Math.max(...f)+.3,g=new zo(m-d,r+.4,p-y,Math.round((m-d)/.6),4,Math.round((p-y)/.6));g.position.set((d+m)/2,r/2,(y+p)/2),g.updateBoundingBox(),g.name="\uD2C8\uC0C8 \uBC18\uC0AC\uAD11",g.priority=-1,g._ensureTextures(),a.add(g);let _=g.resolution.x*g.resolution.y*g.resolution.z,v=-1,M=[],S=i.materials.get("floor"),w=S.color.clone(),x=B=>{M.length=0,a.traverse(W=>{W.userData.skipGI&&W.visible&&(W.visible=!1,M.push(W))}),i.sun.isUp||S.color.copy(w).multiply(RM);try{B()}finally{for(let W of M)W.visible=!0;S.color.copy(w)}},b=new Ri(new Uint16Array(4),1,1,1);b.format=rn,b.type=xt,b.needsUpdate=!0;let R=B=>B._renderTarget.texture,E=()=>[g,...u.flatMap(B=>[B.front,B.back])],C=[],P=B=>{let W=E();C.length=0;for(let H of W)C.push(H.texture),H.texture=b;try{B()}finally{W.forEach((H,j)=>{H.texture=C[j]})}},F=B=>{B.back.priority=++c;let W=B.front;B.front=B.back,B.back=W,B.front.texture=R(B.front),B.back.texture=R(B.back)};function U(B,W,H,j,ae){let Q=()=>B.back.bake(o,a,{...l,...ae,start:W,count:H,pass:0});j?P(Q):Q(),W+H>=B.total&&F(B)}let k=[],G=0,z=6,Z=!1,O=i.versions.gi;function L(B){let W;if(B)W=(u.indexOf(B)+1)%u.length;else{let H=i.camera.position;W=u.findIndex(({room:j})=>H.x>=j.x0&&H.x<=j.x1&&H.z>=j.z0&&H.z<=j.z1)}return W>0?[...u.slice(W),...u.slice(0,W)]:u}let q=(B,W,H=V0)=>{let j=[];for(let ae=0;ae<H;ae++)for(let Q of B)j.push({r:Q,dark:!1,urgent:W&&ae===0});return j.push({dark:!1,urgent:!1}),j};function oe(B){if(B){for(let H of u)H.front.texture=b;g.texture=b}let W=L();k=W.map(H=>({r:H,dark:!0,urgent:!0})),g.texture===b&&k.push({dark:!0,urgent:!0}),k.push(...q(W,!0)),G=0}function ue(B=V0){let W=k.slice(0,1),H=k.slice(1).filter(Q=>Q.dark),j=[...W,...H].filter(Q=>Q.r).pop(),ae=k.filter(Q=>Q.r&&!Q.dark).length/u.length;k=[...W,...H,...q(L(j&&j.r),!1,Math.max(B,Math.ceil(ae)))]}function J(B){for(let W of E())W.texture=R(W);k=[],G=0,o.shadowMap.needsUpdate=!0,x(()=>{u.forEach((W,H)=>U(W,0,W.total,!0,{updateShadows:H===0}));for(let W=0;W<B;W++)for(let H of u)U(H,0,H.total,!1);g.bake(o,a,{...l,bounces:0})})}function ce(){let B=k[0];if(!B)return;let W=B.r?B.r.total:_,H=Math.min(z,W-G),j=performance.now();x(()=>{if(B.r)U(B.r,G,H,B.dark);else{let xe=()=>g.bake(o,a,{...l,start:G,count:H,pass:0});B.dark?P(xe):xe()}});let ae=performance.now()-j,Q=B.urgent?UM:NM;ae>Q*1.3&&z>1?z--:ae<Q*.6&&z<48&&z++,G+=H,G>=W&&(G=0,B.r||(g.texture=R(g)),k.shift())}return{half:!t,get busy(){return k.length>0},get pending(){return k.length},probes:u.reduce((B,W)=>B+W.total,0)+_,refresh(B=!1,W=!1){B?oe(W):ue(LM)},rebake(B=Hu){J(B)},finish(){for(let B=0;B<1e5&&k.length>0;B++)ce()},update(B=!1){if(!Z){Z=!0;let W=i.busy("\uBC18\uC0AC\uAD11 \uACC4\uC0B0");J(i.params.capture?Hu:IM),i.params.capture||ue(),W(),O=i.versions.gi;return}if(i.versions.gi!==O&&(O=i.versions.gi,ue(DM)),i.params.capture){k.length>0&&J(Hu);return}B||ce()}}}var On=24,OM=.4,FM=.04,zM=5,BM=1.6,kM=.1,GM=.4,W0=.05,mc=[{dir:[1,0,0],up:[0,1,0]},{dir:[-1,0,0],up:[0,1,0]},{dir:[0,1,0],up:[0,0,1]},{dir:[0,-1,0],up:[0,0,-1]},{dir:[0,0,1],up:[0,1,0]},{dir:[0,0,-1],up:[0,1,0]}];function X0(i){let e=i.renderer,t=!!i.view.gl.getExtension("EXT_color_buffer_float"),n=new bt(On,On,{type:t?sn:xt}),s=t?new Float32Array(On*On*4):new Uint16Array(On*On*4),r=On*On,o=new Float32Array(r*mc.length),a=new Float32Array(o.length),l=new Wt(90,1,.05,100),c=new N,u=new N,h=e.toneMappingExposure,f=!1,d=0,m=new N,y=!0,p=0;function g(w){let x=mc[w];i.camera.getWorldPosition(c),l.position.copy(c),l.up.set(...x.up),l.lookAt(u.set(...x.dir).add(c)),l.far=i.camera.far,l.updateProjectionMatrix();let b=e.getRenderTarget();i.metering=!0,e.setRenderTarget(n),e.render(i.scene,l),e.setRenderTarget(b),i.metering=!1}function _(w){let x=w*r;for(let b=0;b<r;b++){let R=s[b*4],E=s[b*4+1],C=s[b*4+2];t||(R=hs.fromHalfFloat(R),E=hs.fromHalfFloat(E),C=hs.fromHalfFloat(C)),o[x+b]=Math.max(0,.2126*R+.7152*E+.0722*C)||0}}function v(){a.set(o),a.sort();let w=a.length,x=Math.floor(w*.5),b=Math.floor(w*.9),R=0;for(let P=x;P<b;P++)R+=Math.log(Math.max(a[P],1e-5));let E=Math.exp(R/(b-x)),C=Math.max(a[Math.floor(w*.97)],1e-5);h=Math.min(S.max,BM/C,Math.max(FM,S.key/E))}function M(){for(let w=0;w<mc.length;w++)g(w),e.readRenderTargetPixels(n,0,0,On,On,s),_(w);v()}let S={key:OM,max:zM,get wanted(){return h},get samples(){return o},size:On,update(w,x=!1){if(y||i.params.capture){y=!1,M(),e.toneMappingExposure=h;return}d-=w;let b=i.camera.position,R=x&&b.distanceToSquared(m)<W0*W0;if(R||m.copy(b),d<=0&&!f){d=R?GM:kM,f=!0;let C=p;p=(p+1)%mc.length,g(C),e.readRenderTargetPixelsAsync(n,0,0,On,On,s).then(()=>{_(C),v(),f=!1},()=>{f=!1})}let E=h<e.toneMappingExposure?3.5:1.6;e.toneMappingExposure+=(h-e.toneMappingExposure)*(1-Math.exp(-w*E))}};return S}var{clamp:$i,smoothstep:Bo,lerp:Wu}=Ln,VM=.15,HM=.008,WM=5,XM=2.5,qM=.15,YM=-8;function ZM(i){let e=i.layout,t=e.CEILING_H,n=new Qe;n.name="\uC870\uBA85";let s=e.WALLS.flatMap(P=>[P.x0,P.x1]),r=e.WALLS.flatMap(P=>[P.z0,P.z1]),o=new N((Math.min(...s)+Math.max(...s))/2,0,(Math.min(...r)+Math.max(...r))/2),a=Math.hypot(Math.max(...s)-Math.min(...s),Math.max(...r)-Math.min(...r))/2+1.5,l=new ms(16777215,0);l.name="\uD587\uBE5B",l.castShadow=!0,l.shadow.mapSize.set(i.quality.sunShadowSize,i.quality.sunShadowSize),Object.assign(l.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:60}),l.shadow.bias=-3e-4,l.shadow.normalBias=.015,l.shadow.radius=2.5,l.target.position.copy(o),n.add(l,l.target);let c=new so(14937343,15130579,0),u=new oo(16777215,0),h=new ps(16769725,0,0,2);n.add(u);let f=[];for(let P of e.LIGHTS)if(P.kind==="ceiling"){let F=new cr(new Re(1,.96,.91),0,0,1.36,.85,2);F.position.set(P.x,t-.06,P.z),F.target.position.set(P.x,0,P.z),F.castShadow=!0,F.shadow.mapSize.set(i.quality.lampShadowSize,i.quality.lampShadowSize),F.shadow.camera.near=.05,F.shadow.camera.far=9,F.shadow.bias=-6e-4,F.shadow.radius=4,F.name=P.name,n.add(F,F.target),f.push({def:P,light:F,full:11})}else{let F=e.FURNITURE.desk.h,U=new cr(new Re(1,.83,.62),0,0,1,.7,2);U.position.set(P.x-.2,F+.37,P.z),U.target.position.set(P.x-.36,F,P.z),U.name=P.name,n.add(U,U.target),f.push({def:P,light:U,full:1.3})}let d=new gr(i.renderer);i.scene.environment=d.fromScene(new fc,.04).texture,d.dispose();let m=new Re(12375018);i.scene.background=m;let y=new Re(14674162),p=new Re().setRGB(.012,.018,.034),g=new Re(15769712),_=X0(i);i.exposure=_;let v=null;try{v=i.params.gi===!1?null:H0(i)}catch(P){console.warn("\uBC18\uC0AC\uAD11\uC744 \uCF1C\uC9C0 \uBABB\uD588\uC5B4\uC694:",P)}i.gi=v,v||n.add(c,h);let M=new N(0,-1,0),S=new N,w=new N(0,-1,0),x=-1,b=new N,R=new Re,E=0;function C(P,F=!1){F||E++;let U=E>=2,k=Yl(i.time.now());S.set(...Kf(k.azimuth,k.elevation));let G=k.elevation,z=Bo(G,-6,6),Z=$i(1-G/30,0,1),O=i.weather,L=O?Bo($i(O.low*.9+O.mid*.6+O.high*.12,0,1),.35,1):0,q=5.5*Bo(G,-1,8)*(.5+.5*Bo(G,0,30))*(1-.88*L);l.color.setRGB(1,.94-.2*Z,.86-.42*Z),l.intensity=q;let oe=Math.max(S.y,.03);l.position.copy(o).add(b.set(S.x,oe,S.z).normalize().multiplyScalar(30));let ue=0,J=!1,ce=!1,B=1-Math.exp(-P*14);for(let ae of f){let Q=!!i.state.get(`light.${ae.def.id}.on`),xe=Q?ae.full:0,he=Wu(ae.light.intensity,xe,P>0?B:1);Math.abs(he-xe)<ae.full*.003?he=xe:(J=!0,Q||(ce=!0)),ae.light.intensity=he,ue+=he/ae.full}let W=Math.max(z,Math.min(1,ue));if(c.intensity=v?0:HM+.04*W+.5*z,u.intensity=v?0:.02*W+.1*z,h.intensity=0,!v&&q>.2&&S.y>.03){let ae=null,Q=.15;for(let xe of e.WINDOWS){let he=xe.facing[0]*S.x+xe.facing[2]*S.z;he>Q&&(ae=xe,Q=he)}if(ae){let xe=e.WALLS.find(we=>we.id===ae.wall),he=(ae.a0+ae.a1)/2;xe.along==="x"?b.set(he,ae.sill+.3,ae.facing[2]>0?xe.z0:xe.z1):b.set(ae.facing[0]>0?xe.x0:xe.x1,ae.sill+.3,he),b.addScaledVector(S,-b.y/S.y);let de=e.ROOMS[ae.room];h.position.set($i(b.x,de.x0+.4,de.x1-.4),.45,$i(b.z,de.z0+.4,de.z1-.4)),h.color.copy(l.color),h.intensity=.9*q*Q}}if(i.scene.environmentIntensity=v?.1*z:.03*W+.16*z+.07*ue,m.copy(p).lerp(y,z).lerp(g,.55*$i(1-Math.abs(G-1)/9,0,1)*Bo(G,-8,-2)*(1-.7*L)),L>0){let ae=m.r*.3+m.g*.59+m.b*.11;m.lerp(R.setRGB(ae,ae,ae*1.03),.75*L).multiplyScalar(1-.22*L)}let H=i.sun;if(H.azimuth=k.azimuth,H.elevation=G,H.dir.copy(S),H.illuminance=q,H.color.copy(l.color),H.isUp=G>0,(Math.acos($i(w.dot(S),-1,1))*Ln.RAD2DEG>VM||i.versions.shadows!==x)&&(w.copy(S),x=i.versions.shadows,i.view.requestShadowUpdate()),v&&U){let ae=Math.acos($i(M.dot(S),-1,1))*Ln.RAD2DEG;J?v.refresh(!0,ce&&z<qM):ae>(G>10?2:.5)&&(M.copy(S),(ae>5||G>YM)&&v.refresh(ae>5)),v.update(J)}if(U){let ae=.65+.35*$i((G-2)/18,0,1);_.key=(.3+.13*z)*Wu(1,ae,z),_.max=Wu(XM,WM,z),_.update(P,!J&&!(v&&v.busy))}}return C(0,!0),{object3d:n,update:C}}var vi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},KM=new Ii(-1,1,1,-1,0,1),Xu=class extends Rt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},jM=new Xu,Wn=class{constructor(e){this._mesh=new Ye(jM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xc=class extends hn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gt.clone(e.uniforms),this.material=new pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Wn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ko=class extends hn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},vc=class extends hn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var yc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Le);this._width=n.width,this._height=n.height,t=new bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xc(vi),this.copyPass.material.blending=tn,this.timer=new ao}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ko!==void 0&&(o instanceof ko?n=!0:o instanceof vc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _c=class extends hn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Re}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Go={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Le},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Je},cameraProjectionMatrixInverse:{value:new Je},cameraWorldMatrix:{value:new Je},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new N(-1,-1,-1)},sceneBoxMax:{value:new N(1,1,1)}},vertexShader:`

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
		}`},Vo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Mc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function q0(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=JM(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new N(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new wn(s,e,e);return r.wrapS=yn,r.wrapT=yn,r.needsUpdate=!0,r}function JM(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Ho={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:qu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Le},cameraProjectionMatrixInverse:{value:new Je},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function qu(i,e,t){let n=QM(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function QM(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new N(Math.cos(r),Math.sin(r),o))}return n}var Sc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,d=c-h,m=e-f,y=t-d,p,g;m>y?(p=1,g=0):(p=0,g=1);let _=m-p+u,v=y-g+u,M=m-1+2*u,S=y-1+2*u,w=l&255,x=c&255,b=this.perm[w+this.perm[x]]%12,R=this.perm[w+p+this.perm[x+g]]%12,E=this.perm[w+1+this.perm[x+1]]%12,C=.5-m*m-y*y;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[b],m,y));let P=.5-_*_-v*v;P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[R],_,v));let F=.5-M*M-S*S;return F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[E],M,S)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(n+c),d=1/6,m=(u+h+f)*d,y=u-m,p=h-m,g=f-m,_=e-y,v=t-p,M=n-g,S,w,x,b,R,E;_>=v?v>=M?(S=1,w=0,x=0,b=1,R=1,E=0):_>=M?(S=1,w=0,x=0,b=1,R=0,E=1):(S=0,w=0,x=1,b=1,R=0,E=1):v<M?(S=0,w=0,x=1,b=0,R=1,E=1):_<M?(S=0,w=1,x=0,b=0,R=1,E=1):(S=0,w=1,x=0,b=1,R=1,E=0);let C=_-S+d,P=v-w+d,F=M-x+d,U=_-b+2*d,k=v-R+2*d,G=M-E+2*d,z=_-1+3*d,Z=v-1+3*d,O=M-1+3*d,L=u&255,q=h&255,oe=f&255,ue=this.perm[L+this.perm[q+this.perm[oe]]]%12,J=this.perm[L+S+this.perm[q+w+this.perm[oe+x]]]%12,ce=this.perm[L+b+this.perm[q+R+this.perm[oe+E]]]%12,B=this.perm[L+1+this.perm[q+1+this.perm[oe+1]]]%12,W=.6-_*_-v*v-M*M;W<0?s=0:(W*=W,s=W*W*this._dot3(this.grad3[ue],_,v,M));let H=.6-C*C-P*P-F*F;H<0?r=0:(H*=H,r=H*H*this._dot3(this.grad3[J],C,P,F));let j=.6-U*U-k*k-G*G;j<0?o=0:(j*=j,o=j*j*this._dot3(this.grad3[ce],U,k,G));let ae=.6-z*z-Z*Z-O*O;return ae<0?a=0:(ae*=ae,a=ae*ae*this._dot3(this.grad3[B],z,Z,O)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,h,f,d,m,y=(e+t+n+s)*l,p=Math.floor(e+y),g=Math.floor(t+y),_=Math.floor(n+y),v=Math.floor(s+y),M=(p+g+_+v)*c,S=p-M,w=g-M,x=_-M,b=v-M,R=e-S,E=t-w,C=n-x,P=s-b,F=R>E?32:0,U=R>C?16:0,k=E>C?8:0,G=R>P?4:0,z=E>P?2:0,Z=C>P?1:0,O=F+U+k+G+z+Z,L=o[O][0]>=3?1:0,q=o[O][1]>=3?1:0,oe=o[O][2]>=3?1:0,ue=o[O][3]>=3?1:0,J=o[O][0]>=2?1:0,ce=o[O][1]>=2?1:0,B=o[O][2]>=2?1:0,W=o[O][3]>=2?1:0,H=o[O][0]>=1?1:0,j=o[O][1]>=1?1:0,ae=o[O][2]>=1?1:0,Q=o[O][3]>=1?1:0,xe=R-L+c,he=E-q+c,de=C-oe+c,we=P-ue+c,De=R-J+2*c,_e=E-ce+2*c,Te=C-B+2*c,He=P-W+2*c,Ge=R-H+3*c,Ke=E-j+3*c,tt=C-ae+3*c,et=P-Q+3*c,K=R-1+4*c,ct=E-1+4*c,Oe=C-1+4*c,ve=P-1+4*c,ne=p&255,Ue=g&255,be=_&255,Ie=v&255,I=a[ne+a[Ue+a[be+a[Ie]]]]%32,T=a[ne+L+a[Ue+q+a[be+oe+a[Ie+ue]]]]%32,Y=a[ne+J+a[Ue+ce+a[be+B+a[Ie+W]]]]%32,pe=a[ne+H+a[Ue+j+a[be+ae+a[Ie+Q]]]]%32,D=a[ne+1+a[Ue+1+a[be+1+a[Ie+1]]]]%32,ie=.6-R*R-E*E-C*C-P*P;ie<0?u=0:(ie*=ie,u=ie*ie*this._dot4(r[I],R,E,C,P));let fe=.6-xe*xe-he*he-de*de-we*we;fe<0?h=0:(fe*=fe,h=fe*fe*this._dot4(r[T],xe,he,de,we));let se=.6-De*De-_e*_e-Te*Te-He*He;se<0?f=0:(se*=se,f=se*se*this._dot4(r[Y],De,_e,Te,He));let le=.6-Ge*Ge-Ke*Ke-tt*tt-et*et;le<0?d=0:(le*=le,d=le*le*this._dot4(r[pe],Ge,Ke,tt,et));let ye=.6-K*K-ct*ct-Oe*Oe-ve*ve;return ye<0?m=0:(ye*=ye,m=ye*ye*this._dot4(r[D],K,ct,Oe,ve)),27*(u+h+f+d+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Wo=class i extends hn{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=q0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new bt(this.width,this.height,{type:xt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new pt({defines:Object.assign({},Go.defines),uniforms:Gt.clone(Go.uniforms),vertexShader:Go.vertexShader,fragmentShader:Go.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new to,this.normalMaterial.blending=tn,this.pdMaterial=new pt({defines:Object.assign({},Ho.defines),uniforms:Gt.clone(Ho.uniforms),vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new pt({defines:Object.assign({},Vo.defines),uniforms:Gt.clone(Vo.uniforms),vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader,blending:tn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new pt({uniforms:Gt.clone(vi.uniforms),vertexShader:vi.vertexShader,fragmentShader:vi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ho,blendDst:vs,blendEquation:Vn,blendSrcAlpha:co,blendDstAlpha:vs,blendEquationAlpha:Vn}),this.blendMaterial=new pt({uniforms:Gt.clone(Mc.uniforms),vertexShader:Mc.vertexShader,fragmentShader:Mc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:tl,blendSrc:ho,blendDst:vs,blendEquation:Vn,blendSrcAlpha:co,blendDstAlpha:vs,blendEquationAlpha:Vn}),this._fsQuad=new Wn(null),this._originalClearColor=new Re,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new jn;s.format=$n,s.type=Li,this.normalRenderTarget=new bt(this.width,this.height,{minFilter:Pt,magFilter:Pt,type:xt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Sc,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new wn(s,e,e,rn,nn);return r.wrapS=yn,r.wrapT=yn,r.needsUpdate=!0,r}};Wo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Y0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Re(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var wr=class i extends hn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new Re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bt(r,o,{type:xt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new bt(r,o,{type:xt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new bt(r,o,{type:xt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Y0;this.highPassUniforms=Gt.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Le(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gt.clone(vi.uniforms),this.blendMaterial=new pt({uniforms:this.copyUniforms,vertexShader:vi.vertexShader,fragmentShader:vi.fragmentShader,premultipliedAlpha:!0,blending:lo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Re,this._oldClearAlpha=1,this._basic=new Rn,this._fsQuad=new Wn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new pt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};wr.BlurDirectionX=new Le(1,0);wr.BlurDirectionY=new Le(0,1);var Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var bc=class extends hn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gt.clone(Xo.uniforms),this.material=new ar({name:Xo.name,uniforms:this.uniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this._fsQuad=new Wn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===po?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ys?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===go?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qo={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Le(1/1024,1/512)}},vertexShader:`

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

		}`},Yo={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Le(1/1024,1/512)}},vertexShader:`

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

		}`},wc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Le(1/1024,1/512)}},vertexShader:`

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

		}`};var Tc=class extends hn{constructor(){super(),this._edgesRT=new bt(1,1,{depthBuffer:!1,type:xt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new bt(1,1,{depthBuffer:!1,type:xt}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new $t,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Lt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new $t,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Pt,this._searchTexture.minFilter=Pt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Gt.clone(qo.uniforms),this._materialEdges=new pt({defines:Object.assign({},qo.defines),uniforms:this._uniformsEdges,vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader}),this._uniformsWeights=Gt.clone(Yo.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new pt({defines:Object.assign({},Yo.defines),uniforms:this._uniformsWeights,vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader}),this._uniformsBlend=Gt.clone(wc.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new pt({uniforms:this._uniformsBlend,vertexShader:wc.vertexShader,fragmentShader:wc.fragmentShader}),this._fsQuad=new Wn(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAIwCAIAAACOVPcQAACBeklEQVR42u39W4xlWXrnh/3WWvuciIzMrKxrV8/0rWbY0+SQFKcb4owIkSIFCjY9AC1BT/LYBozRi+EX+cV+8IMsYAaCwRcBwjzMiw2jAWtgwC8WR5Q8mDFHZLNHTarZGrLJJllt1W2qKrsumZWZcTvn7L3W54e1vrXX3vuciLPPORFR1XE2EomorB0nVuz//r71re/y/1eMvb4Cb3N11xV/PP/2v4UBAwJG/7H8urx6/25/Gf8O5hypMQ0EEEQwAqLfoN/Z+97f/SW+/NvcgQk4sGBJK6H7N4PFVL+K+e0N11yNfkKvwUdwdlUAXPHHL38oa15f/i/46Ih6SuMSPmLAYAwyRKn7dfMGH97jaMFBYCJUgotIC2YAdu+LyW9vvubxAP8kAL8H/koAuOKP3+q6+xGnd5kdYCeECnGIJViwGJMAkQKfDvB3WZxjLKGh8VSCCzhwEWBpMc5/kBbjawT4HnwJfhr+pPBIu7uu+OOTo9vsmtQcniMBGkKFd4jDWMSCRUpLjJYNJkM+IRzQ+PQvIeAMTrBS2LEiaiR9b/5PuT6Ap/AcfAFO4Y3dA3DFH7/VS+M8k4baEAQfMI4QfbVDDGIRg7GKaIY52qAjTAgTvGBAPGIIghOCYAUrGFNgzA7Q3QhgCwfwAnwe5vDejgG44o/fbm1C5ZlYQvQDARPAIQGxCWBM+wWl37ZQESb4gImexGMDouhGLx1Cst0Saa4b4AqO4Hk4gxo+3DHAV/nx27p3JziPM2pVgoiia5MdEzCGULprIN7gEEeQ5IQxEBBBQnxhsDb5auGmAAYcHMA9eAAz8PBol8/xij9+C4Djlim4gJjWcwZBhCBgMIIYxGAVIkH3ZtcBuLdtRFMWsPGoY9rN+HoBji9VBYdwD2ZQg4cnO7OSq/z4rU5KKdwVbFAjNojCQzTlCLPFSxtamwh2jMUcEgg2Wm/6XgErIBhBckQtGN3CzbVacERgCnfgLswhnvqf7QyAq/z4rRZm1YglYE3affGITaZsdIe2FmMIpnOCap25I6jt2kCwCW0D1uAD9sZctNGXcQIHCkINDQgc78aCr+zjtw3BU/ijdpw3zhCwcaONwBvdeS2YZKkJNJsMPf2JKEvC28RXxxI0ASJyzQCjCEQrO4Q7sFArEzjZhaFc4cdv+/JFdKULM4px0DfUBI2hIsy06BqLhGTQEVdbfAIZXYMPesq6VoCHICzUyjwInO4Y411//LYLs6TDa9wvg2CC2rElgAnpTBziThxaL22MYhzfkghz6GAs2VHbbdM91VZu1MEEpupMMwKyVTb5ij9+u4VJG/5EgEMMmFF01cFai3isRbKbzb+YaU/MQbAm2XSMoUPAmvZzbuKYRIFApbtlrfFuUGd6vq2hXNnH78ZLh/iFhsQG3T4D1ib7k5CC6vY0DCbtrohgLEIClXiGtl10zc0CnEGIhhatLBva7NP58Tvw0qE8yWhARLQ8h4+AhQSP+I4F5xoU+VilGRJs6wnS7ruti/4KvAY/CfdgqjsMy4pf8fodQO8/gnuX3f/3xi3om1/h7THr+co3x93PP9+FBUfbNUjcjEmhcrkT+8K7ml7V10Jo05mpIEFy1NmCJWx9SIKKt+EjAL4Ez8EBVOB6havuT/rByPvHXK+9zUcfcbb254+9fydJknYnRr1oGfdaiAgpxu1Rx/Rek8KISftx3L+DfsLWAANn8Hvw0/AFeAGO9DFV3c6D+CcWbL8Dj9e7f+T1k8AZv/d7+PXWM/Z+VvdCrIvuAKO09RpEEQJM0Ci6+B4xhTWr4cZNOvhktabw0ta0rSJmqz3Yw5/AKXwenod7cAhTmBSPKf6JBdvH8IP17h95pXqw50/+BFnj88fev4NchyaK47OPhhtI8RFSvAfDSNh0Ck0p2gLxGkib5NJj/JWCr90EWQJvwBzO4AHcgztwAFN1evHPUVGwfXON+0debT1YeGON9Yy9/63X+OguiwmhIhQhD7l4sMqlG3D86Suc3qWZ4rWjI1X7u0Ytw6x3rIMeIOPDprfe2XzNgyj6PahhBjO4C3e6puDgXrdg+/5l948vF3bqwZetZ+z9Rx9zdIY5pInPK4Nk0t+l52xdK2B45Qd87nM8fsD5EfUhIcJcERw4RdqqH7Yde5V7m1vhNmtedkz6EDzUMF/2jJYWbC+4fzzA/Y+/8PPH3j9dcBAPIRP8JLXd5BpAu03aziOL3VVHZzz3CXWDPWd+SH2AnxIqQoTZpo9Ckc6HIrFbAbzNmlcg8Ag8NFDDAhbJvTBZXbC94P7t68EXfv6o+21gUtPETU7bbkLxvNKRFG2+KXzvtObonPP4rBvsgmaKj404DlshFole1Glfh02fE7bYR7dZ82oTewIBGn1Md6CG6YUF26X376oevOLzx95vhUmgblI6LBZwTCDY7vMq0op5WVXgsObOXJ+1x3qaBl9j1FeLxbhU9w1F+Wiba6s1X/TBz1LnUfuYDi4r2C69f1f14BWfP+p+W2GFKuC9phcELMYRRLur9DEZTUdEH+iEqWdaM7X4WOoPGI+ZYD2+wcQ+y+ioHUZ9dTDbArzxmi/bJI9BND0Ynd6lBdve/butBw8+f/T9D3ABa3AG8W3VPX4hBin+bj8dMMmSpp5pg7fJ6xrBFE2WQQEWnV8Qg3FbAWzYfM1rREEnmvkN2o1+acG2d/9u68GDzx91v3mAjb1zkpqT21OipPKO0b9TO5W0nTdOmAQm0TObts3aBKgwARtoPDiCT0gHgwnbArzxmtcLc08HgF1asN0C4Ms/fvD5I+7PhfqyXE/b7RbbrGyRQRT9ARZcwAUmgdoz0ehJ9Fn7QAhUjhDAQSw0bV3T3WbNa59jzmiP6GsWbGXDX2ytjy8+f9T97fiBPq9YeLdBmyuizZHaqXITnXiMUEEVcJ7K4j3BFPurtB4bixW8wTpweL8DC95szWMOqucFYGsWbGU7p3TxxxefP+r+oTVktxY0v5hbq3KiOKYnY8ddJVSBxuMMVffNbxwIOERShst73HZ78DZrHpmJmH3K6sGz0fe3UUj0eyRrSCGTTc+rjVNoGzNSv05srAxUBh8IhqChiQgVNIIBH3AVPnrsnXQZbLTm8ammv8eVXn/vWpaTem5IXRlt+U/LA21zhSb9cye6jcOfCnOwhIAYXAMVTUNV0QhVha9xjgA27ODJbLbmitt3tRN80lqG6N/khgot4ZVlOyO4WNg3OIMzhIZQpUEHieg2im6F91hB3I2tubql6BYNN9Hj5S7G0G2tahslBWKDnOiIvuAEDzakDQKDNFQT6gbn8E2y4BBubM230YIpBnDbMa+y3dx0n1S0BtuG62lCCXwcY0F72T1VRR3t2ONcsmDjbmzNt9RFs2LO2hQNyb022JisaI8rAWuw4HI3FuAIhZdOGIcdjLJvvObqlpqvWTJnnQbyi/1M9O8UxWhBs//H42I0q1Yb/XPGONzcmm+ri172mHKvZBpHkJaNJz6v9jxqiklDj3U4CA2ugpAaYMWqNXsdXbmJNd9egCnJEsphXNM+MnK3m0FCJ5S1kmJpa3DgPVbnQnPGWIDspW9ozbcO4K/9LkfaQO2KHuqlfFXSbdNzcEcwoqNEFE9zcIXu9/6n/ym/BC/C3aJLzEKPuYVlbFnfhZ8kcWxV3dbv4bKl28566wD+8C53aw49lTABp9PWbsB+knfc/Li3eVizf5vv/xmvnPKg5ihwKEwlrcHqucuVcVOxEv8aH37E3ZqpZypUulrHEtIWKUr+txHg+ojZDGlwnqmkGlzcVi1dLiNSJiHjfbRNOPwKpx9TVdTn3K05DBx4psIk4Ei8aCkJahRgffk4YnEXe07T4H2RR1u27E6wfQsBDofUgjFUFnwC2AiVtA+05J2zpiDK2Oa0c5fmAecN1iJzmpqFZxqYBCYhFTCsUNEmUnIcZ6aEA5rQVhEywG6w7HSW02XfOoBlQmjwulOFQAg66SvJblrTEX1YtJ3uG15T/BH1OfOQeuR8g/c0gdpT5fx2SKbs9EfHTKdM8A1GaJRHLVIwhcGyydZsbifAFVKl5EMKNU2Hryo+06BeTgqnxzYjThVySDikbtJPieco75lYfKAJOMEZBTjoITuWHXXZVhcUDIS2hpiXHV9Ku4u44bN5OYLDOkJo8w+xJSMbhBRHEdEs9JZUCkQrPMAvaHyLkxgkEHxiNkx/x2YB0mGsQ8EUWj/stW5YLhtS5SMu+/YBbNPDCkGTUybN8krRLBGPlZkVOA0j+a1+rkyQKWGaPHPLZOkJhioQYnVZ2hS3zVxMtgC46KuRwbJNd9nV2PHgb36F194ecf/Yeu2vAFe5nm/bRBFrnY4BauE8ERmZRFUn0k8hbftiVYSKMEme2dJCJSCGYAlNqh87bXOPdUkGy24P6d1ll21MBqqx48Fvv8ZHH8HZFY7j/uAq1xMJUFqCSUlJPmNbIiNsmwuMs/q9CMtsZsFO6SprzCS1Z7QL8xCQClEelpjTduDMsmWD8S1PT152BtvmIGvUeDA/yRn83u/x0/4qxoPHjx+PXY9pqX9bgMvh/Nz9kpP4pOe1/fYf3axUiMdHLlPpZCNjgtNFAhcHEDxTumNONhHrBduW+vOyY++70WWnPXj98eA4kOt/mj/5E05l9+O4o8ePx67HFqyC+qSSnyselqjZGaVK2TadbFLPWAQ4NBhHqDCCV7OTpo34AlSSylPtIdd2AJZlyzYQrDJ5lcWGNceD80CunPLGGzsfD+7wRb95NevJI5docQ3tgCyr5bGnyaPRlmwNsFELViOOx9loebGNq2moDOKpHLVP5al2cymWHbkfzGXL7kfRl44H9wZy33tvt+PB/Xnf93e+nh5ZlU18wCiRUa9m7kib9LYuOk+hudQNbxwm0AQqbfloimaB2lM5fChex+ylMwuTbfmXQtmWlenZljbdXTLuOxjI/fDDHY4Hjx8/Hrse0zXfPFxbUN1kKqSCCSk50m0Ajtx3ub9XHBKHXESb8iO6E+qGytF4nO0OG3SXzbJlhxBnKtKyl0NwybjvYCD30aMdjgePHz8eu56SVTBbgxJMliQ3Oauwg0QHxXE2Ez/EIReLdQj42Gzb4CLS0YJD9xUx7bsi0vJi5mUbW1QzL0h0PFk17rtiIPfJk52MB48fPx67npJJwyrBa2RCCQRTbGZSPCxTPOiND4G2pYyOQ4h4jINIJh5wFU1NFZt+IsZ59LSnDqBjZ2awbOku+yInunLcd8VA7rNnOxkPHj9+PGY9B0MWJJNozOJmlglvDMXDEozdhQWbgs/U6oBanGzLrdSNNnZFjOkmbi5bNt1lX7JLLhn3vXAg9/h4y/Hg8ePHI9dzQMEkWCgdRfYykYKnkP7D4rIujsujaKPBsB54vE2TS00ccvFY/Tth7JXeq1hz+qgVy04sAJawTsvOknHfCwdyT062HA8eP348Zj0vdoXF4pilKa2BROed+9fyw9rWRXeTFXESMOanvDZfJuJaSXouQdMdDJZtekZcLLvEeK04d8m474UDuaenW44Hjx8/Xns9YYqZpszGWB3AN/4VHw+k7WSFtJ3Qicuqb/NlVmgXWsxh570xg2UwxUw3WfO6B5nOuO8aA7lnZxuPB48fPx6znm1i4bsfcbaptF3zNT78eFPtwi1OaCNOqp1x3zUGcs/PN++AGD1+fMXrSVm2baTtPhPahbPhA71wIHd2bXzRa69nG+3CraTtPivahV/55tXWg8fyRY/9AdsY8VbSdp8V7cKrrgdfM//z6ILQFtJ2nxHtwmuoB4/kf74+gLeRtvvMaBdeSz34+vifx0YG20jbfTa0C6+tHrwe//NmOG0L8EbSdp8R7cLrrQe/996O+ai3ujQOskpTNULa7jOjXXj99eCd8lHvoFiwsbTdZ0a78PrrwTvlo966pLuRtB2fFe3Cm6oHP9kNH/W2FryxtN1nTLvwRurBO+Kj3pWXHidtx2dFu/Bm68Fb81HvykuPlrb7LGkX3mw9eGs+6h1Y8MbSdjegXcguQLjmevDpTQLMxtJ2N6NdyBZu9AbrwVvwUW+LbteULUpCdqm0HTelXbhNPe8G68Gb8lFvVfYfSNuxvrTdTWoXbozAzdaDZzfkorOj1oxVxlIMlpSIlpLrt8D4hrQL17z+c3h6hU/wv4Q/utps4+bm+6P/hIcf0JwQ5oQGPBL0eKPTYEXTW+eL/2DKn73J9BTXYANG57hz1cEMviVf/4tf5b/6C5pTQkMIWoAq7hTpOJjtAM4pxKu5vg5vXeUrtI09/Mo/5H+4z+Mp5xULh7cEm2QbRP2tFIKR7WM3fPf/jZ3SWCqLM2l4NxID5zB72HQXv3jj/8mLR5xXNA5v8EbFQEz7PpRfl1+MB/hlAN65qgDn3wTgH13hK7T59bmP+NIx1SHHU84nLOITt3iVz8mNO+lPrjGAnBFqmioNn1mTyk1ta47R6d4MrX7tjrnjYUpdUbv2rVr6YpVfsGG58AG8Ah9eyUN8CX4WfgV+G8LVWPDGb+Zd4cU584CtqSbMKxauxTg+dyn/LkVgA+IR8KHtejeFKRtTmLLpxN6mYVLjYxwXf5x2VofiZcp/lwKk4wGOpYDnoIZPdg/AAbwMfx0+ge9dgZvYjuqKe4HnGnykYo5TvJbG0Vj12JagRhwKa44H95ShkZa5RyLGGdfYvG7aw1TsF6iapPAS29mNS3NmsTQZCmgTzFwgL3upCTgtBTRwvGMAKrgLn4evwin8+afJRcff+8izUGUM63GOOuAs3tJkw7J4kyoNreqrpO6cYLQeFUd7TTpr5YOTLc9RUUogUOVJQ1GYJaFLAW0oTmKyYS46ZooP4S4EON3xQ5zC8/CX4CnM4c1PE8ApexpoYuzqlP3d4S3OJP8ZDK7cKWNaTlqmgDiiHwl1YsE41w1zT4iRTm3DBqxvOUsbMKKDa/EHxagtnta072ejc3DOIh5ojvh8l3tk1JF/AV6FU6jh3U8HwEazLgdCLYSQ+MYiAI2ltomkzttUb0gGHdSUUgsIYjTzLG3mObX4FBRaYtpDVNZrih9TgTeYOBxsEnN1gOCTM8Bsw/ieMc75w9kuAT6A+/AiHGvN/+Gn4KRkiuzpNNDYhDGFndWRpE6SVfm8U5bxnSgVV2jrg6JCKmneqey8VMFgq2+AM/i4L4RUbfSi27lNXZ7R7W9RTcq/q9fk4Xw3AMQd4I5ifAZz8FcVtm9SAom/dyN4lczJQW/kC42ZrHgcCoIf1oVMKkVItmMBi9cOeNHGLqOZk+QqQmrbc5YmYgxELUUN35z2iohstgfLIFmcMV7s4CFmI74L9+EFmGsi+tGnAOD4Yk9gIpo01Y4cA43BWGygMdr4YZekG3OBIUXXNukvJS8tqa06e+lSDCtnqqMFu6hWHXCF+WaYt64m9QBmNxi7Ioy7D+fa1yHw+FMAcPt7SysFLtoG4PXAk7JOA3aAxBRqUiAdU9Yp5lK3HLSRFtOim0sa8euEt08xvKjYjzeJ2GU7YawexrnKI9tmobInjFXCewpwriY9+RR4aaezFhMhGCppKwom0ChrgFlKzyPKkGlTW1YQrE9HJqu8hKGgMc6hVi5QRq0PZxNfrYNgE64utmRv6KKHRpxf6VDUaOvNP5jCEx5q185My/7RKz69UQu2im5k4/eownpxZxNLwiZ1AZTO2ZjWjkU9uaB2HFn6Q3u0JcsSx/qV9hTEApRzeBLDJQXxYmTnq7bdLa3+uqFrxLJ5w1TehnNHx5ECvCh2g2c3hHH5YsfdaSKddztfjQ6imKFGSyFwlLzxEGPp6r5IevVjk1AMx3wMqi1NxDVjLBiPs9tbsCkIY5we5/ML22zrCScFxnNtzsr9Wcc3CnD+pYO+4VXXiDE0oc/vQQ/fDK3oPESJMYXNmJa/DuloJZkcTpcYE8lIH8Dz8DJMiynNC86Mb2lNaaqP/+L7f2fcE/yP7/Lde8xfgSOdMxvOixZf/9p3+M4hT1+F+zApxg9XfUvYjc8qX2lfOOpK2gNRtB4flpFu9FTKCp2XJRgXnX6olp1zyYjTKJSkGmLE2NjUr1bxFM4AeAAHBUFIeSLqXR+NvH/M9fOnfHzOD2vCSyQJKzfgsCh+yi/Mmc35F2fUrw7miW33W9hBD1vpuUojFphIyvg7aTeoymDkIkeW3XLHmguMzbIAJejN6B5MDrhipE2y6SoFRO/AK/AcHHZHNIfiWrEe/C6cr3f/yOvrQKB+zMM55/GQdLDsR+ifr5Fiuu+/y+M78LzOE5dsNuXC3PYvYWd8NXvphLSkJIasrlD2/HOqQ+RjcRdjKTGWYhhVUm4yxlyiGPuMsZR7sMCHUBeTuNWA7if+ifXgc/hovftHXs/DV+Fvwe+f8shzMiMcweFgBly3//vwJfg5AN4450fn1Hd1Rm1aBLu22Dy3y3H2+OqMemkbGZ4jozcDjJf6596xOLpC0eMTHbKnxLxH27uZ/bMTGs2jOaMOY4m87CfQwF0dw53oa1k80JRuz/XgS+8fX3N9Af4qPIMfzKgCp4H5TDGe9GGeFPzSsZz80SlPTxXjgwJmC45njzgt2vbQ4b4OAdUK4/vWhO8d8v6EE8fMUsfakXbPpFJeLs2ubM/qdm/la3WP91uWhxXHjoWhyRUq2iJ/+5mA73zwIIo+LoZ/SgvIRjAd1IMvvn98PfgOvAJfhhm8scAKVWDuaRaK8aQ9f7vuPDH6Bj47ZXau7rqYJ66mTDwEDU6lLbCjCK0qTXyl5mnDoeNRxanj3FJbaksTk0faXxHxLrssgPkWB9LnA/MFleXcJozzjwsUvUG0X/QCve51qkMDXp9mtcyOy3rwBfdvVJK7D6/ACSzg3RoruIq5UDeESfEmVclDxnniU82vxMLtceD0hGZWzBNPMM/jSPne2OVatiTKUpY5vY7gc0LdUAWeWM5tH+O2I66AOWw9xT2BuyRVLGdoDHUsVRXOo/c+ZdRXvFfnxWyIV4upFLCl9eAL7h8Zv0QH8Ry8pA2cHzQpGesctVA37ZtklBTgHjyvdSeKY/RZw/kJMk0Y25cSNRWSigQtlULPTw+kzuJPeYEkXjQRpoGZobYsLF79pyd1dMRHInbgFTZqNLhDqiIsTNpoex2WLcy0/X6rHcdMMQvFSd5dWA++4P7xv89deACnmr36uGlL69bRCL6BSZsS6c0TU2TKK5gtWCzgAOOwQcurqk9j8whvziZSMLcq5hbuwBEsYjopUBkqw1yYBGpLA97SRElEmx5MCInBY5vgLk94iKqSWmhIGmkJ4Bi9m4L645J68LyY4wsFYBfUg5feP/6gWWm58IEmKQM89hq7KsZNaKtP5TxxrUZZVkNmMJtjbKrGxLNEbHPJxhqy7lAmbC32ZqeF6lTaknRWcYaFpfLUBh/rwaQycCCJmW15Kstv6jRHyJFry2C1ahkkIW0LO75s61+owxK1y3XqweX9m5YLM2DPFeOjn/iiqCKJ+yKXF8t5Yl/kNsqaSCryxPq5xWTFIaP8KSW0RYxqupaUf0RcTNSSdJZGcKYdYA6kdtrtmyBckfKXwqk0pHpUHlwWaffjNRBYFPUDWa8e3Lt/o0R0CdisKDM89cX0pvRHEfM8ca4t0s2Xx4kgo91MPQJ/0c9MQYq0co8MBh7bz1fio0UUHLR4aAIOvOmoYO6kwlEVODSSTliWtOtH6sPkrtctF9ZtJ9GIerBskvhdVS5cFNv9s1BU0AbdUgdK4FG+dRnjFmDTzniRMdZO1QhzMK355vigbdkpz9P6qjUGE5J2qAcXmwJ20cZUiAD0z+pGMx6xkzJkmEf40Hr4qZfVg2XzF9YOyoV5BjzVkUJngKf8lgNYwKECEHrCNDrWZzMlflS3yBhr/InyoUgBc/lKT4pxVrrC6g1YwcceK3BmNxZcAtz3j5EIpqguh9H6wc011YN75cKDLpFDxuwkrPQmUwW4KTbj9mZTwBwLq4aQMUZbHm1rylJ46dzR0dua2n3RYCWZsiHROeywyJGR7mXKlpryyCiouY56sFkBWEnkEB/raeh/Sw4162KeuAxMQpEkzy5alMY5wamMsWKKrtW2WpEWNnReZWONKWjrdsKZarpFjqCslq773PLmEhM448Pc3+FKr1+94vv/rfw4tEcu+lKTBe4kZSdijBrykwv9vbCMPcLQTygBjzVckSLPRVGslqdunwJ4oegtFOYb4SwxNgWLCmD7T9kVjTv5YDgpo0XBmN34Z/rEHp0sgyz7lngsrm4lvMm2Mr1zNOJYJ5cuxuQxwMGJq/TP5emlb8fsQBZviK4t8hFL+zbhtlpwaRSxQRWfeETjuauPsdGxsBVdO7nmP4xvzSoT29pRl7kGqz+k26B3Oy0YNV+SXbbQas1ctC/GarskRdFpKczVAF1ZXnLcpaMuzVe6lZ2g/1ndcvOVgRG3sdUAY1bKD6achijMPdMxV4muKVorSpiDHituH7rSTs7n/4y5DhRXo4FVBN4vO/zbAcxhENzGbHCzU/98Mcx5e7a31kWjw9FCe/zNeYyQjZsWb1uc7U33pN4Mji6hCLhivqfa9Ss6xLg031AgfesA/l99m9fgvnaF9JoE6bYKmkGNK3aPbHB96w3+DnxFm4hs0drLsk7U8kf/N/CvwQNtllna0rjq61sH8L80HAuvwH1tvBy2ChqWSCaYTaGN19sTvlfzFD6n+iKTbvtayfrfe9ueWh6GJFoxLdr7V72a5ZpvHcCPDzma0wTO4EgbLyedxstO81n57LYBOBzyfsOhUKsW1J1BB5vr/tz8RyqOFylQP9Tvst2JALsC5lsH8PyQ40DV4ANzYa4dedNiKNR1s+x2wwbR7q4/4cTxqEk4LWDebfisuo36JXLiWFjOtLrlNWh3K1rRS4xvHcDNlFnNmWBBAl5SWaL3oPOfnvbr5pdjVnEaeBJSYjuLEkyLLsWhKccadmOphZkOPgVdalj2QpSmfOsADhMWE2ZBu4+EEJI4wKTAuCoC4xwQbWXBltpxbjkXJtKxxabo9e7tyhlgb6gNlSbUpMh+l/FaqzVwewGu8BW1Zx7pTpQDJUjb8tsUTW6+GDXbMn3mLbXlXJiGdggxFAoUrtPS3wE4Nk02UZG2OOzlk7fRs7i95QCLo3E0jtrjnM7SR3uS1p4qtS2nJ5OwtQVHgOvArLBFijZUV9QtSl8dAY5d0E0hM0w3HS2DpIeB6m/A1+HfhJcGUq4sOxH+x3f5+VO+Ds9rYNI7zPXOYWPrtf8bYMx6fuOAX5jzNR0PdsuON+X1f7EERxMJJoU6GkTEWBvVolVlb5lh3tKCg6Wx1IbaMDdJ+9sUCc5KC46hKGCk3IVOS4TCqdBNfUs7Kd4iXf2RjnT/LLysJy3XDcHLh/vde3x8DoGvwgsa67vBk91G5Pe/HbOe7xwym0NXbtiuuDkGO2IJDh9oQvJ4cY4vdoqLDuoH9Zl2F/ofsekn8lkuhIlhQcffUtSjytFyp++p6NiE7Rqx/lodgKVoceEp/CP4FfjrquZaTtj2AvH5K/ywpn7M34K/SsoYDAdIN448I1/0/wveW289T1/lX5xBzc8N5IaHr0XMOQdHsIkDuJFifj20pBm5jzwUv9e2FhwRsvhAbalCIuIw3bhJihY3p6nTFFIZgiSYjfTf3aXuOjmeGn4bPoGvwl+CFzTRczBIuHBEeImHc37/lGfwZR0cXzVDOvaKfNHvwe+suZ771K/y/XcBlsoN996JpBhoE2toYxOznNEOS5TJc6Id5GEXLjrWo+LEWGNpPDU4WAwsIRROu+1vM+0oW37z/MBN9kqHnSArwPfgFJ7Cq/Ai3Ie7g7ncmI09v8sjzw9mzOAEXoIHxURueaAce5V80f/DOuuZwHM8vsMb5wBzOFWM7wymTXPAEvm4vcFpZ2ut0VZRjkiP2MlmLd6DIpbGSiHOjdnUHN90hRYmhTnmvhzp1iKDNj+b7t5hi79lWGwQ+HN9RsfFMy0FXbEwhfuczKgCbyxYwBmcFhhvo/7a44v+i3XWcwDP86PzpGQYdWh7csP5dBvZ1jNzdxC8pBGuxqSW5vw40nBpj5JhMwvOzN0RWqERHMr4Lv1kWX84xLR830G3j6yqZ1a8UstTlW+qJPOZ+sZ7xZPKTJLhiNOAFd6tk+jrTH31ncLOxid8+nzRb128HhUcru/y0Wn6iT254YPC6FtVSIMoW2sk727AhvTtrWKZTvgsmckfXYZWeNRXx/3YQ2OUxLDrbHtN11IwrgXT6c8dATDwLniYwxzO4RzuQqTKSC5gAofMZ1QBK3zQ4JWobFbcvJm87FK+6JXrKahLn54m3p+McXzzYtP8VF/QpJuh1OwieElEoI1pRxPS09FBrkq2tWCU59+HdhNtTIqKm8EBrw2RTOEDpG3IKo2Y7mFdLm3ZeVjYwVw11o/oznceMve4CgMfNym/utA/d/ILMR7gpXzRy9eDsgLcgbs8O2Va1L0zzIdwGGemTBuwROHeoMShkUc7P+ISY3KH5ZZeWqO8mFTxQYeXTNuzvvK5FGPdQfuu00DwYFY9dyhctEt+OJDdnucfpmyhzUJzfsJjr29l8S0bXBfwRS9ZT26tmMIdZucch5ZboMz3Nio3nIOsYHCGoDT4kUA9MiXEp9Xsui1S8th/kbWIrMBxDGLodWUQIWcvnXy+9M23xPiSMOiRPqM+YMXkUN3gXFrZJwXGzUaMpJfyRS9ZT0lPe8TpScuRlbMHeUmlaKDoNuy62iWNTWNFYjoxFzuJs8oR+RhRx7O4SVNSXpa0ZJQ0K1LAHDQ+D9IepkMXpcsq5EVCvClBUIzDhDoyKwDw1Lc59GbTeORivugw1IcuaEOaGWdNm+Ps5fQ7/tm0DjMegq3yM3vb5j12qUId5UZD2oxDSEWOZMSqFl/W+5oynWDa/aI04tJRQ2eTXusg86SQVu/nwSYwpW6wLjlqIzwLuxGIvoAvul0PS+ZNz0/akp/pniO/8JDnGyaCkzbhl6YcqmK/69prxPqtpx2+Km9al9sjL+rwMgHw4jE/C8/HQ3m1vBuL1fldbzd8mOueVJ92syqdEY4KJjSCde3mcRw2TA6szxedn+zwhZMps0XrqEsiUjnC1hw0TELC2Ek7uAAdzcheXv1BYLagspxpzSAoZZUsIzIq35MnFQ9DOrlNB30jq3L4pkhccKUAA8/ocvN1Rzx9QyOtERs4CVsJRK/DF71kPYrxYsGsm6RMh4cps5g1DOmM54Ly1ii0Hd3Y/BMk8VWFgBVmhqrkJCPBHAolwZaWzLR9Vb7bcWdX9NyUYE+uB2BKfuaeBUcjDljbYVY4DdtsVWvzRZdWnyUzDpjNl1Du3aloAjVJTNDpcIOVVhrHFF66lLfJL1zJr9PQ2nFJSBaKoDe+sAvLufZVHVzYh7W0h/c6AAZ+7Tvj6q9j68G/cTCS/3n1vLKHZwNi+P+pS0WkZNMBMUl+LDLuiE4omZy71r3UFMwNJV+VJ/GC5ixVUkBStsT4gGKh0Gm4Oy3qvq7Lbmq24nPdDuDR9deR11XzP4vFu3TYzfnIyiSVmgizUYGqkIXNdKTY9pgb9D2Ix5t0+NHkVzCdU03suWkkVZAoCONCn0T35gAeW38de43mf97sMOpSvj4aa1KYUm58USI7Wxxes03bAZdRzk6UtbzMaCQ6IxO0dy7X+XsjoD16hpsBeGz9dfzHj+R/Hp8nCxZRqkEDTaCKCSywjiaoMJ1TITE9eg7Jqnq8HL6gDwiZb0u0V0Rr/rmvqjxKuaLCX7ZWXTvAY+uvm3z8CP7nzVpngqrJpZKwWnCUjIviYVlirlGOzPLI3SMVyp/elvBUjjDkNhrtufFFErQ8pmdSlbK16toBHlt/HV8uHMX/vEGALkV3RJREiSlopxwdMXOZPLZ+ix+kAHpMKIk8UtE1ygtquttwxNhphrIZ1IBzjGF3IIGxGcBj6q8bHJBG8T9vdsoWrTFEuebEZuVxhhClH6P5Zo89OG9fwHNjtNQTpD0TG9PJLEYqvEY6Rlxy+ZZGfL0Aj62/bnQCXp//eeM4KzfQVJbgMQbUjlMFIm6TpcfWlZje7NBSV6IsEVmumWIbjiloUzQX9OzYdo8L1wjw2PrrpimONfmfNyzKklrgnEkSzT5QWYQW40YShyzqsRmMXbvVxKtGuYyMKaU1ugenLDm5Ily4iT14fP11Mx+xJv+zZ3MvnfdFqxU3a1W/FTB4m3Qfsyc1XUcdVhDeUDZXSFHHLQj/Y5jtC7ZqM0CXGwB4bP11i3LhOvzPGygYtiUBiwQV/4wFO0majijGsafHyRLu0yG6q35cL1rOpVxr2s5cM2jJYMCdc10Aj6q/blRpWJ//+dmm5psMl0KA2+AFRx9jMe2WbC4jQxnikd4DU8TwUjRVacgdlhmr3bpddzuJ9zXqr2xnxJfzP29RexdtjDVZqzkqa6PyvcojGrfkXiJ8SEtml/nYskicv0ivlxbqjemwUjMw5evdg8fUX9nOiC/lf94Q2i7MURk9nW1MSj5j8eAyV6y5CN2S6qbnw3vdA1Iwq+XOSCl663udN3IzLnrt+us25cI1+Z83SXQUldqQq0b5XOT17bGpLd6ssN1VMPf8c+jG8L3NeCnMdF+Ra3fRa9dft39/LuZ/3vwHoHrqGmQFafmiQw6eyzMxS05K4bL9uA+SKUQzCnSDkqOGokXyJvbgJ/BHI+qvY69//4rl20NsmK2ou2dTsyIALv/91/8n3P2Aao71WFGi8KKv1fRC5+J67Q/507/E/SOshqN5TsmYIjVt+kcjAx98iz/4SaojbIV1rexE7/C29HcYD/DX4a0rBOF5VTu7omsb11L/AWcVlcVZHSsqGuXLLp9ha8I//w3Mv+T4Ew7nTBsmgapoCrNFObIcN4pf/Ob/mrvHTGqqgAupL8qWjWPS9m/31jAe4DjA+4+uCoQoT/zOzlrNd3qd4SdphFxsUvYwGWbTWtISc3wNOWH+kHBMfc6kpmpwPgHWwqaSUG2ZWWheYOGQGaHB+eQ/kn6b3pOgLV+ODSn94wDvr8Bvb70/LLuiPPEr8OGVWfDmr45PZyccEmsVXZGe1pRNX9SU5+AVQkNTIVPCHF/jGmyDC9j4R9LfWcQvfiETmgMMUCMN1uNCakkweZsowdYobiMSlnKA93u7NzTXlSfe+SVbfnPQXmg9LpYAQxpwEtONyEyaueWM4FPjjyjG3uOaFmBTWDNgBXGEiQpsaWhnAqIijB07Dlsy3fUGeP989xbWkyf+FF2SNEtT1E0f4DYYVlxFlbaSMPIRMk/3iMU5pME2SIWJvjckciebkQuIRRyhUvkHg/iUljG5kzVog5hV7vIlCuBrmlhvgPfNHQM8lCf+FEGsYbMIBC0qC9a0uuy2wLXVbLBaP5kjHokCRxapkQyzI4QEcwgYHRZBp+XEFTqXFuNVzMtjXLJgX4gAid24Hjwc4N3dtVSe+NNiwTrzH4WVUOlDobUqr1FuAgYllc8pmzoVrELRHSIW8ViPxNy4xwjBpyR55I6J220qQTZYR4guvUICJiSpr9gFFle4RcF/OMB7BRiX8sSfhpNSO3lvEZCQfLUVTKT78Ek1LRLhWN+yLyTnp8qWUZ46b6vxdRGXfHVqx3eI75YaLa4iNNiK4NOW7wPW6lhbSOF9/M9qw8e/aoB3d156qTzxp8pXx5BKAsYSTOIIiPkp68GmTq7sZtvyzBQaRLNxIZ+paozHWoLFeExIhRBrWitHCAHrCF7/thhD8JhYz84wg93QRV88wLuLY8zF8sQ36qF1J455bOlgnELfshKVxYOXKVuKx0jaj22sczTQqPqtV/XDgpswmGTWWMSDw3ssyUunLLrVPGjYRsH5ggHeHSWiV8kT33ycFSfMgkoOK8apCye0J6VW6GOYvffgU9RWsukEi2kUV2nl4dOYUzRik9p7bcA4ggdJ53LxKcEe17B1R8eqAd7dOepV8sTXf5lhejoL85hUdhDdknPtKHFhljOT+bdq0hxbm35p2nc8+Ja1Iw+tJykgp0EWuAAZYwMVwac5KzYMslhvgHdHRrxKnvhTYcfKsxTxtTETkjHO7rr3zjoV25lAQHrqpV7bTiy2aXMmUhTBnKS91jhtR3GEoF0oLnWhWNnYgtcc4N0FxlcgT7yz3TgNIKkscx9jtV1ZKpWW+Ub1tc1eOv5ucdgpx+FJy9pgbLE7xDyXb/f+hLHVGeitHOi6A7ybo3sF8sS7w7cgdk0nJaOn3hLj3uyD0Zp5pazFIUXUpuTTU18d1EPkDoX8SkmWTnVIozEdbTcZjoqxhNHf1JrSS/AcvHjZ/SMHhL/7i5z+POsTUh/8BvNfYMTA8n+yU/MlTZxSJDRStqvEuLQKWwDctMTQogUDyQRoTQG5Kc6oQRE1yV1jCA7ri7jdZyK0sYTRjCR0Hnnd+y7nHxNgTULqw+8wj0mQKxpYvhjm9uSUxg+TTy7s2GtLUGcywhXSKZN275GsqlclX90J6bRI1aouxmgL7Q0Nen5ziM80SqMIo8cSOo+8XplT/5DHNWsSUr/6lLN/QQ3rDyzLruEW5enpf7KqZoShEduuSFOV7DLX7Ye+GmXb6/hnNNqKsVXuMDFpb9Y9eH3C6NGEzuOuI3gpMH/I6e+zDiH1fXi15t3vA1czsLws0TGEtmPEJdiiFPwlwKbgLHAFk4P6ZyPdymYYHGE0dutsChQBl2JcBFlrEkY/N5bQeXQ18gjunuMfMfsBlxJSx3niO485fwO4fGD5T/+3fPQqkneWVdwnw/3bMPkW9Wbqg+iC765Zk+xcT98ibKZc2EdgHcLoF8cSOo/Oc8fS+OyEULF4g4sJqXVcmfMfsc7A8v1/yfGXmL9I6Fn5pRwZhsPv0TxFNlAfZCvG+Oohi82UC5f/2IsJo0cTOm9YrDoKhFPEUr/LBYTUNht9zelHXDqwfPCIw4owp3mOcIQcLttWXFe3VZ/j5H3cIc0G6oPbCR+6Y2xF2EC5cGUm6wKC5tGEzhsWqw5hNidUiKX5gFWE1GXh4/Qplw4sVzOmx9QxU78g3EF6wnZlEN4FzJ1QPSLEZz1KfXC7vd8ssGdIbNUYpVx4UapyFUHzJoTOo1McSkeNn1M5MDQfs4qQuhhX5vQZFw8suwWTcyYTgioISk2YdmkhehG4PkE7w51inyAGGaU+uCXADabGzJR1fn3lwkty0asIo8cROm9Vy1g0yDxxtPvHDAmpu+PKnM8Ix1wwsGw91YJqhteaWgjYBmmQiebmSpwKKzE19hx7jkzSWOm66oPbzZ8Yj6kxVSpYjVAuvLzYMCRo3oTQecOOjjgi3NQ4l9K5/hOGhNTdcWVOTrlgYNkEXINbpCkBRyqhp+LdRB3g0OU6rMfW2HPCFFMV9nSp+uB2woepdbLBuJQyaw/ZFysXrlXwHxI0b0LovEkiOpXGA1Ijagf+KUNC6rKNa9bQnLFqYNkEnMc1uJrg2u64ELPBHpkgWbmwKpJoDhMwNbbGzAp7Yg31wS2T5rGtzit59PrKhesWG550CZpHEzpv2NGRaxlNjbMqpmEIzygJqQfjypycs2pg2cS2RY9r8HUqkqdEgKTWtWTKoRvOBPDYBltja2SO0RGjy9UHtxwRjA11ujbKF+ti5cIR9eCnxUg6owidtyoU5tK4NLji5Q3HCtiyF2IqLGYsHViOXTXOYxucDqG0HyttqYAKqYo3KTY1ekyDXRAm2AWh9JmsVh/ccg9WJ2E8YjG201sPq5ULxxX8n3XLXuMInbft2mk80rRGjCGctJ8/GFdmEQ9Ug4FlE1ll1Y7jtiraqm5Fe04VV8lvSVBL8hiPrfFVd8+7QH3Qbu2ipTVi8cvSGivc9cj8yvH11YMHdNSERtuOslM97feYFOPKzGcsI4zW0YGAbTAOaxCnxdfiYUmVWslxiIblCeAYr9VYR1gM7GmoPrilunSxxeT3DN/2eBQ9H11+nk1adn6VK71+5+Jfct4/el10/7KBZfNryUunWSCPxPECk1rdOv1WVSrQmpC+Tl46YD3ikQYcpunSQgzVB2VHFhxHVGKDgMEY5GLlQnP7FMDzw7IacAWnO6sBr12u+XanW2AO0wQ8pknnFhsL7KYIqhkEPmEXFkwaN5KQphbkUmG72wgw7WSm9RiL9QT925hkjiVIIhphFS9HKI6/8QAjlpXqg9W2C0apyaVDwKQwrwLY3j6ADR13ZyUNByQXHQu6RY09Hu6zMqXRaNZGS/KEJs0cJEe9VH1QdvBSJv9h09eiRmy0V2uJcqHcShcdvbSNg5fxkenkVprXM9rDVnX24/y9MVtncvbKY706anNl3ASll9a43UiacVquXGhvq4s2FP62NGKfQLIQYu9q1WmdMfmUrDGt8eDS0cXozH/fjmUH6Jruvm50hBDSaEU/2Ru2LEN/dl006TSc/g7tfJERxGMsgDUEr104pfWH9lQaN+M4KWQjwZbVc2rZVNHsyHal23wZtIs2JJqtIc/WLXXRFCpJkfE9jvWlfFbsNQ9pP5ZBS0zKh4R0aMFj1IjTcTnvi0Zz2rt7NdvQb2mgbju1plsH8MmbnEk7KbK0b+wC2iy3aX3szW8xeZvDwET6hWZYwqTXSSG+wMETKum0Dq/q+x62gt2ua2ppAo309TRk9TPazfV3qL9H8z7uhGqGqxNVg/FKx0HBl9OVUORn8Q8Jx9gFttGQUDr3tzcXX9xGgN0EpzN9mdZ3GATtPhL+CjxFDmkeEU6x56kqZRusLzALXVqkCN7zMEcqwjmywDQ6OhyUe0Xao1Qpyncrg6wKp9XfWDsaZplElvQ/b3sdweeghorwBDlHzgk1JmMc/wiERICVy2VJFdMjFuLQSp3S0W3+sngt2njwNgLssFGVQdJ0tu0KH4ky1LW4yrbkuaA6Iy9oz/qEMMXMMDWyIHhsAyFZc2peV9hc7kiKvfULxCl9iddfRK1f8kk9qvbdOoBtOg7ZkOZ5MsGrSHsokgLXUp9y88smniwWyuFSIRVmjplga3yD8Uij5QS1ZiM4U3Qw5QlSm2bXjFe6jzzBFtpg+/YBbLAWG7OPynNjlCw65fukGNdkJRf7yM1fOxVzbxOJVocFoYIaGwH22mIQkrvu1E2nGuebxIgW9U9TSiukPGU+Lt++c3DJPKhyhEEbXCQLUpae2exiKy6tMPe9mDRBFCEMTWrtwxN8qvuGnt6MoihKWS5NSyBhbH8StXoAz8PLOrRgLtOT/+4vcu+7vDLnqNvztOq7fmd8sMmY9Xzn1zj8Dq8+XVdu2Nv0IIySgEdQo3xVHps3Q5i3fLFsV4aiqzAiBhbgMDEd1uh8qZZ+lwhjkgokkOIv4xNJmyncdfUUzgB4oFMBtiu71Xumpz/P+cfUP+SlwFExwWW62r7b+LSPxqxn/gvMZ5z9C16t15UbNlq+jbGJtco7p8wbYlL4alSyfWdeuu0j7JA3JFNuVAwtst7F7FhWBbPFNKIUORndWtLraFLmMu7KFVDDOzqkeaiN33YAW/r76wR4XDN/yN1z7hejPau06EddkS/6XThfcz1fI/4K736fO48vlxt2PXJYFaeUkFS8U15XE3428xdtn2kc8GQlf1vkIaNRRnOMvLTWrZbElEHeLWi1o0dlKPAh1MVgbbVquPJ5+Cr8LU5/H/+I2QlHIU2ClXM9G8v7Rr7oc/hozfUUgsPnb3D+I+7WF8kNO92GY0SNvuxiE+2Bt8prVJTkzE64sfOstxuwfxUUoyk8VjcTlsqe2qITSFoSj6Epd4KsT6BZOWmtgE3hBfir8IzZDwgV4ZTZvD8VvPHERo8v+vL1DASHTz/i9OlKueHDjK5Rnx/JB1Vb1ioXdBra16dmt7dgik10yA/FwJSVY6XjA3oy4SqM2frqDPPSRMex9qs3XQtoWxMj7/Er8GWYsXgjaVz4OYumP2+9kbxvny/6kvWsEBw+fcb5bInc8APdhpOSs01tEqIkoiZjbAqKMruLbJYddHuHFRIyJcbdEdbl2sVLaySygunutBg96Y2/JjKRCdyHV+AEFtTvIpbKIXOamknYSiB6KV/0JetZITgcjjk5ZdaskBtWO86UF0ap6ozGXJk2WNiRUlCPFir66lzdm/SLSuK7EUdPz8f1z29Skq6F1fXg8+5UVR6bszncP4Tn4KUkkdJ8UFCY1zR1i8RmL/qQL3rlei4THG7OODlnKko4oI01kd3CaM08Ia18kC3GNoVaO9iDh+hWxSyTXFABXoau7Q6q9OxYg/OVEMw6jdbtSrJ9cBcewGmaZmg+bvkUnUUaGr+ZfnMH45Ivevl61hMcXsxYLFTu1hTm2zViCp7u0o5l+2PSUh9bDj6FgYypufBDhqK2+oXkiuHFHR3zfj+9PtA8oR0xnqX8qn+sx3bFODSbbF0X8EUvWQ8jBIcjo5bRmLOljDNtcqNtOe756h3l0VhKa9hDd2l1eqmsnh0MNMT/Cqnx6BInumhLT8luljzQ53RiJeA/0dxe5NK0o2fA1+GLXr6eNQWHNUOJssQaTRlGpLHKL9fD+IrQzTOMZS9fNQD4AnRNVxvTdjC+fJdcDDWQcyB00B0t9BDwTxXgaAfzDZ/DBXzRnfWMFRwuNqocOmX6OKNkY63h5n/fFcB28McVHqnXZVI27K0i4rDLNE9lDKV/rT+udVbD8dFFu2GGZ8mOt0kAXcoX3ZkIWVtw+MNf5NjR2FbivROHmhV1/pj2egv/fMGIOWTIWrV3Av8N9imV9IWml36H6cUjqEWNv9aNc+veb2sH46PRaHSuMBxvtW+twxctq0z+QsHhux8Q7rCY4Ct8lqsx7c6Sy0dl5T89rIeEuZKoVctIk1hNpfavER6yyH1Vvm3MbsUHy4ab4hWr/OZPcsRBphnaV65/ZcdYPNNwsjN/djlf9NqCw9U5ExCPcdhKxUgLSmfROpLp4WSUr8ojdwbncbvCf+a/YzRaEc6QOvXcGO256TXc5Lab9POvB+AWY7PigWYjzhifbovuunzRawsO24ZqQQAqguBtmpmPB7ysXJfyDDaV/aPGillgz1MdQg4u5MYaEtBNNHFjkRlSpd65lp4hd2AVPTfbV7FGpyIOfmNc/XVsPfg7vzaS/3nkvLL593ANLvMuRMGpQIhiF7kUEW9QDpAUbTWYBcbp4WpacHHY1aacqQyjGZS9HI3yCBT9kUZJhVOD+zUDvEH9ddR11fzPcTDQ5TlgB0KwqdXSavk9BC0pKp0WmcuowSw07VXmXC5guzSa4p0UvRw2lbDiYUx0ExJJRzWzi6Gm8cnEkfXXsdcG/M/jAJa0+bmCgdmQ9CYlNlSYZOKixmRsgiFxkrmW4l3KdFKv1DM8tk6WxPYJZhUUzcd8Kdtgrw/gkfXXDT7+avmfVak32qhtkg6NVdUS5wgkru1YzIkSduTW1FDwVWV3JQVJVuieTc0y4iDpFwc7/BvSalvKdQM8sv662cevz/+8sQVnjVAT0W2wLllw1JiMhJRxgDjCjLQsOzSFSgZqx7lAW1JW0e03yAD3asC+GD3NbQhbe+mN5GXH1F83KDOM4n/e5JIuH4NpdQARrFPBVptUNcjj4cVMcFSRTE2NpR1LEYbYMmfWpXgP9KejaPsLUhuvLCsVXznAG9dfx9SR1ud/3hZdCLHb1GMdPqRJgqDmm76mHbvOXDtiO2QPUcKo/TWkQ0i2JFXpBoo7vij1i1Lp3ADAo+qvG3V0rM//vFnnTE4hxd5Ka/Cor5YEdsLVJyKtDgVoHgtW11pWSjolPNMnrlrVj9Fv2Qn60twMwKPqr+N/wvr8z5tZcDsDrv06tkqyzESM85Ycv6XBWA2birlNCXrI6VbD2lx2L0vQO0QVTVVLH4SE67fgsfVXv8n7sz7/85Z7cMtbE6f088wSaR4kCkCm10s6pKbJhfqiUNGLq+0gLWC6eUAZFPnLjwqtKd8EwGvWX59t7iPW4X/eAN1svgRVSY990YZg06BD1ohLMtyFTI4pKTJsS9xREq9EOaPWiO2gpms7397x6nQJkbh+Fz2q/rqRROX6/M8bJrqlVW4l6JEptKeUFuMYUbtCQ7CIttpGc6MY93x1r1vgAnRXvY5cvwWPqb9uWQm+lP95QxdNMeWhOq1x0Db55C7GcUv2ZUuN6n8iKzsvOxibC//Yfs9Na8r2Rlz02vXXDT57FP/zJi66/EJSmsJKa8QxnoqW3VLQ+jZVUtJwJ8PNX1NQCwfNgdhhHD9on7PdRdrdGPF28rJr1F+3LBdeyv+8yYfLoMYet1vX4upNAjVvwOUWnlNXJXlkzk5Il6kqeoiL0C07qno+/CYBXq/+utlnsz7/Mzvy0tmI4zm4ag23PRN3t/CWryoUVJGm+5+K8RJ0V8Hc88/XHUX/HfiAq7t+BH+x6v8t438enWmdJwFA6ZINriLGKv/95f8lT9/FnyA1NMVEvQyaXuu+gz36f/DD73E4pwqpLcvm/o0Vle78n//+L/NPvoefp1pTJye6e4A/D082FERa5/opeH9zpvh13cNm19/4v/LDe5xMWTi8I0Ta0qKlK27AS/v3/r+/x/2GO9K2c7kVMonDpq7//jc5PKCxeNPpFVzaRr01wF8C4Pu76hXuX18H4LduTr79guuFD3n5BHfI+ZRFhY8w29TYhbbLi/bvBdqKE4fUgg1pBKnV3FEaCWOWyA+m3WpORZr/j+9TKJtW8yBTF2/ZEODI9/QavHkVdGFp/Pjn4Q+u5hXapsP5sOH+OXXA1LiKuqJxiMNbhTkbdJTCy4llEt6NnqRT4dhg1V3nbdrm6dYMecA1yTOL4PWTE9L5VzPFlLBCvlG58AhehnN4uHsAYinyJ+AZ/NkVvELbfOBUuOO5syBIEtiqHU1k9XeISX5bsimrkUUhnGDxourN8SgUsCZVtKyGbyGzHXdjOhsAvOAswSRyIBddRdEZWP6GZhNK/yjwew9ehBo+3jEADu7Ay2n8mDc+TS7awUHg0OMzR0LABhqLD4hJEh/BEGyBdGlSJoXYXtr+3HS4ijzVpgi0paWXtdruGTknXBz+11qT1Q2inxaTzQCO46P3lfLpyS4fou2PH/PupwZgCxNhGlj4IvUuWEsTkqMWm6i4xCSMc9N1RDQoCVcuGItJ/MRWefais+3synowi/dESgJjkilnWnBTGvRWmaw8oR15257t7CHmCf8HOn7cwI8+NQBXMBEmAa8PMRemrNCEhLGEhDQKcGZWS319BX9PFBEwGTbRBhLbDcaV3drFcDqk5kCTd2JF1Wp0HraqBx8U0wwBTnbpCadwBA/gTH/CDrcCs93LV8E0YlmmcyQRQnjBa8JESmGUfIjK/7fkaDJpmD2QptFNVJU1bbtIAjjWQizepOKptRjbzR9Kag6xZmMLLjHOtcLT3Tx9o/0EcTT1XN3E45u24AiwEypDJXihKjQxjLprEwcmRKclaDNZCVqr/V8mYWyFADbusiY5hvgFoU2vio49RgJLn5OsReRFN6tabeetiiy0V7KFHT3HyZLx491u95sn4K1QQSPKM9hNT0wMVvAWbzDSVdrKw4zRjZMyJIHkfq1VAVCDl/bUhNKlGq0zGr05+YAceXVPCttVk0oqjVwMPt+BBefx4yPtGVkUsqY3CHDPiCM5ngupUwCdbkpd8kbPrCWHhkmtIKLEetF2499eS1jZlIPGYnlcPXeM2KD9vLS0bW3ktYNqUllpKLn5ZrsxlIzxvDu5eHxzGLctkZLEY4PgSOg2IUVVcUONzUDBEpRaMoXNmUc0tFZrTZquiLyKxrSm3DvIW9Fil+AkhXu5PhEPx9mUNwqypDvZWdKlhIJQY7vn2OsnmBeOWnYZ0m1iwbbw1U60by5om47iHRV6fOgzjMf/DAZrlP40Z7syxpLK0lJ0gqaAK1c2KQKu7tabTXkLFz0sCftuwX++MyNeNn68k5Buq23YQhUh0SNTJa1ioQ0p4nUG2y0XilF1JqODqdImloPS4Bp111DEWT0jJjVv95uX9BBV7eB3bUWcu0acSVM23YZdd8R8UbQUxJ9wdu3oMuhdt929ME+mh6JXJ8di2RxbTi6TbrDquqV4aUKR2iwT6aZbyOwEXN3DUsWr8Hn4EhwNyHuXHh7/pdaUjtR7vnDh/d8c9xD/s5f501eQ1+CuDiCvGhk1AN/4Tf74RfxPwD3toLarR0zNtsnPzmS64KIRk861dMWCU8ArasG9T9H0ZBpsDGnjtAOM2+/LuIb2iIUGXNgl5ZmKD/Tw8TlaAuihaFP5yrw18v4x1898zIdP+DDAX1bM3GAMvPgRP/cJn3zCW013nrhHkrITyvYuwOUkcHuKlRSW5C6rzIdY4ppnF7J8aAJbQepgbJYBjCY9usGXDKQxq7RZfh9eg5d1UHMVATRaD/4BHK93/1iAgYZ/+jqPn8Dn4UExmWrpa3+ZOK6MvM3bjwfzxNWA2dhs8+51XHSPJiaAhGSpWevEs5xHLXcEGFXYiCONySH3fPWq93JIsBiSWvWyc3CAN+EcXoT7rCSANloPPoa31rt/5PUA/gp8Q/jDD3hyrjzlR8VkanfOvB1XPubt17vzxAfdSVbD1pzAnfgyF3ycadOTOTXhpEUoLC1HZyNGW3dtmjeXgr2r56JNmRwdNNWaQVBddd6rh4MhviEB9EFRD/7RGvePvCbwAL4Mx/D6M541hHO4D3e7g6PafdcZVw689z7NGTwo5om7A8sPhccT6qKcl9NJl9aM/9kX+e59Hh1yPqGuCCZxuITcsmNaJ5F7d0q6J3H48TO1/+M57085q2icdu2U+W36Ldllz9Agiv4YGljoEN908EzvDOrBF98/vtJwCC/BF2AG75xxEmjmMIcjxbjoaxqOK3/4hPOZzhMPBpYPG44CM0dTVm1LjLtUWWVz1Bcf8tEx0zs8O2A2YVHRxKYOiy/aOVoAaMu0i7ubu43njjmd4ibMHU1sIDHaQNKrZND/FZYdk54oCXetjq7E7IVl9eAL7t+oHnwXXtLx44czzoRFHBztYVwtH1d+NOMkupZ5MTM+gUmq90X+Bh9zjRlmaQ+m7YMqUL/veemcecAtOJ0yq1JnVlN27di2E0+Klp1tAJ4KRw1eMI7aJjsO3R8kPSI3fUFXnIOfdQe86sIIVtWDL7h//Ok6vj8vwDk08NEcI8zz7OhBy+WwalzZeZ4+0XniRfst9pAJqQHDGLzVQ2pheZnnv1OWhwO43/AgcvAEXEVVpa4db9sGvNK8wjaENHkfFQ4Ci5i7dqnQlPoLQrHXZDvO3BIXZbJOBrOaEbML6sFL798I4FhKihjHMsPjBUZYCMFr6nvaArxqXPn4lCa+cHfSa2cP27g3Z3ziYTRrcbQNGLQmGF3F3cBdzzzX7AILx0IB9rbwn9kx2G1FW3Inic+ZLIsVvKR8Zwfj0l1fkqo8LWY1M3IX14OX3r9RKTIO+d9XzAI8qRPGPn/4NC2n6o4rN8XJ82TOIvuVA8zLKUHRFgBCetlDZlqR1gLKjS39xoE7Bt8UvA6BxuEDjU3tFsEijgA+615tmZkXKqiEENrh41iLDDZNq4pKTWR3LZfnos81LOuNa15cD956vLMsJd1rqYp51gDUQqMYm2XsxnUhD2jg1DM7SeuJxxgrmpfISSXVIJIS5qJJSvJPEQ49DQTVIbYWJ9QWa/E2+c/oPK1drmC7WSfJRNKBO5Yjvcp7Gc3dmmI/Xh1kDTEuiSnWqQf37h+fTMhGnDf6dsS8SQfQWlqqwXXGlc/PEZ/SC5mtzIV0nAshlQdM/LvUtYutrEZ/Y+EAFtq1k28zQhOwLr1AIeANzhF8t9qzTdZf2qRKO6MWE9ohBYwibbOmrFtNmg3mcS+tB28xv2uKd/agYCvOP+GkSc+0lr7RXzyufL7QbkUpjLjEWFLqOIkAGu2B0tNlO9Eau2W1qcOUvVRgKzypKIQZ5KI3q0MLzqTNRYqiZOqmtqloIRlmkBHVpHmRYV6/HixbO6UC47KOFJnoMrVyr7wYz+SlW6GUaghYbY1I6kkxA2W1fSJokUdSh2LQ1GAimRGm0MT+uu57H5l7QgOWxERpO9moLRPgTtquWCfFlGlIjQaRly9odmzMOWY+IBO5tB4sW/0+VWGUh32qYk79EidWKrjWuiLpiVNGFWFRJVktyeXWmbgBBzVl8anPuXyNJlBJOlKLTgAbi/EYHVHxWiDaVR06GnHQNpJcWcK2jJtiCfG2sEHLzuI66sGrMK47nPIInPnu799935aOK2cvmvubrE38ZzZjrELCmXM2hM7UcpXD2oC3+ECVp7xtIuxptJ0jUr3sBmBS47TVxlvJ1Sqb/E0uLdvLj0lLr29ypdd/eMX3f6lrxGlKwKQxEGvw0qHbkbwrF3uHKwVENbIV2wZ13kNEF6zD+x24aLNMfDTCbDPnEikZFyTNttxWBXDaBuM8KtI2rmaMdUY7cXcUPstqTGvBGSrFWIpNMfbdea990bvAOC1YX0qbc6smDS1mPxSJoW4fwEXvjMmhlijDRq6qale6aJEuFGoppYDoBELQzLBuh/mZNx7jkinv0EtnUp50lO9hbNK57lZaMAWuWR5Yo9/kYwcYI0t4gWM47Umnl3YmpeBPqSyNp3K7s2DSAS/39KRuEN2bS4xvowV3dFRMx/VFcp2Yp8w2nTO9hCXtHG1kF1L4KlrJr2wKfyq77R7MKpFKzWlY9UkhYxyHWW6nBWPaudvEAl3CGcNpSXPZ6R9BbBtIl6cHL3gIBi+42CYXqCx1gfGWe7Ap0h3luyXdt1MKy4YUT9xSF01G16YEdWsouW9mgDHd3veyA97H+Ya47ZmEbqMY72oPztCGvK0onL44AvgC49saZKkWRz4veWljE1FHjbRJaWv6ZKKtl875h4CziFCZhG5rx7tefsl0aRT1bMHZjm8dwL/6u7wCRysaQblQoG5yAQN5zpatMNY/+yf8z+GLcH/Qn0iX2W2oEfXP4GvwQHuIL9AYGnaO3zqAX6946nkgqZNnUhx43DIdQtMFeOPrgy/y3Yd85HlJWwjLFkU3kFwq28xPnuPhMWeS+tDLV9Otllq7pQCf3uXJDN9wFDiUTgefHaiYbdfi3b3u8+iY6TnzhgehI1LTe8lcd7s1wJSzKbahCRxKKztTLXstGAiu3a6rPuQs5pk9TWAan5f0BZmGf7Ylxzzk/A7PAs4QPPPAHeFQ2hbFHszlgZuKZsJcUmbDC40sEU403cEjczstOEypa+YxevL4QBC8oRYqWdK6b7sK25tfE+oDZgtOQ2Jg8T41HGcBE6fTWHn4JtHcu9S7uYgU5KSCkl/mcnq+5/YBXOEr6lCUCwOTOM1taOI8mSxx1NsCXBEmLKbMAg5MkwbLmpBaFOPrNSlO2HnLiEqW3tHEwd8AeiQLmn+2gxjC3k6AxREqvKcJbTEzlpLiw4rNZK6oJdidbMMGX9FULKr0AkW+2qDEPBNNm5QAt2Ik2nftNWHetubosHLo2nG4vQA7GkcVCgVCgaDixHqo9UUn1A6OshapaNR/LPRYFV8siT1cCtJE0k/3WtaNSuUZYKPnsVIW0xXWnMUxq5+En4Kvw/MqQmVXnAXj9Z+9zM98zM/Agy7F/qqj2Nh67b8HjFnPP3iBn/tkpdzwEJX/whIcQUXOaikeliCRGUk7tiwF0rItwMEhjkZ309hikFoRAmLTpEXWuHS6y+am/KB/fM50aLEhGnSMwkpxzOov4H0AvgovwJ1iGzDLtJn/9BU+fAINfwUe6FHSLhu83viV/+/HrOePX+STT2B9uWGbrMHHLldRBlhS/CJQmcRxJFqZica01XixAZsYiH1uolZxLrR/SgxVIJjkpQP4PE9sE59LKLr7kltSBogS5tyszzH8Fvw8/AS8rNOg0xUS9fIaHwb+6et8Q/gyvKRjf5OusOzGx8evA/BP4IP11uN/grca5O0lcsPLJ5YjwI4QkJBOHa0WdMZYGxPbh2W2nR9v3WxEWqgp/G3+6VZbRLSAAZ3BhdhAaUL33VUSw9yjEsvbaQ9u4A/gGXwZXoEHOuU1GSj2chf+Mo+f8IcfcAxfIKVmyunRbYQVnoevwgfw3TXXcw++xNuP4fhyueEUNttEduRVaDttddoP0eSxLe2LENk6itYxlrxBNBYrNNKSQmeaLcm9c8UsaB5WyO6675yyQIAWSDpBVoA/gxmcwEvwoDv0m58UE7gHn+fJOa8/Ywan8EKRfjsopF83eCglX/Sfr7OeaRoQfvt1CGvIDccH5BCvw1sWIzRGC/66t0VTcLZQZtm6PlAasbOJ9iwWtUo7biktTSIPxnR24jxP1ZKaqq+2RcXM9OrBAm/AAs7hDJ5bNmGb+KIfwCs8a3jnjBrOFeMjHSCdbKr+2uOLfnOd9eiA8Hvvwwq54VbP2OqwkB48Ytc4YEOiH2vTXqodabfWEOzso4qxdbqD5L6tbtNPECqbhnA708DZH4QOJUXqScmUlks7Ot6FBuZw3n2mEbaUX7kDzxHOOQk8nKWMzAzu6ZZ8sOFw4RK+6PcuXo9tB4SbMz58ApfKDXf3szjNIIbGpD5TKTRxGkEMLjLl+K3wlWXBsCUxIDU+jbOiysESqAy1MGUJpXgwbTWzNOVEziIXZrJ+VIztl1PUBxTSo0dwn2bOmfDRPD3TRTGlfbCJvO9KvuhL1hMHhB9wPuPRLGHcdOWG2xc0U+5bQtAJT0nRTewXL1pgk2+rZAdeWmz3jxAqfNQQdzTlbF8uJ5ecEIWvTkevAHpwz7w78QujlD/Lr491bD8/1vhM2yrUQRrWXNQY4fGilfctMWYjL72UL/qS9eiA8EmN88nbNdour+PBbbAjOjIa4iBhfFg6rxeKdEGcL6p3EWR1Qq2Qkhs2DrnkRnmN9tG2EAqmgPw6hoL7Oza7B+3SCrR9tRftko+Lsf2F/mkTndN2LmzuMcKTuj/mX2+4Va3ki16+nnJY+S7MefpkidxwnV+4wkXH8TKnX0tsYzYp29DOOoSW1nf7nTh2akYiWmcJOuTidSaqESrTYpwjJJNVGQr+rLI7WsqerHW6Kp/oM2pKuV7T1QY9gjqlZp41/WfKpl56FV/0kvXQFRyeQ83xaTu5E8p5dNP3dUF34ihyI3GSpeCsywSh22ZJdWto9winhqifb7VRvgktxp13vyjrS0EjvrRfZ62uyqddSWaWYlwTPAtJZ2oZ3j/Sgi/mi+6vpzesfAcWNA0n8xVyw90GVFGuZjTXEQy+6GfLGLMLL523f5E0OmxVjDoOuRiH91RKU+vtoCtH7TgmvBLvtFXWLW15H9GTdVw8ow4IlRLeHECN9ym1e9K0I+Cbnhgv4Yu+aD2HaQJ80XDqOzSGAV4+4yCqBxrsJAX6ZTIoX36QnvzhhzzMfFW2dZVLOJfo0zbce5OvwXMFaZ81mOnlTVXpDZsQNuoYWveketKb5+6JOOsgX+NTm7H49fUTlx+WLuWL7qxnOFh4BxpmJx0p2gDzA/BUARuS6phR+pUsY7MMboAHx5xNsSVfVZcYSwqCKrqon7zM+8ecCkeS4nm3rINuaWvVNnMRI1IRpxTqx8PZUZ0Br/UEduo3B3hNvmgZfs9gQPj8vIOxd2kndir3awvJ6BLvoUuOfFWNYB0LR1OQJoUySKb9IlOBx74q1+ADC2G6rOdmFdJcD8BkfualA+BdjOOzP9uUhGUEX/TwhZsUduwRr8wNuXKurCixLBgpQI0mDbJr9dIqUuV+92ngkJZ7xduCk2yZKbfWrH1VBiTg9VdzsgRjW3CVXCvAwDd+c1z9dWw9+B+8MJL/eY15ZQ/HqvTwVdsZn5WQsgRRnMaWaecu3jFvMBEmgg+FJFZsnSl0zjB9OqPYaBD7qmoVyImFvzi41usesV0julaAR9dfR15Xzv9sEruRDyk1nb+QaLU67T885GTls6YgcY+UiMa25M/pwGrbCfzkvR3e0jjtuaFtnwuagHTSb5y7boBH119HXhvwP487jJLsLJ4XnUkHX5sLbS61dpiAXRoZSCrFJ+EjpeU3puVfitngYNo6PJrAigKktmwjyQdZpfq30mmtulaAx9Zfx15Xzv+cyeuiBFUs9zq8Kq+XB9a4PVvph3GV4E3y8HENJrN55H1X2p8VyqSKwVusJDKzXOZzplWdzBUFK9e+B4+uv468xvI/b5xtSAkBHQaPvtqWzllVvEOxPbuiE6+j2pvjcKsbvI7txnRErgfH7LdXqjq0IokKzga14GzQ23SSbCQvO6r+Or7SMIr/efOkkqSdMnj9mBx2DRsiY29Uj6+qK9ZrssCKaptR6HKURdwUYeUWA2kPzVKQO8ku2nU3Anhs/XWkBx3F/7wJtCTTTIKftthue1ty9xvNYLY/zo5KSbIuKbXpbEdSyeRyYdAIwKY2neyoc3+k1XUaufYga3T9daMUx/r8z1s10ITknIO0kuoMt+TB8jK0lpayqqjsJ2qtXAYwBU932zinimgmd6mTRDnQfr88q36NAI+tv24E8Pr8zxtasBqx0+xHH9HhlrwsxxNUfKOHQaZBITNf0uccj8GXiVmXAuPEAKSdN/4GLHhs/XWj92dN/uetNuBMnVR+XWDc25JLjo5Mg5IZIq226tmCsip2zZliL213YrTlL2hcFjpCduyim3M7/eB16q/blQsv5X/esDRbtJeabLIosWy3ycavwLhtxdWzbMmHiBTiVjJo6lCLjXZsi7p9PEPnsq6X6wd4bP11i0rD5fzPm/0A6brrIsllenZs0lCJlU4abakR59enZKrKe3BZihbTxlyZ2zl1+g0wvgmA166/bhwDrcn/7Ddz0eWZuJvfSESug6NzZsox3Z04FIxz0mUjMwVOOVTq1CQ0AhdbBGVdjG/CgsfUX7esJl3K/7ytWHRv683praW/8iDOCqWLLhpljDY1ZpzK75QiaZoOTpLKl60auHS/97oBXrv+umU9+FL+5+NtLFgjqVLCdbmj7pY5zPCPLOHNCwXGOcLquOhi8CmCWvbcuO73XmMUPab+ug3A6/A/78Bwe0bcS2+tgHn4J5pyS2WbOck0F51Vq3LcjhLvZ67p1ABbaL2H67bg78BfjKi/jr3+T/ABV3ilLmNXTI2SpvxWBtt6/Z//D0z/FXaGbSBgylzlsEGp+5//xrd4/ae4d8DUUjlslfIYS3t06HZpvfQtvv0N7AHWqtjP2pW08QD/FLy//da38vo8PNlKHf5y37Dxdfe/oj4kVIgFq3koLReSR76W/bx//n9k8jonZxzWTANVwEniDsg87sOSd/z7//PvMp3jQiptGVWFX2caezzAXwfgtzYUvbr0iozs32c3Uge7varH+CNE6cvEYmzbPZ9hMaYDdjK4V2iecf6EcEbdUDVUARda2KzO/JtCuDbNQB/iTeL0EG1JSO1jbXS+nLxtPMDPw1fh5+EPrgSEKE/8Gry5A73ui87AmxwdatyMEBCPNOCSKUeRZ2P6Myb5MRvgCHmA9ywsMifU+AYXcB6Xa5GibUC5TSyerxyh0j6QgLVpdyhfArRTTLqQjwe4HOD9s92D4Ap54odXAPBWLAwB02igG5Kkc+piN4lvODIFGAZgT+EO4Si1s7fjSR7vcQETUkRm9O+MXyo9OYhfe4xt9STQ2pcZRLayCV90b4D3jR0DYAfyxJ+eywg2IL7NTMXna7S/RpQ63JhWEM8U41ZyQGjwsVS0QBrEKLu8xwZsbi4wLcCT+OGidPIOCe1PiSc9Qt+go+vYqB7cG+B9d8cAD+WJPz0Am2gxXgU9IneOqDpAAXOsOltVuMzpdakJXrdPCzXiNVUpCeOos5cxnpQT39G+XVLhs1osQVvJKPZyNq8HDwd4d7pNDuWJPxVX7MSzqUDU6gfadKiNlUFTzLeFHHDlzO4kpa7aiKhBPGKwOqxsBAmYkOIpipyXcQSPlRTf+Tii0U3EJGaZsDER2qoB3h2hu0qe+NNwUooYU8y5mILbJe6OuX+2FTKy7bieTDAemaQyQ0CPthljSWO+xmFDIYiESjM5xKd6Ik5lvLq5GrQ3aCMLvmCA9wowLuWJb9xF59hVVP6O0CrBi3ZjZSNOvRy+I6klNVRJYRBaEzdN+imiUXQ8iVF8fsp+W4JXw7WISW7fDh7lptWkCwZ4d7QTXyBPfJMYK7SijjFppGnlIVJBJBYj7eUwtiP1IBXGI1XCsjNpbjENVpSAJ2hq2LTywEly3hUYazt31J8w2+aiLx3g3fohXixPfOMYm6zCGs9LVo9MoW3MCJE7R5u/WsOIjrqBoHUO0bJE9vxBpbhsd3+Nb4/vtPCZ4oZYCitNeYuC/8UDvDvy0qvkiW/cgqNqRyzqSZa/s0mqNGjtKOoTm14zZpUauiQgVfqtQiZjq7Q27JNaSK5ExRcrGCXO1FJYh6jR6CFqK7bZdQZ4t8g0rSlPfP1RdBtqaa9diqtzJkQ9duSryi2brQXbxDwbRUpFMBHjRj8+Nt7GDKgvph9okW7LX47gu0SpGnnFQ1S1lYldOsC7hYteR574ZuKs7Ei1lBsfdz7IZoxzzCVmmVqaSySzQbBVAWDek+N4jh9E/4VqZrJjPwiv9BC1XcvOWgO8275CVyBPvAtTVlDJfZkaZGU7NpqBogAj/xEHkeAuJihWYCxGN6e8+9JtSegFXF1TrhhLGP1fak3pebgPz192/8gB4d/6WT7+GdYnpH7hH/DJzzFiYPn/vjW0SgNpTNuPIZoAEZv8tlGw4+RLxy+ZjnKa5NdFoC7UaW0aduoYse6+bXg1DLg6UfRYwmhGEjqPvF75U558SANrElK/+MdpXvmqBpaXOa/MTZaa1DOcSiLaw9j0NNNst3c+63c7EKTpkvKHzu6bPbP0RkuHAVcbRY8ijP46MIbQeeT1mhA+5PV/inyDdQipf8LTvMXbwvoDy7IruDNVZKTfV4CTSRUYdybUCnGU7KUTDxLgCknqUm5aAW6/1p6eMsOYsphLzsHrE0Y/P5bQedx1F/4yPHnMB3/IOoTU9+BL8PhtjuFKBpZXnYNJxTuv+2XqolKR2UQgHhS5novuxVySJhBNRF3SoKK1XZbbXjVwWNyOjlqWJjrWJIy+P5bQedyldNScP+HZ61xKSK3jyrz+NiHG1hcOLL/+P+PDF2gOkekKGiNWKgJ+8Z/x8Iv4DdQHzcpZyF4v19I27w9/yPGDFQvmEpKtqv/TLiWMfn4sofMm9eAH8Ao0zzh7h4sJqYtxZd5/D7hkYPneDzl5idlzNHcIB0jVlQ+8ULzw/nc5/ojzl2juE0apD7LRnJxe04dMz2iOCFNtGFpTuXA5AhcTRo8mdN4kz30nVjEC4YTZQy4gpC7GlTlrePKhGsKKgeXpCYeO0MAd/GH7yKQUlXPLOasOH3FnSphjHuDvEu4gB8g66oNbtr6eMbFIA4fIBJkgayoXriw2XEDQPJrQeROAlY6aeYOcMf+IVYTU3XFlZufMHinGywaW3YLpObVBAsbjF4QJMsVUSayjk4voPsHJOQfPWDhCgDnmDl6XIRerD24HsGtw86RMHOLvVSHrKBdeVE26gKB5NKHzaIwLOmrqBWJYZDLhASG16c0Tn+CdRhWDgWXnqRZUTnPIHuMJTfLVpkoYy5CzylHVTGZMTwkGAo2HBlkQplrJX6U+uF1wZz2uwS1SQ12IqWaPuO4baZaEFBdukksJmkcTOm+YJSvoqPFzxFA/YUhIvWxcmSdPWTWwbAKVp6rxTtPFUZfKIwpzm4IoMfaYQLWgmlG5FME2gdBgm+J7J+rtS/XBbaVLsR7bpPQnpMFlo2doWaVceHk9+MkyguZNCJ1He+kuHTWyQAzNM5YSUg/GlTk9ZunAsg1qELVOhUSAK0LABIJHLKbqaEbHZLL1VA3VgqoiOKXYiS+HRyaEKgsfIqX64HYWbLRXy/qWoylIV9gudL1OWBNgBgTNmxA6b4txDT4gi3Ri7xFSLxtXpmmYnzAcWDZgY8d503LFogz5sbonDgkKcxGsWsE1OI+rcQtlgBBCSOKD1mtqYpIU8cTvBmAT0yZe+zUzeY92fYjTtGipXLhuR0ePoHk0ofNWBX+lo8Z7pAZDk8mEw5L7dVyZZoE/pTewbI6SNbiAL5xeygW4xPRuLCGbhcO4RIeTMFYHEJkYyEO9HmJfXMDEj/LaH781wHHZEtqSQ/69UnGpzH7LKIAZEDSPJnTesJTUa+rwTepI9dLJEawYV+ZkRn9g+QirD8vF8Mq0jFQ29js6kCS3E1+jZIhgPNanHdHFqFvPJLHqFwQqbIA4jhDxcNsOCCQLDomaL/dr5lyJaJU6FxPFjO3JOh3kVMcROo8u+C+jo05GjMF3P3/FuDLn5x2M04xXULPwaS6hBYki+MrMdZJSgPHlcB7nCR5bJ9Kr5ACUn9jk5kivdd8tk95SOGrtqu9lr2IhK65ZtEl7ZKrp7DrqwZfRUSN1el7+7NJxZbywOC8neNKTch5vsTEMNsoCCqHBCqIPRjIPkm0BjvFODGtto99rCl+d3wmHkW0FPdpZtC7MMcVtGFQjJLX5bdQ2+x9ypdc313uj8xlsrfuLgWXz1cRhZvJYX0iNVBRcVcmCXZs6aEf3RQF2WI/TcCbKmGU3IOoDJGDdDub0+hYckt6PlGu2BcxmhbTdj/klhccLGJMcqRjMJP1jW2ETqLSWJ/29MAoORluJ+6LPffBZbi5gqi5h6catQpmOT7/OFf5UorRpLzCqcMltBLhwd1are3kztrSzXO0LUbXRQcdLh/RdSZ+swRm819REDrtqzC4es6Gw4JCKlSnjYVpo0xeq33PrADbFLL3RuCmObVmPN+24kfa+AojDuM4umKe2QwCf6EN906HwjujaitDs5o0s1y+k3lgbT2W2i7FJdnwbLXhJUBq/9liTctSmFC/0OqUinb0QddTWamtjbHRFuWJJ6NpqZ8vO3fZJ37Db+2GkaPYLGHs7XTTdiFQJ68SkVJFVmY6McR5UycflNCsccHFaV9FNbR4NttLxw4pQ7wJd066Z0ohVbzihaxHVExd/ay04oxUKWt+AsdiQ9OUyZ2krzN19IZIwafSTFgIBnMV73ADj7V/K8u1MaY2sJp2HWm0f41tqwajEvdHWOJs510MaAqN4aoSiPCXtN2KSi46dUxHdaMquar82O1x5jqhDGvqmoE9LfxcY3zqA7/x3HA67r9ZG4O6Cuxu12/+TP+eLP+I+HErqDDCDVmBDO4larujNe7x8om2rMug0MX0rL1+IWwdwfR+p1TNTyNmVJ85ljWzbWuGv8/C7HD/izjkHNZNYlhZcUOKVzKFUxsxxN/kax+8zPWPSFKw80rJr9Tizyj3o1gEsdwgWGoxPezDdZ1TSENE1dLdNvuKL+I84nxKesZgxXVA1VA1OcL49dFlpFV5yJMhzyCmNQ+a4BqusPJ2bB+xo8V9u3x48VVIEPS/mc3DvAbXyoYr6VgDfh5do5hhHOCXMqBZUPhWYbWZECwVJljLgMUWOCB4MUuMaxGNUQDVI50TQ+S3kFgIcu2qKkNSHVoM0SHsgoZxP2d5HH8B9woOk4x5bPkKtAHucZsdykjxuIpbUrSILgrT8G7G5oCW+K0990o7E3T6AdW4TilH5kDjds+H64kS0mz24grtwlzDHBJqI8YJQExotPvoC4JBq0lEjjQkyBZ8oH2LnRsQ4Hu1QsgDTJbO8fQDnllitkxuVskoiKbRF9VwzMDvxHAdwB7mD9yCplhHFEyUWHx3WtwCbSMMTCUCcEmSGlg4gTXkHpZXWQ7kpznK3EmCHiXInqndkQjunG5kxTKEeGye7jWz9cyMR2mGiFQ15ENRBTbCp+Gh86vAyASdgmJq2MC6hoADQ3GosP0QHbnMHjyBQvQqfhy/BUbeHd5WY/G/9LK/8Ka8Jd7UFeNWEZvzPb458Dn8DGLOe3/wGL/4xP+HXlRt+M1PE2iLhR8t+lfgxsuh7AfO2AOf+owWhSZRYQbd622hbpKWKuU+XuvNzP0OseRDa+mObgDHJUSc/pKx31QdKffQ5OIJpt8GWjlgTwMc/w5MPCR/yl1XC2a2Yut54SvOtMev55Of45BOat9aWG27p2ZVORRvnEk1hqWMVUmqa7S2YtvlIpspuF1pt0syuZS2NV14mUidCSfzQzg+KqvIYCMljIx2YK2AO34fX4GWdu5xcIAb8MzTw+j/lyWM+Dw/gjs4GD6ehNgA48kX/AI7XXM/XAN4WHr+9ntywqoCakCqmKP0rmQrJJEErG2Upg1JObr01lKQy4jskWalKYfJ/EDLMpjNSHFEUAde2fltaDgmrNaWQ9+AAb8I5vKjz3L1n1LriB/BXkG/wwR9y/oRX4LlioHA4LzP2inzRx/DWmutRweFjeP3tNeSGlaE1Fde0OS11yOpmbIp2u/jF1n2RRZviJM0yBT3IZl2HWImKjQOxIyeU325b/qWyU9Moj1o07tS0G7qJDoGHg5m8yeCxMoEH8GU45tnrNM84D2l297DQ9t1YP7jki/7RmutRweEA77/HWXOh3HCxkRgldDQkAjNTMl2Iloc1qN5JfJeeTlyTRzxURTdn1Ixv2uKjs12AbdEWlBtmVdk2k7FFwj07PCZ9XAwW3dG+8xKzNFr4EnwBZpy9Qzhh3jDXebBpYcpuo4fQ44u+fD1dweEnHzI7v0xuuOALRUV8rXpFyfSTQYkhd7IHm07jpyhlkCmI0ALYqPTpUxXS+z4jgDj1Pflvmz5ecuItpIBxyTHpSTGWd9g1ApfD/bvwUhL4nT1EzqgX7cxfCcNmb3mPL/qi9SwTHJ49oj5ZLjccbTG3pRmlYi6JCG0mQrAt1+i2UXTZ2dv9IlQpN5naMYtviaXlTrFpoMsl3bOAFEa8sqPj2WCMrx3Yjx99qFwO59Aw/wgx+HlqNz8oZvA3exRDvuhL1jMQHPaOJ0+XyA3fp1OfM3qObEVdhxjvynxNMXQV4+GJyvOEFqeQBaIbbO7i63rpxCltdZShPFxkjM2FPVkn3TG+Rp9pO3l2RzFegGfxGDHIAh8SteR0C4HopXzRF61nheDw6TFN05Ebvq8M3VKKpGjjO6r7nhudTEGMtYM92HTDaR1FDMXJ1eThsbKfywyoWwrzRSXkc51flG3vIid62h29bIcFbTGhfV+faaB+ohj7dPN0C2e2lC96+XouFByen9AsunLDJZ9z7NExiUc0OuoYW6UZkIyx2YUR2z6/TiRjyKMx5GbbjLHvHuf7YmtKghf34LJfx63Yg8vrvN2zC7lY0x0tvKezo4HmGYDU+Gab6dFL+KI761lDcNifcjLrrr9LWZJctG1FfU1uwhoQE22ObjdfkSzY63CbU5hzs21WeTddH2BaL11Gi7lVdlxP1nkxqhnKhVY6knS3EPgVGg1JpN5cP/hivujOelhXcPj8HC/LyI6MkteVjlolBdMmF3a3DbsuAYhL44dxzthWSN065xxUd55Lmf0wRbOYOqH09/o9WbO2VtFdaMb4qBgtFJoT1SqoN8wPXMoXLb3p1PUEhxfnnLzGzBI0Ku7FxrKsNJj/8bn/H8fPIVOd3rfrklUB/DOeO+nkghgSPzrlPxluCMtOnDL4Yml6dK1r3vsgMxgtPOrMFUZbEUbTdIzii5beq72G4PD0DKnwjmBULUVFmy8t+k7fZ3pKc0Q4UC6jpVRqS9Umv8bxw35flZVOU1X7qkjnhZlsMbk24qQ6Hz7QcuL6sDC0iHHki96Uh2UdvmgZnjIvExy2TeJdMDZNSbdZyAHe/Yd1xsQhHiKzjh7GxQ4yqMPaywPkjMamvqrYpmO7Knad+ZQC5msCuAPWUoxrxVhrGv7a+KLXFhyONdTMrZ7ke23qiO40ZJUyzgYyX5XyL0mV7NiUzEs9mjtbMN0dERqwyAJpigad0B3/zRV7s4PIfXSu6YV/MK7+OrYe/JvfGMn/PHJe2fyUdtnFrKRNpXV0Y2559aWPt/G4BlvjTMtXlVIWCnNyA3YQBDmYIodFz41PvXPSa6rq9lWZawZ4dP115HXV/M/tnFkkrBOdzg6aP4pID+MZnTJ1SuuB6iZlyiox4HT2y3YBtkUKWooacBQUDTpjwaDt5poBHl1/HXltwP887lKKXxNUEyPqpGTyA699UqY/lt9yGdlUKra0fFWS+36iylVWrAyd7Uw0CZM0z7xKTOduznLIjG2Hx8cDPLb+OvK6Bv7n1DYci4CxUuRxrjBc0bb4vD3rN5Zz36ntLb83eVJIB8LiIzCmn6SMPjlX+yNlTjvIGjs+QzHPf60Aj62/jrzG8j9vYMFtm1VoRWCJdmw7z9N0t+c8cxZpPeK4aTRicS25QhrVtUp7U578chk4q04Wx4YoQSjFryUlpcQ1AbxZ/XVMknIU//OGl7Q6z9Zpxi0+3yFhSkjUDpnCIUhLWVX23KQ+L9vKvFKI0ZWFQgkDLvBoylrHNVmaw10zwCPrr5tlodfnf94EWnQ0lFRWy8pW9LbkLsyUVDc2NSTHGDtnD1uMtchjbCeb1mpxFP0YbcClhzdLu6lfO8Bj6q+bdT2sz/+8SZCV7VIxtt0DUn9L7r4cLYWDSXnseEpOGFuty0qbOVlS7NNzs5FOGJUqQpl2Q64/yBpZf90sxbE+//PGdZ02HSipCbmD6NItmQ4Lk5XUrGpDMkhbMm2ZVheNYV+VbUWTcv99+2NyX1VoafSuC+AN6q9bFIMv5X/eagNWXZxEa9JjlMwNWb00akGUkSoepp1/yRuuqHGbUn3UdBSTxBU6SEVklzWRUkPndVvw2PrrpjvxOvzPmwHc0hpmq82npi7GRro8dXp0KXnUQmhZbRL7NEVp1uuZmO45vuzKsHrktS3GLWXODVjw+vXXLYx4Hf7njRPd0i3aoAGX6W29GnaV5YdyDj9TFkakje7GHYzDoObfddHtOSpoi2SmzJHrB3hM/XUDDEbxP2/oosszcRlehWXUvzHv4TpBVktHqwenFo8uLVmy4DKLa5d3RtLrmrM3aMFr1183E4sewf+85VWeg1c5ag276NZrM9IJVNcmLEvDNaV62aq+14IAOGFsBt973Ra8Xv11YzXwNfmft7Jg2oS+XOyoC8/cwzi66Dhmgk38kUmP1CUiYWOX1bpD2zWXt2FCp7uq8703APAa9dfNdscR/M/bZLIyouVxqJfeWvG9Je+JVckHQ9+CI9NWxz+blX/KYYvO5n2tAP/vrlZ7+8/h9y+9qeB/Hnt967e5mevX10rALDWK//FaAT5MXdBXdP0C/BAes792c40H+AiAp1e1oH8HgH94g/Lttx1gp63op1eyoM/Bvw5/G/7xFbqJPcCXnmBiwDPb/YKO4FX4OjyCb289db2/Noqicw4i7N6TVtoz8tNwDH+8x/i6Ae7lmaQVENzJFb3Di/BFeAwz+Is9SjeQySpPqbLFlNmyz47z5a/AF+AYFvDmHqibSXTEzoT4Gc3OALaqAP4KPFUJ6n+1x+rGAM6Zd78bgJ0a8QN4GU614vxwD9e1Amy6CcskNrczLx1JIp6HE5UZD/DBHrFr2oNlgG4Odv226BodoryjGJ9q2T/AR3vQrsOCS0ctXZi3ruLlhpFDJYl4HmYtjQCP9rhdn4suySLKDt6wLcC52h8xPlcjju1fn+yhuw4LZsAGUuo2b4Fx2UwQu77uqRHXGtg92aN3tQCbFexc0uk93vhTXbct6y7MulLycoUljx8ngDMBg1tvJjAazpEmOtxlzclvj1vQf1Tx7QlPDpGpqgtdSKz/d9/hdy1vTfFHSmC9dGDZbLiezz7Ac801HirGZsWjydfZyPvHXL/Y8Mjzg8BxTZiuwKz4Eb8sBE9zznszmjvFwHKPIWUnwhqfVRcd4Ck0K6ate48m1oOfrX3/yOtvAsJ8zsPAM89sjnddmuLuDPjX9Bu/L7x7xpMzFk6nWtyQfPg278Gn4Aekz2ZgOmU9eJ37R14vwE/BL8G3aibCiWMWWDQ0ZtkPMnlcGeAu/Ag+8ZyecU5BPuy2ILD+sQqyZhAKmn7XZd+jIMTN9eBL7x95xVLSX4On8EcNlXDqmBlqS13jG4LpmGbkF/0CnOi3H8ETOIXzmnmtb0a16Tzxj1sUvQCBiXZGDtmB3KAefPH94xcUa/6vwRn80GOFyjEXFpba4A1e8KQfFF+259tx5XS4egYn8fQsLGrqGrHbztr+uByTahWuL1NUGbDpsnrwBfePPwHHIf9X4RnM4Z2ABWdxUBlqQ2PwhuDxoS0vvqB1JzS0P4h2nA/QgTrsJFn+Y3AOjs9JFC07CGWX1oNX3T/yHOzgDjwPn1PM3g9Jk9lZrMEpxnlPmBbjyo2+KFXRU52TJM/2ALcY57RUzjObbjqxVw++4P6RAOf58pcVsw9Daje3htriYrpDOonre3CudSe6bfkTEgHBHuDiyu5MCsc7BHhYDx7ePxLjqigXZsw+ijMHFhuwBmtoTPtOxOrTvYJDnC75dnUbhfwu/ZW9AgYd+peL68HD+0emKquiXHhWjJg/UrkJYzuiaL3E9aI/ytrCvAd4GcYZMCkSQxfUg3v3j8c4e90j5ZTPdvmJJGHnOCI2nHS8081X013pHuBlV1gB2MX1YNmWLHqqGN/TWmG0y6clJWthxNUl48q38Bi8vtMKyzzpFdSDhxZ5WBA5ZLt8Jv3895DduBlgbPYAj8C4B8hO68FDkoh5lydC4FiWvBOVqjYdqjiLv92t8yPDjrDaiHdUD15qkSURSGmXJwOMSxWAXYwr3zaAufJ66l+94vv3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/wHuD9tQd4f+0B3l97gPfXHuD9tQd4f+0B3l97gG8LwP8G/AL8O/A5OCq0Ys2KIdv/qOIXG/4mvFAMF16gZD+2Xvu/B8as5+8bfllWyg0zaNO5bfXj6vfhhwD86/Aq3NfRS9t9WPnhfnvCIw/CT8GLcFTMnpntdF/z9V+PWc/vWoIH+FL3Znv57PitcdGP4R/C34avw5fgRVUInCwbsn1yyA8C8zm/BH8NXoXnVE6wVPjdeCI38kX/3+Ct9dbz1pTmHFRu+Hm4O9Ch3clr99negxfwj+ER/DR8EV6B5+DuQOnTgUw5rnkY+FbNU3gNXh0o/JYTuWOvyBf9FvzX663HH/HejO8LwAl8Hl5YLTd8q7sqA3wbjuExfAFegQdwfyDoSkWY8swzEf6o4Qyewefg+cHNbqMQruSL/u/WWc+E5g7vnnEXgDmcDeSGb/F4cBcCgT+GGRzDU3hZYburAt9TEtHgbM6JoxJ+6NMzzTcf6c2bycv2+KK/f+l6LBzw5IwfqZJhA3M472pWT/ajKxnjv4AFnMEpnBTPND6s2J7qHbPAqcMK74T2mZ4VGB9uJA465It+/eL1WKhYOD7xHOkr1ajK7d0C4+ke4Hy9qXZwpgLr+Znm/uNFw8xQOSy8H9IzjUrd9+BIfenYaylf9FsXr8fBAadnPIEDna8IBcwlxnuA0/Wv6GAWPd7dDIKjMdSWueAsBj4M7TOd06qBbwDwKr7oleuxMOEcTuEZTHWvDYUO7aHqAe0Bbq+HEFRzOz7WVoTDQkVds7A4sIIxfCQdCefFRoIOF/NFL1mPab/nvOakSL/Q1aFtNpUb/nFOVX6gzyg/1nISyDfUhsokIzaBR9Kxm80s5mK+6P56il1jXic7nhQxsxSm3OwBHl4fFdLqi64nDQZvqE2at7cWAp/IVvrN6/BFL1mPhYrGMBfOi4PyjuSGf6wBBh7p/FZTghCNWGgMzlBbrNJoPJX2mW5mwZfyRffXo7OFi5pZcS4qZUrlViptrXtw+GQoyhDPS+ANjcGBNRiLCQDPZPMHuiZfdFpPSTcQwwKYdRNqpkjm7AFeeT0pJzALgo7g8YYGrMHS0iocy+YTm2vyRUvvpXCIpQ5pe666TJrcygnScUf/p0NDs/iAI/nqDHC8TmQT8x3NF91l76oDdQGwu61Z6E0ABv7uO1dbf/37Zlv+Zw/Pbh8f1s4Avur6657/+YYBvur6657/+YYBvur6657/+YYBvur6657/+aYBvuL6657/+VMA8FXWX/f8zzcN8BXXX/f8zzcNMFdbf93zP38KLPiK6697/uebtuArrr/u+Z9vGmCusP6653/+1FjwVdZf9/zPN7oHX339dc//fNMu+irrr3v+50+Bi+Zq6697/uebA/jz8Pudf9ht/fWv517J/XUzAP8C/BAeX9WCDrUpZ3/dEMBxgPcfbtTVvsYV5Yn32u03B3Ac4P3b8I+vxNBKeeL9dRMAlwO83959qGO78sT769oB7g3w/vGVYFzKE++v6wV4OMD7F7tckFkmT7y/rhHgpQO8b+4Y46XyxPvrugBeNcB7BRiX8sT767oAvmCA9woAHsoT76+rBJjLBnh3txOvkifeX1dswZcO8G6N7sXyxPvr6i340gHe3TnqVfLE++uKAb50gHcXLnrX8sR7gNdPRqwzwLu7Y/FO5Yn3AK9jXCMGeHdgxDuVJ75VAI8ljP7PAb3/RfjcZfePHBB+79dpfpH1CanN30d+mT1h9GqAxxJGM5LQeeQ1+Tb+EQJrElLb38VHQ94TRq900aMIo8cSOo+8Dp8QfsB8zpqE1NO3OI9Zrj1h9EV78PqE0WMJnUdeU6E+Jjyk/hbrEFIfeWbvId8H9oTRFwdZaxJGvziW0Hn0gqYB/wyZ0PwRlxJST+BOw9m77Amj14ii1yGM/txYQudN0qDzGe4EqfA/5GJCagsHcPaEPWH0esekSwmjRxM6b5JEcZ4ww50ilvAOFxBSx4yLW+A/YU8YvfY5+ALC6NGEzhtmyZoFZoarwBLeZxUhtY4rc3bKnjB6TKJjFUHzJoTOozF2YBpsjcyxDgzhQ1YRUse8+J4wenwmaylB82hC5w0zoRXUNXaRBmSMQUqiWSWkLsaVqc/ZE0aPTFUuJWgeTei8SfLZQeMxNaZSIzbII4aE1Nmr13P2hNHjc9E9guYNCZ032YlNwESMLcZiLQHkE4aE1BFg0yAR4z1h9AiAGRA0jyZ03tyIxWMajMPWBIsxYJCnlITU5ShiHYdZ94TR4wCmSxg9jtB5KyPGYzymAYexWEMwAPIsAdYdV6aObmNPGD0aYLoEzaMJnTc0Ygs+YDw0GAtqxBjkuP38bMRWCHn73xNGjz75P73WenCEJnhwyVe3AEe8TtKdJcYhBl97wuhNAObK66lvD/9J9NS75v17wuitAN5fe4D31x7g/bUHeH/tAd5fe4D3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/w/toDvAd4f/24ABzZ8o+KLsSLS+Pv/TqTb3P4hKlQrTGh+fbIBT0Axqznnb+L/V2mb3HkN5Mb/nEHeK7d4IcDld6lmDW/iH9E+AH1MdOw/Jlu2T1xNmY98sv4wHnD7D3uNHu54WUuOsBTbQuvBsPT/UfzNxGYzwkP8c+Yz3C+r/i6DcyRL/rZ+utRwWH5PmfvcvYEt9jLDS/bg0/B64DWKrQM8AL8FPwS9beQCe6EMKNZYJol37jBMy35otdaz0Bw2H/C2Smc7+WGB0HWDELBmOByA3r5QONo4V+DpzR/hFS4U8wMW1PXNB4TOqYz9urxRV++ntWCw/U59Ty9ebdWbrgfRS9AYKKN63ZokZVygr8GZ/gfIhZXIXPsAlNjPOLBby5c1eOLvmQ9lwkOy5x6QV1j5TYqpS05JtUgUHUp5toHGsVfn4NX4RnMCe+AxTpwmApTYxqMxwfCeJGjpXzRF61nbcHhUBPqWze9svwcHJ+S6NPscKrEjug78Dx8Lj3T8D4YxGIdxmJcwhi34fzZUr7olevZCw5vkOhoClq5zBPZAnygD/Tl9EzDh6kl3VhsHYcDEb+hCtJSvuiV69kLDm+WycrOTArHmB5/VYyP6jOVjwgGawk2zQOaTcc1L+aLXrKeveDwZqlKrw8U9Y1p66uK8dEzdYwBeUQAY7DbyYNezBfdWQ97weEtAKYQg2xJIkuveAT3dYeLGH+ShrWNwZgN0b2YL7qznr3g8JYAo5bQBziPjx7BPZ0d9RCQp4UZbnFdzBddor4XHN4KYMrB2qHFRIzzcLAHQZ5the5ovui94PCWAPefaYnxIdzRwdHCbuR4B+tbiy96Lzi8E4D7z7S0mEPd+eqO3cT53Z0Y8SV80XvB4Z0ADJi/f7X113f+7p7/+UYBvur6657/+YYBvur6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+VMA8FXWX/f8z58OgK+y/rrnf75RgLna+uue//lTA/CV1V/3/M837aKvvv6653++UQvmauuve/7nTwfAV1N/3fM/fzr24Cuuv+75nz8FFnxl9dc9//MOr/8/glixwRuUfM4AAAAASUVORK5CYII="}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};function $M(i){let e=i.getExtension("WEBGL_debug_renderer_info"),t=e?String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)):"";return/apple/i.test(t)?!0:/iPad|iPhone/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1}function Z0(i){if(i.params.post===!1||i.quality.tier==="low")return null;let e=i.renderer,t=i.view,n=new yc(e);n.addPass(new _c(i.scene,i.camera));let s=i.params.ao??!$M(t.gl),r=null;if(s){r=new Wo(i.scene,i.camera,4,4,void 0,{radius:.5,distanceExponent:1.5,thickness:1.2,scale:1.2,samples:12,distanceFallOff:1,screenSpaceRadius:!1},{lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:8}),n.addPass(r);let u=r._renderOverride.bind(r),h=[];r._renderOverride=(...f)=>{h.length=0,i.scene.traverse(d=>{d.userData.noAO&&d.visible&&(d.visible=!1,h.push(d))});try{u(...f)}finally{for(let d of h)d.visible=!0}}}let o=new wr(new Le(4,4),.15,.6,1);n.addPass(o),n.addPass(new bc),n.addPass(new Tc),e.info.autoReset=!1;let a=0,l=0,c=0;return t.render=(u,h)=>{if(t.contextLost)return;e.info.reset(),t.resize();let f=t.cssSize;(f.width!==a||f.height!==l||t.pixelRatio!==c)&&(a=f.width,l=f.height,c=t.pixelRatio,n.setPixelRatio(c),n.setSize(a,l));let d=a/l;h.isPerspectiveCamera&&Math.abs(h.aspect-d)>1e-6&&(h.aspect=d,h.updateProjectionMatrix()),o.threshold=1/Math.max(.02,e.toneMappingExposure),n.render()},{composer:n,gtao:r,bloom:o}}function K0(){let i="return normalize( abs( fDet ) * surf_norm - vGrad );",e=["vec3 bumped = abs( fDet ) * surf_norm - vGrad;","		float bumpedLengthSq = dot( bumped, bumped );","		return ( bumpedLengthSq > 1e-12 && bumpedLengthSq < 1e12 ) ? bumped * inversesqrt( bumpedLengthSq ) : surf_norm;"].join(`
`),t=lt.bumpmap_pars_fragment;if(!t.includes(e)){if(!t.includes(i))throw new Error("three\uC758 bumpmap_pars_fragment \uBAA8\uC591\uC774 \uBC14\uB00C\uC5B4\uC11C \uACE0\uCE60 \uC790\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694.");lt.bumpmap_pars_fragment=t.replace(i,e)}}function e3(i){let e=i>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function t3(i,e,t){let n=e3(t),s=new Float32Array(e*e);for(let a=0;a<s.length;a++)s[a]=n();let r=new Float32Array(i*i),o=a=>a*a*(3-2*a);for(let a=0;a<i;a++){let l=a/i*e,c=Math.floor(l),u=o(l-c),h=(c+1)%e;for(let f=0;f<i;f++){let d=f/i*e,m=Math.floor(d),y=o(d-m),p=(m+1)%e,g=s[c*e+m],_=s[c*e+p],v=s[h*e+m],M=s[h*e+p];r[a*i+f]=g+(_-g)*y+(v-g)*u+(g-_-v+M)*y*u}}return r}function Ac(i,e,t,n){let s=new Float32Array(i*i),r=.5,o=0;for(let a=0;a<t;a++){let l=t3(i,e<<a,n+a*17);for(let c=0;c<s.length;c++)s[c]+=l[c]*r;o+=r,r*=.5}for(let a=0;a<s.length;a++)s[a]/=o;return s}function Yu(i,e,t){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d"),r=s.createImageData(i,i);for(let a=0;a<i*i;a++){let l=Math.max(0,Math.min(255,Math.round(e(a)*255)));r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=l,r.data[a*4+3]=255}s.putImageData(r,0,0);let o=new Sn(n);return o.wrapS=o.wrapT=yn,o.colorSpace=ei,o.anisotropy=4,o.repeat.set(1/t,1/t),o}function j0(i){if(typeof document>"u")return;let e=(d,m)=>{let y=i.get(d);Object.assign(y,m),y.needsUpdate=!0},t=Ac(512,96,2,11),n=Ac(512,8,2,12),s=Yu(512,d=>.5+(t[d]-.5)*.9+(n[d]-.5)*.25,.5);e("wall",{bumpMap:s,bumpScale:.5}),e("ceiling",{bumpMap:s,bumpScale:.18});let r=Ac(256,40,2,21),o=Yu(256,d=>.5+(r[d]-.5)*.6,.3);for(let d of["doorLeaf","doorFrame","baseboard","moulding"])e(d,{bumpMap:o,bumpScale:.35});e("furnitureWhite",{bumpMap:o,bumpScale:.15});let a=1024,l=160,c=Ac(a,3,3,31),u=Yu(a,d=>{let m=d%a,y=d/a|0,p=Math.sin(m/a*Math.PI*2*l)*Math.sin(y/a*Math.PI*2*l);return .5+(c[d]-.5)*.85+p*.07},1);e("bedding",{bumpMap:u,bumpScale:5,roughness:.96}),e("pillow",{bumpMap:u,bumpScale:4,roughness:.96}),e("mattress",{bumpMap:u,bumpScale:1.5}),e("chairFabric",{bumpMap:u,bumpScale:1.5});let h=R0();i.get("floor").color.set(16777215),e("floor",{map:h.map,bumpMap:h.bump,bumpScale:1.2,roughnessMap:h.roughness,roughness:1})}var Zo=window.__errors=[];window.addEventListener("error",i=>Zo.push(String(i.message||i.error)));window.addEventListener("unhandledrejection",i=>Zo.push(String(i.reason)));var es=document.getElementById("boot");function n3(){let i=Jf(jf(location.search,location.hash)),e=document.getElementById("view");K0();let t=wp({canvas:e,params:i});j0(t.materials),t.post=Z0(t),(i.debug||i.capture)&&(window.__room=t);let n=[];for(let d of[gc,dc,...E0]){let m;try{m=d.create(t)}catch(y){if(d===gc||d===dc)throw y;Zo.push("\uBB3C\uAC74 \uD558\uB098\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694: "+String(y&&y.stack?y.stack:y));continue}m&&(m.object3d&&t.scene.add(m.object3d),n.push(m))}let s=i.cam?t.layout.CAPTURE_SPOTS.find(d=>d.id===i.cam):null;if(s){let d=new N(s.look[0]-s.pos[0],s.look[1]-s.pos[1],s.look[2]-s.pos[2]).normalize(),m={x:s.pos[0],z:s.pos[2],yaw:Math.atan2(-d.x,-d.z),pitch:Math.asin(d.y)};t.player.setPose(m),i.capture&&(t.camera.position.set(...s.pos),t.camera.fov=s.fov??nu,t.camera.updateProjectionMatrix())}let r=[...i.warnings];i.cam&&!s&&r.push(`cam=${i.cam} \uC790\uB9AC\uB97C \uBAB0\uB77C\uC694(${t.layout.CAPTURE_SPOTS.map(d=>d.id).join(", ")} \uAC00\uC6B4\uB370 \uD558\uB098).`),r.length&&t.hud.toast(r.join(`
`),6e3),window.addEventListener("hashchange",()=>location.reload());let o=i.debug?i3(t):null,a=performance.now(),l=0,c=a;function u(d){requestAnimationFrame(u);let m=Math.min(.1,Math.max(0,(d-a)/1e3)),y=d-a;a=d;try{t.time.update(m),t.weather.update(m);for(let p of n)p.update?.(m);t.player.update(m),s&&i.capture&&t.camera.position.set(...s.pos);for(let p of n)p.afterPlayer?.(m);t.runUpdaters(m),t.interact.update?.(m),t.hud.update(m)}catch(p){f(p)}try{t.view.render(t.scene,t.camera)}catch(p){f(p)}t.gi?.busy||t.view.adapt(y),o?.(y),l++,l===2&&es&&(es.classList.add("done"),setTimeout(()=>es.remove(),600)),i.capture&&!window.__captureReady&&l>=6&&t.busyCount===0&&(window.__captureInfo={spot:i.cam,time:sp(t.time.now()),sun:{azimuth:t.sun.azimuth,elevation:t.sun.elevation},...t.view.stats(),settleMs:Math.round(d-c)},window.__captureReady=!0)}let h=0;function f(d){h++,h<=3&&Zo.push(String(d&&d.stack?d.stack:d)),es&&!es.classList.contains("done")&&(es.textContent=`\uBC29\uC744 \uADF8\uB9AC\uB294 \uB370 \uBB38\uC81C\uAC00 \uC0DD\uACBC\uC5B4\uC694.
`+String(d&&d.message?d.message:d))}requestAnimationFrame(u)}function i3(i){let e=document.createElement("pre");e.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(76px + env(safe-area-inset-top,0px));margin:0;padding:8px 10px;background:rgba(0,0,0,0.6);color:#e8f0e8;font:11px/1.45 ui-monospace,Menlo,monospace;border-radius:8px;pointer-events:none;z-index:9;white-space:pre-wrap;max-width:70vw",document.body.appendChild(e);let t=i.view.gl,n=t.getExtension("WEBGL_debug_renderer_info"),s=n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),r=c=>t.getExtension(c)?"\uB428":"\uC548 \uB428",o=0,a=0,l=0;return c=>{if(o+=c,a++,o<500)return;let u=o/a;o=0,a=0;let h=i.view.stats(),f=i.player.getPose();e.textContent=[`\uADF8\uB9AC\uB294 \uC7A5\uCE58: ${s}`,`\uD55C \uC7A5 ${u.toFixed(1)} ms (\uCD08\uB2F9 ${(1e3/u).toFixed(0)}\uC7A5) \xB7 \uD654\uC18C \uBC30\uC728 ${i.view.pixelRatio.toFixed(2)} \xB7 \uD488\uC9C8 ${i.quality.tier}`,`\uADF8\uB9AC\uAE30 ${h.calls}\uBC88 \xB7 \uC0BC\uAC01\uD615 ${h.triangles} \xB7 \uC9C8\uAC10 ${h.textures} \xB7 \uC170\uC774\uB354 ${h.programs}`,`\uC2DC\uAC01 ${ip(i.time.now(),!0)} \xB7 \uD574 \uBC29\uC704\uAC01 ${i.sun.azimuth.toFixed(1)}\xB0 \uACE0\uB3C4 ${i.sun.elevation.toFixed(1)}\xB0`,`\uAD6C\uB984 ${Math.round(i.weather.cover*100)}% (\uB0AE\uC740 ${Math.round(i.weather.low*100)} \xB7 \uC911\uAC04 ${Math.round(i.weather.mid*100)} \xB7 \uB192\uC740 ${Math.round(i.weather.high*100)}) \xB7 \uBC14\uB78C ${i.weather.windSpeed.toFixed(1)} m/s ${Math.round(i.weather.windDir)}\xB0 \xB7 ${{live:"\uC2E4\uC81C \uB0A0\uC528",param:"\uC8FC\uC18C \uAC12",default:"\uBC1B\uC544 \uC624\uC9C0 \uBABB\uD568(\uAE30\uBCF8\uAC12)"}[i.weather.source]}`,`\uC790\uB9AC x ${f.x.toFixed(2)} z ${f.z.toFixed(2)} \xB7 \uBC29\uD5A5 ${(f.yaw*180/Math.PI).toFixed(0)}\xB0`,`float \uADF8\uB9AC\uAE30 ${r("EXT_color_buffer_float")} \xB7 half float \uADF8\uB9AC\uAE30 ${r("EXT_color_buffer_half_float")} \xB7 float \uBD80\uB4DC\uB7FD\uAC8C ${r("OES_texture_float_linear")}`,`\uBC18\uC0AC\uAD11 ${i.gi?(i.gi.half?"\uCF2C(half float)":"\uCF2C")+" \xB7 \uCE21\uC815\uC810 "+i.gi.probes+(i.gi.pending?" \xB7 \uACC4\uC0B0 \uC911(\uB0A8\uC740 \uC77C "+i.gi.pending+")":""):"\uB054"} \xB7 \uD6C4\uCC98\uB9AC ${i.post?"\uCF2C"+(i.post.gtao?"":"(\uAD6C\uC11D \uADF8\uB298 \uB054)"):"\uB054"} \xB7 \uB178\uCD9C ${i.renderer.toneMappingExposure.toFixed(2)}`,`\uC624\uB958 ${window.__errors.length}\uAC74${window.__errors.length?": "+window.__errors[window.__errors.length-1]:""}`].join(`
`),l++}}try{n3()}catch(i){Zo.push(String(i&&i.stack?i.stack:i));let e=String(i&&i.message?i.message:i);throw es&&(es.textContent=/webgl/i.test(e)?`\uC774 \uAE30\uAE30\uC5D0\uC11C 3D \uADF8\uB9AC\uAE30(WebGL)\uB97C \uCF24 \uC218 \uC5C6\uC5B4\uC694.
\uC0AC\uD30C\uB9AC\uB97C \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uBCF4\uC138\uC694.`:`\uBC29\uC744 \uC5EC\uB294 \uB370 \uBB38\uC81C\uAC00 \uC0DD\uACBC\uC5B4\uC694.
`+e),i}
