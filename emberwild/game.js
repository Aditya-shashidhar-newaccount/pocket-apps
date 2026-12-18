var rf=0,Dh=1,of=2;var fo=1,Ol=2,tr=3,Vi=0,Gn=1,hi=2,rs=0,nr=1,Lh=2,kh=3,Nh=4,lf=5;var os=100,cf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,Fh=204,Uh=205,bf=206,xf=207,yf=208,_f=209,vf=210,Sf=211,Mf=212,wf=213,Tf=214,dl=0,fl=1,pl=2,Os=3,ml=4,gl=5,bl=6,xl=7,Oh=0,Ef=1,Af=2,Wi=0,Bh=1,zh=2,Hh=3,po=4,Gh=5,Vh=6,Wh=7,Sh="attached",Rf="detached",qh=300,ls=301,ir=302,Bl=303,zl=304,Ui=1e3,oi=1001,Bs=1002,en=1003,Hl=1004;var cs=1005;var tn=1006,ar=1007;var ui=1008;var Ln=1009,jh=1010,Xh=1011,sr=1012,Gl=1013,wi=1014,ni=1015,Ti=1016,Vl=1017,Wl=1018,hs=1020,Kh=35902,Yh=35899,Jh=1021,$h=1022,di=1023,ua=1026,va=1027,rr=1028,ql=1029,Ua=1030,jl=1031;var Xl=1033,mo=33776,go=33777,bo=33778,xo=33779,Kl=35840,Yl=35841,Jl=35842,$l=35843,Zl=36196,Ql=37492,ec=37496,tc=37488,nc=37489,yo=37490,ic=37491,ac=37808,sc=37809,rc=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,bc=37821,xc=36492,yc=36494,_c=36495,vc=36283,Sc=36284,_o=36285,Mc=36286,wc=2200,Tc=2201,Cf=2202,Za=2300,Qa=2301,hl=2302,Mh=2303,Ya=2400,Ja=2401,Lr=2402,Ec=2500,Pf=2501,Zh=0,vo=1,or=2,If=3200;var Ac=0,Df=1,Sa="",Qt="srgb",Bn="srgb-linear",kr="linear",At="srgb";var ul=7680;var Lf=519,kf=512,Nf=513,Ff=514,Qh=515,Uf=516,Of=517,eu=518,tu=519,nu=35044;var iu="300 es",li=2e3,zs=2001;function nm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function im(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){let n=Hs("canvas");return n.style.display="block",n}var bd={},Gs=null;function Nr(...n){let e="THREE."+n.shift();Gs?Gs("log",e,...n):console.log(e,...n)}function zf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=zf(n);let e="THREE."+n.shift();if(Gs)Gs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=zf(n);let e="THREE."+n.shift();if(Gs)Gs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function $a(...n){let e=n.join(" ");e in bd||(bd[e]=!0,Ve(...n))}function Hf(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Gf={[dl]:dl,[pl]:bl,[ml]:ml,[Os]:gl,[fl]:fl,[bl]:pl,[xl]:xl,[gl]:Os},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,Ir=Math.PI/180,es=180/Math.PI;function qi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function au(n,e){return(n%e+e)%e}function am(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function sm(n,e,t){return n!==e?(t-n)/(e-n):0}function Dr(n,e,t){return(1-t)*n+t*e}function rm(n,e,t,i){return Dr(n,e,1-Math.exp(-t*i))}function om(n,e=1){return e-Math.abs(au(n,e*2)-e)}function lm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function cm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function um(n,e){return n+Math.random()*(e-n)}function dm(n){return n*(.5-Math.random())}function fm(n){n!==void 0&&(xd=n);let e=xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(n){return n*Ir}function mm(n){return n*es}function gm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function bm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function su(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xm(n,e,t,i,a){let s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),c=s((e+i)/2),h=r((e+i)/2),d=s((e-i)/2),u=r((e-i)/2),f=s((i-e)/2),y=r((i-e)/2);switch(a){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*y,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*y,o*c);break;case"ZYZ":n.set(l*y,l*f,o*h,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Rc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ru(n,e){if(e.constructor===Float32Array)return n;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ou(n,e){if(e.constructor===Float32Array)return n;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Cc={DEG2RAD:Ir,RAD2DEG:es,generateUUID:qi,clamp:pt,euclideanModulo:au,mapLinear:am,inverseLerp:sm,lerp:Dr,damp:rm,pingpong:om,smoothstep:lm,smootherstep:cm,randInt:hm,randFloat:um,randFloatSpread:dm,seededRandom:fm,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:bm,floorPowerOfTwo:su,setQuaternionFromProperEuler:xm,normalize:ou,denormalize:ru},du=class du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var nt=du,_n=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,o){let l=i[a+0],c=i[a+1],h=i[a+2],d=i[a+3],u=s[r+0],f=s[r+1],y=s[r+2],S=s[r+3];if(d!==S||l!==u||c!==f||h!==y){let p=l*u+c*f+h*y+d*S;p<0&&(u=-u,f=-f,y=-y,S=-S,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+u*o,c=c*m+f*o,h=h*m+y*o,d=d*m+S*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+y*o,d=d*m+S*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,a,s,r){let o=i[a],l=i[a+1],c=i[a+2],h=i[a+3],d=s[r],u=s[r+1],f=s[r+2],y=s[r+3];return e[t]=o*y+h*d+l*f-c*u,e[t+1]=l*y+h*u+c*d-o*f,e[t+2]=c*y+h*f+o*u-l*d,e[t+3]=h*y-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(a/2),d=o(s/2),u=l(i/2),f=l(a/2),y=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*f*y,this._y=c*f*d-u*h*y,this._z=c*h*y+u*f*d,this._w=c*h*d-u*f*y;break;case"YXZ":this._x=u*h*d+c*f*y,this._y=c*f*d-u*h*y,this._z=c*h*y-u*f*d,this._w=c*h*d+u*f*y;break;case"ZXY":this._x=u*h*d-c*f*y,this._y=c*f*d+u*h*y,this._z=c*h*y+u*f*d,this._w=c*h*d-u*f*y;break;case"ZYX":this._x=u*h*d-c*f*y,this._y=c*f*d+u*h*y,this._z=c*h*y-u*f*d,this._w=c*h*d+u*f*y;break;case"YZX":this._x=u*h*d+c*f*y,this._y=c*f*d+u*h*y,this._z=c*h*y-u*f*d,this._w=c*h*d-u*f*y;break;case"XZY":this._x=u*h*d-c*f*y,this._y=c*f*d-u*h*y,this._z=c*h*y+u*f*d,this._w=c*h*d+u*f*y;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-a)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(a+r)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(a+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(r-a)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+a*c-s*l,this._y=a*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-a*o,this._w=r*h-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fu=class fu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*i),h=2*(o*t-s*a),d=2*(s*i-r*t);return this.x=t+l*c+r*d-o*h,this.y=i+l*h+o*c-s*d,this.z=a+l*d+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fu.prototype.isVector3=!0;var V=fu,Zc=new V,yd=new _n,pu=class pu{constructor(e,t,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c)}set(e,t,i,a,s,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],y=i[8],S=a[0],p=a[3],m=a[6],v=a[1],T=a[4],g=a[7],b=a[2],_=a[5],x=a[8];return s[0]=r*S+o*v+l*b,s[3]=r*p+o*T+l*_,s[6]=r*m+o*g+l*x,s[1]=c*S+h*v+d*b,s[4]=c*p+h*T+d*_,s[7]=c*m+h*g+d*x,s[2]=u*S+f*v+y*b,s[5]=u*p+f*T+y*_,s[8]=u*m+f*g+y*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*s*h+i*o*l+a*s*c-a*r*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*s,f=c*s-r*l,y=t*d+i*u+a*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=d*S,e[1]=(a*c-h*i)*S,e[2]=(o*i-a*r)*S,e[3]=u*S,e[4]=(h*t-a*l)*S,e[5]=(a*s-o*t)*S,e[6]=f*S,e[7]=(i*l-c*t)*S,e[8]=(r*t-i*s)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return $a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return $a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return $a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var st=pu,Qc=new st,_d=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){let n={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===At&&(a.r=ha(a.r),a.g=ha(a.g),a.b=ha(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===At&&(a.r=Us(a.r),a.g=Us(a.g),a.b=Us(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Sa?kr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bn]:{primaries:e,whitePoint:i,transfer:kr,toXYZ:_d,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:At,toXYZ:_d,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var dt=ym();function ha(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=Hs("canvas")),Ms.width=e.width,Ms.height=e.height;let a=Ms.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=ha(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ha(t[i]/255)*255):t[i]=ha(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_m=0,Vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(eh(a[r].image)):s.push(eh(a[r]))}else s=eh(a);i.url=s}return t||(e.images[this.uuid]=i),i}};function eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var vm=0,th=new V,fn=class n extends Si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,a=oi,s=tn,r=ui,o=di,l=Ln,c=n.DEFAULT_ANISOTROPY,h=Sa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=qi(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Bs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Bs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=qh;fn.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],y=l[9],S=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(y-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(y+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,g=(f+1)/2,b=(m+1)/2,_=(h+u)/4,x=(d+S)/4,M=(y+p)/4;return T>g&&T>b?T<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(T),a=_/i,s=x/i):g>b?g<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(g),i=_/a,s=M/a):b<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(b),i=x/s,a=M/s),this.set(i,a,s,t),this}let v=Math.sqrt((p-y)*(p-y)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-y)/v,this.y=(d-S)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var Pt=mu,_l=class extends Si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=new fn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends _l{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fr=class extends fn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=en,this.minFilter=en,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends fn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=en,this.minFilter=en,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ul=class Ul{constructor(e,t,i,a,s,r,o,l,c,h,d,u,f,y,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c,h,d,u,f,y,S,p)}set(e,t,i,a,s,r,o,l,c,h,d,u,f,y,S,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=a,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=y,m[11]=S,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ul().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),r=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=r*h,f=r*d,y=o*h,S=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+y*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=y+f*c,t[10]=r*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,y=c*h,S=c*d;t[0]=u+S*o,t[4]=y*o-f,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=f*o-y,t[6]=S+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,y=c*h,S=c*d;t[0]=u-S*o,t[4]=-r*d,t[8]=y+f*o,t[1]=f+y*o,t[5]=r*h,t[9]=S-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*h,f=r*d,y=o*h,S=o*d;t[0]=l*h,t[4]=y*c-f,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=f*c-y,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,f=r*c,y=o*l,S=o*c;t[0]=l*h,t[4]=S-u*d,t[8]=y*d+f,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+y,t[10]=u-S*d}else if(e.order==="XZY"){let u=r*l,f=r*c,y=o*l,S=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+S,t[5]=r*h,t[9]=f*d-y,t[2]=y*d-f,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,Mm)}lookAt(e,t,i){let a=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Aa.crossVectors(i,Qn),Aa.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Aa.crossVectors(i,Qn)),Aa.normalize(),Bo.crossVectors(Qn,Aa),a[0]=Aa.x,a[4]=Bo.x,a[8]=Qn.x,a[1]=Aa.y,a[5]=Bo.y,a[9]=Qn.y,a[2]=Aa.z,a[6]=Bo.z,a[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],y=i[2],S=i[6],p=i[10],m=i[14],v=i[3],T=i[7],g=i[11],b=i[15],_=a[0],x=a[4],M=a[8],D=a[12],C=a[1],F=a[5],z=a[9],I=a[13],R=a[2],k=a[6],N=a[10],L=a[14],Y=a[3],G=a[7],Z=a[11],ee=a[15];return s[0]=r*_+o*C+l*R+c*Y,s[4]=r*x+o*F+l*k+c*G,s[8]=r*M+o*z+l*N+c*Z,s[12]=r*D+o*I+l*L+c*ee,s[1]=h*_+d*C+u*R+f*Y,s[5]=h*x+d*F+u*k+f*G,s[9]=h*M+d*z+u*N+f*Z,s[13]=h*D+d*I+u*L+f*ee,s[2]=y*_+S*C+p*R+m*Y,s[6]=y*x+S*F+p*k+m*G,s[10]=y*M+S*z+p*N+m*Z,s[14]=y*D+S*I+p*L+m*ee,s[3]=v*_+T*C+g*R+b*Y,s[7]=v*x+T*F+g*k+b*G,s[11]=v*M+T*z+g*N+b*Z,s[15]=v*D+T*I+g*L+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],y=e[3],S=e[7],p=e[11],m=e[15],v=l*f-c*u,T=o*f-c*d,g=o*u-l*d,b=r*f-c*h,_=r*u-l*h,x=r*d-o*h;return t*(S*v-p*T+m*g)-i*(y*v-p*b+m*_)+a*(y*T-S*b+m*x)-s*(y*g-S*_+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-i*(s*h-o*l)+a*(s*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],y=e[12],S=e[13],p=e[14],m=e[15],v=t*o-i*r,T=t*l-a*r,g=t*c-s*r,b=i*l-a*o,_=i*c-s*o,x=a*c-s*l,M=h*S-d*y,D=h*p-u*y,C=h*m-f*y,F=d*p-u*S,z=d*m-f*S,I=u*m-f*p,R=v*I-T*z+g*F+b*C-_*D+x*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return e[0]=(o*I-l*z+c*F)*k,e[1]=(a*z-i*I-s*F)*k,e[2]=(S*x-p*_+m*b)*k,e[3]=(u*_-d*x-f*b)*k,e[4]=(l*C-r*I-c*D)*k,e[5]=(t*I-a*C+s*D)*k,e[6]=(p*g-y*x-m*T)*k,e[7]=(h*x-u*g+f*T)*k,e[8]=(r*z-o*C+c*M)*k,e[9]=(i*C-t*z-s*M)*k,e[10]=(y*_-S*g+m*v)*k,e[11]=(d*g-h*_-f*v)*k,e[12]=(o*D-r*F-l*M)*k,e[13]=(t*F-i*D+a*M)*k,e[14]=(S*T-y*b-p*v)*k,e[15]=(h*b-d*T+u*v)*k,this}scale(e){let t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*r,0,c*l-a*o,h*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,d=o+o,u=s*c,f=s*h,y=s*d,S=r*h,p=r*d,m=o*d,v=l*c,T=l*h,g=l*d,b=i.x,_=i.y,x=i.z;return a[0]=(1-(S+m))*b,a[1]=(f+g)*b,a[2]=(y-T)*b,a[3]=0,a[4]=(f-g)*_,a[5]=(1-(u+m))*_,a[6]=(p+v)*_,a[7]=0,a[8]=(y+T)*x,a[9]=(p-v)*x,a[10]=(1-(u+S))*x,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=ws.set(a[0],a[1],a[2]).length(),o=ws.set(a[4],a[5],a[6]).length(),l=ws.set(a[8],a[9],a[10]).length();s<0&&(r=-r),xi.copy(this);let c=1/r,h=1/o,d=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,a,s,r,o=li,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-a),u=(t+e)/(t-e),f=(i+a)/(i-a),y,S;if(l)y=s/(r-s),S=r*s/(r-s);else if(o===li)y=-(r+s)/(r-s),S=-2*r*s/(r-s);else if(o===zs)y=-r/(r-s),S=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,s,r,o=li,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-a),u=-(t+e)/(t-e),f=-(i+a)/(i-a),y,S;if(l)y=1/(r-s),S=r/(r-s);else if(o===li)y=-2/(r-s),S=-(r+s)/(r-s);else if(o===zs)y=-1/(r-s),S=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ul.prototype.isMatrix4=!0;var it=Ul,ws=new V,xi=new it,Sm=new V(0,0,0),Mm=new V(1,1,1),Aa=new V,Bo=new V,Qn=new V,Sd=new it,Md=new _n,Mi=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wm=0,wd=new V,Ts=new _n,aa=new it,zo=new V,Sr=new V,Tm=new V,Em=new _n,Td=new V(1,0,0),Ed=new V(0,1,0),Ad=new V(0,0,1),Rd={type:"added"},Am={type:"removed"},Es={type:"childadded",child:null},nh={type:"childremoved",child:null},Bt=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Mi,i=new _n,a=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new it},normalMatrix:{value:new st}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return wd.copy(e).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(aa.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zo.copy(e):zo.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?aa.lookAt(Sr,zo,this.up):aa.lookAt(zo,Sr,this.up),this.quaternion.setFromRotationMatrix(aa),a&&(aa.extractRotation(a.matrixWorld),Ts.setFromRotationMatrix(aa),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),Es.child=e,this.dispatchEvent(Es),Es.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*a,s[13]+=i-s[1]*t-s[5]*i-s[9]*a,s[14]+=a-s[2]*t-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),y=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),y.length>0&&(i.nodes=y)}return i.object=a,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bt.DEFAULT_UP=new V(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,i),m=this._getHandJoint(c,S);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,y=.005;c.inputState.pinching&&u>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ra={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function ih(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=dt.workingColorSpace){if(e=au(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=ih(r,s,e+1/3),this.g=ih(r,s,e),this.b=ih(r,s,e-1/3)}return dt.colorSpaceToWorking(this,a),this}setStyle(e,t=Qt){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Vf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return dt.workingToColorSpace(Pn.copy(this),e),Math.round(pt(Pn.r*255,0,255))*65536+Math.round(pt(Pn.g*255,0,255))*256+Math.round(pt(Pn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Pn.copy(this),t);let i=Pn.r,a=Pn.g,s=Pn.b,r=Math.max(i,a,s),o=Math.min(i,a,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(a-s)/d+(a<s?6:0);break;case a:l=(s-i)/d+2;break;case s:l=(i-a)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Qt){dt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,i=Pn.g,a=Pn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Ra),this.setHSL(Ra.h+e,Ra.s+t,Ra.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ra),e.getHSL(Ho);let i=Dr(Ra.h,Ho.h,t),a=Dr(Ra.s,Ho.s,t),s=Dr(Ra.l,Ho.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Le;Le.NAMES=Vf;var Ur=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Or=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new V,sa=new V,ah=new V,ra=new V,As=new V,Rs=new V,Cd=new V,sh=new V,rh=new V,oh=new V,lh=new Pt,ch=new Pt,hh=new Pt,La=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),yi.subVectors(e,t),a.cross(yi);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){yi.subVectors(a,t),sa.subVectors(i,t),ah.subVectors(e,t);let r=yi.dot(yi),o=yi.dot(sa),l=yi.dot(ah),c=sa.dot(sa),h=sa.dot(ah),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,y=(r*h-o*l)*u;return s.set(1-f-y,y,f)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,ra)===null?!1:ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(e,t,i,a,s,r,o,l){return this.getBarycoord(e,t,i,a,ra)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ra.x),l.addScaledVector(r,ra.y),l.addScaledVector(o,ra.z),l)}static getInterpolatedAttribute(e,t,i,a,s,r){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,i),hh.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(lh,s.x),r.addScaledVector(ch,s.y),r.addScaledVector(hh,s.z),r}static isFrontFacing(e,t,i,a){return yi.subVectors(i,t),sa.subVectors(e,t),yi.cross(sa).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),sa.subVectors(this.a,this.b),yi.cross(sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,s=this.c,r,o;As.subVectors(a,i),Rs.subVectors(s,i),sh.subVectors(e,i);let l=As.dot(sh),c=Rs.dot(sh);if(l<=0&&c<=0)return t.copy(i);rh.subVectors(e,a);let h=As.dot(rh),d=Rs.dot(rh);if(h>=0&&d<=h)return t.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(i).addScaledVector(As,r);oh.subVectors(e,s);let f=As.dot(oh),y=Rs.dot(oh);if(y>=0&&f<=y)return t.copy(s);let S=f*c-l*y;if(S<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(i).addScaledVector(Rs,o);let p=h*y-f*d;if(p<=0&&d-h>=0&&f-y>=0)return Cd.subVectors(s,a),o=(d-h)/(d-h+(f-y)),t.copy(a).addScaledVector(Cd,o);let m=1/(p+S+u);return r=S*m,o=u*m,t.copy(i).addScaledVector(As,r).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ht=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,_i):_i.fromBufferAttribute(s,r),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Go.copy(i.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),Vo.subVectors(this.max,Mr),Cs.subVectors(e.a,Mr),Ps.subVectors(e.b,Mr),Is.subVectors(e.c,Mr),Ca.subVectors(Ps,Cs),Pa.subVectors(Is,Ps),qa.subVectors(Cs,Is);let t=[0,-Ca.z,Ca.y,0,-Pa.z,Pa.y,0,-qa.z,qa.y,Ca.z,0,-Ca.x,Pa.z,0,-Pa.x,qa.z,0,-qa.x,-Ca.y,Ca.x,0,-Pa.y,Pa.x,0,-qa.y,qa.x,0];return!uh(t,Cs,Ps,Is,Vo)||(t=[1,0,0,0,1,0,0,0,1],!uh(t,Cs,Ps,Is,Vo))?!1:(Wo.crossVectors(Ca,Pa),t=[Wo.x,Wo.y,Wo.z],uh(t,Cs,Ps,Is,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new V,new V,new V,new V,new V,new V,new V,new V],_i=new V,Go=new Ht,Cs=new V,Ps=new V,Is=new V,Ca=new V,Pa=new V,qa=new V,Mr=new V,Vo=new V,Wo=new V,ja=new V;function uh(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){ja.fromArray(n,s);let o=a.x*Math.abs(ja.x)+a.y*Math.abs(ja.y)+a.z*Math.abs(ja.z),l=e.dot(ja),c=t.dot(ja),h=i.dot(ja);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ln=new V,qo=new nt,Cm=0,Ot=class extends Si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nu,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ru(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ou(e,this.array)}};var Br=class extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zr=class extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var vt=class extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pm=new Ht,wr=new V,dh=new V,In=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pm.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(wr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(dh)),this.expandByPoint(wr.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Im=0,ri=new it,fh=new Bt,Ds=new V,ei=new Ht,Tr=new Ht,yn=new V,Vt=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nm(e)?zr:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return fh.lookAt(e),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let s=t[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(ei.min,Tr.min),ei.expandByPoint(yn),yn.addVectors(ei.max,Tr.max),ei.expandByPoint(yn)):(ei.expandByPoint(Tr.min),ei.expandByPoint(Tr.max))}ei.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)yn.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(yn));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(e,c),yn.add(Ds)),a=Math.max(a,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new V,l[D]=new V;let h=new V,d=new V,u=new V,f=new nt,y=new nt,S=new nt,p=new V,m=new V;function v(D,C,F){c[D]=c[C]=c[F]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,F),f.fromBufferAttribute(s,D),y.fromBufferAttribute(s,C),S.fromBufferAttribute(s,F),d.sub(h),u.sub(h),y.sub(f),S.sub(f);let z=1/(y.x*S.y-S.x*y.y);isFinite(z)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(u,-y.y).multiplyScalar(z),m.copy(u).multiplyScalar(y.x).addScaledVector(d,-S.x).multiplyScalar(z),o[D].add(p),o[C].add(p),o[F].add(p),l[D].add(m),l[C].add(m),l[F].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,C=T.length;D<C;++D){let F=T[D],z=F.start,I=F.count;for(let R=z,k=z+I;R<k;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let g=new V,b=new V,_=new V,x=new V;function M(D){_.fromBufferAttribute(a,D),x.copy(_);let C=o[D];g.copy(C),g.sub(_.multiplyScalar(_.dot(C))).normalize(),b.crossVectors(x,C);let z=b.dot(l[D])<0?-1:1;r.setXYZW(D,g.x,g.y,g.z,z)}for(let D=0,C=i.count;D<C;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let a=new V,s=new V,r=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(e)for(let u=0,f=e.count;u<f;u+=3){let y=e.getX(u+0),S=e.getX(u+1),p=e.getX(u+2);a.fromBufferAttribute(t,y),s.fromBufferAttribute(t,S),r.fromBufferAttribute(t,p),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)a.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,y=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let m=0;m<h;m++)u[y++]=c[f++]}return new Ot(u,h,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(a[l]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Pd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=qi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var On=new V,Xs=class n{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a,this._normalizationScale=e!==void 0?Rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ru(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ou(e,this.data.array)}},ph=new V,Dm=new V,Lm=new st,vi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=ph.subVectors(i,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(ph),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lm.getNormalMatrix(e),a=this.coplanarPoint(ph).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},km=0,Kn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=nr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Uh,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var la=new V,mh=new V,jo=new V,Xo=new V,ka=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,la)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=la.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(la.copy(this.origin).addScaledVector(this.direction,t),la.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){mh.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(mh);let s=e.distanceTo(t)*.5,r=-this.direction.dot(jo),o=Xo.dot(this.direction),l=-Xo.dot(jo),c=Xo.lengthSq(),h=Math.abs(1-r*r),d,u,f,y;if(h>0)if(d=r*l-o,u=r*o-l,y=s*h,d>=0)if(u>=-y)if(u<=y){let S=1/h;d*=S,u*=S,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-y?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=y?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(mh).addScaledVector(jo,u),f}intersectSphere(e,t){if(e.radius<0)return null;la.subVectors(e.center,this.origin);let i=la.dot(this.direction),a=la.dot(la)-i*i,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,la)!==null}intersectTriangle(e,t,i,a,s){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-r.x,u=e.y-r.y,f=e.z-r.z,y=t.x-r.x,S=t.y-r.y,p=t.z-r.z,m=i.x-r.x,v=i.y-r.y,T=i.z-r.z,g=Math.abs(l),b=Math.abs(c),_=Math.abs(h),x,M,D,C,F,z,I,R,k,N,L,Y;if(g>=b&&g>=_?(D=l,z=d,k=y,Y=m,l>=0?(x=c,M=h,C=u,F=f,I=S,R=p,N=v,L=T):(x=h,M=c,C=f,F=u,I=p,R=S,N=T,L=v)):b>=_?(D=c,z=u,k=S,Y=v,c>=0?(x=h,M=l,C=f,F=d,I=p,R=y,N=T,L=m):(x=l,M=h,C=d,F=f,I=y,R=p,N=m,L=T)):(D=h,z=f,k=p,Y=T,h>=0?(x=l,M=c,C=d,F=u,I=y,R=S,N=m,L=v):(x=c,M=l,C=u,F=d,I=S,R=y,N=v,L=m)),D===0)return null;let G=x/D,Z=M/D,ee=1/D,ue=C-G*z,Ae=F-Z*z,$=I-G*k,xe=R-Z*k,de=N-G*Y,Ie=L-Z*Y,Ce=de*xe-Ie*$,Ye=ue*Ie-Ae*de,kt=$*Ae-xe*ue;if(a){if(Ce<0||Ye<0||kt<0)return null}else if((Ce<0||Ye<0||kt<0)&&(Ce>0||Ye>0||kt>0))return null;let Je=Ce+Ye+kt;if(Je===0)return null;let St=ee*(Ce*z+Ye*k+kt*Y);return(Je>0?St<0:St>0)?null:this.at(St/Je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Id=new it,Xa=new ka,Ko=new In,Dd=new V,Yo=new V,Jo=new V,$o=new V,gh=new V,Zo=new V,Ld=new V,Qo=new V,Wt=class extends Bt{constructor(e=new Vt,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(s&&o){Zo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(gh.fromBufferAttribute(d,e),r?Zo.addScaledVector(gh,h):Zo.addScaledVector(gh.sub(t),h))}t.add(Zo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(s),Xa.copy(e.ray).recast(e.near),!(Ko.containsPoint(Xa.origin)===!1&&(Xa.intersectSphere(Ko,Dd)===null||Xa.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Id.copy(s).invert(),Xa.copy(e.ray).applyMatrix4(Id),!(i.boundingBox!==null&&Xa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xa)))}_computeIntersections(e,t,i){let a,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let y=0,S=u.length;y<S;y++){let p=u[y],m=r[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let g=v,b=T;g<b;g+=3){let _=o.getX(g),x=o.getX(g+1),M=o.getX(g+2);a=el(this,m,e,i,c,h,d,_,x,M),a&&(a.faceIndex=Math.floor(g/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let y=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=y,m=S;p<m;p+=3){let v=o.getX(p),T=o.getX(p+1),g=o.getX(p+2);a=el(this,r,e,i,c,h,d,v,T,g),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let y=0,S=u.length;y<S;y++){let p=u[y],m=r[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let g=v,b=T;g<b;g+=3){let _=g,x=g+1,M=g+2;a=el(this,m,e,i,c,h,d,_,x,M),a&&(a.faceIndex=Math.floor(g/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let y=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=y,m=S;p<m;p+=3){let v=p,T=p+1,g=p+2;a=el(this,r,e,i,c,h,d,v,T,g),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}}};function Nm(n,e,t,i,a,s,r,o){let l;if(e.side===Gn?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,e.side===Vi,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:n}}function el(n,e,t,i,a,s,r,o,l,c){n.getVertexPosition(o,Yo),n.getVertexPosition(l,Jo),n.getVertexPosition(c,$o);let h=Nm(n,e,t,i,Yo,Jo,$o,Ld);if(h){let d=new V;La.getBarycoord(Ld,Yo,Jo,$o,d),a&&(h.uv=La.getInterpolatedAttribute(a,o,l,c,d,new nt)),s&&(h.uv1=La.getInterpolatedAttribute(s,o,l,c,d,new nt)),r&&(h.normal=La.getInterpolatedAttribute(r,o,l,c,d,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};La.getNormal(Yo,Jo,$o,u.normal),h.face=u,h.barycoord=d}return h}var Er=new Pt,kd=new Pt,Nd=new Pt,Fm=new Pt,Fd=new it,tl=new V,bh=new In,Ud=new it,xh=new ka,Hr=class extends Wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ht),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,tl),this.boundingSphere.expandByPoint(tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bh.copy(this.boundingSphere),bh.applyMatrix4(a),e.ray.intersectsSphere(bh)!==!1&&(Ud.copy(a).invert(),xh.copy(e.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let i=0,a=t.count;i<a;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,a=this.geometry;kd.fromBufferAttribute(a.attributes.skinIndex,e),Nd.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(Er.copy(t),t.set(0,0,0,0)):(Er.set(t.x,t.y,t.z,1),t.set(0,0,0)),Er.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Nd.getComponent(s);if(r!==0){let o=kd.getComponent(s);Fd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Fm.copy(Er).applyMatrix4(Fd),r)}}return t.isVector4&&(t.w=Er.w),t.applyMatrix4(this.bindMatrixInverse)}},Ks=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Na=class extends fn{constructor(e=null,t=1,i=1,a,s,r,o,l,c=en,h=en,d,u){super(null,r,o,l,c,h,a,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new it,Um=new it,Gr=class n{constructor(e=[],t=[]){this.uuid=qi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new it;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:Um;Od.multiplyMatrices(o,t[s]),Od.toArray(i,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Na(t,e,e,di,ni);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,a=e.bones.length;i<a;i++){let s=e.bones[i],r=t[s];r===void 0&&(Ve("Skeleton: No bone found with UUID:",s),r=new Ks),this.bones.push(r),this.boneInverses.push(new it().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let a=0,s=t.length;a<s;a++){let r=t[a];e.bones.push(r.uuid);let o=i[a];e.boneInverses.push(o.toArray())}return e}},da=class extends Ot{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new it,Bd=new it,nl=[],zd=new Ht,Om=new it,Ar=new Wt,Rr=new In,zn=class extends Wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,Om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ht),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),zd.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),Rr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(e,t){let i=this.matrixWorld,a=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(i),e.ray.intersectsSphere(Rr)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,Ls),Bd.multiplyMatrices(i,Ls),Ar.matrixWorld=Bd,Ar.raycast(e,nl);for(let r=0,o=nl.length;r<o;r++){let l=nl[r];l.instanceId=s,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(a*this.count),a,this.count,rr,ni));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=a*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ka=new In,Bm=new nt(.5,.5),il=new V,Oi=class{constructor(e=new vi,t=new vi,i=new vi,a=new vi,s=new vi,r=new vi){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],y=s[8],S=s[9],p=s[10],m=s[11],v=s[12],T=s[13],g=s[14],b=s[15];if(a[0].setComponents(c-r,f-h,m-y,b-v).normalize(),a[1].setComponents(c+r,f+h,m+y,b+v).normalize(),a[2].setComponents(c+o,f+d,m+S,b+T).normalize(),a[3].setComponents(c-o,f-d,m-S,b-T).normalize(),i)a[4].setComponents(l,u,p,g).normalize(),a[5].setComponents(c-l,f-u,m-p,b-g).normalize();else if(a[4].setComponents(c-l,f-u,m-p,b-g).normalize(),t===li)a[5].setComponents(c+l,f+u,m+p,b+g).normalize();else if(t===zs)a[5].setComponents(l,u,p,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ka.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ka.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ka)}intersectsSprite(e){Ka.center.set(0,0,0);let t=Bm.distanceTo(e.center);return Ka.radius=.7071067811865476+t,Ka.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ka)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(il.x=a.normal.x>0?e.max.x:e.min.x,il.y=a.normal.y>0?e.max.y:e.min.y,il.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hd=new it,Sl=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];Hd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new Oi),i[a].setFromProjectionMatrix(Hd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new Oi),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ys=class extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ml=new V,wl=new V,Gd=new it,Cr=new ka,al=new In,yh=new V,Vd=new V,ts=class extends Bt{constructor(e=new Vt,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,s=t.count;a<s;a++)Ml.fromBufferAttribute(t,a-1),wl.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=Ml.distanceTo(wl);e.setAttribute("lineDistance",new vt(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(a),al.radius+=s,e.ray.intersectsSphere(al)===!1)return;Gd.copy(a).invert(),Cr.copy(e.ray).applyMatrix4(Gd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,r.start),y=Math.min(h.count,r.start+r.count);for(let S=f,p=y-1;S<p;S+=c){let m=h.getX(S),v=h.getX(S+1),T=sl(this,e,Cr,l,m,v,S);T&&t.push(T)}if(this.isLineLoop){let S=h.getX(y-1),p=h.getX(f),m=sl(this,e,Cr,l,S,p,y-1);m&&t.push(m)}}else{let f=Math.max(0,r.start),y=Math.min(u.count,r.start+r.count);for(let S=f,p=y-1;S<p;S+=c){let m=sl(this,e,Cr,l,S,S+1,S);m&&t.push(m)}if(this.isLineLoop){let S=sl(this,e,Cr,l,y-1,f,y-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function sl(n,e,t,i,a,s,r){let o=n.geometry.attributes.position;if(Ml.fromBufferAttribute(o,a),wl.fromBufferAttribute(o,s),t.distanceSqToSegment(Ml,wl,yh,Vd)>i)return;yh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yh);if(!(c<e.near||c>e.far))return{distance:c,point:Vd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Wd=new V,qd=new V,Vr=class extends ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let a=0,s=t.count;a<s;a+=2)Wd.fromBufferAttribute(t,a),qd.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+Wd.distanceTo(qd);e.setAttribute("lineDistance",new vt(i,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wr=class extends ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Js=class extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jd=new it,wh=new ka,rl=new In,ol=new V,qr=class extends Bt{constructor(e=new Vt,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(a),rl.radius+=s,e.ray.intersectsSphere(rl)===!1)return;jd.copy(a).invert(),wh.copy(e.ray).applyMatrix4(jd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let y=u,S=f;y<S;y++){let p=c.getX(y);ol.fromBufferAttribute(d,p),Xd(ol,p,l,a,e,t,this)}}else{let u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let y=u,S=f;y<S;y++)ol.fromBufferAttribute(d,y),Xd(ol,y,l,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xd(n,e,t,i,a,s,r){let o=wh.distanceSqToPoint(n);if(o<t){let l=new V;wh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var jr=class extends fn{constructor(e=[],t=ls,i,a,s,r,o,l,c,h){super(e,t,i,a,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xr=class extends fn{constructor(e,t,i,a,s,r,o,l,c){super(e,t,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fa=class extends fn{constructor(e,t,i=wi,a,s,r,o=en,l=en,c,h=ua,d=1){if(h!==ua&&h!==va)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,a,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Kr=class extends fa{constructor(e,t=wi,i=ls,a,s,r=en,o=en,l,c=ua){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,a,s,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ci=class n extends Vt{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,f=0;y("z","y","x",-1,-1,i,t,e,r,s,0),y("z","y","x",1,-1,i,t,-e,r,s,1),y("x","z","y",1,1,e,i,t,a,r,2),y("x","z","y",1,-1,e,i,-t,a,r,3),y("x","y","z",1,-1,e,t,i,a,s,4),y("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(d,2));function y(S,p,m,v,T,g,b,_,x,M,D){let C=g/x,F=b/M,z=g/2,I=b/2,R=_/2,k=x+1,N=M+1,L=0,Y=0,G=new V;for(let Z=0;Z<N;Z++){let ee=Z*F-I;for(let ue=0;ue<k;ue++){let Ae=ue*C-z;G[S]=Ae*v,G[p]=ee*T,G[m]=R,c.push(G.x,G.y,G.z),G[S]=0,G[p]=0,G[m]=_>0?1:-1,h.push(G.x,G.y,G.z),d.push(ue/x),d.push(1-Z/M),L+=1}}for(let Z=0;Z<M;Z++)for(let ee=0;ee<x;ee++){let ue=u+ee+k*Z,Ae=u+ee+k*(Z+1),$=u+(ee+1)+k*(Z+1),xe=u+(ee+1)+k*Z;l.push(ue,Ae,xe),l.push(Ae,$,xe),Y+=6}o.addGroup(f,Y,D),f+=Y,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jr=class n extends Vt{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);let s=[],r=[],o=[],l=[],c=new V,h=new nt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*a;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ns=class n extends Vt{constructor(e=1,t=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),s=Math.floor(s);let h=[],d=[],u=[],f=[],y=0,S=[],p=i/2,m=0;v(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(f,2));function v(){let g=new V,b=new V,_=0,x=(t-e)/i;for(let M=0;M<=s;M++){let D=[],C=M/s,F=C*(t-e)+e;for(let z=0;z<=a;z++){let I=z/a,R=I*l+o,k=Math.sin(R),N=Math.cos(R);b.x=F*k,b.y=-C*i+p,b.z=F*N,d.push(b.x,b.y,b.z),g.set(k,x,N).normalize(),u.push(g.x,g.y,g.z),f.push(I,1-C),D.push(y++)}S.push(D)}for(let M=0;M<a;M++)for(let D=0;D<s;D++){let C=S[D][M],F=S[D+1][M],z=S[D+1][M+1],I=S[D][M+1];(e>0||D!==0)&&(h.push(C,F,I),_+=3),(t>0||D!==s-1)&&(h.push(F,z,I),_+=3)}c.addGroup(m,_,0),m+=_}function T(g){let b=y,_=new nt,x=new V,M=0,D=g===!0?e:t,C=g===!0?1:-1;for(let z=1;z<=a;z++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),y++;let F=y;for(let z=0;z<=a;z++){let R=z/a*l+o,k=Math.cos(R),N=Math.sin(R);x.x=D*N,x.y=p*C,x.z=D*k,d.push(x.x,x.y,x.z),u.push(0,C,0),_.x=k*.5+.5,_.y=N*.5*C+.5,f.push(_.x,_.y),y++}for(let z=0;z<a;z++){let I=b+z,R=F+z;g===!0?h.push(R,R+1,I):h.push(R+1,R,I),M+=3}c.addGroup(m,M,g===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$r=class n extends ns{constructor(e=1,t=1,i=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,i,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zr=class n extends Vt{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};let s=[],r=[];o(a),c(i),h(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new V,g=new V,b=new V;for(let _=0;_<t.length;_+=3)f(t[_+0],T),f(t[_+1],g),f(t[_+2],b),l(T,g,b,v)}function l(v,T,g,b){let _=b+1,x=[];for(let M=0;M<=_;M++){x[M]=[];let D=v.clone().lerp(g,M/_),C=T.clone().lerp(g,M/_),F=_-M;for(let z=0;z<=F;z++)z===0&&M===_?x[M][z]=D:x[M][z]=D.clone().lerp(C,z/F)}for(let M=0;M<_;M++)for(let D=0;D<2*(_-M)-1;D++){let C=Math.floor(D/2);D%2===0?(u(x[M][C+1]),u(x[M+1][C]),u(x[M][C])):(u(x[M][C+1]),u(x[M+1][C+1]),u(x[M+1][C]))}}function c(v){let T=new V;for(let g=0;g<s.length;g+=3)T.x=s[g+0],T.y=s[g+1],T.z=s[g+2],T.normalize().multiplyScalar(v),s[g+0]=T.x,s[g+1]=T.y,s[g+2]=T.z}function h(){let v=new V;for(let T=0;T<s.length;T+=3){v.x=s[T+0],v.y=s[T+1],v.z=s[T+2];let g=p(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;r.push(g,1-b)}y(),d()}function d(){for(let v=0;v<r.length;v+=6){let T=r[v+0],g=r[v+2],b=r[v+4],_=Math.max(T,g,b),x=Math.min(T,g,b);_>.9&&x<.1&&(T<.2&&(r[v+0]+=1),g<.2&&(r[v+2]+=1),b<.2&&(r[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function f(v,T){let g=v*3;T.x=e[g+0],T.y=e[g+1],T.z=e[g+2]}function y(){let v=new V,T=new V,g=new V,b=new V,_=new nt,x=new nt,M=new nt;for(let D=0,C=0;D<s.length;D+=9,C+=6){v.set(s[D+0],s[D+1],s[D+2]),T.set(s[D+3],s[D+4],s[D+5]),g.set(s[D+6],s[D+7],s[D+8]),_.set(r[C+0],r[C+1]),x.set(r[C+2],r[C+3]),M.set(r[C+4],r[C+5]),b.copy(v).add(T).add(g).divideScalar(3);let F=p(b);S(_,C+0,v,F),S(x,C+2,T,F),S(M,C+4,g,F)}}function S(v,T,g,b){b<0&&v.x===1&&(r[T]=v.x-1),g.x===0&&g.z===0&&(r[T]=b/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Qr=class n extends Zr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,a=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-i,0,-a,i,0,a,-i,0,a,i,-a,-i,0,-a,i,0,a,-i,0,a,i,0,-i,0,-a,i,0,-a,-i,0,a,i,0,a],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var pa=class n extends Zr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Bi=class n extends Vt{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,d=e/o,u=t/l,f=[],y=[],S=[],p=[];for(let m=0;m<h;m++){let v=m*u-r;for(let T=0;T<c;T++){let g=T*d-s;y.push(g,-v,0),S.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,g=v+c*(m+1),b=v+1+c*(m+1),_=v+1+c*m;f.push(T,g,_),f.push(g,b,_)}this.setIndex(f),this.setAttribute("position",new vt(y,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$s=class n extends Vt{constructor(e=.5,t=1,i=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:a,thetaStart:s,thetaLength:r},i=Math.max(3,i),a=Math.max(1,a);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/a,f=new V,y=new nt;for(let S=0;S<=a;S++){for(let p=0;p<=i;p++){let m=s+p/i*r;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/t+1)/2,y.y=(f.y/t+1)/2,h.push(y.x,y.y)}d+=u}for(let S=0;S<a;S++){let p=S*(i+1);for(let m=0;m<i;m++){let v=m+p,T=v,g=v+i+1,b=v+i+2,_=v+1;o.push(T,g,_),o.push(g,b,_)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var eo=class n extends Vt{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,h=[],d=new V,u=new V,f=[],y=[],S=[],p=[];for(let m=0;m<=i;m++){let v=[],T=m/i,g=r+T*o,b=e*Math.cos(g),_=Math.sqrt(e*e-b*b),x=0;m===0&&r===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let D=M/t,C=a+D*s;d.x=-_*Math.cos(C),d.y=b,d.z=_*Math.sin(C),y.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),p.push(D+x,1-T),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let T=h[m][v+1],g=h[m][v],b=h[m+1][v],_=h[m+1][v+1];(m!==0||r>0)&&f.push(T,g,_),(m!==i-1||l<Math.PI)&&f.push(g,b,_)}this.setIndex(f),this.setAttribute("position",new vt(y,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(Kd(a))a.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(Kd(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][i]=s}else e[t][i]=a.slice();else e[t][i]=a}}return e}function kn(n){let e={};for(let t=0;t<n.length;t++){let i=us(n[t]);for(let a in i)e[a]=i[a]}return e}function Kd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Wf={clone:us,merge:kn},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new Le().setHex(a.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(a.value);break;case"v3":this.uniforms[i].value=new V().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new st().fromArray(a.value);break;case"m4":this.uniforms[i].value=new it().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tl=class extends zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vn=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $a('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$a('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var El=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Pr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Vm(n){function e(a,s){return n[a]-n[s]}let t=n.length,i=new Array(t);for(let a=0;a!==t;++a)i[a]=a;return i.sort(e),i}function Yd(n,e,t){let i=n.length,a=new n.constructor(i);for(let s=0,r=0;r!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)a[r++]=n[o+l]}return a}function Wm(n,e,t,i){let a=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[a++];if(s===void 0)return;let r=s[i];if(r!==void 0)if(Array.isArray(r))do r=s[i],r!==void 0&&(e.push(s.time),t.push(...r)),s=n[a++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[i],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=n[a++];while(s!==void 0);else do r=s[i],r!==void 0&&(e.push(s.time),t.push(r)),s=n[a++];while(s!==void 0)}var Hi=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],s=t[i-1];e:{t:{let r;n:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=a,a=t[++i],e<a)break t}r=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=s,s=t[--i-1],e>=s)break t}r=i,i=0;break n}break e}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(a=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,a)}return this.interpolate_(i,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends Hi{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ya,endingEnd:Ya}}intervalChanged_(e,t,i){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ja:s=e,o=2*t-i;break;case Lr:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ja:r=e,l=2*i-t;break;case Lr:r=1,l=i+a[1]-a[0];break;default:r=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,y=(i-t)/(a-t),S=y*y,p=S*y,m=-u*p+2*u*S-u*y,v=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*y+1,T=(-1-f)*p+(1.5+f)*S+.5*y,g=f*p-f*S;for(let b=0;b!==o;++b)s[b]=m*r[h+b]+v*r[c+b]+T*r[l+b]+g*r[d+b];return s}},to=class extends Hi{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(a-t),d=1-h;for(let u=0;u!==o;++u)s[u]=r[c+u]*d+r[l+u]*h;return s}},Cl=class extends Hi{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Pl=class extends Hi{interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let y=(i-t)/(a-t),S=1-y;for(let p=0;p!==o;++p)s[p]=r[c+p]*S+r[l+p]*y;return s}let u=o*2,f=e-1;for(let y=0;y!==o;++y){let S=r[c+y],p=r[l+y],m=f*u+y*2,v=d[m],T=d[m+1],g=e*u+y*2,b=h[g],_=h[g+1],x=jm(i,t,v,b,a);s[y]=qf(x,S,T,_,p)}return s}};function qf(n,e,t,i,a){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*a}function qm(n,e,t,i,a){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(a-i)}function jm(n,e,t,i,a){let s=(n-e)/(a-e);for(let r=0;r<8;r++){let o=qf(s,e,t,i,a)-n;if(Math.abs(o)<1e-10)break;let l=qm(s,e,t,i,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Yn=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),Pr(e.settings)&&(i.settings={inTangents:Da(e.settings.inTangents,Array),outTangents:Da(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Za:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break;case Mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;Pr(this.settings)&&(Jd(this.settings.inTangents,e),Jd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;Pr(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,s=0,r=a-1;for(;s!==a&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,s=i.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(a!==void 0&&im(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===hl,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(a)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let y=0;y!==i;++y){let S=t[d+y];if(S!==t[u+y]||S!==t[f+y]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*i,u=r*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,Pr(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Jd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function $d(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Qa;var ma=class extends Yn{constructor(e,t,i){super(e,t,i)}};ma.prototype.ValueTypeName="bool";ma.prototype.ValueBufferType=Array;ma.prototype.DefaultInterpolation=Za;ma.prototype.InterpolantFactoryMethodLinear=void 0;ma.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Yn{constructor(e,t,i,a){super(e,t,i,a)}};no.prototype.ValueTypeName="color";var ga=class extends Yn{constructor(e,t,i,a){super(e,t,i,a)}};ga.prototype.ValueTypeName="number";var Il=class extends Hi{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t),c=e*o;for(let h=c+o;c!==h;c+=4)_n.slerpFlat(s,0,r,c-o,r,c,l);return s}},ba=class extends Yn{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Yn{constructor(e,t,i){super(e,t,i)}};xa.prototype.ValueTypeName="string";xa.prototype.ValueBufferType=Array;xa.prototype.DefaultInterpolation=Za;xa.prototype.InterpolantFactoryMethodLinear=void 0;xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Yn{constructor(e,t,i,a){super(e,t,i,a)}};Fa.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,i=[],a=Ec){this.name=e,this.tracks=i,this.duration=t,this.blendMode=a,this.uuid=qi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,a=1/(e.fps||1);for(let r=0,o=i.length;r!==o;++r)t.push(Km(i[r]).scale(a));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=i.length;s!==r;++s)t.push(Yn.toJSON(i[s]));return a}static CreateFromMorphTargetSequence(e,t,i,a){let s=t.length,r=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Vm(l);l=Yd(l,1,h),c=Yd(c,1,h),!a&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new ga(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let a=e;i=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<i.length;a++)if(i[a].name===t)return i[a];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let a={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let d=h[1],u=a[d];u||(a[d]=u=[]),u.push(c)}}let r=[];for(let o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],t,i));return r}resetDuration(){let e=this.tracks,t=0;for(let i=0,a=e.length;i!==a;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xm(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ga;case"vector":case"vector2":case"vector3":case"vector4":return Fa;case"color":return no;case"quaternion":return ba;case"bool":case"boolean":return ma;case"string":return xa}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Km(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xm(n.type);if(n.times===void 0){let i=[],a=[];Wm(n.keys,i,a,"value"),n.times=i,n.values=a}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Pr(n.settings)&&(t.settings={inTangents:Da(n.settings.inTangents,Float32Array),outTangents:Da(n.settings.outTangents,Float32Array)}),t}var Fi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Zd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Zd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Zd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Dl=class{constructor(e,t,i){let a=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&a.onStart!==void 0&&a.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,a.onProgress!==void 0&&a.onProgress(h,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],y=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new Dl,Gi=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,s){i.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca={},Th=class extends Error{constructor(e,t){super(e),this.response=t}},Zs=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Fi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ca[e]!==void 0){ca[e].push({onLoad:t,onProgress:i,onError:a});return}ca[e]=[],ca[e].push({onLoad:t,onProgress:i,onError:a});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ca[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,y=f!==0,S=0,p=new ReadableStream({start(m){v();function v(){d.read().then(({done:T,value:g})=>{if(T)m.close();else{S+=g.byteLength;let b=new ProgressEvent("progress",{lengthComputable:y,loaded:S,total:f});for(let _=0,x=h.length;_<x;_++){let M=h[_];M.onProgress&&M.onProgress(b)}m.enqueue(g),v()}},T=>{m.error(T)})}}});return new Response(p)}else throw new Th(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(y=>f.decode(y))}}}).then(c=>{Fi.add(`file:${e}`,c);let h=ca[e];delete ca[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ca[e];if(h===void 0)throw this.manager.itemError(e),c;delete ca[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ks=new WeakMap,Ll=class extends Gi{constructor(e){super(e)}load(e,t,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Fi.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let d=ks.get(r);d===void 0&&(d=[],ks.set(r,d)),d.push({onLoad:t,onError:a})}return r}let o=Hs("img");function l(){h(),t&&t(this);let d=ks.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}ks.delete(this),s.manager.itemEnd(e)}function c(d){h(),a&&a(d),Fi.remove(`image:${e}`);let u=ks.get(this)||[];for(let f=0;f<u.length;f++){let y=u[f];y.onError&&y.onError(d)}ks.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var io=class extends Gi{constructor(e){super(e)}load(e,t,i,a){let s=new fn,r=new Ll(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,a),s}},is=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ao=class extends is{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_h=new it,Qd=new V,ef=new V,Qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){_h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_h,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;e.coordinateSystem===zs||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ll=new V,cl=new _n,Ni=new V,so=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ll,cl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ll,cl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ia=new V,tf=new nt,nf=new nt,un=class extends so{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ia.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ia.x,Ia.y).multiplyScalar(-e/Ia.z),Ia.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ia.x,Ia.y).multiplyScalar(-e/Ia.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eh=class extends Qs{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=es*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ro=class extends is{constructor(e,t,i=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=i,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ah=class extends Qs{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},oo=class extends is{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},as=class extends so{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=i-e,r=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rh=class extends Qs{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _a=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vh=new WeakMap,lo=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Fi.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{vh.has(r)===!0?(a&&a(vh.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){a&&a(c),vh.set(l,c),Fi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ns=-90,Fs=1,er=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new un(Ns,Fs,e,t);a.layers=this.layers,this.add(a);let s=new un(Ns,Fs,e,t);s.layers=this.layers,this.add(s);let r=new un(Ns,Fs,e,t);r.layers=this.layers,this.add(r);let o=new un(Ns,Fs,e,t);o.layers=this.layers,this.add(o);let l=new un(Ns,Fs,e,t);l.layers=this.layers,this.add(l);let c=new un(Ns,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,o,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},kl=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nl=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let a,s,r;switch(t){case"quaternion":a=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":a=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:a=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=a,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,a=this.valueSize,s=e*a+a,r=this.cumulativeWeight;if(r===0){for(let o=0;o!==a;++o)i[s+o]=i[o];r=t}else{r+=t;let o=t/r;this._mixBufferRegion(i,s,0,o,a)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,a=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,a,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,a=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(i,a,l,1-s,t)}r>0&&this._mixBufferRegionAdditive(i,a,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,a);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,a=i*this._origIndex;e.getValue(t,a);for(let s=i,r=a;s!==r;++s)t[s]=t[a+s%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,a,s){if(a>=.5)for(let r=0;r!==s;++r)e[t+r]=e[i+r]}_slerp(e,t,i,a){_n.slerpFlat(e,t,e,t,e,i,a)}_slerpAdditive(e,t,i,a,s){let r=this._workIndex*s;_n.multiplyQuaternionsFlat(e,r,e,t,e,i),_n.slerpFlat(e,t,e,t,e,r,a)}_lerp(e,t,i,a,s){let r=1-a;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*r+e[i+o]*a}}_lerpAdditive(e,t,i,a,s){for(let r=0;r!==s;++r){let o=t+r;e[o]=e[o]+e[i+r]*a}}},cu="\\[\\]\\.:\\/",Ym=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",Jm="[^"+cu.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",hu),Zm=/(WCOD+)?/.source.replace("WCOD",Jm),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),tg=new RegExp("^"+$m+Zm+Qm+eg+"$"),ng=["material","materials","bones","map"],Ch=class{constructor(e,t,i){let a=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=i.length;a!==s;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){let t=tg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=i.nodeName.substring(a+1);ng.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[a];if(r===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Ch;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fl=class{constructor(e,t,i=null,a=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=a;let s=t.tracks,r=s.length,o=new Array(r),l={endingStart:Ya,endingEnd:Ya};for(let c=0;c!==r;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Tc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let a=this._clip.duration,s=e._clip.duration,r=s/a,o=a/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let a=this._mixer,s=a.time,r=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=a._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+i,c[0]=e/r,c[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,a){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let r=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Pf:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(r),c[h].accumulateAdditive(o);break;case Ec:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(r),c[h].accumulate(a,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let a=i.evaluate(e)[0];t*=a,e>i.parameterPositions[1]&&(this.stopFading(),a===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let a=i.evaluate(e)[0];t*=a,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,a=this.time+e,s=this._loopCount,r=i===Cf;if(e===0)return s===-1?a:r&&(s&1)===1?t-a:a;if(i===wc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(a>=t)a=t;else if(a<0)a=0;else{this.time=a;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),a>=t||a<0){let o=Math.floor(a/t);a-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,a=e>0?t:0,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=a,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=a;if(r&&(s&1)===1)return t-a}return a}_setEndings(e,t,i){let a=this._interpolantSettings;i?(a.endingStart=Ja,a.endingEnd=Ja):(e?a.endingStart=this.zeroSlopeAtStart?Ja:Ya:a.endingStart=Lr,t?a.endingEnd=this.zeroSlopeAtEnd?Ja:Ya:a.endingEnd=Lr)}_scheduleFading(e,t,i){let a=this._mixer,s=a.time,r=this._weightInterpolant;r===null&&(r=a._lendControlInterpolant(),this._weightInterpolant=r);let o=r.parameterPositions,l=r.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=i,this}},ig=new Float32Array(1),co=class extends Si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,a=e._clip.tracks,s=a.length,r=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==s;++d){let u=a[d],f=u.name,y=h[f];if(y!==void 0)++y.referenceCount,r[d]=y;else{if(y=r[d],y!==void 0){y._cacheIndex===null&&(++y.referenceCount,this._addInactiveBinding(y,l,f));continue}let S=t&&t._propertyBindings[d].binding.parsedPath;y=new Nl(Dt.create(i,f,S),u.ValueTypeName,u.getValueSize()),++y.referenceCount,this._addInactiveBinding(y,l,f),r[d]=y}o[d].resultBuffer=y.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,a=e._clip.uuid,s=this._actionsByClip[a];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,a,i)}let t=e._propertyBindings;for(let i=0,a=t.length;i!==a;++i){let s=t[i];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,a=t.length;i!==a;++i){let s=t[i];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let a=this._actions,s=this._actionsByClip,r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{let o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=a.length,a.push(e),r.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],a=e._cacheIndex;i._cacheIndex=a,t[a]=i,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,o=r[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete r[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,a=t.length;i!==a;++i){let s=t[i];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,a=this._nActiveActions++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=i,t[i]=s}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,a=--this._nActiveActions,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=i,t[i]=s}_addInactiveBinding(e,t,i){let a=this._bindingsByRootAndName,s=this._bindings,r=a[t];r===void 0&&(r={},a[t]=r),r[i]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,a=i.rootNode.uuid,s=i.path,r=this._bindingsByRootAndName,o=r[a],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete r[a]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,a=this._nActiveBindings++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=i,t[i]=s}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,a=--this._nActiveBindings,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=i,t[i]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new to(new Float32Array(2),new Float32Array(2),1,ig),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,a=--this._nActiveControlInterpolants,s=t[a];e.__cacheIndex=a,t[a]=e,s.__cacheIndex=i,t[i]=s}clipAction(e,t,i){let a=t||this._root,s=a.uuid,r=typeof e=="string"?ya.findByName(a,e):e,o=r!==null?r.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(r!==null?i=r.blendMode:i=Ec),l!==void 0){let d=l.actionByRoot[s];if(d!==void 0&&d.blendMode===i)return d;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;let h=new Fl(this,r,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let i=t||this._root,a=i.uuid,s=typeof e=="string"?ya.findByName(i,e):e,r=s?s.uuid:e,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[a]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,a=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(a,e,s,r);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,a=this._actionsByClip,s=a[i];if(s!==void 0){let r=s.knownActions;for(let o=0,l=r.length;o!==l;++o){let c=r[o];this._deactivateAction(c);let h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete a[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let r in i){let o=i[r].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let a=this._bindingsByRootAndName,s=a[t];if(s!==void 0)for(let r in s){let o=s[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var af=new it,ho=class{constructor(e,t,i=0,a=1/0){this.ray=new ka(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return af.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(af),this}intersectObject(e,t=!0,i=[]){return Ph(e,this,i,t),i.sort(sf),i}intersectObjects(e,t=!0,i=[]){for(let a=0,s=e.length;a<s;a++)Ph(e[a],this,i,t);return i.sort(sf),i}};function sf(n,e){return n.distance-e.distance}function Ph(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Ph(s[r],e,t,!0)}}var uo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ve("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var gu=class gu{constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=a,this}};gu.prototype.isMatrix2=!0;var Ih=gu;function uu(n,e,t,i){let a=ag(i);switch(t){case Jh:return n*e;case rr:return n*e/a.components*a.byteLength;case ql:return n*e/a.components*a.byteLength;case Ua:return n*e*2/a.components*a.byteLength;case jl:return n*e*2/a.components*a.byteLength;case $h:return n*e*3/a.components*a.byteLength;case di:return n*e*4/a.components*a.byteLength;case Xl:return n*e*4/a.components*a.byteLength;case mo:case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bo:case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yl:case $l:return Math.max(n,16)*Math.max(e,8)/4;case Kl:case Jl:return Math.max(n,8)*Math.max(e,8)/2;case Zl:case Ql:case tc:case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ec:case yo:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xc:case yc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _o:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(n){switch(n){case Ln:case jh:return{byteLength:1,components:1};case sr:case Xh:case Ti:return{byteLength:2,components:1};case Vl:case Wl:return{byteLength:2,components:4};case wi:case Gl:case ni:return{byteLength:4,components:1};case Kh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pp(){let n=null,e=!1,t=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function rg(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,y)=>f.start-y.start);let u=0;for(let f=1;f<d.length;f++){let y=d[u],S=d[f];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++u,d[u]=S)}d.length=u+1;for(let f=0,y=d.length;f<y;f++){let S=d[f];n.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,a0=`uniform sampler2D dfgLUT;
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#ifdef USE_TRANSMISSION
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`uniform float backgroundBlurriness;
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
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,db=`#include <common>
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
}`,fb=`#if DEPTH_PACKING == 3200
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
}`,pb=`#define DISTANCE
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
}`,mb=`#define DISTANCE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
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
}`,yb=`uniform vec3 diffuse;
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
}`,_b=`#include <common>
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
}`,vb=`uniform vec3 diffuse;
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
}`,Sb=`#define LAMBERT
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
}`,Mb=`#define LAMBERT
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
}`,wb=`#define MATCAP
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
}`,Tb=`#define MATCAP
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
}`,Eb=`#define NORMAL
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
}`,Ab=`#define NORMAL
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
}`,Rb=`#define PHONG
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
}`,Cb=`#define PHONG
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
}`,Db=`#define TOON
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
}`,Lb=`#define TOON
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
}`,kb=`uniform float size;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Fb=`#include <common>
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
}`,Ub=`uniform vec3 color;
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
}`,Ob=`uniform float rotation;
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
}`,Bb=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:og,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:bg,beginnormal_vertex:xg,bsdfs:yg,iridescence_fragment:_g,bumpmap_pars_fragment:vg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Tg,color_fragment:Eg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Dg,displacementmap_vertex:Lg,emissivemap_fragment:kg,emissivemap_pars_fragment:Ng,colorspace_fragment:Fg,colorspace_pars_fragment:Ug,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Zg,envmap_vertex:Gg,fog_vertex:Vg,fog_pars_vertex:Wg,fog_fragment:qg,fog_pars_fragment:jg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:Kg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Jg,lights_pars_begin:$g,lights_toon_fragment:Qg,lights_toon_pars_fragment:e0,lights_phong_fragment:t0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:a0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:o0,lightprobes_pars_fragment:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:d0,map_fragment:f0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:x0,morphinstance_vertex:y0,morphcolor_vertex:_0,morphnormal_vertex:v0,morphtarget_pars_vertex:S0,morphtarget_vertex:M0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:E0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:L0,opaque_fragment:k0,packing:N0,premultiplied_alpha_fragment:F0,project_vertex:U0,dithering_fragment:O0,dithering_pars_fragment:B0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:V0,shadowmap_vertex:W0,shadowmask_pars_fragment:q0,skinbase_vertex:j0,skinning_pars_vertex:X0,skinning_vertex:K0,skinnormal_vertex:Y0,specularmap_fragment:J0,specularmap_pars_fragment:$0,tonemapping_fragment:Z0,tonemapping_pars_fragment:Q0,transmission_fragment:eb,transmission_pars_fragment:tb,uv_pars_fragment:nb,uv_pars_vertex:ib,uv_vertex:ab,worldpos_vertex:sb,background_vert:rb,background_frag:ob,backgroundCube_vert:lb,backgroundCube_frag:cb,cube_vert:hb,cube_frag:ub,depth_vert:db,depth_frag:fb,distance_vert:pb,distance_frag:mb,equirect_vert:gb,equirect_frag:bb,linedashed_vert:xb,linedashed_frag:yb,meshbasic_vert:_b,meshbasic_frag:vb,meshlambert_vert:Sb,meshlambert_frag:Mb,meshmatcap_vert:wb,meshmatcap_frag:Tb,meshnormal_vert:Eb,meshnormal_frag:Ab,meshphong_vert:Rb,meshphong_frag:Cb,meshphysical_vert:Pb,meshphysical_frag:Ib,meshtoon_vert:Db,meshtoon_frag:Lb,points_vert:kb,points_frag:Nb,shadow_vert:Fb,shadow_frag:Ub,sprite_vert:Ob,sprite_frag:Bb},De={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Xi={basic:{uniforms:kn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:kn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:kn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:kn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:kn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Le(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:kn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:kn([De.points,De.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:kn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:kn([De.common,De.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:kn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:kn([De.sprite,De.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:kn([De.common,De.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:kn([De.lights,De.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Xi.physical={uniforms:kn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Pc={r:0,b:0,g:0},zb=new it,mp=new st;mp.set(-1,0,0,0,1,0,0,0,1);function Hb(n,e,t,i,a,s){let r=new Le(0),o=a===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let g=v.backgroundBlurriness>0;T=e.get(T,g)}return T}function y(v){let T=!1,g=f(v);g===null?p(r,o):g&&g.isColor&&(p(g,1),T=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(v,T){let g=f(T);g&&g.isCubeTexture?(c===void 0&&(c=new Wt(new ci(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:us(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zb.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=dt.getTransfer(g.colorSpace)!==At,(h!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Wt(new Bi(2,2),new zi({name:"BackgroundMaterial",uniforms:us(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=dt.getTransfer(g.colorSpace)!==At,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,T){v.getRGB(Pc,lu(n)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,T,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,T=1){r.set(v),o=T,p(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(r,o)},render:y,addToRenderList:S,dispose:m}}function Gb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=u(null),s=a,r=!1;function o(F,z,I,R,k){let N=!1,L=d(F,R,I,z);s!==L&&(s=L,c(s.object)),N=f(F,R,I,k),N&&y(F,R,I,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,g(F,z,I,R),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function d(F,z,I,R){let k=R.wireframe===!0,N=i[z.id];N===void 0&&(N={},i[z.id]=N);let L=F.isInstancedMesh===!0?F.id:0,Y=N[L];Y===void 0&&(Y={},N[L]=Y);let G=Y[I.id];G===void 0&&(G={},Y[I.id]=G);let Z=G[k];return Z===void 0&&(Z=u(l()),G[k]=Z),Z}function u(F){let z=[],I=[],R=[];for(let k=0;k<t;k++)z[k]=0,I[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:I,attributeDivisors:R,object:F,attributes:{},index:null}}function f(F,z,I,R){let k=s.attributes,N=z.attributes,L=0,Y=I.getAttributes();for(let G in Y)if(Y[G].location>=0){let ee=k[G],ue=N[G];if(ue===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(ue=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(ue=F.instanceColor)),ee===void 0||ee.attribute!==ue||ue&&ee.data!==ue.data)return!0;L++}return s.attributesNum!==L||s.index!==R}function y(F,z,I,R){let k={},N=z.attributes,L=0,Y=I.getAttributes();for(let G in Y)if(Y[G].location>=0){let ee=N[G];ee===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor));let ue={};ue.attribute=ee,ee&&ee.data&&(ue.data=ee.data),k[G]=ue,L++}s.attributes=k,s.attributesNum=L,s.index=R}function S(){let F=s.newAttributes;for(let z=0,I=F.length;z<I;z++)F[z]=0}function p(F){m(F,0)}function m(F,z){let I=s.newAttributes,R=s.enabledAttributes,k=s.attributeDivisors;I[F]=1,R[F]===0&&(n.enableVertexAttribArray(F),R[F]=1),k[F]!==z&&(n.vertexAttribDivisor(F,z),k[F]=z)}function v(){let F=s.newAttributes,z=s.enabledAttributes;for(let I=0,R=z.length;I<R;I++)z[I]!==F[I]&&(n.disableVertexAttribArray(I),z[I]=0)}function T(F,z,I,R,k,N,L){L===!0?n.vertexAttribIPointer(F,z,I,k,N):n.vertexAttribPointer(F,z,I,R,k,N)}function g(F,z,I,R){S();let k=R.attributes,N=I.getAttributes(),L=z.defaultAttributeValues;for(let Y in N){let G=N[Y];if(G.location>=0){let Z=k[Y];if(Z===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),Z!==void 0){let ee=Z.normalized,ue=Z.itemSize,Ae=e.get(Z);if(Ae===void 0)continue;let $=Ae.buffer,xe=Ae.type,de=Ae.bytesPerElement,Ie=xe===n.INT||xe===n.UNSIGNED_INT||Z.gpuType===Gl;if(Z.isInterleavedBufferAttribute){let Ce=Z.data,Ye=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,kt=Z.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let Je=0;Je<G.locationSize;Je++)m(G.location+Je,Ce.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let Je=0;Je<G.locationSize;Je++)p(G.location+Je);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Je=0;Je<G.locationSize;Je++)T(G.location+Je,ue/G.locationSize,xe,ee,Ye*de,(kt+ue/G.locationSize*Je)*de,Ie)}else{if(Z.isInstancedBufferAttribute){for(let Ce=0;Ce<G.locationSize;Ce++)m(G.location+Ce,Z.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)p(G.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ce=0;Ce<G.locationSize;Ce++)T(G.location+Ce,ue/G.locationSize,xe,ee,ue*de,ue/G.locationSize*Ce*de,Ie)}}else if(L!==void 0){let ee=L[Y];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(G.location,ee);break;case 3:n.vertexAttrib3fv(G.location,ee);break;case 4:n.vertexAttrib4fv(G.location,ee);break;default:n.vertexAttrib1fv(G.location,ee)}}}}v()}function b(){D();for(let F in i){let z=i[F];for(let I in z){let R=z[I];for(let k in R){let N=R[k];for(let L in N)h(N[L].object),delete N[L];delete R[k]}}delete i[F]}}function _(F){if(i[F.id]===void 0)return;let z=i[F.id];for(let I in z){let R=z[I];for(let k in R){let N=R[k];for(let L in N)h(N[L].object),delete N[L];delete R[k]}}delete i[F.id]}function x(F){for(let z in i){let I=i[z];for(let R in I){let k=I[R];if(k[F.id]===void 0)continue;let N=k[F.id];for(let L in N)h(N[L].object),delete N[L];delete k[F.id]}}}function M(F){for(let z in i){let I=i[z],R=F.isInstancedMesh===!0?F.id:0,k=I[R];if(k!==void 0){for(let N in k){let L=k[N];for(let Y in L)h(L[Y].object),delete L[Y];delete k[N]}delete I[R],Object.keys(I).length===0&&delete i[z]}}}function D(){C(),r=!0,s!==a&&(s=a,c(s.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:p,disableUnusedAttributes:v}}function Vb(n,e,t){let i;function a(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Wb(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(x){return!(x!==di&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==ni&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:g,maxSamples:b,samples:_}}function qb(n){let e=this,t=null,i=0,a=!1,s=!1,r=new vi,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||a;return a=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let y=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!a||y===null||y.length===0||s&&!p)s?h(null):c();else{let v=s?0:i,T=v*4,g=m.clippingState||null;l.value=g,g=h(y,u,T,f);for(let b=0;b!==T;++b)g[b]=t[b];m.clippingState=g,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,y){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,y!==!0||p===null){let m=f+S*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,g=f;T!==S;++T,g+=4)r.copy(d[T]).applyMatrix4(v,o),r.normal.toArray(p,g),p[g+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var wo=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new jr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ci(5,5,5),s=new zi({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:rs});s.uniforms.tEquirect.value=t;let r=new Wt(a,s),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=tn),new er(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}},Xf=256,jb=3,Xb=20,gp=256,bp=16,Kb=3,Yb=new V,Jb=new Le,Dc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new er(1,10,null),this._boxMesh=new Wt(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){let{size:r=256,position:o=Yb}=s,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,y=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Jb));let p=new er(i,a,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=y,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xf,su(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===ir?this._setSize(e.image.length===0?Xf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kf(e,!1,!1),i=Math.log2(e)-jb;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ls||e.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$b(),this._integrationMaterial=Zb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/bp);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-Kb)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qb());let i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}};function Kf(n,e,t){return new wo(n,{minFilter:ui,generateMipmaps:e,type:Ti,colorSpace:Bn,depthBuffer:t})}function To(n,e,t){return new zi({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Gn,blending:rs,depthTest:!1,depthWrite:!1})}function $b(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function Zb(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bp}},`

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
	`)}function Qb(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xb}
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
	`)}function Yf(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jf(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ex(n){let e=new WeakMap,t=new WeakMap,i=null;function a(u,f=!1){return u==null?null:f?r(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Bl||f===zl)if(e.has(u)){let y=e.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let S=new wo(y.height);return S.fromEquirectangularTexture(n,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,y=f===Bl||f===zl,S=f===ls||f===ir;if(y||S){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Dc(n)),p=y?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return y&&v&&v.height>0||S&&v&&l(v)?(i===null&&(i=new Dc(n)),p=y?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Bl?u.mapping=ls:f===zl&&(u.mapping=ir),u}function l(u){let f=0,y=6;for(let S=0;S<y;S++)u[S]!==void 0&&f++;return f===y}function c(u){let f=u.target;f.removeEventListener("dispose",c);let y=e.get(f);y!==void 0&&(e.delete(f),y.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let y=t.get(f);y!==void 0&&(t.delete(f),y.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function tx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&$a("WebGLRenderer: "+i+" extension not supported."),a}}}function nx(n,e,t,i){let a={},s=new WeakMap,r=new FinalizationRegistry(y=>delete a[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let p in y.attributes)e.remove(y.attributes[p]);y.removeEventListener("dispose",o),delete a[y.id],r.unregister(y);let S=s.get(y);S&&(e.remove(S),s.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,S){return a[S.id]!==void 0||(S.addEventListener("dispose",o),a[S.id]=new WeakRef(S),r.register(S,S.id,S),t.memory.geometries++),S}function h(y){let S=y.attributes;for(let p in S)e.update(S[p],n.ARRAY_BUFFER)}function d(y){let S=y.index,p=y.attributes.position,m=0;if(p===void 0)return;let v=S!==null?S.array.length:p.array.length/3-1,T=p.count>=65535?zr:Br,g=new T(Math.ceil(v/3)*6,1),b=g.array;if(S!==null){let x=S.array;m=S.version;for(let M=0,D=0;M<v;M+=3){let C=x[M+0],F=x[M+1],z=x[M+2];b[D++]=C,b[D++]=F,b[D++]=F,b[D++]=z,b[D++]=z,b[D++]=C}}else{m=p.version;for(let x=0,M=0;x<v;x+=3){let D=x+0,C=x+1,F=x+2;b[M++]=D,b[M++]=C,b[M++]=C,b[M++]=F,b[M++]=F,b[M++]=D}}g.version=m;let _=s.get(y);_&&e.remove(_),s.set(y,g)}function u(y){let S=s.get(y);if(S){let p=y.index;p!==null&&S.version<p.version&&d(y)}else d(y);return s.get(y)}function f(){for(let y in a){let S=a[y].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ix(n,e,t){let i;function a(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*r),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,s,d*r,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let S=0;for(let p=0;p<f;p++)S+=u[p];t.update(S,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ax(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Qe("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function sx(n,e,t){let i=new WeakMap,a=new Pt;function s(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let D=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),y===!0&&(T=2),S===!0&&(T=3);let g=o.attributes.position.count*T,b=1;g>e.maxTextureSize&&(b=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let _=new Float32Array(g*b*4*d),x=new Fr(_,g,b,d);x.type=ni,x.needsUpdate=!0;let M=T*4;for(let C=0;C<d;C++){let F=p[C],z=m[C],I=v[C],R=g*b*4*C;for(let k=0;k<F.count;k++){let N=k*M;f===!0&&(a.fromBufferAttribute(F,k),_[R+N+0]=a.x,_[R+N+1]=a.y,_[R+N+2]=a.z,_[R+N+3]=0),y===!0&&(a.fromBufferAttribute(z,k),_[R+N+4]=a.x,_[R+N+5]=a.y,_[R+N+6]=a.z,_[R+N+7]=0),S===!0&&(a.fromBufferAttribute(I,k),_[R+N+8]=a.x,_[R+N+9]=a.y,_[R+N+10]=a.z,_[R+N+11]=I.itemSize===4?a.w:1)}}u={count:d,texture:x,size:new nt(g,b)},i.set(o,u),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function rx(n,e,t,i,a){let s=new WeakMap;function r(c){let h=a.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var ox={[Bh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function lx(n,e,t,i,a,s){let r=new ti(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Vt;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let d=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Wt(h,d),f=new as(-1,1,1,-1,0,1),y=null,S=null,p=!1,m,v=null,T=[],g=!1;this.setSize=function(b,_){r.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let x=0;x<T.length;x++){let M=T[x];M.setSize&&M.setSize(b,_)}},this.setEffects=function(b){T=b,g=T.length>0&&T[0].isRenderPass===!0;let _=r.width,x=r.height;T.length>0&&o===null&&(o=new ti(_,x,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new ti(_,x,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let M=a===!0&&T.some(D=>D.needsDepthTexture===!0);M!==(r.depthTexture!==null)&&(M===!0&&c===null&&(c=new fa(_,x),s===!0&&(c.format=va,c.type=hs)),r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M);for(let D=0;D<T.length;D++){let C=T[D];C.setSize&&C.setSize(_,x),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===Wi&&T.length===0)return!1;if(v=_,_!==null){let x=_.width,M=_.height;(r.width!==x||r.height!==M)&&this.setSize(x,M)}return g===!1&&b.setRenderTarget(r),m=b.toneMapping,b.toneMapping=Wi,!0},this.hasRenderPass=function(){return g},this.end=function(b,_){b.toneMapping=m,p=!0;let x=r,M=o;for(let D=0;D<T.length;D++){let C=T[D];C.enabled!==!1&&(C.render(b,M,x,_),C.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(y!==b.outputColorSpace||S!==b.toneMapping){y=b.outputColorSpace,S=b.toneMapping,d.defines={},dt.getTransfer(y)===At&&(d.defines.SRGB_TRANSFER="");let D=ox[S];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var xp=new fn,yp=new fa(1,1),_p=new Kr(1),vp=new Fr,Sp=new vl,Mp=new jr,$f=[],Zf=[],Qf=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function cr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,s=$f[a];if(s===void 0&&(s=new Float32Array(a),$f[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kc(n,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),mn(t,i)}}function px(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),mn(t,i)}}function mx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Qf.set(i),n.uniformMatrix4fv(this.addr,!1,Qf),mn(t,i)}}function gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function _x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function Sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function Mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function Nc(n){return n.version===0&&(n.compareFunction=tu,n.needsUpdate=!0),n}function wx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?s=Nc(yp):s=xp,t.setTexture2D(e||s,a)}function Tx(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Sp,a)}function Ex(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Nc(_p):s=Mp,t.setTextureCube(e||s,a)}function Ax(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||vp,a)}function Rx(n){switch(n){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return dx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return bx;case 35668:case 35672:return xx;case 35669:case 35673:return yx;case 5125:return _x;case 36294:return vx;case 36295:return Sx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Ax}}function Cx(n,e){n.uniform1fv(this.addr,e)}function Px(n,e){let t=cr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ix(n,e){let t=cr(e,this.size,3);n.uniform3fv(this.addr,t)}function Dx(n,e){let t=cr(e,this.size,4);n.uniform4fv(this.addr,t)}function Lx(n,e){let t=cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kx(n,e){let t=cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nx(n,e){let t=cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fx(n,e){n.uniform1iv(this.addr,e)}function Ux(n,e){n.uniform2iv(this.addr,e)}function Ox(n,e){n.uniform3iv(this.addr,e)}function Bx(n,e){n.uniform4iv(this.addr,e)}function zx(n,e){n.uniform1uiv(this.addr,e)}function Hx(n,e){n.uniform2uiv(this.addr,e)}function Gx(n,e){n.uniform3uiv(this.addr,e)}function Vx(n,e){n.uniform4uiv(this.addr,e)}function Wx(n,e,t){let i=this.cache,a=e.length,s=kc(t,a);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Nc(yp):r=xp;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function qx(n,e,t){let i=this.cache,a=e.length,s=kc(t,a);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Sp,s[r])}function jx(n,e,t){let i=this.cache,a=e.length,s=kc(t,a);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nc(_p):r=Mp;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function Xx(n,e,t){let i=this.cache,a=e.length,s=kc(t,a);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||vp,s[r])}function Kx(n){switch(n){case 5126:return Cx;case 35664:return Px;case 35665:return Ix;case 35666:return Dx;case 35674:return Lx;case 35675:return kx;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ux;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Hx;case 36295:return Gx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Xx}}var yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}},_u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],i)}}},bu=/(\w+)(\])?(\[|\.)?/g;function np(n,e){n.seq.push(e),n.map[e.id]=e}function Yx(n,e,t){let i=n.name,a=i.length;for(bu.lastIndex=0;;){let s=bu.exec(i),r=bu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){np(t,c===void 0?new yu(o,n,e):new _u(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new vu(o),np(t,d)),t=d}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Yx(o,l,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){let s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&i.push(r)}return i}};function ip(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Jx=37297,$x=0;function Zx(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var ap=new st;function Qx(n){dt._getMatrix(ap,dt.workingColorSpace,n);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case kr:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Zx(n.getShaderSource(e),o)}else return s}function ey(n,e){let t=Qx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ty={[Bh]:"Linear",[zh]:"Reinhard",[Hh]:"Cineon",[po]:"ACESFilmic",[Vh]:"AgX",[Wh]:"Neutral",[Gh]:"Custom"};function ny(n,e){let t=ty[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new V;function iy(){dt.getLuminanceCoefficients(Ic);let n=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function sy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ry(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let s=n.getActiveAttrib(e,a),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Mo(n){return n!==""}function rp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function op(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(oy,ly)}function ly(n,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Su(t)}var cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(cy,hy)}function hy(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function cp(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var uy={[fo]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function dy(n){return uy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fy={[ir]:"ENVMAP_MODE_REFRACTION"};function py(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var my={[Oh]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function gy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":my[n.combine]||"ENVMAP_BLENDING_NONE"}function by(n,e,t,i){let a=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,l=dy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=py(t),d=gy(t),u=ay(t),f=sy(s),y=a.createProgram(),S,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mo).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(S=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Wi?ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,ey("linearToOutputTexel",t.outputColorSpace),iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),r=Su(r),r=rp(r,t),r=op(r,t),o=Su(o),o=rp(o,t),o=op(o,t),r=lp(r),o=lp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+S+r,T=m+p+o,g=ip(a,a.VERTEX_SHADER,v),b=ip(a,a.FRAGMENT_SHADER,T);a.attachShader(y,g),a.attachShader(y,b),t.index0AttributeName!==void 0?a.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function _(C){if(n.debug.checkShaderErrors){let F=a.getProgramInfoLog(y)||"",z=a.getShaderInfoLog(g)||"",I=a.getShaderInfoLog(b)||"",R=F.trim(),k=z.trim(),N=I.trim(),L=!0,Y=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,y,g,b);else{let G=sp(a,g,"vertex"),Z=sp(a,b,"fragment");Qe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+G+`
`+Z)}else R!==""?Ve("WebGLProgram: Program Info Log:",R):(k===""||N==="")&&(Y=!1);Y&&(C.diagnostics={runnable:L,programLog:R,vertexShader:{log:k,prefix:S},fragmentShader:{log:N,prefix:p}})}a.deleteShader(g),a.deleteShader(b),x=new lr(a,y),M=ry(a,y)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(y,Jx)),D},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$x++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=g,this.fragmentShader=b,this}var xy=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wu(e),t.set(e,i)),i}},wu=class{constructor(e){this.id=xy++,this.code=e,this.usedTimes=0}};function yy(n){return n===Ua||n===yo||n===_o}function _y(n,e,t,i,a,s){let r=new Ws,o=new Mu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,M,D,C,F,z){let I=C.fog,R=F.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||k,N),Y=u[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ee=Z!==void 0?Z.length:0,ue=0;R.morphAttributes.position!==void 0&&(ue=1),R.morphAttributes.normal!==void 0&&(ue=2),R.morphAttributes.color!==void 0&&(ue=3);let Ae,$,xe,de;if(Y){let A=Xi[Y];Ae=A.vertexShader,$=A.fragmentShader}else{Ae=x.vertexShader,$=x.fragmentShader;let A=o.getVertexShaderStage(x),B=o.getFragmentShaderStage(x);o.update(x,A,B),xe=A.id,de=B.id}let Ie=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Ye=F.isInstancedMesh===!0,kt=F.isBatchedMesh===!0,Je=!!x.map,St=!!x.matcap,Ct=!!L,ut=Ct&&L.isPMREMTexture===!0,cn=!!x.aoMap,Jt=!!x.lightMap,En=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,si=!!x.displacementMap,$t=!!x.emissiveMap,qn=!!x.metalnessMap,jn=!!x.roughnessMap,Xn=x.anisotropy>0,H=x.clearcoat>0,Fn=x.diffuseRoughness>0,Nt=x.dispersion>0,Ft=x.retroreflectivity>0,Pe=x.iridescence>0,Zt=x.sheen>0,Xe=x.transmission>0,Ze=Xn&&!!x.anisotropyMap,P=H&&!!x.clearcoatMap,E=H&&!!x.clearcoatNormalMap,j=H&&!!x.clearcoatRoughnessMap,he=Fn&&!!x.diffuseRoughnessMap,re=Pe&&!!x.iridescenceMap,ye=Pe&&!!x.iridescenceThicknessMap,Re=Zt&&!!x.sheenColorMap,te=Zt&&!!x.sheenRoughnessMap,ne=!!x.specularMap,_e=!!x.specularColorMap,U=!!x.specularIntensityMap,ie=Xe&&!!x.transmissionMap,Q=Xe&&!!x.thicknessMap,ve=!!x.gradientMap,be=!!x.alphaMap,Se=x.alphaTest>0,Ge=!!x.alphaHash,lt=!!x.extensions,fe=Wi;x.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(fe=n.toneMapping);let qe=ut?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ot={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Ae,fragmentShader:$,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:kt,batchingColor:kt&&F._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&F.instanceColor!==null,instancingMorph:Ye&&F.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Je,matcap:St,envMap:Ct,envMapMode:Ct&&L.mapping,envMapPMREM:ut,envMapMaxLod:ut?qe.length-1:null,envMapSize:ut?qe[0].width:null,aoMap:cn,lightMap:Jt,bumpMap:En,normalMap:Mt,displacementMap:si,emissiveMap:$t,normalMapObjectSpace:Mt&&x.normalMapType===Df,normalMapTangentSpace:Mt&&x.normalMapType===Ac,packedNormalMap:Mt&&x.normalMapType===Ac&&yy(x.normalMap.format),metalnessMap:qn,roughnessMap:jn,anisotropy:Xn,anisotropyMap:Ze,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:Fn,diffuseRoughnessMap:he,dispersion:Nt,retroreflection:Ft,iridescence:Pe,iridescenceMap:re,iridescenceThicknessMap:ye,sheen:Zt,sheenColorMap:Re,sheenRoughnessMap:te,specularMap:ne,specularColorMap:_e,specularIntensityMap:U,transmission:Xe,transmissionMap:ie,thicknessMap:Q,gradientMap:ve,opaque:x.transparent===!1&&x.blending===nr&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:Se,alphaHash:Ge,combine:x.combine,mapUv:Je&&f(x.map.channel),aoMapUv:cn&&f(x.aoMap.channel),lightMapUv:Jt&&f(x.lightMap.channel),bumpMapUv:En&&f(x.bumpMap.channel),normalMapUv:Mt&&f(x.normalMap.channel),displacementMapUv:si&&f(x.displacementMap.channel),emissiveMapUv:$t&&f(x.emissiveMap.channel),metalnessMapUv:qn&&f(x.metalnessMap.channel),roughnessMapUv:jn&&f(x.roughnessMap.channel),anisotropyMapUv:Ze&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(x.sheenRoughnessMap.channel),specularMapUv:ne&&f(x.specularMap.channel),specularColorMapUv:_e&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:ie&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:be&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Mt||Xn),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(Je||be),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ce,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ue,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.filter(A=>A.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Je&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:$t&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hi,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function S(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(M,x),m(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function v(x){let M=u[x.type],D;if(M){let C=Xi[M];D=Wf.clone(C.uniforms)}else D=x.uniforms;return D}function T(x,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new by(n,M,x,a),c.push(D),h.set(M,D)),D}function g(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function _(){o.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:v,acquireProgram:T,releaseProgram:g,releaseShaderCache:b,programs:c,dispose:_}}function vy(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function Sy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function up(){let n=[],e=0,t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,y,S,p,m){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:y,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:m},n[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=y,v.materialVariant=r(u),v.groupOrder=S,v.renderOrder=u.renderOrder,v.z=p,v.group=m),e++,v}function l(u,f,y,S,p,m,v){v.reversedDepth===!0&&(p=-p);let T=o(u,f,y,S,p,m);y.transmission>0?i.push(T):y.transparent===!0?a.push(T):t.push(T)}function c(u,f,y,S,p,m){let v=o(u,f,y,S,p,m);y.transmission>0?i.unshift(v):y.transparent===!0?a.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||Sy),i.length>1&&i.sort(f||hp),a.length>1&&a.sort(f||hp)}function d(){for(let u=e,f=n.length;u<f;u++){let y=n[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:d,sort:h}}function My(){let n=new WeakMap;function e(i,a){let s=n.get(i),r;return s===void 0?(r=new up,n.set(i,[r])):a>=s.length?(r=new up,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function wy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Le};break;case"SpotLight":t={position:new V,direction:new V,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function Ty(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ey=0;function Ay(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ry(n){let e=new wy,t=Ty(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let a=new V,s=new it,r=new it;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let f=0,y=0,S=0,p=0,m=0,v=0,T=0,g=0,b=0,_=0,x=0,M=0,D=0,C=0;c.sort(Ay);for(let z=0,I=c.length;z<I;z++){let R=c[z],k=R.color,N=R.intensity,L=R.distance,Y=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ua?Y=R.shadow.map.texture:Y=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=k.r*N,d+=k.g*N,u+=k.b*N;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],N);C++}else if(R.isSunLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,ee=t.get(R);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[y]=ee,i.sunShadowMap[y]=Y;let ue=Z.getViewportCount();for(let Ae=0;Ae<ue;Ae++)i.sunShadowMatrix[S+Ae]=Z.getMatrix(Ae),i.sunShadowCascade[S+Ae]=Z._cascadeData[Ae];S+=ue,y++}i.sun[f]=G,f++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,ee=t.get(R);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,i.directionalShadow[p]=ee,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=R.shadow.matrix,b++}i.directional[p]=G,p++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(k).multiplyScalar(N),G.distance=L,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[v]=G;let Z=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,Z.updateMatrices(R),R.castShadow&&D++),i.spotLightMatrix[v]=Z.matrix,R.castShadow){let ee=t.get(R);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=Y,x++}v++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(k).multiplyScalar(N),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[T]=G,T++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let Z=R.shadow,ee=t.get(R);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,ee.shadowCameraNear=Z.camera.near,ee.shadowCameraFar=Z.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=R.shadow.matrix,_++}i.point[m]=G,m++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(N),G.groundColor.copy(R.groundColor).multiplyScalar(N),i.hemi[g]=G,g++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let F=i.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==v||F.rectAreaLength!==T||F.hemiLength!==g||F.numSunShadows!==y||F.numDirectionalShadows!==b||F.numPointShadows!==_||F.numSpotShadows!==x||F.numSpotMaps!==M||F.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=g,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,F.sunLength=f,F.directionalLength=p,F.pointLength=m,F.spotLength=v,F.rectAreaLength=T,F.hemiLength=g,F.numSunShadows=y,F.numDirectionalShadows=b,F.numPointShadows=_,F.numSpotShadows=x,F.numSpotMaps=M,F.numLightProbes=C,i.version=Ey++)}function l(c,h){let d=0,u=0,f=0,y=0,S=0,p=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let g=c[v];if(g.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(g.matrixWorld),b.direction.transformDirection(m),d++}else if(g.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(g.matrixWorld),a.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),u++}else if(g.isSpotLight){let b=i.spot[y];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(g.matrixWorld),a.setFromMatrixPosition(g.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),y++}else if(g.isRectAreaLight){let b=i.rectArea[S];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(m),r.identity(),s.copy(g.matrixWorld),s.premultiply(m),r.extractRotation(s),b.halfWidth.set(g.width*.5,0,0),b.halfHeight.set(0,g.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),S++}else if(g.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(g.matrixWorld),b.position.applyMatrix4(m),f++}else if(g.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(g.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function dp(n){let e=new Ry(n),t=[],i=[],a=[];function s(d){h.camera=d,t.length=0,i.length=0,a.length=0}function r(d){d.isLightProbeGrid?a.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Cy(n){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new dp(n),e.set(a,[o])):s>=r.length?(o=new dp(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`,Dy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ly=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],fp=new it,So=new V,xu=new V;function ky(n,e,t){let i=new Oi,a=new nt,s=new nt,r=new Pt,o=new El,l=new Al,c={},h=t.maxTextureSize,d={[Vi]:Gn,[Gn]:Vi,[hi]:hi},u=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Py,fragmentShader:Iy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let y=new Vt;y.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Wt(y,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let m=this.type;this.render=function(_,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===Ol&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),z=n.state;z.setBlending(rs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=_.length;R<k;R++){let N=_[R],L=N.shadow;if(L===void 0){Ve("WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;a.copy(L.mapSize);let Y=L.getFrameExtents();a.multiply(Y),s.copy(L.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/Y.x),a.x=s.x*Y.x,L.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/Y.y),a.y=s.y*Y.y,L.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||I===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===tr){if(N.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ti(a.x,a.y,{format:Ua,type:Ti,minFilter:tn,magFilter:tn,generateMipmaps:!1}),L.map.texture.name=N.name+".shadowMap",L.map.depthTexture=new fa(a.x,a.y,ni),L.map.depthTexture.name=N.name+".shadowMapDepth",L.map.depthTexture.format=ua,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=en,L.map.depthTexture.magFilter=en}else N.isPointLight?(L.map=new wo(a.x),L.map.depthTexture=new Kr(a.x,wi)):(L.map=new ti(a.x,a.y),L.map.depthTexture=new fa(a.x,a.y,wi)),L.map.depthTexture.name=N.name+".shadowMap",L.map.depthTexture.format=ua,this.type===fo?(L.map.depthTexture.compareFunction=G?eu:Qh,L.map.depthTexture.minFilter=tn,L.map.depthTexture.magFilter=tn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=en,L.map.depthTexture.magFilter=en);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==a.x||L.map.height!==a.y)&&L.map.setSize(a.x,a.y);let Z=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();N.isPointLight!==!0&&L.updateMatrices(N,M);let ee=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let ue=0;ue<Z;ue++){let Ae=L.getCamera(ue);if(N.isPointLight){let $=L.camera,xe=L.matrix,de=N.distance||$.far;de!==$.far&&($.far=de,$.updateProjectionMatrix()),So.setFromMatrixPosition(N.matrixWorld),$.position.copy(So),xu.copy($.position),xu.add(Dy[ue]),$.up.copy(Ly[ue]),$.lookAt(xu),$.updateMatrixWorld(),xe.makeTranslation(-So.x,-So.y,-So.z),fp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),L._frustum.setFromProjectionMatrix(fp,$.coordinateSystem,$.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(L.map),n.clear());let $=L.getViewport(ue);r.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),z.viewport(r)}i=L.getFrustum(ue),g(x,M,Ae,N,ee,this.type)}L.isPointLightShadow!==!0&&this.type===tr&&v(L,M),L.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(D,C,F)};function v(_,x){let M=e.update(S);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new ti(a.x,a.y,{format:Ua,type:Ti}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(x,null,M,u,S,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(x,null,M,f,S,null)}function T(_,x,M,D){let C=null,F=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(F!==void 0)C=F;else if(C=M.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=C.uuid,I=x.uuid,R=c[z];R===void 0&&(R={},c[z]=R);let k=R[I];k===void 0&&(k=C.clone(),R[I]=k,x.addEventListener("dispose",b)),C=k}if(C.visible=x.visible,C.wireframe=x.wireframe,D===tr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=n.properties.get(C);z.light=M}return C}function g(_,x,M,D,C,F){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&F===tr)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let R=e.update(_),k=_.material;if(Array.isArray(k)){let N=R.groups;for(let L=0,Y=N.length;L<Y;L++){let G=N[L],Z=k[G.materialIndex];if(Z&&Z.visible){let ee=T(_,Z,D,F);_.onBeforeShadow(n,_,x,M,R,ee,G),n.renderBufferDirect(M,null,R,ee,_,G),_.onAfterShadow(n,_,x,M,R,ee,G)}}}else if(k.visible){let N=T(_,k,D,F);_.onBeforeShadow(n,_,x,M,R,N,null),n.renderBufferDirect(M,null,R,N,_,null),_.onAfterShadow(n,_,x,M,R,N,null)}}let I=_.children;for(let R=0,k=I.length;R<k;R++)g(I[R],x,M,D,C,F)}function b(_){_.target.removeEventListener("dispose",b);for(let M in c){let D=c[M],C=_.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Ny(n,e){function t(){let U=!1,ie=new Pt,Q=null,ve=new Pt(0,0,0,0);return{setMask:function(be){Q!==be&&!U&&(n.colorMask(be,be,be,be),Q=be)},setLocked:function(be){U=be},setClear:function(be,Se,Ge,lt,fe){fe===!0&&(be*=lt,Se*=lt,Ge*=lt),ie.set(be,Se,Ge,lt),ve.equals(ie)===!1&&(n.clearColor(be,Se,Ge,lt),ve.copy(ie))},reset:function(){U=!1,Q=null,ve.set(-1,0,0,0)}}}function i(){let U=!1,ie=!1,Q=null,ve=null,be=null;return{setReversed:function(Se){if(ie!==Se){let Ge=e.get("EXT_clip_control");Se?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ie=Se;let lt=be;be=null,this.setClear(lt)}},getReversed:function(){return ie},setTest:function(Se){Se?Ce(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(Se){Q!==Se&&!U&&(n.depthMask(Se),Q=Se)},setFunc:function(Se){if(ie&&(Se=Gf[Se]),ve!==Se){switch(Se){case dl:n.depthFunc(n.NEVER);break;case fl:n.depthFunc(n.ALWAYS);break;case pl:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case ml:n.depthFunc(n.EQUAL);break;case gl:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Se}},setLocked:function(Se){U=Se},setClear:function(Se){be!==Se&&(be=Se,ie&&(Se=1-Se),n.clearDepth(Se))},reset:function(){U=!1,Q=null,ve=null,be=null,ie=!1}}}function a(){let U=!1,ie=null,Q=null,ve=null,be=null,Se=null,Ge=null,lt=null,fe=null;return{setTest:function(qe){U||(qe?Ce(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(qe){ie!==qe&&!U&&(n.stencilMask(qe),ie=qe)},setFunc:function(qe,ot,A){(Q!==qe||ve!==ot||be!==A)&&(n.stencilFunc(qe,ot,A),Q=qe,ve=ot,be=A)},setOp:function(qe,ot,A){(Se!==qe||Ge!==ot||lt!==A)&&(n.stencilOp(qe,ot,A),Se=qe,Ge=ot,lt=A)},setLocked:function(qe){U=qe},setClear:function(qe){fe!==qe&&(n.clearStencil(qe),fe=qe)},reset:function(){U=!1,ie=null,Q=null,ve=null,be=null,Se=null,Ge=null,lt=null,fe=null}}}let s=new t,r=new i,o=new a,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,y=[],S=null,p=!1,m=null,v=null,T=null,g=null,b=null,_=null,x=null,M=new Le(0,0,0),D=0,C=!1,F=null,z=null,I=null,R=null,k=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Y=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=Y>=2);let Z=null,ee={},ue=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),$=new Pt().fromArray(ue),xe=new Pt().fromArray(Ae);function de(U,ie,Q,ve){let be=new Uint8Array(4),Se=n.createTexture();n.bindTexture(U,Se),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<Q;Ge++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(ie+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return Se}let Ie={};Ie[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ce(n.DEPTH_TEST),r.setFunc(Os),En(!1),Mt(Dh),Ce(n.CULL_FACE),cn(rs);function Ce(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Ye(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function kt(U,ie){return u[U]!==ie?(n.bindFramebuffer(U,ie),u[U]=ie,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ie),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Je(U,ie){let Q=y,ve=!1;if(U){Q=f.get(ie),Q===void 0&&(Q=[],f.set(ie,Q));let be=U.textures;if(Q.length!==be.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ge=be.length;Se<Ge;Se++)Q[Se]=n.COLOR_ATTACHMENT0+Se;Q.length=be.length,ve=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ve=!0);ve&&n.drawBuffers(Q)}function St(U){return S!==U?(n.useProgram(U),S=U,!0):!1}let Ct={[os]:n.FUNC_ADD,[cf]:n.FUNC_SUBTRACT,[hf]:n.FUNC_REVERSE_SUBTRACT};Ct[uf]=n.MIN,Ct[df]=n.MAX;let ut={[ff]:n.ZERO,[pf]:n.ONE,[mf]:n.SRC_COLOR,[Fh]:n.SRC_ALPHA,[vf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[bf]:n.DST_ALPHA,[gf]:n.ONE_MINUS_SRC_COLOR,[Uh]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[xf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[Mf]:n.ONE_MINUS_CONSTANT_COLOR,[wf]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function cn(U,ie,Q,ve,be,Se,Ge,lt,fe,qe){if(U===rs){p===!0&&(Ye(n.BLEND),p=!1);return}if(p===!1&&(Ce(n.BLEND),p=!0),U!==lf){if(U!==m||qe!==C){if((v!==os||b!==os)&&(n.blendEquation(n.FUNC_ADD),v=os,b=os),qe)switch(U){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.ONE,n.ONE);break;case kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",U);break}else switch(U){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kh:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",U);break}T=null,g=null,_=null,x=null,M.set(0,0,0),D=0,m=U,C=qe}return}be=be||ie,Se=Se||Q,Ge=Ge||ve,(ie!==v||be!==b)&&(n.blendEquationSeparate(Ct[ie],Ct[be]),v=ie,b=be),(Q!==T||ve!==g||Se!==_||Ge!==x)&&(n.blendFuncSeparate(ut[Q],ut[ve],ut[Se],ut[Ge]),T=Q,g=ve,_=Se,x=Ge),(lt.equals(M)===!1||fe!==D)&&(n.blendColor(lt.r,lt.g,lt.b,fe),M.copy(lt),D=fe),m=U,C=!1}function Jt(U,ie){U.side===hi?Ye(n.CULL_FACE):Ce(n.CULL_FACE);let Q=U.side===Gn;ie&&(Q=!Q),En(Q),U.blending===nr&&U.transparent===!1?cn(rs):cn(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);let ve=U.stencilWrite;o.setTest(ve),ve&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$t(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function En(U){F!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),F=U)}function Mt(U){U!==rf?(Ce(n.CULL_FACE),U!==z&&(U===Dh?n.cullFace(n.BACK):U===of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),z=U}function si(U){U!==I&&(L&&n.lineWidth(U),I=U)}function $t(U,ie,Q){U?(Ce(n.POLYGON_OFFSET_FILL),(R!==ie||k!==Q)&&(R=ie,k=Q,r.getReversed()&&(ie=-ie,Q=-Q),n.polygonOffset(ie,Q))):Ye(n.POLYGON_OFFSET_FILL)}function qn(U){U?Ce(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function jn(U){U===void 0&&(U=n.TEXTURE0+N-1),Z!==U&&(n.activeTexture(U),Z=U)}function Xn(U,ie,Q){Q===void 0&&(Z===null?Q=n.TEXTURE0+N-1:Q=Z);let ve=ee[Q];ve===void 0&&(ve={type:void 0,texture:void 0},ee[Q]=ve),(ve.type!==U||ve.texture!==ie)&&(Z!==Q&&(n.activeTexture(Q),Z=Q),n.bindTexture(U,ie||Ie[U]),ve.type=U,ve.texture=ie)}function H(){let U=ee[Z];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Fn(){try{n.compressedTexImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Nt(){try{n.compressedTexImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Ft(){try{n.texSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Zt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Ze(){try{n.texStorage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function E(){try{n.texImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function j(){try{n.texImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function he(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function re(U,ie){d[U]!==ie&&(n.pixelStorei(U,ie),d[U]=ie)}function ye(U){$.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function Re(U){xe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),xe.copy(U))}function te(U,ie){let Q=c.get(ie);Q===void 0&&(Q=new WeakMap,c.set(ie,Q));let ve=Q.get(U);ve===void 0&&(ve=n.getUniformBlockIndex(ie,U.name),n.uniformBlockBinding(ie,ve,ve),Q.set(U,ve))}function ne(U,ie,Q){let be=c.get(ie).get(U);l[be]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,be,Q),l[be]=Q)}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,ee={},u={},l={},f=new WeakMap,y=[],S=null,p=!1,m=null,v=null,T=null,g=null,b=null,_=null,x=null,M=new Le(0,0,0),D=0,C=!1,F=null,z=null,I=null,R=null,k=null,$.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Ce,disable:Ye,bindFramebuffer:kt,drawBuffers:Je,useProgram:St,setBlending:cn,setMaterial:Jt,setFlipSided:En,setCullFace:Mt,setLineWidth:si,setPolygonOffset:$t,setScissorTest:qn,activeTexture:jn,bindTexture:Xn,unbindTexture:H,compressedTexImage2D:Fn,compressedTexImage3D:Nt,texImage2D:E,texImage3D:j,pixelStorei:re,getParameter:he,updateUBOMapping:te,uniformBlockBinding:ne,texStorage2D:Ze,texStorage3D:P,texSubImage2D:Ft,texSubImage3D:Pe,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Xe,scissor:ye,viewport:Re,reset:_e}}function Fy(n,e,t,i,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,d=new Set,u,f=new WeakMap,y=new Set,S=new FinalizationRegistry(P=>y.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return p?new OffscreenCanvas(P,E):Hs("canvas")}function v(P,E,j){let he=1,re=Ze(P);if((re.width>j||re.height>j)&&(he=j/Math.max(re.width,re.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ye=Math.floor(he*re.width),Re=Math.floor(he*re.height);u===void 0&&(u=m(ye,Re));let te=E?m(ye,Re):u;return te.width=ye,te.height=Re,te.getContext("2d").drawImage(P,0,0,ye,Re),Ve("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ye+"x"+Re+")."),te}else return"data"in P&&Ve("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function T(P){return P.generateMipmaps}function g(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,E,j,he,re,ye=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Re;he&&(Re=e.get("EXT_texture_norm16"),Re||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=E;if(E===n.RED&&(j===n.FLOAT&&(te=n.R32F),j===n.HALF_FLOAT&&(te=n.R16F),j===n.UNSIGNED_BYTE&&(te=n.R8),j===n.UNSIGNED_SHORT&&Re&&(te=Re.R16_EXT),j===n.SHORT&&Re&&(te=Re.R16_SNORM_EXT)),E===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.R8UI),j===n.UNSIGNED_SHORT&&(te=n.R16UI),j===n.UNSIGNED_INT&&(te=n.R32UI),j===n.BYTE&&(te=n.R8I),j===n.SHORT&&(te=n.R16I),j===n.INT&&(te=n.R32I)),E===n.RG&&(j===n.FLOAT&&(te=n.RG32F),j===n.HALF_FLOAT&&(te=n.RG16F),j===n.UNSIGNED_BYTE&&(te=n.RG8),j===n.UNSIGNED_SHORT&&Re&&(te=Re.RG16_EXT),j===n.SHORT&&Re&&(te=Re.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.RG8UI),j===n.UNSIGNED_SHORT&&(te=n.RG16UI),j===n.UNSIGNED_INT&&(te=n.RG32UI),j===n.BYTE&&(te=n.RG8I),j===n.SHORT&&(te=n.RG16I),j===n.INT&&(te=n.RG32I)),E===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.RGB8UI),j===n.UNSIGNED_SHORT&&(te=n.RGB16UI),j===n.UNSIGNED_INT&&(te=n.RGB32UI),j===n.BYTE&&(te=n.RGB8I),j===n.SHORT&&(te=n.RGB16I),j===n.INT&&(te=n.RGB32I)),E===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),j===n.UNSIGNED_INT&&(te=n.RGBA32UI),j===n.BYTE&&(te=n.RGBA8I),j===n.SHORT&&(te=n.RGBA16I),j===n.INT&&(te=n.RGBA32I)),E===n.RGB&&(j===n.UNSIGNED_SHORT&&Re&&(te=Re.RGB16_EXT),j===n.SHORT&&Re&&(te=Re.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),E===n.RGBA){let ne=ye?kr:dt.getTransfer(re);j===n.FLOAT&&(te=n.RGBA32F),j===n.HALF_FLOAT&&(te=n.RGBA16F),j===n.UNSIGNED_BYTE&&(te=ne===At?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Re&&(te=Re.RGBA16_EXT),j===n.SHORT&&Re&&(te=Re.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(P,E){let j;return P?E===null||E===wi||E===hs?j=n.DEPTH24_STENCIL8:E===ni?j=n.DEPTH32F_STENCIL8:E===sr&&(j=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===wi||E===hs?j=n.DEPTH_COMPONENT24:E===ni?j=n.DEPTH_COMPONENT32F:E===sr&&(j=n.DEPTH_COMPONENT16),j}function M(P,E){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==tn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function D(P){let E=new WeakRef(P);i.get(P).__ref=E,y.add(E),S.register(P,E,E)}function C(P){let E=i.get(P).__ref;E!==void 0&&(y.delete(E),S.unregister(E))}function F(P){I(P.target)}function z(P){R(P.target)}function I(P){P.removeEventListener("dispose",F),C(P),N(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function R(P){P.removeEventListener("dispose",z),C(P),Y(P)}function k(){for(let P of y){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?R(E):I(E))}y.clear(),d.clear()}function N(P){let E=i.get(P);if(E.__webglInit===void 0)return;let j=P.source,he=f.get(j);if(he){let re=he[E.__cacheKey];re.usedTimes--,re.usedTimes===0&&L(P),Object.keys(he).length===0&&f.delete(j)}i.remove(P)}function L(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let j=P.source,he=f.get(j);delete he[E.__cacheKey],r.memory.textures--}function Y(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&I(j),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(E.__webglFramebuffer[re]))for(let ye=0;ye<E.__webglFramebuffer[re].length;ye++)n.deleteFramebuffer(E.__webglFramebuffer[re][ye]);else n.deleteFramebuffer(E.__webglFramebuffer[re]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[re])}else{if(Array.isArray(E.__webglFramebuffer))for(let re=0;re<E.__webglFramebuffer.length;re++)n.deleteFramebuffer(E.__webglFramebuffer[re]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let re=0;re<E.__webglColorRenderbuffer.length;re++)E.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[re]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let he=P.textures;for(let re=0,ye=he.length;re<ye;re++){let Re=i.get(he[re]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),r.memory.textures--),i.remove(he[re])}i.remove(P)}let G=0;function Z(){G=0}function ee(){return G}function ue(P){G=P}function Ae(){let P=G;return P>=a.maxTextures&&Ve("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+a.maxTextures),G+=1,P}function $(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function xe(P,E){let j=i.get(P);if(P.isVideoTexture&&Zt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let he=P.image;if(he===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(j,P,E);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+E)}function de(P,E){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){Jt(j,P,E);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+E)}function Ie(P,E){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){Jt(j,P,E);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+E)}function Ce(P,E){let j=i.get(P);if(P.version>0&&j.__version!==P.version){En(j,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+E)}let Ye={[Ui]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[Bs]:n.MIRRORED_REPEAT},kt={[en]:n.NEAREST,[Hl]:n.NEAREST_MIPMAP_NEAREST,[cs]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[ar]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},Je={[kf]:n.NEVER,[tu]:n.ALWAYS,[Nf]:n.LESS,[Qh]:n.LEQUAL,[Ff]:n.EQUAL,[eu]:n.GEQUAL,[Uf]:n.GREATER,[Of]:n.NOTEQUAL};function St(P,E){if(E.type===ni&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===tn||E.magFilter===ar||E.magFilter===cs||E.magFilter===ui||E.minFilter===tn||E.minFilter===ar||E.minFilter===cs||E.minFilter===ui)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Ye[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ye[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ye[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,kt[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,kt[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Je[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===en||E.minFilter!==cs&&E.minFilter!==ui||E.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ct(P,E){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",F),D(E));let he=E.source,re=f.get(he);re===void 0&&(re={},f.set(he,re));let ye=$(E);if(ye!==P.__cacheKey){re[ye]===void 0&&(re[ye]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,j=!0),re[ye].usedTimes++;let Re=re[P.__cacheKey];Re!==void 0&&(re[P.__cacheKey].usedTimes--,Re.usedTimes===0&&L(E)),P.__cacheKey=ye,P.__webglTexture=re[ye].texture}return j}function ut(P,E,j){return Math.floor(Math.floor(P/j)/E)}function cn(P,E,j,he){let ye=P.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,j,he,E.data);else{ye.sort((U,ie)=>U.start-ie.start);let Re=0;for(let U=1;U<ye.length;U++){let ie=ye[Re],Q=ye[U],ve=ie.start+ie.count,be=ut(Q.start,E.width,4),Se=ut(ie.start,E.width,4);Q.start<=ve+1&&be===Se&&ut(Q.start+Q.count-1,E.width,4)===be?ie.count=Math.max(ie.count,Q.start+Q.count-ie.start):(++Re,ye[Re]=Q)}ye.length=Re+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let U=0,ie=ye.length;U<ie;U++){let Q=ye[U],ve=Math.floor(Q.start/4),be=Math.ceil(Q.count/4),Se=ve%E.width,Ge=Math.floor(ve/E.width),lt=be,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(n.TEXTURE_2D,0,Se,Ge,lt,fe,j,he,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function Jt(P,E,j){let he=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(he=n.TEXTURE_3D);let re=Ct(P,E),ye=E.source;t.bindTexture(he,P.__webglTexture,n.TEXTURE0+j);let Re=i.get(ye);if(ye.version!==Re.__version||re===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let fe=dt.getPrimaries(dt.workingColorSpace),qe=E.colorSpace===Sa?null:dt.getPrimaries(E.colorSpace),ot=E.colorSpace===Sa||fe===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ne=v(E.image,!1,a.maxTextureSize);ne=Xe(E,ne);let _e=s.convert(E.format,E.colorSpace),U=s.convert(E.type),ie=_(E.internalFormat,_e,U,E.normalized,E.colorSpace,E.isVideoTexture);St(he,E);let Q,ve=E.mipmaps,be=E.isVideoTexture!==!0,Se=Re.__version===void 0||re===!0,Ge=ye.dataReady,lt=M(E,ne);if(E.isDepthTexture)ie=x(E.format===va,E.type),Se&&(be?t.texStorage2D(n.TEXTURE_2D,1,ie,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,_e,U,null));else if(E.isDataTexture)if(ve.length>0){be&&Se&&t.texStorage2D(n.TEXTURE_2D,lt,ie,ve[0].width,ve[0].height);for(let fe=0,qe=ve.length;fe<qe;fe++)Q=ve[fe],be?Ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Q.width,Q.height,_e,U,Q.data):t.texImage2D(n.TEXTURE_2D,fe,ie,Q.width,Q.height,0,_e,U,Q.data);E.generateMipmaps=!1}else be?(Se&&t.texStorage2D(n.TEXTURE_2D,lt,ie,ne.width,ne.height),Ge&&cn(E,ne,_e,U)):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,_e,U,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){be&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,ie,ve[0].width,ve[0].height,ne.depth);for(let fe=0,qe=ve.length;fe<qe;fe++)if(Q=ve[fe],E.format!==di)if(_e!==null)if(be){if(Ge)if(E.layerUpdates.size>0){let ot=uu(Q.width,Q.height,E.format,E.type);for(let A of E.layerUpdates){let B=Q.data.subarray(A*ot/Q.data.BYTES_PER_ELEMENT,(A+1)*ot/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,A,Q.width,Q.height,1,_e,B)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,ne.depth,_e,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,ie,Q.width,Q.height,ne.depth,0,Q.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,ne.depth,_e,U,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,ie,Q.width,Q.height,ne.depth,0,_e,U,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{be&&Se&&t.texStorage2D(n.TEXTURE_2D,lt,ie,ve[0].width,ve[0].height);for(let fe=0,qe=ve.length;fe<qe;fe++)Q=ve[fe],E.format!==di?_e!==null?be?Ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Q.width,Q.height,_e,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,ie,Q.width,Q.height,0,Q.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Q.width,Q.height,_e,U,Q.data):t.texImage2D(n.TEXTURE_2D,fe,ie,Q.width,Q.height,0,_e,U,Q.data)}else if(E.isDataArrayTexture)if(be){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,ie,ne.width,ne.height,ne.depth),Ge)if(E.layerUpdates.size>0){let fe=uu(ne.width,ne.height,E.format,E.type);for(let qe of E.layerUpdates){let ot=ne.data.subarray(qe*fe/ne.data.BYTES_PER_ELEMENT,(qe+1)*fe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qe,ne.width,ne.height,1,_e,U,ot)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,U,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,ne.width,ne.height,ne.depth,0,_e,U,ne.data);else if(E.isData3DTexture)be?(Se&&t.texStorage3D(n.TEXTURE_3D,lt,ie,ne.width,ne.height,ne.depth),Ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,U,ne.data)):t.texImage3D(n.TEXTURE_3D,0,ie,ne.width,ne.height,ne.depth,0,_e,U,ne.data);else if(E.isFramebufferTexture){if(Se)if(be)t.texStorage2D(n.TEXTURE_2D,lt,ie,ne.width,ne.height);else{let fe=ne.width,qe=ne.height;for(let ot=0;ot<lt;ot++)t.texImage2D(n.TEXTURE_2D,ot,ie,fe,qe,0,_e,U,null),fe>>=1,qe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ne.parentNode!==fe){fe.appendChild(ne),d.add(E),fe.onpaint=qe=>{let ot=qe.changedElements;for(let A of d)ot.includes(A.image)&&(A.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let ot=n.RGBA,A=n.RGBA,B=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ot,A,B,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(be&&Se){let fe=Ze(ve[0]);t.texStorage2D(n.TEXTURE_2D,lt,ie,fe.width,fe.height)}for(let fe=0,qe=ve.length;fe<qe;fe++)Q=ve[fe],be?Ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,_e,U,Q):t.texImage2D(n.TEXTURE_2D,fe,ie,_e,U,Q);E.generateMipmaps=!1}else if(be){if(Se){let fe=Ze(ne);t.texStorage2D(n.TEXTURE_2D,lt,ie,fe.width,fe.height)}Ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,U,ne)}else t.texImage2D(n.TEXTURE_2D,0,ie,_e,U,ne);T(E)&&E.mipmapsAutoUpdate===!0&&g(he),Re.__version=ye.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function En(P,E,j){if(E.image.length!==6)return;let he=Ct(P,E),re=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+j);let ye=i.get(re);if(re.version!==ye.__version||he===!0){t.activeTexture(n.TEXTURE0+j);let Re=dt.getPrimaries(dt.workingColorSpace),te=E.colorSpace===Sa?null:dt.getPrimaries(E.colorSpace),ne=E.colorSpace===Sa||Re===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let _e=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,ie=[];for(let A=0;A<6;A++)!_e&&!U?ie[A]=v(E.image[A],!0,a.maxCubemapSize):ie[A]=U?E.image[A].image:E.image[A],ie[A]=Xe(E,ie[A]);let Q=ie[0],ve=s.convert(E.format,E.colorSpace),be=s.convert(E.type),Se=_(E.internalFormat,ve,be,E.normalized,E.colorSpace),Ge=E.isVideoTexture!==!0,lt=ye.__version===void 0||he===!0,fe=re.dataReady,qe=M(E,Q);St(n.TEXTURE_CUBE_MAP,E);let ot;if(E.isDepthTexture){if(Se=x(E.format===va,E.type),lt)if(Ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,Q.width,Q.height);else for(let A=0;A<6;A++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,Se,Q.width,Q.height,0,ve,be,null)}else if(_e){Ge&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Se,Q.width,Q.height);for(let A=0;A<6;A++){ot=ie[A].mipmaps;for(let B=0;B<ot.length;B++){let K=ot[B];E.format!==di?ve!==null?Ge?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,B,0,0,K.width,K.height,ve,K.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,B,Se,K.width,K.height,0,K.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,B,0,0,K.width,K.height,ve,be,K.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,B,Se,K.width,K.height,0,ve,be,K.data)}}}else{if(ot=E.mipmaps,Ge&&lt){ot.length>0&&qe++;let A=Ze(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Se,A.width,A.height)}for(let A=0;A<6;A++)if(U){Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,ie[A].width,ie[A].height,ve,be,ie[A].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,Se,ie[A].width,ie[A].height,0,ve,be,ie[A].data);for(let B=0;B<ot.length;B++){let ae=ot[B].image[A].image;Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,B+1,0,0,ae.width,ae.height,ve,be,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,B+1,Se,ae.width,ae.height,0,ve,be,ae.data)}}else{Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,ve,be,ie[A]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,Se,ve,be,ie[A]);for(let B=0;B<ot.length;B++){let K=ot[B];Ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,B+1,0,0,ve,be,K.image[A]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+A,B+1,Se,ve,be,K.image[A])}}}T(E)&&E.mipmapsAutoUpdate===!0&&g(n.TEXTURE_CUBE_MAP),ye.__version=re.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Mt(P,E,j,he,re,ye){let Re=s.convert(j.format,j.colorSpace),te=s.convert(j.type),ne=_(j.internalFormat,Re,te,j.normalized,j.colorSpace),_e=i.get(E),U=i.get(j);if(U.__renderTarget=E,!_e.__hasExternalTextures){let ie=Math.max(1,E.width>>ye),Q=Math.max(1,E.height>>ye);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ye,ne,ie,Q,E.depth,0,Re,te,null):t.texImage2D(re,ye,ne,ie,Q,0,Re,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Pe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,re,U.__webglTexture,0,Ft(E)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,re,U.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function si(P,E,j){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let he=E.depthTexture,re=he&&he.isDepthTexture?he.type:null,ye=x(E.stencilBuffer,re),Re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(E),ye,E.width,E.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(E),ye,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ye,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,P)}else{let he=E.textures;for(let re=0;re<he.length;re++){let ye=he[re],Re=s.convert(ye.format,ye.colorSpace),te=s.convert(ye.type),ne=_(ye.internalFormat,Re,te,ye.normalized,ye.colorSpace);Pe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(E),ne,E.width,E.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(E),ne,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(P,E,j){let he=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(E.depthTexture);re.__renderTarget=E;let ye=he?E.depthTexture.image[0]:E.depthTexture.image;(!re.__webglTexture||ye.width!==E.width||ye.height!==E.height)&&(ye.width=E.width,ye.height=E.height,E.depthTexture.needsUpdate=!0),he?Ce(E.depthTexture,0):xe(E.depthTexture,0);let Re=re.__webglTexture,te=Ft(E),ne=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,_e=E.depthTexture.format===va?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ua)Pe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ne,Re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ne,Re,0);else if(E.depthTexture.format===va)Pe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,ne,Re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,_e,ne,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qn(P){let E=i.get(P),j=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let he=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),he){let re=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,he.removeEventListener("dispose",re)};he.addEventListener("dispose",re),E.__depthDisposeCallback=re}E.__boundDepthTexture=he}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let he=0;he<6;he++)$t(E.__webglFramebuffer[he],P,he);else P.texture.mipmaps.length>0?$t(E.__webglFramebuffer[0],P,0):$t(E.__webglFramebuffer,P,0);else if(j){E.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[he]),E.__webglDepthbuffer[he]===void 0)E.__webglDepthbuffer[he]=n.createRenderbuffer(),si(E.__webglDepthbuffer[he],P,!1);else{let re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ye)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),si(E.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function jn(P,E,j){let he=i.get(P);E!==void 0&&Mt(he.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&qn(P)}function Xn(P){let E=P.texture,j=i.get(P),he=i.get(E);P.addEventListener("dispose",z),D(P);let re=P.textures,ye=P.isWebGLCubeRenderTarget===!0,Re=re.length>1;if(Re||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=E.version,r.memory.textures++),ye){j.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps.length>0){j.__webglFramebuffer[te]=[];for(let ne=0;ne<E.mipmaps.length;ne++)j.__webglFramebuffer[te][ne]=n.createFramebuffer()}else j.__webglFramebuffer[te]=n.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)j.__webglFramebuffer[te]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Re)for(let te=0,ne=re.length;te<ne;te++){let _e=i.get(re[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),r.memory.textures++)}if(P.samples>0&&Pe(P)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let te=0;te<re.length;te++){let ne=re[te];j.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[te]);let _e=s.convert(ne.format,ne.colorSpace),U=s.convert(ne.type),ie=_(ne.internalFormat,_e,U,ne.normalized,ne.colorSpace,P.isXRRenderTarget===!0),Q=Ft(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ie,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,j.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),si(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),St(n.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Mt(j.__webglFramebuffer[te][ne],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Mt(j.__webglFramebuffer[te],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);T(E)?g(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let te=0,ne=re.length;te<ne;te++){let _e=re[te],U=i.get(_e),ie=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,U.__webglTexture),St(ie,_e),Mt(j.__webglFramebuffer,P,_e,n.COLOR_ATTACHMENT0+te,ie,0),T(_e)&&g(ie)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,he.__webglTexture),St(te,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Mt(j.__webglFramebuffer[ne],P,E,n.COLOR_ATTACHMENT0,te,ne);else Mt(j.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,te,0);T(E)?g(te):E.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&qn(P)}function H(P){let E=P.textures;for(let j=0,he=E.length;j<he;j++){let re=E[j];if(T(re)&&re.mipmapsAutoUpdate===!0){let ye=b(P),Re=i.get(re).__webglTexture;t.bindTexture(ye,Re),g(ye),t.unbindTexture()}}}let Fn=[];function Nt(P){if(P.samples>0){if(Pe(P)===!1){let E=P.textures,j=P.width,he=P.height,re=n.COLOR_BUFFER_BIT,ye=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(P),te=E.length>1;if(te)for(let _e=0;_e<E.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);let U=i.get(E[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,j,he,0,0,j,he,re,n.NEAREST),l===!0&&(Fn.length=0,Fn.push(n.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Fn.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<E.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);let U=i.get(E[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ft(P){return Math.min(a.maxSamples,P.samples)}function Pe(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Zt(P){let E=r.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Xe(P,E){let j=P.colorSpace,he=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Bn&&j!==Sa&&(dt.getTransfer(j)===At?(he!==di||re!==Ln)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",j)),E}function Ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ae,this.resetTextureUnits=Z,this.getTextureUnits=ee,this.setTextureUnits=ue,this.setTexture2D=xe,this.setTexture2DArray=de,this.setTexture3D=Ie,this.setTextureCube=Ce,this.rebindTextures=jn,this.setupRenderTarget=Xn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=qn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Pe,this.dispose=k}function Uy(n,e){function t(i,a=Sa){let s,r=dt.getTransfer(a);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Xh)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===Jh)return n.ALPHA;if(i===$h)return n.RGB;if(i===di)return n.RGBA;if(i===ua)return n.DEPTH_COMPONENT;if(i===va)return n.DEPTH_STENCIL;if(i===rr)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===Ua)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===Xl)return n.RGBA_INTEGER;if(i===mo||i===go||i===bo||i===xo)if(r===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===mo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===mo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===Yl||i===Jl||i===$l)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Kl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===Ql||i===ec||i===tc||i===nc||i===yo||i===ic)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zl||i===Ql)return r===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ec)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===tc)return s.COMPRESSED_R11_EAC;if(i===nc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===yo)return s.COMPRESSED_RG11_EAC;if(i===ic)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ac||i===sc||i===rc||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===bc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ac)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===yc||i===_c)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===xc)return r===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===Sc||i===_o||i===Mc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===vc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_o)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zi({vertexShader:Oy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new Bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Si{constructor(e,t){super();let i=this,a=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,y=null,S=typeof XRWebGLBinding<"u",p=new Tu,m={},v=t.getContextAttributes(),T=null,g=null,b=[],_=[],x=new nt,M=null,D=null,C=new un;C.viewport=new Pt;let F=new un;F.viewport=new Pt;let z=[C,F],I=new kl,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xe=b[$];return xe===void 0&&(xe=new qs,b[$]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function($){let xe=b[$];return xe===void 0&&(xe=new qs,b[$]=xe),xe.getGripSpace()},this.getHand=function($){let xe=b[$];return xe===void 0&&(xe=new qs,b[$]=xe),xe.getHandSpace()};function N($){let xe=_.indexOf($.inputSource);if(xe===-1)return;let de=b[xe];de!==void 0&&(de.update($.inputSource,$.frame,c||r),de.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){a.removeEventListener("select",N),a.removeEventListener("selectstart",N),a.removeEventListener("selectend",N),a.removeEventListener("squeeze",N),a.removeEventListener("squeezestart",N),a.removeEventListener("squeezeend",N),a.removeEventListener("end",L),a.removeEventListener("inputsourceschange",Y);for(let $=0;$<b.length;$++){let xe=_[$];xe!==null&&(_[$]=null,b[$].disconnect(xe))}R=null,k=null,p.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(T),f=null,u=null,d=null,a=null,g=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return y},this.getSession=function(){return a},this.setSession=async function($){if(a=$,a!==null){if(T=e.getRenderTarget(),a.addEventListener("select",N),a.addEventListener("selectstart",N),a.addEventListener("selectend",N),a.addEventListener("squeeze",N),a.addEventListener("squeezestart",N),a.addEventListener("squeezeend",N),a.addEventListener("end",L),a.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ie=null,Ce=null;v.depth&&(Ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?va:ua,Ie=v.stencil?hs:wi);let Ye={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ye),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new ti(u.textureWidth,u.textureHeight,{format:di,type:Ln,depthTexture:new fa(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(a,t,de),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new ti(f.framebufferWidth,f.framebufferHeight,{format:di,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Ae.setContext(a),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y($){for(let xe=0;xe<$.removed.length;xe++){let de=$.removed[xe],Ie=_.indexOf(de);Ie>=0&&(_[Ie]=null,b[Ie].disconnect(de))}for(let xe=0;xe<$.added.length;xe++){let de=$.added[xe],Ie=_.indexOf(de);if(Ie===-1){for(let Ye=0;Ye<b.length;Ye++)if(Ye>=_.length){_.push(de),Ie=Ye;break}else if(_[Ye]===null){_[Ye]=de,Ie=Ye;break}if(Ie===-1)break}let Ce=b[Ie];Ce&&Ce.connect(de)}}function G($,xe){xe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(a===null)return;let xe=$.near,de=$.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(de=p.depthFar)),I.near=F.near=C.near=xe,I.far=F.far=C.far=de,(R!==I.near||k!==I.far)&&(a.updateRenderState({depthNear:I.near,depthFar:I.far}),R=I.near,k=I.far),I.layers.mask=$.layers.mask|6,C.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let Ie=$.parent,Ce=I.cameras;G(I,Ie);for(let Ye=0;Ye<Ce.length;Ye++)G(Ce[Ye],Ie);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),Z($,I,Ie)};function Z($,xe,de){de===null?$.matrix.copy(xe.matrixWorld):($.matrix.copy(de.matrixWorld),$.matrix.invert(),$.matrix.multiply(xe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xe.projectionMatrix),$.projectionMatrixInverse.copy(xe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=es*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function($){return m[$]};let ee=null;function ue($,xe){if(h=xe.getViewerPose(c||r),y=xe,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let Ie=!1;de.length!==I.cameras.length&&(I.cameras.length=0,Ie=!0);for(let Je=0;Je<de.length;Je++){let St=de[Je],Ct=null;if(f!==null)Ct=f.getViewport(St);else{let cn=d.getViewSubImage(u,St);Ct=cn.viewport,Je===0&&(e.setRenderTargetTextures(g,cn.colorTexture,cn.depthStencilTexture),e.setRenderTarget(g))}let ut=z[Je];ut===void 0&&(ut=new un,ut.layers.enable(Je),ut.viewport=new Pt,z[Je]=ut),ut.matrix.fromArray(St.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(St.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Je===0&&(I.matrix.copy(ut.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ie===!0&&I.cameras.push(ut)}let Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let Je=d.getDepthInformation(de[0]);Je&&Je.isValid&&Je.texture&&p.init(Je,a.renderState)}if(Ce&&Ce.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Je=0;Je<de.length;Je++){let St=de[Je].camera;if(St){let Ct=m[St];Ct||(Ct=new Yr,m[St]=Ct);let ut=d.getCameraImage(St);Ct.sourceTexture=ut}}}}for(let de=0;de<b.length;de++){let Ie=_[de],Ce=b[de];Ie!==null&&Ce!==void 0&&Ce.update(Ie,xe,c||r)}ee&&ee($,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),y=null}let Ae=new pp;Ae.setAnimationLoop(ue),this.setAnimationLoop=function($){ee=$},this.dispose=function(){}}},zy=new it,wp=new st;wp.set(-1,0,0,0,1,0,0,0,1);function Hy(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,lu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function a(p,m,v,T,g){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,g)):m.isMeshMatcapMaterial?(s(p,m),y(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),S(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),T=v.envMap,g=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(g)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,m){m.matcap&&(p.matcap.value=m.matcap)}function S(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Gy(n,e,t,i){let a={},s={};function r(v,T){let g=T.program;i.uniformBlockBinding(v,g,a[v.id])}function o(v,T){let g=a[v.id];g===void 0&&(y(v),g=l(v),a[v.id]=g,v.addEventListener("dispose",p));let b=T.program;i.updateUBOMapping(v,b);let _=e.render.frame;s[v.id]!==_&&(c(v),s[v.id]=_)}function l(v){let T=n.createBuffer(),g=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,g,b),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=a[v.id],g=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let _=0,x=g.length;_<x;_++){let M=g[_];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)h(M[D],_,D,b);else h(M,_,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,g,b){if(u(v,T,g,b)===!0){let _=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){let C=x[D],F=S(C,!0);d(C,v.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,v.__data)}}function d(v,T,g){typeof v=="number"||typeof v=="boolean"?T[g]=v:v.isMatrix3?(T[g]=v.elements[0],T[g+1]=v.elements[1],T[g+2]=v.elements[2],T[g+3]=0,T[g+4]=v.elements[3],T[g+5]=v.elements[4],T[g+6]=v.elements[5],T[g+7]=0,T[g+8]=v.elements[6],T[g+9]=v.elements[7],T[g+10]=v.elements[8],T[g+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-g),g):v.toArray(T,g)}function u(v,T,g,b){let _=v.value,x=T+"_"+g;if(Array.isArray(_)){b[x]===void 0&&(b[x]=[]);let M=b[x],D=!1;for(let C=0;C<_.length;C++)f(_[C],M,C)===!0&&(D=!0);return D}return f(_,b,x)}function f(v,T,g){if(T[g]===void 0)return typeof v=="number"||typeof v=="boolean"?T[g]=v:ArrayBuffer.isView(v)?T[g]=v.slice():T[g]=v.clone(),!0;{let b=T[g];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return T[g]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function y(v){let T=v.uniforms,g=0,b=16;for(let x=0,M=T.length;x<M;x++){let D=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,F=D.length;C<F;C++){let z=D[C],I=Array.isArray(z.value)?z.value:[z.value],R=Array.isArray(T[x])||Array.isArray(z.value),k=g;for(let L=0,Y=I.length;L<Y;L++){let G=I[L],Z=S(G,R),ee=g%b,ue=ee%Z.boundary,Ae=ee+ue;g+=ue,Ae!==0&&b-Ae<Z.storage&&(g+=b-Ae),L===0&&(k=g),g+=Z.storage}let N=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new N((g-k)/Float32Array.BYTES_PER_ELEMENT),z.__offset=k}}let _=g%b;return _>0&&(g+=b-_),v.__size=g,v.__cache={},this}function S(v,T){let g={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(g.boundary=4,g.storage=4):v.isVector2?(g.boundary=8,g.storage=8):v.isVector3||v.isColor?(g.boundary=16,g.storage=12):v.isVector4?(g.boundary=16,g.storage=16):v.isMatrix3?(g.boundary=16,g.storage=48):v.isMatrix4?(g.boundary=16,g.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(g.boundary=16,g.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function p(v){let T=v.target;T.removeEventListener("dispose",p),n.deleteBuffer(a[T.id]),delete a[T.id],delete s[T.id]}function m(){for(let v in a)n.deleteBuffer(a[v]);a={},s={}}return{bind:r,update:o,dispose:m}}var Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function Wy(){return ji===null&&(ji=new Na(Vy,16,16,Ua,Ti),ji.name="DFG_LUT",ji.minFilter=tn,ji.magFilter=tn,ji.wrapS=oi,ji.wrapT=oi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Lc=class{constructor(e={}){let{canvas:t=Bf(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=r;let S=f,p=new Set([Xl,jl,ql]),m=new Set([Ln,wi,sr,hs,Vl,Wl]),v=new Uint32Array(4),T=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[]},b=null,_=null,x=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,z=null,I=null,R=null,k=null;this._outputColorSpace=Qt;let N=0,L=0,Y=null,G=-1,Z=null,ee=new Pt,ue=new Pt,Ae=null,$=new Le(0),xe=0,de=t.width,Ie=t.height,Ce=1,Ye=null,kt=null,Je=new Pt(0,0,de,Ie),St=new Pt(0,0,de,Ie),Ct=!1,ut=new Oi,cn=new Sl,Jt=!1,En=!1,Mt=new it,si=new V,$t=new Pt,qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jn=!1;function Xn(){return Y===null?Ce:1}let H=i;function Fn(w,O){return t.getContext(w,O)}let Nt,Ft,Pe,Zt,Xe,Ze,P,E,j,he,re,ye,Re,te,ne,_e,U,ie,Q,ve,be,Se,Ge;try{let w={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",A,!1),H===null){let O="webgl2";if(H=Fn(O,w),H===null)throw Fn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(w){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",A,!1),Qe("WebGLRenderer: "+w.message),w}function lt(){Nt=new tx(H),Nt.init(),be=new Uy(H,Nt),Ft=new Wb(H,Nt,e,be),Pe=new Ny(H,Nt),Ft.reversedDepthBuffer&&u&&Pe.buffers.depth.setReversed(!0),I=H.createFramebuffer(),R=H.createFramebuffer(),k=H.createFramebuffer(),Zt=new ax(H),Xe=new vy,Ze=new Fy(H,Nt,Pe,Xe,Ft,be,Zt),P=new ex(C),E=new rg(H),Se=new Gb(H,E),j=new nx(H,E,Zt,Se),he=new rx(H,j,E,Se,Zt),ie=new sx(H,Ft,Ze),ne=new qb(Xe),re=new _y(C,P,Nt,Ft,Se,ne),ye=new Hy(C,Xe),Re=new My,te=new Cy(Nt),U=new Hb(C,P,Pe,he,y,l),_e=new ky(C,he,Ft),Ge=new Gy(H,Zt,Ft,Pe),Q=new Vb(H,Nt,Zt),ve=new ix(H,Nt,Zt),Zt.programs=re.programs,C.capabilities=Ft,C.extensions=Nt,C.properties=Xe,C.renderLists=Re,C.shadowMap=_e,C.state=Pe,C.info=Zt}S!==Ln&&(D=new lx(S,t.width,t.height,o,a,s));let fe=new Eu(C,H);this.xr=fe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=Nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(w){w!==void 0&&(Ce=w,this.setSize(de,Ie,!1))},this.getSize=function(w){return w.set(de,Ie)},this.setSize=function(w,O,X=!0){if(fe.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}de=w,Ie=O,t.width=Math.floor(w*Ce),t.height=Math.floor(O*Ce),X===!0&&(t.style.width=w+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(de*Ce,Ie*Ce).floor()},this.setDrawingBufferSize=function(w,O,X){de=w,Ie=O,Ce=X,t.width=Math.floor(w*X),t.height=Math.floor(O*X),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(S===Ln){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(Je)},this.setViewport=function(w,O,X,W){w.isVector4?Je.set(w.x,w.y,w.z,w.w):Je.set(w,O,X,W),Pe.viewport(ee.copy(Je).multiplyScalar(Xn()).round())},this.getScissor=function(w){return w.copy(St)},this.setScissor=function(w,O,X,W){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,O,X,W),Pe.scissor(ue.copy(St).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(w){Pe.setScissorTest(Ct=w)},this.setOpaqueSort=function(w){Ye=w},this.setTransparentSort=function(w){kt=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,X=!0){let W=0;if(w){let q=!1;if(Y!==null){let Me=Y.texture.format;q=p.has(Me)}if(q){let Me=Y.texture.type,Ue=m.has(Me),me=U.getClearColor(),we=U.getClearAlpha(),ze=me.r,tt=me.g,gt=me.b;Ue?(v[0]=ze,v[1]=tt,v[2]=gt,v[3]=we,H.clearBufferuiv(H.COLOR,0,v)):(T[0]=ze,T[1]=tt,T[2]=gt,T[3]=we,H.clearBufferiv(H.COLOR,0,T))}else W|=H.COLOR_BUFFER_BIT}O&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",A,!1),U.dispose(),Re.dispose(),te.dispose(),Ze.dispose(),Xe.dispose(),P.dispose(),he.dispose(),j.dispose(),Se.dispose(),Ge.dispose(),re.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ne),fe.removeEventListener("sessionend",pe),Fe.stop()};function qe(w){w.preventDefault(),Nr("WebGLRenderer: Context Lost."),F=!0}function ot(){Nr("WebGLRenderer: Context Restored."),F=!1;let w=Zt.autoReset,O=_e.enabled,X=_e.autoUpdate,W=_e.needsUpdate,q=_e.type;lt(),Zt.autoReset=w,_e.enabled=O,_e.autoUpdate=X,_e.needsUpdate=W,_e.type=q}function A(w){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function B(w){let O=w.target;O.removeEventListener("dispose",B),K(O)}function K(w){ae(w),Xe.remove(w)}function ae(w){let O=Xe.get(w).programs;O!==void 0&&(O.forEach(function(X){re.releaseProgram(X)}),w.isShaderMaterial&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,W,q,Me){O===null&&(O=qn);let Ue=q.isMesh&&q.matrixWorld.determinantAffine()<0,me=ki(w,O,X,W,q);Pe.setMaterial(W,Ue);let we=X.index,ze=1;if(W.wireframe===!0){if(we=j.getWireframeAttribute(X),we===void 0)return;ze=2}let tt=X.drawRange,gt=X.attributes.position,Oe=tt.start*ze,bt=(tt.start+tt.count)*ze;Me!==null&&(Oe=Math.max(Oe,Me.start*ze),bt=Math.min(bt,(Me.start+Me.count)*ze)),we!==null?(Oe=Math.max(Oe,0),bt=Math.min(bt,we.count)):gt!=null&&(Oe=Math.max(Oe,0),bt=Math.min(bt,gt.count));let on=bt-Oe;if(on<0||on===1/0)return;Se.setup(q,W,me,X,we);let Ut,Lt=Q;if(we!==null&&(Ut=E.get(we),Lt=ve,Lt.setIndex(Ut)),q.isMesh)W.wireframe===!0?(Pe.setLineWidth(W.wireframeLinewidth*Xn()),Lt.setMode(H.LINES)):Lt.setMode(H.TRIANGLES);else if(q.isLine){let An=W.linewidth;An===void 0&&(An=1),Pe.setLineWidth(An*Xn()),q.isLineSegments?Lt.setMode(H.LINES):q.isLineLoop?Lt.setMode(H.LINE_LOOP):Lt.setMode(H.LINE_STRIP)}else q.isPoints?Lt.setMode(H.POINTS):q.isSprite&&Lt.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let An=q._multiDrawStarts,Be=q._multiDrawCounts,Un=q._multiDrawCount,wt=we?E.get(we).bytesPerElement:1,Va=Xe.get(W).currentProgram.getUniforms();for(let Rn=0;Rn<Un;Rn++)Va.setValue(H,"_gl_DrawID",Rn),Lt.render(An[Rn]/wt,Be[Rn])}else if(q.isInstancedMesh)Lt.renderInstances(Oe,on,q.count);else if(X.isInstancedBufferGeometry){let An=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Be=Math.min(X.instanceCount,An);Lt.renderInstances(Oe,on,Be)}else Lt.render(Oe,on)};function J(w,O,X,W){z!==null&&w.isNodeMaterial&&z.setObject(W,w),Jt===!0&&ne.setState(w,X,!1),w.transparent===!0&&w.side===hi&&w.forceSinglePass===!1?(w.side=Gn,w.needsUpdate=!0,se(w,O,W),w.side=Vi,w.needsUpdate=!0,se(w,O,W),w.side=hi):se(w,O,W)}this.compile=function(w,O,X=null){X===null&&(X=w),z!==null&&z.renderStart(w,O,X),_=te.get(X),_.init(O),M.push(_),X.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),w!==X&&w.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),z!==null&&z.updateLights(_.state.lightsArray),En=this.localClippingEnabled,Jt=ne.init(this.clippingPlanes,En),Jt===!0&&ne.setGlobalState(this.clippingPlanes,O),z!==null&&_e.render(_.state.shadowsArray,X,O);let W=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let Ue=0;Ue<Me.length;Ue++){let me=Me[Ue];J(me,X,O,q),W.add(me)}else J(Me,X,O,q),W.add(Me)}),_=M.pop(),z!==null&&z.renderEnd(),W},this.compileAsync=function(w,O,X=null){let W=this.compile(w,O,X);return new Promise(q=>{function Me(){if(W.forEach(function(Ue){let we=Xe.get(Ue).currentProgram;(we===void 0||we.isReady())&&W.delete(Ue)}),W.size===0){q(w);return}setTimeout(Me,10)}Nt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let oe=null;function Ke(w){oe&&oe(w)}function Ne(){Fe.stop()}function pe(){Fe.start()}let Fe=new pp;Fe.setAnimationLoop(Ke),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(w){oe=w,fe.setAnimationLoop(w),w===null?Fe.stop():Fe.start()},fe.addEventListener("sessionstart",Ne),fe.addEventListener("sessionend",pe),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(w,O);let X=fe.enabled===!0&&fe.isPresenting===!0,W=D!==null&&(Y===null||X)&&D.begin(C,Y);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(O),O=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,Y),_=te.get(w,M.length),_.init(O),_.state.textureUnits=Ze.getTextureUnits(),M.push(_),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?cn.setFromArrayCamera(O):ut.setFromProjectionMatrix(Mt,li,O.reversedDepth),En=this.localClippingEnabled,Jt=ne.init(this.clippingPlanes,En),b=Re.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ue=C.xr.getDepthSensingMesh();Ue!==null&&He(Ue,O,-1/0,C.sortObjects)}He(w,O,0,C.sortObjects),b.finish(),z!==null&&z.updateLights(_.state.lightsArray),C.sortObjects===!0&&b.sort(Ye,kt),jn=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,jn&&U.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),Jt===!0&&ne.beginShadows();let q=_.state.shadowsArray;if(_e.render(q,w,O),Jt===!0&&ne.endShadows(),(W&&D.hasRenderPass())===!1){let Ue=b.opaque,me=b.transmissive;if(_.setupLights(),O.isArrayCamera){let we=O.cameras;if(me.length>0)for(let ze=0,tt=we.length;ze<tt;ze++){let gt=we[ze];bn(Ue,me,w,gt)}jn&&U.render(w);for(let ze=0,tt=we.length;ze<tt;ze++){let gt=we[ze];xt(b,w,gt,gt.viewport)}}else me.length>0&&bn(Ue,me,w,O),jn&&U.render(w),xt(b,w,O)}Y!==null&&L===0&&(Ze.updateMultisampleRenderTarget(Y),Ze.updateRenderTargetMipmap(Y)),W&&D.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),Se.resetDefaultState(),G=-1,Z=null,M.pop(),M.length>0?(_=M[M.length-1],Ze.setTextureUnits(_.state.textureUnits),Jt===!0&&ne.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,z!==null&&z.renderEnd()};function He(w,O,X,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){let Ue=O.isArrayCamera?cn:ut;if(!w.frustumCulled||w.intersectsFrustum(Ue)){W&&$t.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Mt);let me=he.update(w),we=w.material;we.visible&&b.push(w,me,we,X,$t.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ue=O.isArrayCamera?cn:ut;if(!w.frustumCulled||w.intersectsFrustum(Ue)){let me=he.update(w),we=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$t.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),$t.copy(me.boundingSphere.center)),$t.applyMatrix4(w.matrixWorld).applyMatrix4(Mt)),Array.isArray(we)){let ze=me.groups;for(let tt=0,gt=ze.length;tt<gt;tt++){let Oe=ze[tt],bt=we[Oe.materialIndex];bt&&bt.visible&&b.push(w,me,bt,X,$t.z,Oe,O)}}else we.visible&&b.push(w,me,we,X,$t.z,null,O)}}}let Me=w.children;for(let Ue=0,me=Me.length;Ue<me;Ue++)He(Me[Ue],O,X,W)}function xt(w,O,X,W){let{opaque:q,transmissive:Me,transparent:Ue}=w;_.setupLightsView(X),Jt===!0&&ne.setGlobalState(C.clippingPlanes,X),W&&Pe.viewport(ee.copy(W)),q.length>0&&Gt(q,O,X),Me.length>0&&Gt(Me,O,X),Ue.length>0&&Gt(Ue,O,X),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function bn(w,O,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let Oe=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new ti(1,1,{generateMipmaps:!0,type:Oe?Ti:Ln,minFilter:ui,samples:Math.max(4,Ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Me=_.state.transmissionRenderTarget[W.id],Ue=W.viewport||ee;Me.setSize(Ue.z*C.transmissionResolutionScale,Ue.w*C.transmissionResolutionScale);let me=C.getRenderTarget(),we=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor($),xe=C.getClearAlpha(),xe<1&&C.setClearColor(16777215,.5),C.clear(),jn&&U.render(X);let tt=C.toneMapping;C.toneMapping=Wi;let gt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),Jt===!0&&ne.setGlobalState(C.clippingPlanes,W),Gt(w,X,W),Ze.updateMultisampleRenderTarget(Me),Ze.updateRenderTargetMipmap(Me),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let bt=0,on=O.length;bt<on;bt++){let Ut=O[bt],{object:Lt,geometry:An,material:Be,group:Un}=Ut;if(Be.side===hi&&Lt.layers.test(W.layers)){let wt=Be.side;Be.side=Gn,Be.needsUpdate=!0,rn(Lt,X,W,An,Be,Un),Be.side=wt,Be.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ze.updateMultisampleRenderTarget(Me),Ze.updateRenderTargetMipmap(Me))}C.setRenderTarget(me,we,ze),C.setClearColor($,xe),gt!==void 0&&(W.viewport=gt),C.toneMapping=tt}function Gt(w,O,X){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Me=w.length;q<Me;q++){let Ue=w[q],{object:me,geometry:we,group:ze}=Ue,tt=Ue.material;tt.allowOverride===!0&&W!==null&&(tt=W),me.layers.test(X.layers)&&rn(me,O,X,we,tt,ze)}}function rn(w,O,X,W,q,Me){z!==null&&q.isNodeMaterial&&z.setObject(w,q),w.onBeforeRender(C,O,X,W,q,Me),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(C,O,X,W,w,Me),q.transparent===!0&&q.side===hi&&q.forceSinglePass===!1?(q.side=Gn,q.needsUpdate=!0,C.renderBufferDirect(X,O,W,q,w,Me),q.side=Vi,q.needsUpdate=!0,C.renderBufferDirect(X,O,W,q,w,Me),q.side=hi):C.renderBufferDirect(X,O,W,q,w,Me),w.onAfterRender(C,O,X,W,q,Me)}function Mn(w){let O=0;for(let X of w)X.texture!==null&&O++;return O}function se(w,O,X){O.isScene!==!0&&(O=qn);let W=Xe.get(w),q=_.state.lights,Me=_.state.shadowsArray,Ue=q.state.version,me=re.getParameters(w,q.state,Me,O,X,_.state.lightProbeGridArray),we=re.getProgramCacheKey(me),ze=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let tt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=P.get(w.envMap||W.environment,tt),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",B),ze=new Map,W.programs=ze,W.programVariants=new Map);let gt=ze.get(we);if(gt!==void 0){if(W.currentProgram===gt&&W.lightsStateVersion===Ue)return hn(w,me),gt}else me.uniforms=re.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,X,me),w.onBeforeCompile(me,C),gt=re.acquireProgram(me,we),ze.set(we,gt),W.uniforms=me.uniforms;let Oe=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=ne.uniform),hn(w,me),W.needsLights=$e(w),W.lightsStateVersion=Ue,W.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.lightProbe.value=q.state.probe,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Mn(_.state.lightProbeGridArray),W.currentProgram=gt,W.uniformsList=null,gt}function ke(w,O,X,W,q){let Me=Xe.get(w),Ue=Me.currentProgram.id+","+W+","+q,me=Me.programVariants.get(Ue);return me===void 0?(me=se(w,O,X),Me.programVariants.set(Ue,me)):(Me.currentProgram=me,Me.uniformsList=null,Me.outputColorSpace=W,Me.toneMapping=q),me}function zt(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=lr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function hn(w,O){let X=Xe.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function ki(w,O,X,W,q){O.isScene!==!0&&(O=qn),Ze.resetTextureUnits();let Me=O.fog,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,me=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:dt.workingColorSpace,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ze=P.get(W.envMap||Ue,we),tt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,gt=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Oe=!!X.morphAttributes.position,bt=!!X.morphAttributes.normal,on=!!X.morphAttributes.color,Ut=Wi;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ut=C.toneMapping);let Lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,An=Lt!==void 0?Lt.length:0,Be=Xe.get(W),Un=_.state.lights;if(Jt===!0&&(En===!0||w!==Z)){let jt=w===Z&&W.id===G;ne.setState(W,w,jt)}let wt=!1,Va=!1;W.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Un.state.version||q.isBatchedMesh&&Be.batching===!1||!q.isBatchedMesh&&Be.batching===!0||q.isBatchedMesh&&Be.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Be.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Be.instancing===!1||!q.isInstancedMesh&&Be.instancing===!0||q.isSkinnedMesh&&Be.skinning===!1||!q.isSkinnedMesh&&Be.skinning===!0||q.isInstancedMesh&&Be.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Be.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Be.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Be.instancingMorph===!1&&q.morphTexture!==null||Be.envMap!==ze||W.fog===!0&&Be.fog!==Me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ne.numPlanes||Be.numIntersection!==ne.numIntersection)||Be.vertexAlphas!==tt||Be.vertexTangents!==gt||Be.morphTargets!==Oe||Be.morphNormals!==bt||Be.morphColors!==on||Be.morphTargetsCount!==An||Be.numLightProbeGrids!==Mn(_.state.lightProbeGridArray)?wt=!0:(Be.outputColorSpace!==me||Be.toneMapping!==Ut)&&(Va=!0):(wt=!0,Be.__version=W.version);let Rn=Be.currentProgram;(wt===!0||Va===!0)&&(Rn=Va===!0?ke(W,O,q,me,Ut):se(W,O,q),z&&W.isNodeMaterial&&z.onUpdateProgram(W,Rn,Be));let Oo=!1,Ea=!1,Wa=!1,_t=Rn.getUniforms(),wn=Be.uniforms;if(Pe.useProgram(Rn.program)&&(Oo=!0,Ea=!0,Wa=!0),W.id!==G&&(G=W.id,Ea=!0),Oo||Z!==w){Pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(H,"projectionMatrix",w.projectionMatrix),_t.setValue(H,"viewMatrix",w.matrixWorldInverse);let xn=_t.map.cameraPosition;xn!==void 0&&xn.setValue(H,si.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&_t.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_t.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Ea=!0,Wa=!0)}if(Be.needsLights&&(Un.state.sunShadowMap.length>0&&_t.setValue(H,"sunShadowMap",Un.state.sunShadowMap,Ze),Un.state.directionalShadowMap.length>0&&_t.setValue(H,"directionalShadowMap",Un.state.directionalShadowMap,Ze),Un.state.spotShadowMap.length>0&&_t.setValue(H,"spotShadowMap",Un.state.spotShadowMap,Ze),Un.state.pointShadowMap.length>0&&_t.setValue(H,"pointShadowMap",Un.state.pointShadowMap,Ze)),q.isSkinnedMesh){_t.setOptional(H,q,"bindMatrix"),_t.setOptional(H,q,"bindMatrixInverse");let jt=q.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),_t.setValue(H,"boneTexture",jt.boneTexture,Ze))}q.isBatchedMesh&&(_t.setOptional(H,q,"batchingTexture"),_t.setValue(H,"batchingTexture",q._matricesTexture,Ze),_t.setOptional(H,q,"batchingIdTexture"),_t.setValue(H,"batchingIdTexture",q._indirectTexture,Ze),_t.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&_t.setValue(H,"batchingColorTexture",q._colorsTexture,Ze));let bi=X.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&ie.update(q,X,Rn),(Ea||Be.receiveShadow!==q.receiveShadow)&&(Be.receiveShadow=q.receiveShadow,_t.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(wn.envMapIntensity.value=O.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=Wy()),Ea){if(_t.setValue(H,"toneMappingExposure",C.toneMappingExposure),Be.needsLights&&Ga(wn,Wa),Me&&W.fog===!0&&ye.refreshFogUniforms(wn,Me),ye.refreshMaterialUniforms(wn,W,Ce,Ie,_.state.transmissionRenderTarget[w.id]),Be.needsLights&&Be.numLightProbeGrids>0){let jt=g,xn=0;for(let ia of _.state.lightProbeGridArray)ia.texture!==null&&(jt.textures[xn]=ia.texture,jt.min[xn]=ia.boundingBox.min,jt.max[xn]=ia.boundingBox.max,jt.resolution[xn]=ia.resolution,xn++);for(let ia in jt)jt[ia].length=xn;wn.probesSH.value=jt.textures,wn.probesMin.value=jt.min,wn.probesMax.value=jt.max,wn.probesResolution.value=jt.resolution}lr.upload(H,zt(Be),wn,Ze)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(lr.upload(H,zt(Be),wn,Ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_t.setValue(H,"center",q.center),_t.setValue(H,"modelViewMatrix",q.modelViewMatrix),_t.setValue(H,"normalMatrix",q.normalMatrix),_t.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let jt=W.uniformsGroups;for(let xn=0,ia=jt.length;xn<ia;xn++){let gd=jt[xn];Ge.update(gd,Rn),Ge.bind(gd,Rn)}}return Rn}function Ga(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function $e(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(w,O,X){let W=Xe.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Xe.get(w.texture).__webglTexture=O,Xe.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let X=Xe.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){Y=w,N=O,L=X;let W=null,q=!1,Me=!1;if(w){let me=Xe.get(w);if(me.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(H.FRAMEBUFFER,me.__webglFramebuffer),ee.copy(w.viewport),ue.copy(w.scissor),Ae=w.scissorTest,Pe.viewport(ee),Pe.scissor(ue),Pe.setScissorTest(Ae),G=-1;return}else if(me.__webglFramebuffer===void 0)Ze.setupRenderTarget(w);else if(me.__hasExternalTextures)Ze.rebindTextures(w,Xe.get(w.texture).__webglTexture,Xe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let tt=w.depthTexture;if(me.__boundDepthTexture!==tt){if(tt!==null&&Xe.has(tt)&&(w.width!==tt.image.width||w.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(w)}}let we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Me=!0);let ze=Xe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?W=ze[O][X]:W=ze[O],q=!0):w.samples>0&&Ze.useMultisampledRTT(w)===!1?W=Xe.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?W=ze[X]:W=ze,ee.copy(w.viewport),ue.copy(w.scissor),Ae=w.scissorTest}else ee.copy(Je).multiplyScalar(Ce).floor(),ue.copy(St).multiplyScalar(Ce).floor(),Ae=Ct;if(X!==0&&(W=I),Pe.bindFramebuffer(H.FRAMEBUFFER,W)&&Pe.drawBuffers(w,W),Pe.viewport(ee),Pe.scissor(ue),Pe.setScissorTest(Ae),q){let me=Xe.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,X)}else if(Me){let me=O;for(let we=0;we<w.textures.length;we++){let ze=Xe.get(w.textures[we]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+we,ze.__webglTexture,X,me)}}else if(w!==null&&X!==0){let me=Xe.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,me.__webglTexture,X)}G=-1};function Yt(w){let O=Xe.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Ft.textureFormatReadable(w.format),O.__typeReadable=Ft.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,X,W,q,Me,Ue,me=0){if(!(w&&w.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(we=we[Ue],Array.isArray(we)&&(we=we[0])),we){Pe.bindFramebuffer(H.FRAMEBUFFER,we);try{let ze=w.textures[me],tt=ze.format,gt=ze.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+me);let Oe=Yt(ze);if(Oe.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&X>=0&&X<=w.height-q&&H.readPixels(O,X,W,q,be.convert(tt),be.convert(gt),Me)}finally{let ze=Y!==null?Xe.get(Y).__webglFramebuffer:null;Pe.bindFramebuffer(H.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,W,q,Me,Ue,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ue!==void 0&&(we=we[Ue],Array.isArray(we)&&(we=we[0])),we)if(O>=0&&O<=w.width-W&&X>=0&&X<=w.height-q){Pe.bindFramebuffer(H.FRAMEBUFFER,we);let ze=w.textures[me],tt=ze.format,gt=ze.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+me);let Oe=Yt(ze);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.bufferData(H.PIXEL_PACK_BUFFER,Me.byteLength,H.STREAM_READ),H.readPixels(O,X,W,q,be.convert(tt),be.convert(gt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let on=Y!==null?Xe.get(Y).__webglFramebuffer:null;Pe.bindFramebuffer(H.FRAMEBUFFER,on);let Ut=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Hf(H,Ut,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(bt),H.deleteSync(Ut),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,X=0){let W=Math.pow(2,-X),q=Math.floor(w.image.width*W),Me=Math.floor(w.image.height*W),Ue=O!==null?O.x:0,me=O!==null?O.y:0;Ze.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,X,0,0,Ue,me,q,Me),Pe.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,W=null,q=0,Me=0){let Ue,me,we,ze,tt,gt,Oe,bt,on,Ut=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(X!==null)Ue=X.max.x-X.min.x,me=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,ze=X.min.x,tt=X.min.y,gt=X.isBox3?X.min.z:0;else{let _t=Math.pow(2,-q);Ue=Math.floor(Ut.width*_t),me=Math.floor(Ut.height*_t),w.isDataArrayTexture?we=Ut.depth:w.isData3DTexture?we=Math.floor(Ut.depth*_t):we=1,ze=0,tt=0,gt=0}W!==null?(Oe=W.x,bt=W.y,on=W.z):(Oe=0,bt=0,on=0);let Lt=be.convert(O.format),An=be.convert(O.type),Be;O.isData3DTexture?(Ze.setTexture3D(O,0),Be=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),Be=H.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),Be=H.TEXTURE_2D),Pe.activeTexture(H.TEXTURE0),Pe.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),Pe.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Pe.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let Un=Pe.getParameter(H.UNPACK_ROW_LENGTH),wt=Pe.getParameter(H.UNPACK_IMAGE_HEIGHT),Va=Pe.getParameter(H.UNPACK_SKIP_PIXELS),Rn=Pe.getParameter(H.UNPACK_SKIP_ROWS),Oo=Pe.getParameter(H.UNPACK_SKIP_IMAGES);Pe.pixelStorei(H.UNPACK_ROW_LENGTH,Ut.width),Pe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ut.height),Pe.pixelStorei(H.UNPACK_SKIP_PIXELS,ze),Pe.pixelStorei(H.UNPACK_SKIP_ROWS,tt),Pe.pixelStorei(H.UNPACK_SKIP_IMAGES,gt);let Ea=w.isDataArrayTexture||w.isData3DTexture,Wa=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let _t=Xe.get(w),wn=Xe.get(O),bi=Xe.get(_t.__renderTarget),jt=Xe.get(wn.__renderTarget);Pe.bindFramebuffer(H.READ_FRAMEBUFFER,bi.__webglFramebuffer),Pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let xn=0;xn<we;xn++)Ea&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(w).__webglTexture,q,gt+xn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(O).__webglTexture,Me,on+xn)),H.blitFramebuffer(ze,tt,ze+Ue,tt+me,Oe,bt,Oe+Ue,bt+me,H.DEPTH_BUFFER_BIT,H.NEAREST);Pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Xe.has(w)){let _t=Xe.get(w),wn=Xe.get(O);Pe.bindFramebuffer(H.READ_FRAMEBUFFER,R),Pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let bi=0;bi<we;bi++)Ea?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_t.__webglTexture,q,gt+bi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_t.__webglTexture,q),Wa?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,Me,on+bi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,Me),q!==0?H.blitFramebuffer(ze,tt,ze+Ue,tt+me,Oe,bt,Oe+Ue,bt+me,H.COLOR_BUFFER_BIT,H.NEAREST):Wa?H.copyTexSubImage3D(Be,Me,Oe,bt,on+bi,ze,tt,Ue,me):H.copyTexSubImage2D(Be,Me,Oe,bt,ze,tt,Ue,me);Pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Wa?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Be,Me,Oe,bt,on,Ue,me,we,Lt,An,Ut.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Be,Me,Oe,bt,on,Ue,me,we,Lt,Ut.data):H.texSubImage3D(Be,Me,Oe,bt,on,Ue,me,we,Lt,An,Ut):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Me,Oe,bt,Ue,me,Lt,An,Ut.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Me,Oe,bt,Ut.width,Ut.height,Lt,Ut.data):H.texSubImage2D(H.TEXTURE_2D,Me,Oe,bt,Ue,me,Lt,An,Ut);Pe.pixelStorei(H.UNPACK_ROW_LENGTH,Un),Pe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,wt),Pe.pixelStorei(H.UNPACK_SKIP_PIXELS,Va),Pe.pixelStorei(H.UNPACK_SKIP_ROWS,Rn),Pe.pixelStorei(H.UNPACK_SKIP_IMAGES,Oo),Me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Be),Pe.unbindTexture()},this.initRenderTarget=function(w){Xe.get(w).__webglFramebuffer===void 0&&Ze.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ze.setTextureCube(w,0):w.isData3DTexture?Ze.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ze.setTexture2DArray(w,0):Ze.setTexture2D(w,0),Pe.unbindTexture()},this.resetState=function(){N=0,L=0,Y=null,Pe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Ep(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),a=n.getAttribute("position"),s=i?i.count:a.count,r=0,o=Object.keys(n.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],u=e*.5,f=Math.log10(1/e),y=Math.pow(10,f),S=u*y;for(let m=0;m<s;m++){let v=i?i.getX(m):m,T="";for(let g=0,b=o.length;g<b;g++){let _=o[g],x=n.getAttribute(_),M=x.itemSize;for(let D=0;D<M;D++)T+=`${Math.trunc(x[d[D]](v)*y+S)},`}T in t?h.push(t[T]):(l.push(v),t[T]=r,h.push(r),r++)}let p=n.clone();for(let m in n.attributes)p.setAttribute(m,Tp(n.attributes[m],l,c));for(let m in n.morphAttributes)p.morphAttributes[m]=n.morphAttributes[m].map(v=>Tp(v,l,c));return p.setIndex(h),p}function Au(n,e){if(e===Zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===or||e===vo){let t=n.getIndex();if(t===null){let s=[],r=n.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)s.push(o);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,a=[];if(e===or)for(let s=1;s<=i;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));return a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(a),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Tp(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,a=i?n.data:n,s=i?a.stride:n.itemSize,r=i?t.get(a):void 0;if(r===void 0){let l=new a.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let h=0;h<s;h++)l[c*s+h]=a.array[e[c]*s+h];r=i?new a.constructor(l,s,a.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),r.setUsage(a.usage),i&&t.set(a,r)}let o=i?new n.constructor(r,n.itemSize,n.offset,n.normalized):r;return o.name=n.name,i||(o.gpuType=n.gpuType),o}function hr(n){let e=new Map,t=new Map,i=n.clone();return Ap(n,i,function(a,s){e.set(s,a),t.set(a,s)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;let s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function Ap(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Ap(n.children[i],e.children[i],t)}var Fc=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ku(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Uc(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uc(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ku(t)})}load(e,t,i,a){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=_a.extractUrlBase(e);r=_a.resolveURL(c,this.path)}else r=_a.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){a?a(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Zs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,a){let s,r={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Dp){try{r[ft.KHR_BINARY_GLTF]=new Yu(e)}catch(d){a&&a(d);return}s=JSON.parse(r[ft.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new nd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,r[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case ft.KHR_MATERIALS_UNLIT:r[d]=new Du;break;case ft.KHR_DRACO_MESH_COMPRESSION:r[d]=new Ju(s,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:r[d]=new $u;break;case ft.KHR_MESH_QUANTIZATION:r[d]=new Zu;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(i,a)}parseAsync(e,t){let i=this;return new Promise(function(a,s){i.parse(e,t,a,s)})}};function Ky(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Xt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Iu=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,a=t.cache.get(i);if(a)return a;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Bn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ss(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new oo(h),c.distance=d;break;case"spot":c=new ro(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),a=Promise.resolve(c),t.cache.add(i,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Du=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Dn}extendParams(e,t,i){let a=[];e.color=new Le(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Bn),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(i.assignTexture(e,"map",s.baseColorTexture,Qt))}return Promise.all(a)}},Lu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},ku=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new nt(s,s)}return Promise.all(a)}},Nu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let a=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(a)}},Fu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}},Ou=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let a=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Bn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Qt)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}},Bu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}},zu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(s[0],s[1],s[2],Bn),Promise.all(a)}},Hu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(s[0],s[1],s[2],Bn),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Qt)),Promise.all(a)}},Vu=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}},Wu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Hn:null}extendMaterialParams(e,t){let i=Xt(this.parser,e,this.name);if(i===null)return Promise.resolve();let a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}},qu=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,a=i.textures[e];if(!a.extensions||!a.extensions[this.name])return null;let s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},ju=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}},Xu=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}},Uc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let a=i.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=a.byteOffset||0,c=a.byteLength||0,h=a.count,d=a.byteStride,u=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,u,a.mode,a.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(f),h,d,u,a.mode,a.filter),f})})}else return null}},Ku=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let a=t.meshes[i.mesh];for(let c of a.primitives)if(c.mode!==fi.TRIANGLES&&c.mode!==fi.TRIANGLE_STRIP&&c.mode!==fi.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=i.extensions[this.name].attributes,o=[],l={};for(let c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let y of d){let S=new it,p=new V,m=new _n,v=new V(1,1,1),T=new zn(y.geometry,y.material,u);for(let b=0;b<u;b++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),T.setMatrixAt(b,S.compose(p,m,v));let g=null;for(let b in l)if(b==="_COLOR_0"){let _=l[b];T.instanceColor=new da(_.array,_.itemSize,_.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(g===null){let x=T.geometry;g=new Vt,g.name=x.name;for(let M in x.attributes)g.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)g.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&g.setIndex(x.index),g.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)g.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(g.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(g.boundingSphere=x.boundingSphere.clone()),g.drawRange.start=x.drawRange.start,g.drawRange.count=x.drawRange.count,g.userData=Object.assign({},x.userData),T.geometry=g}let _=l[b];g.setAttribute(b,new da(_.array,_.itemSize,_.normalized))}Bt.prototype.copy.call(T,y),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Dp="glTF",Eo=12,Rp={JSON:1313821514,BIN:5130562},Yu=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Eo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let a=this.header.length-Eo,s=new DataView(e,Eo),r=0;for(;r<a;){let o=s.getUint32(r,!0);r+=4;let l=s.getUint32(r,!0);if(r+=4,l===Rp.JSON){let c=new Uint8Array(e,Eo+r,o);this.content=i.decode(c)}else if(l===Rp.BIN){let c=Eo+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ju=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(let h in r){let d=ed[h]||h.toLowerCase();o[d]=r[h]}for(let h in e.attributes){let d=ed[h]||h.toLowerCase();if(r[h]!==void 0){let u=i.accessors[e.attributes[h]],f=ur[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){a.decodeDracoFile(h,function(f){for(let y in f.attributes){let S=f.attributes[y],p=l[y];p!==void 0&&(S.normalized=p)}d(f)},o,c,Bn,u)})})}},$u=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Zu=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Oc=class extends Hi{constructor(e,t,i,a){super(e,t,i,a)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=i[s+r];return t}interpolate_(e,t,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=a-t,d=(i-t)/h,u=d*d,f=u*d,y=e*c,S=y-c,p=-2*f+3*u,m=f-u,v=1-p,T=m-u+d;for(let g=0;g!==o;g++){let b=r[S+g+o],_=r[S+g+l]*h,x=r[y+g+o],M=r[y+g]*h;s[g]=v*b+T*_+p*x+m*M}return s}},Yy=new _n,Qu=class extends Oc{interpolate_(e,t,i,a){let s=super.interpolate_(e,t,i,a);return Yy.fromArray(s).normalize().toArray(s),s}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cp={9728:en,9729:tn,9984:Hl,9985:ar,9986:cs,9987:ui},Pp={33071:oi,33648:Bs,10497:Ui},Ru={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ed={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Oa={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Jy={CUBICSPLINE:void 0,LINEAR:Qa,STEP:Za},Cu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $y(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),n.DefaultMaterial}function ds(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ki(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zy(n,e,t){let i=!1,a=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(a=!0),d.COLOR_0!==void 0&&(s=!0),i&&a&&s)break}if(!i&&!a&&!s)return Promise.resolve(n);let r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(i){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;r.push(u)}if(a){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;o.push(u)}if(s){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return i&&(n.morphAttributes.position=h),a&&(n.morphAttributes.normal=d),s&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function Qy(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function e_(n){let e,t=n.extensions&&n.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pu(t.attributes):e=n.indices+":"+Pu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,a=n.targets.length;i<a;i++)e+=":"+Pu(n.targets[i]);return e}function Pu(n){let e="",t=Object.keys(n).sort();for(let i=0,a=t.length;i<a;i++)e+=t[i]+":"+n[t[i]]+";";return e}function td(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function t_(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var n_=new it,nd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ky,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);a=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||s&&r<98?(this.textureLoader=new io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){let o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:i,userData:{}};return ds(s,o,a),Ki(o,a),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){let r=t[a].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){let r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let a=i.clone(),s=(r,o)=>{let l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(let[c,h]of r.children.entries())s(h,o.children[c])};return s(i,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let a=e(t[i]);if(a)return a}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let a=0;a<t.length;a++){let s=e(t[a]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,a=this.cache.get(i);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(i,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let a=this.options;return new Promise(function(s,r){i.load(_a.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let a=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+a)})}loadAccessor(e){let t=this,i=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){let r=Ru[a.type],o=ur[a.componentType],l=a.normalized===!0,c=new o(a.count*r);return Promise.resolve(new Ot(c,r,l))}let s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],l=Ru[a.type],c=ur[a.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=a.byteOffset||0,f=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,y=a.normalized===!0,S,p;if(f&&f!==d){let m=Math.floor(u/f),v="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+m+":"+a.count,T=t.cache.get(v);T||(S=new c(o,m*f,a.count*f/h),T=new js(S,f/h),t.cache.add(v,T)),p=new Xs(T,l,u%f/h,y)}else o===null?S=new c(a.count*l):S=new c(o,u,a.count*l),p=new Ot(S,l,y);if(a.sparse!==void 0){let m=Ru.SCALAR,v=ur[a.sparse.indices.componentType],T=a.sparse.indices.byteOffset||0,g=a.sparse.values.byteOffset||0,b=new v(r[1],T,a.sparse.count*m),_=new c(r[2],g,a.sparse.count*l);o!==null&&(p=new Ot(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,M=b.length;x<M;x++){let D=b[x];if(p.setX(D,_[x*l]),l>=2&&p.setY(D,_[x*l+1]),l>=3&&p.setZ(D,_[x*l+2]),l>=4&&p.setW(D,_[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=y}return p})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let l=i.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let a=this,s=this.json,r=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[r.sampler]||{};return h.magFilter=Cp[u.magFilter]||tn,h.minFilter=Cp[u.minFilter]||ui,h.wrapS=Pp[u.wrapS]||Ui,h.wrapT=Pp[u.wrapT]||Ui,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==en&&h.minFilter!==tn,a.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let r=a.images[e],o=self.URL||self.webkitURL,l=r.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=i.getDependency("bufferView",r.bufferView).then(function(u){return new Promise(function(f,y){t.parse(u,f,y)})});else{if(r.bufferView!==void 0)l=i.getDependency("bufferView",r.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(f,y){let S=f;t.isImageBitmapLoader===!0&&(S=function(p){let m=new fn(p);m.needsUpdate=!0,f(m)}),t.load(_a.resolveURL(u,s.path),S,void 0,y)})})}let d=h.then(function(u){return c===!0&&o.revokeObjectURL(l),Ki(u,r),u.userData.mimeType=r.mimeType||t_(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,i,a){let s=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),s.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(r);r=s.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,l)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,i=e.material,a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Js,Kn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Ys,Kn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(a||s||r){let o="ClonedMaterial:"+i.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return vn}loadMaterial(e){let t=this,i=this.json,a=this.extensions,s=i.materials[e],r,o={},l=s.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let d=a[ft.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Bn),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Qt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=hi);let h=s.alphaMode||Cu.OPAQUE;if(h===Cu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Cu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Dn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new nt(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&r!==Dn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Dn){let d=s.emissiveFactor;o.emissive=new Le().setRGB(d[0],d[1],d[2],Bn)}return s.emissiveTexture!==void 0&&r!==Dn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Qt)),Promise.all(c).then(function(){let d=new r(o);return s.name&&(d.name=s.name),Ki(d,s),t.associations.set(d,{materials:e}),s.extensions&&ds(a,d,s),d})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,a=this.primitiveCache;function s(o){return i[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ip(l,o,t)})}let r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=e_(c),d=a[h];if(d)r.push(d.promise);else{let u;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=Ip(new Vt,c,t),c.mode===fi.TRIANGLE_STRIP?u=u.then(f=>Au(f,vo)):c.mode===fi.TRIANGLE_FAN&&(u=u.then(f=>Au(f,or))),a[h]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){let t=this,i=this.json,a=this.extensions,s=i.meshes[e],r=s.primitives,o=[];for(let l=0,c=r.length;l<c;l++){let h=r[l].material===void 0?$y(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,y=h.length;f<y;f++){let S=h[f],p=r[f],m,v=c[f];if(p.mode===fi.TRIANGLES||p.mode===fi.TRIANGLE_STRIP||p.mode===fi.TRIANGLE_FAN||p.mode===void 0){let T=s.isSkinnedMesh===!0,g=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");T&&g===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=T&&g?new Hr(S,v):new Wt(S,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===fi.LINES)m=new Vr(S,v);else if(p.mode===fi.LINE_STRIP)m=new ts(S,v);else if(p.mode===fi.LINE_LOOP)m=new Wr(S,v);else if(p.mode===fi.POINTS)m=new qr(S,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Qy(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Ki(m,s),p.extensions&&ds(a,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,y=d.length;f<y;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&ds(a,d[0],s),d[0];let u=new dn;s.extensions&&ds(a,u,s),t.associations.set(u,{meshes:e});for(let f=0,y=d.length;f<y;f++)u.add(d[f]);return u})}loadCamera(e){let t,i=this.json.cameras[e],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new un(Cc.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new as(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ki(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let a=0,s=t.joints.length;a<s;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){let s=a.pop(),r=a,o=[],l=[];for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d){o.push(d);let u=new it;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Gr(o,l)})}loadAnimation(e){let t=this.json,i=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let d=0,u=a.channels.length;d<u;d++){let f=a.channels[d],y=a.samplers[f.sampler],S=f.target,p=S.node,m=a.parameters!==void 0?a.parameters[y.input]:y.input,v=a.parameters!==void 0?a.parameters[y.output]:y.output;S.node!==void 0&&(r.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(y),h.push(S))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],y=d[2],S=d[3],p=d[4],m=[];for(let T=0,g=u.length;T<g;T++){let b=u[T],_=f[T],x=y[T],M=S[T],D=p[T];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let C=i._createAnimationTracks(b,_,x,M,D);if(C)for(let F=0;F<C.length;F++)m.push(C[F])}let v=new ya(s,void 0,m);return Ki(v,a),v})}createNodeMesh(e){let t=this.json,i=this,a=t.nodes[e];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(s){let r=i._getNodeRef(i.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=a.weights.length;l<c;l++)o.morphTargetInfluences[l]=a.weights[l]}),r})}loadNode(e){let t=this.json,i=this,a=t.nodes[e],s=i._loadNodeShallow(e),r=[],o=a.children||[];for(let c=0,h=o.length;c<h;c++)r.push(i.getDependency("node",o[c]));let l=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,n_)});for(let f=0,y=d.length;f<y;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,y=d[0];h.pivot=new V().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],y.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],l=a._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(c){return a._getNodeRef(a.cameraCache,s.camera,c)})),a._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Ks:c.length>1?h=new dn:c.length===1?h=c[0]:h=new Bt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=r),Ki(h,s),s.extensions&&ds(i,h,s),s.matrix!==void 0){let d=new it;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!a.associations.has(h))a.associations.set(h,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){let d=a.associations.get(h);a.associations.set(h,{...d})}return a.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],a=this,s=new dn;i.name&&(s.name=a.createUniqueName(i.name)),Ki(s,i),i.extensions&&ds(t,s,i);let r=i.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(a.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){let u=l[h];u.parent!==null?s.add(hr(u)):s.add(u)}let c=h=>{let d=new Map;for(let[u,f]of a.associations)(u instanceof Kn||u instanceof fn)&&d.set(u,f);return h.traverse(u=>{let f=a.associations.get(u);f!=null&&d.set(u,f)}),d};return a.associations=c(s),s})}_createAnimationTracks(e,t,i,a,s){let r=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Oa[s.path]===Oa.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Oa[s.path]){case Oa.weights:h=ga;break;case Oa.rotation:h=ba;break;case Oa.translation:case Oa.scale:h=Fa;break;default:i.itemSize===1?h=ga:h=Fa;break}let d=a.interpolation!==void 0?Jy[a.interpolation]:Qa,u=this._getArrayFromAccessor(i);for(let f=0,y=l.length;f<y;f++){let S=new h(l[f]+"."+Oa[s.path],t.array,u,d);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),r.push(S)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=td(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*i;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let a=this instanceof ba?Qu:Oc;return new a(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function i_(n,e,t){let i=e.attributes,a=new Ht;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(a.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),o.normalized){let h=td(ur[o.componentType]);a.min.multiplyScalar(h),a.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new V,l=new V;for(let c=0,h=s.length;c<h;c++){let d=s[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,y=u.max;if(f!==void 0&&y!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(y[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(y[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(y[2]))),u.normalized){let S=td(ur[u.componentType]);l.multiplyScalar(S)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}n.boundingBox=a;let r=new In;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,n.boundingSphere=r}function Ip(n,e,t){let i=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(l){n.setAttribute(o,l)})}for(let r in i){let o=ed[r]||r.toLowerCase();o in n.attributes||a.push(s(i[r],o))}if(e.indices!==void 0&&!n.index){let r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});a.push(r)}return dt.workingColorSpace!==Bn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Ki(n,e),i_(n,e,t),Promise.all(a).then(function(){return e.targets!==void 0?Zy(n,e.targets,t):n})}var Lp=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(t)?o(e):o(n),s,r=WebAssembly.instantiate(a,{}).then(function(m){s=m.instance,s.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),T=0;T<m.length;++T){var g=m.charCodeAt(T);v[T]=g>96?g-97:g>64?g-39:g+4}for(var b=0,T=0;T<m.length;++T)v[b++]=v[T]<60?i[v[T]]:(v[T]-60)*64+v[++T];return v.buffer.slice(0,b)}function l(m,v,T,g,b,_,x){var M=m.exports.sbrk,D=g+3&-4,C=M(D*b),F=M(_.length),z=new Uint8Array(m.exports.memory.buffer);z.set(_,F);var I=v(C,g,b,F,_.length);if(I==0&&x&&x(C,D,b),T.set(z.subarray(C,C+g*b)),M(C-M(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(T){var g=T.data;v.pending-=g.count,v.requests[g.id][g.action](g.value),delete v.requests[g.id]},v}function y(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),T=new Blob([v],{type:"text/javascript"}),g=URL.createObjectURL(T),b=d.length;b<m;++b)d[b]=f(g);for(var b=m;b<d.length;++b)d[b].object.postMessage({});d.length=m,URL.revokeObjectURL(g)}function S(m,v,T,g,b){for(var _=d[0],x=1;x<d.length;++x)d[x].pending<_.pending&&(_=d[x]);return new Promise(function(M,D){var C=new Uint8Array(T),F=++u;_.pending+=m,_.requests[F]={resolve:M,reject:D},_.object.postMessage({id:F,count:m,size:v,source:C,mode:g,filter:b},[C.buffer])})}function p(m){var v=m.data;self.ready.then(function(T){if(!v.id)return self.close();try{var g=new Uint8Array(v.count*v.size);l(T,T.exports[v.mode],g,v.count,v.size,v.source,T.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:g},[g.buffer])}catch(b){self.postMessage({id:v.id,count:v.count,action:"reject",value:b})}})}return{ready:r,supported:!0,useWorkers:function(m){y(m)},decodeVertexBuffer:function(m,v,T,g,b){l(s,s.exports.meshopt_decodeVertexBuffer,m,v,T,g,s.exports[c[b]])},decodeIndexBuffer:function(m,v,T,g){l(s,s.exports.meshopt_decodeIndexBuffer,m,v,T,g)},decodeIndexSequence:function(m,v,T,g){l(s,s.exports.meshopt_decodeIndexSequence,m,v,T,g)},decodeGltfBuffer:function(m,v,T,g,b,_){l(s,s.exports[h[b]],m,v,T,g,s.exports[c[_]])},decodeGltfBufferAsync:function(m,v,T,g,b){return d.length>0?S(m,v,T,h[g],c[b]):r.then(function(){var _=new Uint8Array(m*v);return l(s,s.exports[h[g]],_,m,v,T,s.exports[c[b]]),_})}}})();var fs={g:{name:"Grain",icon:"\u{1F33E}"},t:{name:"Timber",icon:"\u{1FAB5}"},s:{name:"Stone",icon:"\u{1FAA8}"}},Ao=[4029439,14697530,4173386,15909424],ps=["blue","red","green","yellow"],Bc=["","Janapada Age","Kingdom Age","Empire Age"],Nn={worker:{name:"Villager",unit:1,hp:40,spd:2.2,r:.3,sight:6,cost:{g:50},time:10,atk:{d:3,rng:.5,cd:1.5},gather:1,build:1,icon:"\u{1F477}",tip:"Gathers and builds",model:"Rogue",parts:[],tool:["Barbarian","1H_Axe","handslotr"],h:1.05},spear:{name:"Swordsman",unit:1,mil:1,hp:95,spd:2,r:.32,sight:6,cost:{g:50,t:20},time:12,atk:{d:8,rng:.55,cd:1.2},arm:2,bonus:{horse:1.6,harcher:1.5,elephant:1.5},icon:"\u{1F6E1}\uFE0F",tip:"Holds the line. Strong vs horses and elephants",model:"Knight",parts:["Knight_Helmet","Knight_Cape","1H_Sword","Round_Shield"],h:1.2},archer:{name:"Archer",unit:1,mil:1,hp:50,spd:2.2,r:.3,sight:8,cost:{g:35,t:40},time:13,atk:{d:7,rng:6.5,cd:1.8,proj:1},bonus:{spear:1.5,axe:1.2},icon:"\u{1F3F9}",tip:"Ranged. Strong vs Swordsmen",model:"Rogue_Hooded",parts:["Rogue_Cape","2H_Crossbow"],h:1.12},axe:{name:"Axeman",unit:1,mil:1,hp:80,spd:2.7,r:.32,sight:6,cost:{g:60,t:25},time:13,atk:{d:10,rng:.6,cd:1.4,bm:1.3},arm:1,bonus:{archer:1.9,priest:2,harcher:1.2},era:2,icon:"\u{1FA93}",tip:"Fast raider. Strong vs Archers",model:"Barbarian",parts:["Barbarian_Cape","2H_Axe"],h:1.3},horse:{name:"Horseman",unit:1,mil:1,hp:125,spd:3.5,r:.42,sight:7,cost:{g:80,s:40},time:17,atk:{d:10,rng:.7,cd:1.4},arm:1,bonus:{archer:1.8,catapult:2.5,ram:2,priest:2,worker:1.5},era:2,icon:"\u{1F40E}",tip:"Fast. Strong vs Archers and siege",model:"Knight",parts:["Knight_Helmet","Knight_Cape","1H_Sword"],mount:"Horse",h:1.1},harcher:{name:"Horse Archer",unit:1,mil:1,hp:80,spd:3.3,r:.42,sight:8,cost:{g:60,t:50,s:20},time:18,atk:{d:6,rng:5.5,cd:1.7,proj:1},bonus:{spear:1.4,elephant:1.2},era:3,icon:"\u{1F3C7}",tip:"Shoots on the move",model:"Rogue_Hooded",parts:["Rogue_Cape","2H_Crossbow"],mount:"Horse_White",h:1.05},elephant:{name:"War Elephant",unit:1,mil:1,hp:360,spd:1.7,r:.7,sight:7,cost:{g:140,s:80},time:26,atk:{d:16,rng:.9,cd:2,bm:2.2,splash:.9},arm:2,parm:3,bonus:{horse:1.4,axe:1.2},era:2,icon:"\u{1F418}",tip:"Huge and slow. Tramples groups and buildings",mount:"Elephant",model:"Barbarian",parts:["Barbarian_Cape","2H_Axe"],h:1},ram:{name:"Battering Ram",unit:1,mil:1,siege:1,hp:200,spd:1.5,r:.55,sight:4,cost:{t:160,s:60},time:24,atk:{d:32,rng:.7,cd:2.6,bm:3,unitMul:.15},arm:1,parm:9,era:2,icon:"\u{1FAB5}",tip:"Smashes buildings. Almost immune to arrows",stat:"siege_ram",h:1.25},catapult:{name:"Catapult",unit:1,mil:1,siege:1,hp:110,spd:1.1,r:.55,sight:9,cost:{t:200,s:140},time:30,atk:{d:20,rng:9.5,cd:4.5,proj:1,stone:1,splash:1.5,bm:2.6},arm:0,parm:3,era:3,icon:"\u2604\uFE0F",tip:"Long range. Wrecks buildings and crowds",stat:"siege_catapult",h:1.3},priest:{name:"Rishi",unit:1,hp:45,spd:1.9,r:.3,sight:8,cost:{g:90,s:30},time:20,heal:6,icon:"\u{1FAB7}",tip:"Heals wounded soldiers nearby",model:"Mage",parts:["Mage_Cape","2H_Staff"],h:1.18},hall:{name:"Capital",bld:1,size:4,hp:2e3,sight:9,cost:{t:300,s:150},time:60,pop:10,drop:1,trains:["worker","era2","era3"],atk:{d:6,rng:7,cd:2,proj:1},arm:3,icon:"\u{1F3F0}",tip:"Trains Villagers, stores goods, advances the age"},house:{name:"House",bld:1,size:2,hp:350,sight:4,cost:{t:50},time:15,pop:5,arm:2,icon:"\u{1F3E0}",tip:"+5 population"},farm:{name:"Farm",bld:1,size:3,hp:200,sight:2,cost:{t:60},time:12,farm:250,walk:1,icon:"\u{1F33E}",tip:"250 Grain, worked by Villagers"},store:{name:"Storehouse",bld:1,size:2,hp:500,sight:4,cost:{t:90},time:18,drop:1,arm:2,icon:"\u{1F4E6}",tip:"Drop off goods near trees or stone"},barracks:{name:"Barracks",bld:1,size:3,hp:900,sight:5,cost:{t:150},time:30,trains:["spear","axe"],arm:2,icon:"\u2694\uFE0F",tip:"Trains Swordsmen and Axemen"},range:{name:"Archery Range",bld:1,size:3,hp:800,sight:6,cost:{t:150},time:30,trains:["archer"],arm:2,icon:"\u{1F3AF}",tip:"Trains Archers"},stable:{name:"Stable",bld:1,size:3,hp:850,sight:5,cost:{t:170,g:50},time:32,trains:["horse","harcher"],arm:2,era:2,icon:"\u{1F40E}",tip:"Trains Horsemen and Horse Archers"},gaja:{name:"Elephant Stable",bld:1,size:3,hp:1e3,sight:5,cost:{t:200,s:100},time:40,trains:["elephant"],arm:2,era:2,icon:"\u{1F418}",tip:"Trains War Elephants"},workshop:{name:"Siege Workshop",bld:1,size:3,hp:800,sight:5,cost:{t:200},time:35,trains:["ram","catapult"],arm:2,era:2,icon:"\u{1F528}",tip:"Builds Rams and Catapults"},temple:{name:"Temple",bld:1,size:3,hp:900,sight:6,cost:{t:120,s:150},time:35,trains:["priest"],arm:2,icon:"\u{1F6D5}",tip:"Trains Rishis who heal"},tower:{name:"Watchtower",bld:1,size:2,hp:750,sight:9,cost:{t:40,s:110},time:30,atk:{d:7,rng:7.5,cd:1.8,proj:1},arm:3,era:2,icon:"\u{1F5FC}",tip:"Shoots nearby enemies"},wonder:{name:"Great Temple",bld:1,size:5,hp:5e3,sight:10,cost:{g:800,t:800,s:1e3},time:220,arm:4,era:3,icon:"\u{1F3EF}",tip:"A wonder of the age. Stand it for 5 minutes to win"},wall:{name:"Fort Wall",bld:1,size:1,hp:1400,sight:3,cost:{s:10},time:6,arm:6,icon:"\u{1F9F1}",tip:"Stone wall",nobuild:1},ruin:{name:"Ruined Shrine",bld:1,size:2,hp:600,sight:2,cost:{},time:1,arm:2,icon:"\u26E9\uFE0F",tip:"",nobuild:1},era2:{name:"Kingdom Age",research:2,cost:{g:400,t:200},time:40,icon:"\u2B06\uFE0F",tip:"Unlocks horses, elephants, axemen, siege, towers. +1 attack"},era3:{name:"Empire Age",research:3,cost:{g:800,s:500},time:60,icon:"\u{1F451}",tip:"Unlocks Catapults, Horse Archers, the Great Temple. +1 armour",era:2}},kp=["house","farm","store","barracks","range","temple","stable","gaja","workshop","tower","hall","wonder"],id={tree:{res:"t",amt:100,rate:.8},bush:{res:"g",amt:125,rate:.9},rock:{res:"s",amt:250,rate:.6}},Jn={maurya:{name:"Maurya Empire",yrs:"322\u2013185 BCE",seat:"Pataliputra",col:0,bonus:"War Elephants +20% health and 15% cheaper. Farms gather 10% faster.",mods:{hp:{elephant:1.2},cost:{elephant:.85},gather:{g:1.1}},uu:["elephant","Mauryan Gajasena",{atk:3}]},satavahana:{name:"Satavahana",yrs:"230 BCE\u2013220 CE",seat:"Pratishthana",col:3,bonus:"Traders of the Deccan: Stone gathered 20% faster. Horsemen +10% health.",mods:{gather:{s:1.2},hp:{horse:1.1}},uu:["horse","Satavahana Lancer",{atk:2}]},gupta:{name:"Gupta Empire",yrs:"320\u2013550 CE",seat:"Pataliputra",col:2,bonus:"Golden Age: ages advance 30% faster. Archers +1 range.",mods:{era:.7,rng:{archer:1}},uu:["archer","Gupta Longbowman",{atk:2,hp:10}]},pallava:{name:"Pallava",yrs:"275\u2013897 CE",seat:"Kanchipuram",col:1,bonus:"Master builders: build 25% faster, Temples 30% cheaper.",mods:{build:1.25,cost:{temple:.7}},uu:["spear","Pallava Guard",{hp:20}]},chalukya:{name:"Chalukya",yrs:"543\u2013753 CE",seat:"Vatapi (Badami)",col:3,bonus:"Rock-cut forts: buildings +20% health. Swordsmen +1 armour.",mods:{bldHp:1.2,arm:{spear:1}},uu:["spear","Karnata Shield",{atk:2}]},chola:{name:"Chola Empire",yrs:"848\u20131279 CE",seat:"Thanjavur",col:1,bonus:"Kaveri delta: Farms 30% faster. Great Temple 25% cheaper.",mods:{farm:1.3,cost:{wonder:.75}},uu:["spear","Chola Marine",{atk:2,spd:1.1}]},pandya:{name:"Pandya",yrs:"c. 500 BCE\u20131650 CE",seat:"Madurai",col:2,bonus:"Pearl trade: start with +200 Stone. Berry gathering 25% faster.",mods:{start:{s:200},forage:1.25},uu:["archer","Vel Archer",{atk:2,rng:.5}]},kakatiya:{name:"Kakatiya",yrs:"1163\u20131323 CE",seat:"Warangal",col:0,bonus:"Star forts: Watchtowers +2 range, buildings +15% health.",mods:{rng:{tower:2},bldHp:1.15},uu:["spear","Nayaka Shield",{hp:25}]},vijayanagara:{name:"Vijayanagara",yrs:"1336\u20131646 CE",seat:"Hampi",col:3,bonus:"City of Victory: all gathering 8% faster. Horsemen 15% cheaper.",mods:{gather:{g:1.08,t:1.08,s:1.08},cost:{horse:.85}},uu:["horse","Vijayanagara Cavalry",{hp:20,atk:1}]},mughal:{name:"Mughal Empire",yrs:"1526\u20131857 CE",seat:"Agra",col:2,bonus:"Siege masters: Catapults +1.5 range and 20% cheaper. Horse Archers +10% speed.",mods:{rng:{catapult:1.5},cost:{catapult:.8},spd:{harcher:1.1}},uu:["harcher","Mughal Horse Archer",{atk:2}]},rajput:{name:"Rajputs of Mewar",yrs:"728\u20131947 CE",seat:"Chittor",col:1,bonus:"Rajput valour: horses +15% health, heroes +25% attack.",mods:{hp:{horse:1.15},hero:1.25},uu:["horse","Rajput Horseman",{atk:2}]},maratha:{name:"Maratha",yrs:"1674\u20131818 CE",seat:"Raigad",col:3,bonus:"Guerrilla war: all units 10% faster. Watchtowers 30% cheaper.",mods:{spd:{all:1.1},cost:{tower:.7}},uu:["axe","Mavala",{hp:10,atk:1}]},sikh:{name:"Sikh Empire",yrs:"1799\u20131849 CE",seat:"Lahore",col:0,bonus:"Khalsa: infantry +1 armour, Swordsmen 10% cheaper.",mods:{arm:{spear:1,axe:1},cost:{spear:.9}},uu:["horse","Akali Horseman",{atk:2}]},pandava:{name:"Pandavas",yrs:"Mahabharata",seat:"Indraprastha",col:0,epic:1,bonus:"Gandiva's legacy: Archers +2 attack. Heroes regenerate.",mods:{atk:{archer:2},regen:1},uu:["archer","Pandava Bowman",{rng:1}]},kaurava:{name:"Kauravas",yrs:"Mahabharata",seat:"Hastinapura",col:1,epic:1,bonus:"Eleven akshauhinis: Houses +3 population, War Elephants +15% health.",mods:{pop:3,hp:{elephant:1.15}},uu:["elephant","Kuru Gajasena",{atk:2}]},ayodhya:{name:"Kosala (Ayodhya)",yrs:"Ramayana",seat:"Ayodhya",col:0,epic:1,bonus:"Raghu dynasty: Archers +1 range, heroes regenerate.",mods:{rng:{archer:1},regen:1},uu:["archer","Kosala Bowman",{atk:2}]},vanara:{name:"Vanara Sena",yrs:"Ramayana",seat:"Kishkindha",col:2,epic:1,bonus:"Forest army: infantry 25% cheaper and 20% faster. Timber 15% faster.",mods:{cost:{spear:.75,axe:.75,archer:.75},spd:{spear:1.2,axe:1.2,archer:1.2},gather:{t:1.15}},uu:["axe","Vanara Warrior",{hp:15}]},lanka:{name:"Lanka",yrs:"Ramayana",seat:"Lanka",col:1,epic:1,bonus:"Rakshasa host: soldiers +15% health and attack, but cost 15% more.",mods:{hp:{all:1.15},atkMul:1.15,cost:{all:1.15}},uu:["axe","Rakshasa Brute",{hp:25,atk:2}]}},zc=["maurya","satavahana","gupta","pallava","chalukya","chola","pandya","kakatiya","vijayanagara","mughal","rajput","maratha","sikh","pandava","kaurava","ayodhya","vanara","lanka"],dr={plains:{name:"Ganga Plains",d:"Fertile river plain with fords across the Ganga",amp:5,river:1,edge:1,trees:.6,palm:.1,rock:0,pal:[8829002,6265402,12037730,14864278,10130826]},desert:{name:"Thar Desert",d:"Dunes, oases and little timber",amp:4,edge:0,trees:.35,palm:.8,rock:1,dry:1,pal:[14270330,13216100,14928266,15389596,11836024]},deccan:{name:"Deccan Plateau",d:"Rocky hills, rich in stone",amp:9,edge:1,trees:.45,palm:.1,rock:2,pal:[10464853,8229696,12625764,14205066,10190691]},coast:{name:"Coromandel Coast",d:"Palm-lined shore with the sea to the east",amp:5,edge:1,sea:1,trees:.55,palm:.7,rock:0,pal:[8368198,6066742,11775330,15785124,10130826]},ghats:{name:"Western Ghats",d:"Dense monsoon forest and steep hills",amp:10,edge:1,trees:.85,palm:.15,rock:1,pal:[6267962,4161324,9413713,14207120,8358522]},himalaya:{name:"Himalayan Foothills",d:"Valleys between snowy ridges",amp:8,mtn:1,edge:0,trees:.6,palm:0,rock:2,snow:1,pal:[8036698,6063942,10724218,13617059,11052962]},kurukshetra:{name:"Kurukshetra",d:"A wide open battlefield",amp:2.5,edge:1,trees:.25,palm:.1,rock:0,lake:1,pal:[10990170,9412170,12891244,14864278,10130826]}},Np=["plains","desert","deccan","coast","ghats","himalaya","kurukshetra"];var ad={chandragupta:{name:"Chandragupta Maurya",base:"spear",icon:"\u{1F451}",hp:520,atk:{add:8}},chanakya:{name:"Chanakya",base:"priest",icon:"\u{1F4DC}",hp:260,heal:10,aura:1,tip:"Heals and inspires"},ashoka:{name:"Ashoka",base:"horse",icon:"\u2638\uFE0F",hp:600,atk:{add:8}},seleucus:{name:"Seleucus Nicator",base:"horse",icon:"\u{1F3DB}\uFE0F",hp:600,atk:{add:6}},dhananand:{name:"Dhana Nanda",base:"elephant",icon:"\u{1F4B0}",hp:900,atk:{add:4}},samudragupta:{name:"Samudragupta",base:"horse",icon:"\u{1F3B6}",hp:620,atk:{add:9}},chandragupta2:{name:"Chandragupta II",base:"horse",icon:"\u2600\uFE0F",hp:620,atk:{add:9}},skandagupta:{name:"Skandagupta",base:"spear",icon:"\u{1F6E1}\uFE0F",hp:640,atk:{add:8}},rajaraja:{name:"Rajaraja Chola",base:"elephant",icon:"\u{1F418}",hp:1100,atk:{add:8}},rajendra:{name:"Rajendra Chola",base:"horse",icon:"\u{1F30A}",hp:640,atk:{add:9}},nedunjeliyan:{name:"Nedunjeliyan",base:"spear",icon:"\u{1F41F}",hp:560,atk:{add:8}},gautamiputra:{name:"Gautamiputra Satakarni",base:"horse",icon:"\u{1F40E}",hp:600,atk:{add:8}},nahapana:{name:"Nahapana",base:"horse",icon:"\u{1F3F9}",hp:600,atk:{add:6}},narasimha:{name:"Narasimhavarman I",base:"elephant",icon:"\u{1F981}",hp:1050,atk:{add:8}},pulakeshin:{name:"Pulakeshin II",base:"horse",icon:"\u{1F6E1}\uFE0F",hp:640,atk:{add:9}},harsha:{name:"Harshavardhana",base:"elephant",icon:"\u{1F418}",hp:1e3,atk:{add:6}},rudrama:{name:"Rudrama Devi",base:"horse",mount:"Horse_White",icon:"\u2694\uFE0F",hp:620,atk:{add:9}},harihara:{name:"Harihara",base:"spear",icon:"\u{1F3EF}",hp:520,atk:{add:7}},bukka:{name:"Bukka",base:"archer",icon:"\u{1F3F9}",hp:420,atk:{add:6}},krishnadeva:{name:"Krishnadevaraya",base:"elephant",icon:"\u{1F451}",hp:1100,atk:{add:8}},babur:{name:"Babur",base:"horse",icon:"\u{1F3F9}",hp:620,atk:{add:8}},ibrahim:{name:"Ibrahim Lodi",base:"elephant",icon:"\u{1F418}",hp:950,atk:{add:4}},akbar:{name:"Akbar",base:"elephant",icon:"\u2600\uFE0F",hp:1050,atk:{add:8}},bairam:{name:"Bairam Khan",base:"horse",icon:"\u{1F6E1}\uFE0F",hp:560,atk:{add:7}},hemu:{name:"Hemu",base:"elephant",icon:"\u{1F418}",hp:1100,atk:{add:6}},pratap:{name:"Maharana Pratap",base:"horse",mount:"Horse_White",icon:"\u{1F434}",hp:700,atk:{add:10},tip:"Rides Chetak"},mansingh:{name:"Man Singh",base:"elephant",icon:"\u{1F418}",hp:1e3,atk:{add:5}},shivaji:{name:"Shivaji",base:"horse",icon:"\u{1F6A9}",hp:650,atk:{add:9}},tanaji:{name:"Tanaji Malusare",base:"axe",icon:"\u{1F5E1}\uFE0F",hp:520,atk:{add:8}},afzal:{name:"Afzal Khan",base:"elephant",icon:"\u{1F418}",hp:1e3,atk:{add:5}},ranjit:{name:"Ranjit Singh",base:"horse",icon:"\u{1F981}",hp:650,atk:{add:9}},yudhishthira:{name:"Yudhishthira",base:"spear",icon:"\u2696\uFE0F",hp:520,atk:{add:5}},bhima:{name:"Bhima",base:"axe",icon:"\u{1F4AA}",hp:900,atk:{add:14},scale:1.3},arjuna:{name:"Arjuna",base:"archer",icon:"\u{1F3F9}",hp:520,atk:{add:12,rng:8.5}},krishna:{name:"Krishna",base:"priest",icon:"\u{1FA88}",hp:600,heal:14,aura:1,tip:"Heals and inspires the army"},abhimanyu:{name:"Abhimanyu",base:"horse",icon:"\u{1F300}",hp:560,atk:{add:9}},nakula:{name:"Nakula",base:"horse",mount:"Horse_White",icon:"\u{1F40E}",hp:480,atk:{add:6}},bhishma:{name:"Bhishma",base:"archer",icon:"\u{1F3F9}",hp:1100,atk:{add:12,rng:8}},drona:{name:"Drona",base:"archer",icon:"\u{1F3F9}",hp:900,atk:{add:10,rng:8}},karna:{name:"Karna",base:"archer",icon:"\u2600\uFE0F",hp:1e3,atk:{add:12,rng:8}},duryodhana:{name:"Duryodhana",base:"axe",icon:"\u{1F40D}",hp:950,atk:{add:10}},jarasandha:{name:"Jarasandha",base:"axe",icon:"\u{1F479}",hp:1e3,atk:{add:9},scale:1.3},rama:{name:"Rama",base:"archer",icon:"\u{1F3F9}",hp:650,atk:{add:14,rng:8.5}},lakshmana:{name:"Lakshmana",base:"archer",icon:"\u{1F3F9}",hp:560,atk:{add:10,rng:7.5}},hanuman:{name:"Hanuman",base:"axe",icon:"\u{1F412}",hp:1200,atk:{add:14},spd:3.6,scale:1.35},sugriva:{name:"Sugriva",base:"axe",icon:"\u{1F412}",hp:800,atk:{add:9}},vali:{name:"Vali",base:"axe",icon:"\u{1F412}",hp:1100,atk:{add:12},scale:1.3},vibhishana:{name:"Vibhishana",base:"priest",icon:"\u{1FAB7}",hp:480,heal:10},ravana:{name:"Ravana",base:"axe",icon:"\u{1F451}",hp:2400,atk:{add:16},scale:1.5},kumbhakarna:{name:"Kumbhakarna",base:"axe",icon:"\u{1F634}",hp:2600,atk:{add:18},scale:1.7,spd:1.6},indrajit:{name:"Indrajit",base:"archer",icon:"\u26A1",hp:1200,atk:{add:14,rng:8.5}},tataka:{name:"Tataka",base:"axe",icon:"\u{1F479}",hp:700,atk:{add:8},scale:1.4},khara:{name:"Khara",base:"horse",icon:"\u{1F479}",hp:800,atk:{add:8}}},Ee=(n,e,t={})=>({civ:n,side:e,...t}),Yi=(n,e,t)=>{n.obj("cap",t),n.when(()=>n.hallDown(e),()=>{n.done("cap"),n.win()})},Fp=(n,e,t)=>{n.obj("sv",t,{timer:e}),n.at(e,()=>{n.done("sv"),n.win()})},mt=(n,e,t)=>{n.obj("g_"+e,t||`${ad[e].name} must survive`,{keep:1}),n.must(e)};function $n(n,e,t,i,a,s,r,o=1e9){let l=0,c=()=>{if(n.t>o||n.over)return;let h=a(l++);n.send(e,h,s,r),n.at(n.t+i,c)};n.at(t,c)}var nn=(n,e,t,i,a,s)=>{let r=[];for(let[o,l]of a)r.push(...n.spawn(o,e,t,i,l,s?"hold":null));return r},Ma={maurya1:{camp:"maurya",title:"Chanakya's Vow",year:"c. 322 BCE",place:"Magadha",map:"plains",players:[Ee("maurya",0),Ee("maurya",1,{name:"Nanda Empire",mode:"defend",res:{g:600,t:600,s:400}})],brief:["The Nanda kings of Magadha are rich and feared, and their army is vast. Tradition says the scholar Chanakya, insulted at the Nanda court, swore to bring the dynasty down and chose a young Chandragupta to do it.","Build a kingdom from a small camp, gather allies and take Pataliputra."],goals:["Grow your camp and train an army","Destroy the Nanda capital at Pataliputra","Chandragupta and Chanakya must survive"],lore:[{id:"arthashastra",t:"The Arthashastra",f:"Chanakya, also called Kautilya, is traditionally credited with the Arthashastra, a treatise on statecraft, the economy, spies and war.",q:"What is the Arthashastra mainly about?",a:["Statecraft and economy","Astronomy","Love poetry"],c:0,r:{g:150}},{id:"pataliputra",t:"Pataliputra",f:"Pataliputra, near modern Patna on the Ganga, was the capital of Magadha. Greek visitor Megasthenes described its long timber walls.",q:"Which modern city stands near ancient Pataliputra?",a:["Patna","Delhi","Madurai"],c:0,r:{t:150}}],setup(n){n.hero("chandragupta",0,.2,.26),n.hero("chanakya",0,.22,.23),mt(n,"chandragupta"),mt(n,"chanakya"),nn(n,1,.7,.7,[["spear",6],["archer",4]],1),nn(n,1,.55,.6,[["spear",4],["elephant",1]],1),n.hero("dhananand",1,.8,.76),Yi(n,1,"Destroy the Nanda capital (red)"),n.lore(.35,.2,"arthashastra"),n.lore(.5,.45,"pataliputra"),n.say("Chanakya","I will not tie my hair until the Nanda line is ended. Build, Chandragupta. Patience wins wars.","\u{1F4DC}"),n.at(240,()=>n.say("Chanakya","Hill tribes have heard of our cause. Some warriors are coming to join us.","\u{1F4DC}")),n.at(250,()=>{n.spawn("spear",0,.08,.3,4),n.spawn("archer",0,.08,.3,3),n.toast("\u{1F6E1}\uFE0F Allied warriors have joined you")}),$n(n,1,420,200,e=>[["spear",3+e],["archer",2+e],...e>1?[["elephant",1]]:[]],[.75,.75],[.2,.2])}},maurya2:{camp:"maurya",title:"The Greeks at the Indus",year:"c. 305 BCE",place:"North-west frontier",map:"deccan",players:[Ee("maurya",0,{res:{g:500,t:400,s:300}}),Ee("maurya",1,{name:"Seleucid army",civ:"rajput",mode:"full"})],brief:["After Alexander, his general Seleucus Nicator claimed the eastern lands. He marched to the Indus and met the Mauryan army.","Hold the frontier. When Seleucus offers terms, the choice is yours."],goals:["Survive the Seleucid campaign","Decide between peace terms or total victory"],lore:[{id:"treaty",t:"The treaty of 305 BCE",f:"Greek sources say Seleucus ceded lands in the north-west and Chandragupta gave him 500 war elephants. A marriage alliance was agreed too.",q:"How many elephants did Chandragupta reportedly give Seleucus?",a:["500","50","5,000"],c:0,r:{s:200}}],setup(n){n.hero("chandragupta",0,.22,.24),mt(n,"chandragupta"),n.hero("seleucus",1,.78,.78),n.obj("hold","Hold out against Seleucus",{timer:600}),n.lore(.4,.3,"treaty"),$n(n,1,200,150,e=>[["spear",4+e],["archer",3],["horse",2+e]],[.8,.8],[.22,.22],560),n.at(600,()=>n.choice("Seleucus sends envoys","Seleucus offers lands in the north-west for 500 war elephants and a marriage alliance. Your generals want to crush him instead.",[{label:"Accept the treaty",d:"History: peace, new lands and friendly envoys. You win now.",fn:()=>{n.flag("treaty",1),n.done("hold"),n.say("Chandragupta","Let there be peace with the Greeks. Megasthenes may come to my court.","\u{1F451}"),n.win()}},{label:"Fight on",d:"Your story: destroy the Seleucid camp to win.",fn:()=>{n.flag("treaty",0),n.done("hold"),Yi(n,1,"Destroy the Seleucid camp")}}]))}},maurya3:{camp:"maurya",title:"Kalinga",year:"261 BCE",place:"Kalinga (Odisha coast)",map:"coast",players:[Ee("maurya",0,{res:{g:600,t:600,s:400}}),Ee("maurya",1,{name:"Kalinga",civ:"chola",mode:"full"})],brief:["Ashoka, grandson of Chandragupta, marches on Kalinga. His own edicts say the war killed and uprooted hundreds of thousands, and that he felt deep remorse.","Win the war. Then choose what kind of ruler Ashoka becomes."],goals:["Defeat Kalinga","Choose the path after victory"],lore:[{id:"edicts",t:"The edicts of Ashoka",f:"Ashoka carved edicts on rocks and pillars across India. Rock Edict XIII speaks of his remorse after Kalinga and of 'conquest by dhamma'.",q:"Where did Ashoka publish his edicts?",a:["On rocks and pillars","On palm-leaf books only","On coins"],c:0,r:{g:200,s:100}}],setup(n){n.hero("ashoka",0,.22,.25),mt(n,"ashoka"),n.lore(.45,.35,"edicts"),n.obj("cap","Defeat Kalinga (red)"),n.when(()=>n.hallDown(1),()=>{n.done("cap"),n.choice("After Kalinga","The field is quiet. The edicts say Ashoka grieved at what he saw. What now?",[{label:"Conquest by dhamma",d:"History: build Temples and raise pillars. Win with a Temple built.",fn:()=>{n.flag("dhamma",1),n.say("Ashoka","No more war drums. Let the drum of dhamma sound instead.","\u2638\uFE0F"),n.obj("tmp","Build a Temple to spread dhamma"),n.when(()=>n.count(0,"temple")>0,()=>{n.done("tmp"),n.win()})}},{label:"Keep conquering",d:"Your story: crush the remaining Kalinga forts too.",fn:()=>{n.flag("dhamma",0),n.obj("all","Destroy every Kalinga building"),n.when(()=>n.bldCount(1)===0,()=>{n.done("all"),n.win()})}}])})}},satavahana1:{camp:"satavahana",title:"Restorer of the Satavahanas",year:"c. 125 CE",place:"Western Deccan",map:"deccan",players:[Ee("satavahana",0),Ee("satavahana",1,{name:"Western Kshatrapas",civ:"mughal",mode:"full"})],brief:["The Western Kshatrapas under Nahapana had taken Satavahana lands. Gautamiputra Satakarni struck back. The Nashik inscription of his mother, Gautami Balashri, praises him for destroying the Kshaharata line.","Beat Nahapana and take back the Deccan."],goals:["Defeat Nahapana","Gautamiputra must survive"],lore:[{id:"balashri",t:"Queen Gautami Balashri",f:"The Nashik cave inscription was set up by Gautamiputra's mother. Satavahana kings often named themselves after their mothers.",q:"Whose inscription praises Gautamiputra at Nashik?",a:["His mother","A Greek general","A Chola king"],c:0,r:{s:150}}],setup(n){n.hero("gautamiputra",0,.22,.24),mt(n,"gautamiputra"),n.hero("nahapana",1,.78,.78),n.lore(.4,.3,"balashri"),n.obj("kill","Defeat Nahapana"),n.when(()=>n.heroDead("nahapana"),()=>{n.done("kill"),n.say("Gautamiputra","The Kshaharata line is broken. The Deccan is ours again.","\u{1F40E}"),n.win()}),n.at(30,()=>n.say("Gautamiputra","Nahapana stays at his capital. Bring an army big enough to reach him.","\u{1F40E}"))}},satavahana2:{camp:"satavahana",title:"Lords of the Deccan Trade",year:"1st\u20132nd century CE",place:"Pratishthana",map:"coast",players:[Ee("satavahana",0),Ee("satavahana",1,{name:"Pirates of the coast",civ:"lanka",mode:"defend"})],brief:["Satavahana ports traded with Rome and the Indian Ocean world. Rich trade drew raiders.","Grow rich and protect your markets."],goals:["Store 2,000 Stone (trade wealth)","Keep your Capital standing"],lore:[{id:"roman",t:"Roman trade",f:"Roman coins have been found at many sites in peninsular India, a sign of trade in pepper, textiles and gems in the early centuries CE.",q:"What do Roman coins found in India show?",a:["Trade with Rome","A Roman conquest","Nothing at all"],c:0,r:{s:250}}],setup(n){n.lore(.38,.3,"roman"),n.obj("rich","Store 2,000 Stone",{prog:()=>`${Math.floor(n.res(0).s)}/2000`}),n.when(()=>n.res(0).s>=2e3,()=>{n.done("rich"),n.win()}),$n(n,1,300,170,e=>[["axe",2+e],["archer",2]],[.8,.8],[.22,.22])}},gupta1:{camp:"gupta",title:"The Allahabad Pillar",year:"c. 350 CE",place:"Aryavarta",map:"plains",size:112,players:[Ee("gupta",0),Ee("gupta",1,{name:"Northern kings",civ:"kakatiya"}),Ee("gupta",1,{name:"Forest kings",civ:"pallava",mode:"defend"})],brief:["Samudragupta's victories are listed on the Allahabad pillar, written by his court poet Harisena. He 'uprooted' kings of the north, while many southern kings were captured and then reinstated as tributaries.","Defeat the northern kings. For the others, you decide: annex or reinstate."],goals:["Destroy the northern capital","Decide the fate of the forest kings"],lore:[{id:"harisena",t:"Harisena's praise poem",f:"The Prayaga prashasti on the Allahabad pillar was composed by Harisena and lists the kings Samudragupta defeated.",q:"Who wrote the praise of Samudragupta on the pillar?",a:["Harisena","Kalidasa","Chanakya"],c:0,r:{g:200}}],setup(n){n.hero("samudragupta",0,.22,.24),mt(n,"samudragupta"),n.lore(.45,.3,"harisena"),n.obj("north","Destroy the northern capital (red)"),n.when(()=>n.hallDown(1),()=>{n.done("north"),n.choice("The forest kings","The forest kings send gifts and ask for peace.",[{label:"Reinstate them",d:"History: they become tributaries and fight for you.",fn:()=>{n.flag("reinstate",1),n.ally(2,0),n.say("Samudragupta","Keep your thrones and send tribute to Pataliputra.","\u{1F3B6}"),n.at(n.t+3,()=>n.win())}},{label:"Annex the lands",d:"Your story: destroy their capital too.",fn:()=>{Yi(n,2,"Destroy the forest capital")}}])})}},gupta2:{camp:"gupta",title:"Vikramaditya at Ujjain",year:"c. 395 CE",place:"Malwa",map:"desert",players:[Ee("gupta",0),Ee("gupta",1,{name:"Western Kshatrapas",civ:"satavahana"})],brief:["Chandragupta II ended the rule of the Western Kshatrapas in Malwa and Gujarat. Coins and later memory link him with the title Vikramaditya and with Ujjain.","March west and win the cities of Malwa."],goals:["Destroy the Kshatrapa capital","Chandragupta II must survive"],lore:[{id:"kalidasa",t:"Kalidasa",f:"The great Sanskrit poet Kalidasa, author of Shakuntala and Meghaduta, is widely believed to have lived in the Gupta age.",q:"Which play is Kalidasa famous for?",a:["Abhijnanashakuntalam","Arthashastra","Ramcharitmanas"],c:0,r:{g:150,s:100}},{id:"zero",t:"Numbers and the stars",f:"Aryabhata wrote the Aryabhatiya in 499 CE, a landmark work of mathematics and astronomy from the Gupta period.",q:"Who wrote the Aryabhatiya?",a:["Aryabhata","Harisena","Bana"],c:0,r:{t:200}}],setup(n){n.hero("chandragupta2",0,.22,.24),mt(n,"chandragupta2"),Yi(n,1,"Destroy the Kshatrapa capital"),n.lore(.4,.3,"kalidasa"),n.lore(.3,.52,"zero")}},gupta3:{camp:"gupta",title:"The Huna Storm",year:"c. 455 CE",place:"North-west plains",map:"himalaya",players:[Ee("gupta",0,{res:{g:500,t:500,s:300}}),Ee("gupta",1,{name:"Hunas",civ:"mughal",mode:"defend",start:"none"})],brief:["Skandagupta faced the Huna invaders from Central Asia. His Bhitari pillar inscription says he restored the fallen fortunes of his family.","Hold the empire for twelve minutes as horse armies pour in."],goals:["Survive 12 minutes of Huna raids","Skandagupta must survive"],lore:[{id:"bhitari",t:"The Bhitari pillar",f:"Skandagupta's Bhitari pillar inscription records his struggle against the Hunas.",q:"Which ruler faced the Hunas in this mission?",a:["Skandagupta","Ashoka","Akbar"],c:0,r:{s:200}}],setup(n){n.hero("skandagupta",0,.22,.24),mt(n,"skandagupta"),n.lore(.35,.25,"bhitari"),Fp(n,720,"Survive the Huna raids"),$n(n,1,120,90,e=>[["horse",3+e],["harcher",1+(e>>1)]],[.9,.9],[.22,.22]),$n(n,1,300,140,e=>[["axe",3+e]],[.15,.9],[.22,.22])}},pallava1:{camp:"pallava",title:"Vatapikonda",year:"642 CE",place:"Vatapi (Badami)",map:"deccan",players:[Ee("pallava",0,{res:{g:600,t:500,s:300}}),Ee("chalukya",1,{name:"Chalukyas of Vatapi",mode:"defend"})],brief:["Pulakeshin II of the Chalukyas had besieged Kanchipuram. Narasimhavarman I of the Pallavas answered by marching on Vatapi and taking it, earning the title Vatapikonda, conqueror of Vatapi.","Take Vatapi."],goals:["Destroy the Chalukya capital","Narasimhavarman must survive"],lore:[{id:"mamallapuram",t:"Mamallapuram",f:"Narasimhavarman I was also called Mamalla. The port of Mamallapuram, with its rock-cut temples, is named after him.",q:"Which port town is named after Narasimhavarman I?",a:["Mamallapuram","Surat","Calicut"],c:0,r:{s:200}}],setup(n){n.hero("narasimha",0,.22,.24),mt(n,"narasimha"),n.lore(.45,.35,"mamallapuram"),Yi(n,1,"Destroy Vatapi (the Chalukya capital)"),n.wallRing(1,.8,.8,.12)}},pallava2:{camp:"pallava",title:"Temples by the Sea",year:"7th\u20138th century CE",place:"Mamallapuram",map:"coast",players:[Ee("pallava",0,{res:{g:400,t:400,s:800}}),Ee("pallava",1,{name:"Raiders",civ:"lanka",mode:"defend"})],brief:["Pallava kings carved rathas and cave temples from granite and later built the Shore Temple at Mamallapuram.","Build a Great Temple and keep it standing."],goals:["Build a Great Temple","Keep it standing for 3 minutes"],lock:[],lore:[{id:"shore",t:"The Shore Temple",f:"The Shore Temple at Mamallapuram, built under Narasimhavarman II (Rajasimha) around 700 CE, is one of the earliest structural stone temples in south India.",q:"Roughly when was the Shore Temple built?",a:["Around 700 CE","Around 1700 CE","300 BCE"],c:0,r:{s:300}}],setup(n){n.lore(.4,.3,"shore"),n.era(0,3),n.obj("w","Build a Great Temple"),n.when(()=>n.done0("wonder"),()=>{n.done("w"),n.obj("h","Keep it standing",{timer:180,from:n.t}),n.at(n.t+180,()=>{n.done("h"),n.win()})}),$n(n,1,360,150,e=>[["axe",3+e],["archer",2+e]],[.85,.85],[.25,.25])}},chalukya1:{camp:"chalukya",title:"Lord of the South",year:"c. 618 CE",place:"Narmada river",map:"plains",players:[Ee("chalukya",0,{res:{g:500,t:500,s:300}}),Ee("chalukya",1,{name:"Harsha of Kannauj",civ:"gupta",mode:"full",start:"none"})],brief:["Harshavardhana, master of the north, tried to cross the Narmada. Pulakeshin II stopped him. The Aihole inscription by Ravikirti celebrates the victory, and Harsha's elephants are said to have fallen in the fight.","Hold the river fords until the northern army breaks."],goals:["Defeat Harsha","Pulakeshin must survive"],lore:[{id:"aihole",t:"The Aihole inscription",f:"Ravikirti's Aihole inscription (634 CE) records Pulakeshin II's victory over Harsha.",q:"Which inscription records the victory?",a:["Aihole","Allahabad pillar","Nashik cave"],c:0,r:{g:200}}],setup(n){n.hero("pulakeshin",0,.22,.24),mt(n,"pulakeshin"),n.lore(.3,.4,"aihole");let e=n.hero("harsha",1,.82,.82);n.obj("k","Defeat Harsha and his elephants"),$n(n,1,150,120,t=>[["elephant",1+(t>>1)],["spear",3+t],["archer",2]],[.85,.85],[.25,.25],700),n.at(720,()=>{n.send(1,[["elephant",3]],[.85,.85],[.25,.25]),n.attackWith("harsha",.25,.25),n.say("Pulakeshin","Harsha himself comes! Break him at the river.","\u{1F6E1}\uFE0F")}),n.when(()=>n.heroDead("harsha"),()=>{n.done("k"),n.win()})}},chola1:{camp:"chola",title:"Rajaraja the Great",year:"985\u20131014 CE",place:"Thanjavur",map:"plains",players:[Ee("chola",0),Ee("pandya",1,{name:"Pandya\u2013Chera alliance",civ:"pandya"}),Ee("pandya",1,{name:"Cheras",civ:"kakatiya",mode:"defend"})],brief:["Rajaraja I made the Cholas the strongest power of the south. His records boast of a victory at Kandalur Salai on the Chera coast and of wars against the Pandyas and Lanka.","Defeat the alliance of the south."],goals:["Destroy the Pandya capital","Destroy the Chera capital","Rajaraja must survive"],lore:[{id:"meykirtti",t:"Royal praise at the start of grants",f:"Rajaraja began the custom of a historical introduction (meykirtti) in Tamil at the start of royal inscriptions, listing the king's deeds.",q:"What did Rajaraja add to his inscriptions?",a:["A historical introduction listing his deeds","Maps","Coins"],c:0,r:{g:200}}],setup(n){n.hero("rajaraja",0,.22,.24),mt(n,"rajaraja"),n.lore(.4,.3,"meykirtti"),n.obj("a","Destroy the Pandya capital"),n.obj("b","Destroy the Chera capital"),n.when(()=>n.hallDown(1),()=>n.done("a")),n.when(()=>n.hallDown(2),()=>n.done("b")),n.when(()=>n.hallDown(1)&&n.hallDown(2),()=>n.win())}},chola2:{camp:"chola",title:"The Big Temple",year:"1010 CE",place:"Thanjavur",map:"plains",players:[Ee("chola",0,{res:{g:800,t:800,s:1e3}}),Ee("chola",1,{name:"Rival chiefs",civ:"chalukya",mode:"full"})],brief:["Rajaraja built the Brihadishvara temple at Thanjavur, finished around 1010 CE. Its tower rises about 66 metres.","Build your Great Temple while rivals try to stop you. Finish it and keep it standing."],goals:["Reach the Empire Age","Build the Great Temple","Keep it standing for 3 minutes"],lore:[{id:"brihad",t:"Brihadishvara temple",f:"The Brihadishvara (Rajarajeshwaram) temple at Thanjavur is part of the UNESCO Great Living Chola Temples. Its vimana is about 66 m tall.",q:"About how tall is the main tower?",a:["About 66 m","About 6 m","About 600 m"],c:0,r:{s:300}}],setup(n){n.hero("rajaraja",0,.22,.24),n.lore(.36,.3,"brihad"),n.obj("e","Reach the Empire Age"),n.when(()=>n.era0()>=3,()=>n.done("e")),n.obj("w","Build the Great Temple"),n.when(()=>n.done0("wonder"),()=>{n.done("w"),n.obj("h","Keep it standing",{timer:180,from:n.t}),n.at(n.t+180,()=>{n.done("h"),n.win()})})}},chola3:{camp:"chola",title:"Waters of the Ganga",year:"c. 1019\u20131025 CE",place:"From the Kaveri to Bengal",map:"plains",size:112,players:[Ee("chola",0,{res:{g:600,t:600,s:400}}),Ee("chola",1,{name:"Kingdom of Bengal (Palas)",civ:"gupta"}),Ee("chola",1,{name:"Kalinga",civ:"kakatiya",mode:"defend"})],brief:['Rajendra I sent an army north that reached the Ganga. He took the title Gangaikonda, "who took the Ganga", and built a new capital, Gangaikonda Cholapuram. Later he sent a naval expedition against Srivijaya (1025 CE).',"Fight to the Ganga and bring back its water."],goals:["Destroy the Pala capital","Bring a Villager to the river bank marked by the ring","Rajendra must survive"],lore:[{id:"gangaikonda",t:"Gangaikonda Cholapuram",f:"Rajendra I founded Gangaikonda Cholapuram as his capital after the northern campaign. Its temple is also a UNESCO site.",q:'What does "Gangaikonda" mean?',a:["Who took the Ganga","Lord of the sea","City of elephants"],c:0,r:{g:200,t:200}}],setup(n){n.hero("rajendra",0,.2,.22),mt(n,"rajendra"),n.lore(.4,.3,"gangaikonda"),n.obj("p","Destroy the Pala capital"),n.when(()=>n.hallDown(1),()=>n.done("p")),n.mark(.5,.62,"Ganga water"),n.obj("w","Bring a Villager to the Ganga bank"),n.when(()=>n.near(0,.5,.62,2,"worker"),()=>{n.done("w"),n.unmark(),n.toast("\u{1F3FA} Ganga water collected")}),n.when(()=>n.isDone("p")&&n.isDone("w"),()=>n.win())}},pandya1:{camp:"pandya",title:"Pearls of Korkai",year:"Sangam age",place:"Korkai and Madurai",map:"coast",players:[Ee("pandya",0),Ee("pandya",1,{name:"Sea raiders",civ:"lanka",mode:"defend"})],brief:["The Pandyas ruled from Madurai. The port of Korkai was known for pearls, and Greek and Roman writers mention Pandya pearls and trade.","Build up the pearl trade and protect it."],goals:["Build 2 Storehouses on the coast","Store 1,500 Stone of pearl wealth"],lore:[{id:"sangam",t:"The Sangam poems",f:"Old Tamil Sangam literature is traditionally linked to academies under Pandya patronage at Madurai.",q:"Which city is linked with the Sangam academies?",a:["Madurai","Agra","Lahore"],c:0,r:{s:200}}],setup(n){n.lore(.38,.28,"sangam"),n.obj("st","Build 2 Storehouses",{prog:()=>`${n.count(0,"store")}/2`}),n.when(()=>n.count(0,"store")>=2,()=>n.done("st")),n.obj("p","Store 1,500 Stone",{prog:()=>`${Math.floor(n.res(0).s)}/1500`}),n.when(()=>n.isDone("st")&&n.res(0).s>=1500,()=>{n.done("p"),n.win()}),$n(n,1,320,160,e=>[["axe",2+e],["archer",1+e]],[.85,.85],[.25,.25])}},pandya2:{camp:"pandya",title:"Talaiyalanganam",year:"Sangam age",place:"Near Thanjavur",map:"plains",size:112,players:[Ee("pandya",0,{res:{g:600,t:500,s:400}}),Ee("chola",1,{name:"Chola army",civ:"chola"}),Ee("chola",1,{name:"Chera army",civ:"kakatiya"})],brief:["Sangam poems praise the young Pandya king Nedunjeliyan, who defeated a coalition of the Chola and Chera kings and five chieftains at Talaiyalanganam.","Beat both kings."],goals:["Destroy the Chola capital","Destroy the Chera capital","Nedunjeliyan must survive"],lore:[{id:"maduraikanchi",t:"Maduraikkanchi",f:"The Sangam poem Maduraikkanchi describes Madurai and its markets in the time of Nedunjeliyan.",q:"What does Maduraikkanchi describe?",a:["The city of Madurai","The Himalayas","Rome"],c:0,r:{g:250}}],setup(n){n.hero("nedunjeliyan",0,.22,.24),mt(n,"nedunjeliyan"),n.lore(.4,.3,"maduraikanchi"),n.obj("a","Destroy the Chola capital"),n.obj("b","Destroy the Chera capital"),n.when(()=>n.hallDown(1),()=>n.done("a")),n.when(()=>n.hallDown(2),()=>n.done("b")),n.when(()=>n.hallDown(1)&&n.hallDown(2),()=>n.win())}},kakatiya1:{camp:"kakatiya",title:"Queen of Warangal",year:"c. 1262\u20131289 CE",place:"Warangal",map:"deccan",players:[Ee("kakatiya",0,{res:{g:600,t:600,s:600}}),Ee("kakatiya",1,{name:"Seuna (Yadava) army",civ:"chalukya",mode:"defend",start:"none"})],brief:["Rudrama Devi ruled the Kakatiyas as a reigning queen. Marco Polo, who visited the region, praised her rule. She beat back attacks by the Seunas of Devagiri.","Defend Warangal, then strike back."],goals:["Survive the siege for 8 minutes","Then destroy the Seuna war camp"],lore:[{id:"polo",t:"Marco Polo",f:"The Venetian traveller Marco Polo described the kingdom of Mutfili (Kakatiya lands) ruled by a wise queen, and its fine diamonds.",q:"Which traveller praised the queen?",a:["Marco Polo","Megasthenes","Ibn Battuta"],c:0,r:{s:200}}],setup(n){n.hero("rudrama",0,.22,.24),mt(n,"rudrama"),n.lore(.3,.3,"polo"),n.wallRing(0,.2,.2,.13),n.obj("s","Hold Warangal",{timer:480}),$n(n,1,90,100,e=>[["spear",3+e],["archer",2+e],...e>1?[["ram",1]]:[]],[.85,.85],[.22,.22],470),n.at(480,()=>{n.done("s"),n.build("hall",1,.82,.82),nn(n,1,.78,.78,[["spear",6],["archer",5]],1),Yi(n,1,"Destroy the Seuna war camp"),n.say("Rudrama Devi","They are tired and far from home. Now we ride.","\u2694\uFE0F")})}},vijaya1:{camp:"vijayanagara",title:"City of Victory",year:"1336 CE",place:"Hampi, on the Tungabhadra",map:"deccan",players:[Ee("vijayanagara",0,{res:{g:300,t:300,s:300}}),Ee("vijayanagara",1,{name:"Raiders",civ:"mughal",mode:"defend"})],brief:["The brothers Harihara and Bukka founded Vijayanagara on the Tungabhadra river in 1336. Its ruins at Hampi are a UNESCO World Heritage Site.","Found the city: grow it to 25 people with a Temple and a Market of stone."],goals:["Reach 25 population","Build a Temple","Harihara and Bukka must survive"],lore:[{id:"hampi",t:"Hampi",f:"Hampi was the capital of Vijayanagara. Foreign visitors such as Domingo Paes described its markets in the 1500s.",q:"On which river was Vijayanagara founded?",a:["Tungabhadra","Ganga","Indus"],c:0,r:{g:150,s:150}}],setup(n){n.hero("harihara",0,.22,.24),n.hero("bukka",0,.24,.21),mt(n,"harihara"),mt(n,"bukka"),n.lore(.36,.3,"hampi"),n.obj("p","Reach 25 population",{prog:()=>`${n.pop(0)}/25`}),n.obj("t","Build a Temple"),n.when(()=>n.pop(0)>=25,()=>n.done("p")),n.when(()=>n.count(0,"temple")>0,()=>n.done("t")),n.when(()=>n.isDone("p")&&n.isDone("t"),()=>n.win()),$n(n,1,360,180,e=>[["horse",2+e],["archer",2]],[.85,.85],[.24,.24])}},vijaya2:{camp:"vijayanagara",title:"Raichur",year:"1520 CE",place:"Raichur doab",map:"plains",players:[Ee("vijayanagara",0,{res:{g:800,t:600,s:500}}),Ee("vijayanagara",1,{name:"Bijapur Sultanate",civ:"mughal"})],brief:["Krishnadevaraya, the greatest Vijayanagara king, won the fortress of Raichur from the Bijapur sultanate in 1520.","Take Raichur."],goals:["Destroy the walls and the fort of Raichur","Krishnadevaraya must survive"],lore:[{id:"amukta",t:"A poet king",f:"Krishnadevaraya wrote the Telugu poem Amuktamalyada. His court had famous poets, the Ashtadiggajas.",q:"In which language did Krishnadevaraya write Amuktamalyada?",a:["Telugu","Persian","Latin"],c:0,r:{g:250}}],setup(n){n.hero("krishnadeva",0,.22,.24),mt(n,"krishnadeva"),n.lore(.4,.3,"amukta"),n.wallRing(1,.78,.78,.14),Yi(n,1,"Destroy the fort of Raichur")}},vijaya3:{camp:"vijayanagara",title:"Talikota",year:"1565 CE",place:"Near Talikota",map:"deccan",size:112,players:[Ee("vijayanagara",0,{res:{g:700,t:600,s:500}}),Ee("mughal",1,{name:"Deccan Sultanates",civ:"mughal"}),Ee("mughal",1,{name:"Ahmadnagar",civ:"sikh",mode:"defend"})],brief:["In 1565 the Deccan sultanates united against Vijayanagara. Accounts say the battle turned when two commanders in Vijayanagara service switched sides. The capital was then sacked.","This time, your story: will you trust your commanders?"],goals:["Defeat the sultanates","Guard your army from betrayal"],lore:[{id:"talikota",t:"After Talikota",f:"After 1565 the city of Vijayanagara was looted and abandoned, though the empire lasted in a weaker form for decades more.",q:"What happened to the city after 1565?",a:["It was sacked and abandoned","It became the Mughal capital","Nothing changed"],c:0,r:{s:200}}],setup(n){n.lore(.36,.3,"talikota");let e=nn(n,0,.35,.32,[["horse",6],["spear",4]]);n.choice("Rumours in the camp","Spies say two commanders are in secret talks with the sultans. They lead many of your horsemen.",[{label:"Keep them in command",d:"History: they may betray you mid-battle.",fn:()=>{n.flag("trust",1),n.at(300,()=>{n.convert(e.filter(t=>t.alive),1),n.say("Spy","The commanders have gone over to the sultans!","\u{1F575}\uFE0F")})}},{label:"Replace them",d:"Your story: loyal officers, but the army is shaken (-200 Grain).",fn:()=>{n.flag("trust",0),n.give(0,{g:-200})}}]),n.obj("a","Destroy both sultanate capitals"),n.when(()=>n.hallDown(1)&&n.hallDown(2),()=>{n.done("a"),n.win()})}},mughal1:{camp:"mughal",title:"Panipat",year:"1526 CE",place:"Panipat",map:"kurukshetra",players:[Ee("mughal",0,{res:{g:600,t:600,s:600},workers:6}),Ee("mughal",1,{name:"Lodi Sultanate",civ:"maurya",mode:"defend",start:"none"})],brief:["Babur, ruler of Kabul, met Sultan Ibrahim Lodi at Panipat in 1526. He used a line of carts and field guns with horse archers on the wings, and Ibrahim died in the battle. In this game, catapults stand in for the guns.","Build your line, then break the Lodi army and its elephants."],goals:["Defeat Ibrahim Lodi","Babur must survive"],lore:[{id:"baburnama",t:"The Baburnama",f:"Babur wrote his memoirs, the Baburnama, in Chagatai Turkic. They describe Panipat and his views of India.",q:"What is the Baburnama?",a:["Babur's memoirs","A law code","A temple"],c:0,r:{g:200,s:200}}],setup(n){n.hero("babur",0,.22,.24),mt(n,"babur"),n.era(0,3),n.lore(.35,.28,"baburnama"),n.hero("ibrahim",1,.75,.75),nn(n,1,.72,.72,[["elephant",4],["spear",10],["archer",6]],1),n.at(420,()=>{n.say("Scout","The Lodi army is advancing!","\u{1F40E}"),n.attackAll(1,.25,.25)}),n.obj("k","Defeat Ibrahim Lodi"),n.when(()=>n.heroDead("ibrahim"),()=>{n.done("k"),n.win()})}},mughal2:{camp:"mughal",title:"Akbar and Hemu",year:"1556 CE",place:"Panipat",map:"kurukshetra",players:[Ee("mughal",0,{res:{g:500,t:500,s:400}}),Ee("maurya",1,{name:"Hemu's army",civ:"maurya"})],brief:["After Humayun died, Hemu took Delhi. At the second battle of Panipat in 1556, Hemu was struck in the eye by an arrow while on his elephant, and his army broke. The regent Bairam Khan led for the 13-year-old Akbar.","Defeat Hemu."],goals:["Defeat Hemu","Akbar and Bairam Khan must survive"],lore:[{id:"sulh",t:"Sulh-i-kul",f:"Akbar later followed 'sulh-i-kul', peace with all, and abolished the jizya tax on non-Muslims in 1564.",q:"What did 'sulh-i-kul' mean?",a:["Peace with all","War with all","Taxes for all"],c:0,r:{g:300}}],setup(n){n.hero("akbar",0,.21,.25),n.hero("bairam",0,.24,.22),mt(n,"akbar"),mt(n,"bairam"),n.lore(.4,.3,"sulh"),n.hero("hemu",1,.78,.78),n.obj("k","Defeat Hemu"),n.when(()=>n.heroDead("hemu"),()=>{n.done("k"),n.say("Bairam Khan","Hemu has fallen. Delhi is open to us.","\u{1F6E1}\uFE0F"),n.win()}),n.at(360,()=>n.attackWith("hemu",.25,.25))}},rajput1:{camp:"rajput",title:"Haldighati",year:"1576 CE",place:"Haldighati pass, Aravallis",map:"desert",players:[Ee("rajput",0,{start:"none"}),Ee("mughal",1,{name:"Mughal army under Man Singh",civ:"mughal",start:"none",mode:"static"})],brief:["Maharana Pratap of Mewar refused to submit to Akbar. At Haldighati in 1576 he fought a Mughal army led by Man Singh of Amber. The Mughals held the field, but Pratap escaped on his horse Chetak and kept resisting for years.","Fight, then get Pratap safely out through the hills."],goals:["Strike the Mughal vanguard","Get Pratap to the hills (marked)"],lore:[{id:"chetak",t:"Chetak",f:"Legend says Pratap's horse Chetak carried him to safety though wounded, and died after the battle.",q:"What was the name of Pratap's horse?",a:["Chetak","Airavata","Bucephalus"],c:0,r:{}}],setup(n){n.hero("pratap",0,.2,.3),mt(n,"pratap"),nn(n,0,.22,.28,[["horse",8],["archer",6],["spear",6]]),n.hero("mansingh",1,.6,.6),nn(n,1,.55,.55,[["spear",10],["archer",8],["elephant",2]],1),nn(n,1,.7,.45,[["horse",6]],1),n.obj("v","Defeat 15 Mughal soldiers",{prog:()=>`${n.kills()}/15`}),n.when(()=>n.kills()>=15,()=>{n.done("v"),n.say("Jhala Man","Rana-ji, go! I will wear your banner and hold them.","\u{1F6A9}"),n.mark(.12,.82,"Safety in the hills"),n.obj("e","Ride Pratap to the hills"),n.attackAll(1,.2,.3)}),n.when(()=>n.isDone("v")&&n.heroNear("pratap",.12,.82,3),()=>{n.done("e"),n.win()})}},maratha1:{camp:"maratha",title:"Torna",year:"1646 CE",place:"Sahyadri hills",map:"ghats",players:[Ee("maratha",0,{start:"none"}),Ee("maratha",1,{name:"Bijapur garrison",civ:"mughal",mode:"static",start:"none"})],brief:["As a teenager, Shivaji took the hill fort of Torna from Bijapur, one of the first steps toward a Maratha state. Treasure found there helped build the fort of Rajgad.","Slip into Torna with a small band and take it."],goals:["Destroy the fort towers of Torna","Shivaji must survive"],lore:[{id:"hillforts",t:"Hill forts",f:"The Marathas held many forts in the Sahyadri (Western Ghats). Twelve of them became a UNESCO World Heritage Site in 2025 as the Maratha Military Landscapes.",q:"In which hills are these forts?",a:["The Sahyadri","The Himalayas","The Nilgiri only"],c:0,r:{}}],setup(n){n.hero("shivaji",0,.18,.22),mt(n,"shivaji"),nn(n,0,.2,.2,[["axe",8],["archer",4]]),n.lore(.3,.3,"hillforts"),n.wallRing(1,.72,.72,.1);for(let[e,t]of[[.66,.66],[.78,.66],[.66,.78],[.78,.78]])n.build("tower",1,e,t);nn(n,1,.72,.72,[["spear",6],["archer",6]],1),n.obj("t","Destroy the 4 towers of Torna",{prog:()=>`${4-n.count(1,"tower")}/4`}),n.when(()=>n.count(1,"tower")===0,()=>{n.done("t"),n.win()}),n.at(60,()=>n.say("Shivaji","Move through the forest. Archers on the walls first.","\u{1F6A9}"))}},maratha2:{camp:"maratha",title:"Pratapgad",year:"1659 CE",place:"Pratapgad",map:"ghats",players:[Ee("maratha",0,{res:{g:500,t:500,s:400}}),Ee("mughal",1,{name:"Afzal Khan (Bijapur)",civ:"mughal"})],brief:["Bijapur sent the general Afzal Khan against Shivaji. They met for talks below Pratapgad. Both came armed; Shivaji killed Afzal Khan, and his hidden troops routed the Bijapur army.","Choose how to face Afzal Khan."],goals:["Defeat Afzal Khan","Shivaji must survive"],setup(n){n.hero("shivaji",0,.22,.24),mt(n,"shivaji"),n.hero("afzal",1,.74,.74),n.choice("The meeting","Afzal Khan invites you to talk below Pratapgad, with few guards.",[{label:"Go, armed and ready",d:"History: hidden troops wait in the forest. Free army near the meeting place.",fn:()=>{n.flag("meet",1),nn(n,0,.45,.45,[["axe",10],["archer",6]]),n.mark(.5,.5,"Meeting place")}},{label:"Refuse and fortify",d:"Your story: extra stone and timber for walls and towers.",fn:()=>{n.flag("meet",0),n.give(0,{s:500,t:400})}}]),n.obj("k","Defeat Afzal Khan"),n.when(()=>n.heroDead("afzal"),()=>{n.done("k"),n.win()}),n.at(240,()=>n.attackWith("afzal",.45,.45))}},maratha3:{camp:"maratha",title:"Chhatrapati",year:"1674 CE",place:"Raigad",map:"ghats",players:[Ee("maratha",0),Ee("mughal",1,{name:"Mughal army",civ:"mughal"})],brief:["In 1674 Shivaji was crowned Chhatrapati at Raigad. Prepare the capital for the coronation while Mughal armies probe your lands.","Make Raigad strong and rich."],goals:["Build 4 Watchtowers","Store 1,000 Grain for the ceremony","Shivaji must survive"],lore:[{id:"raigad",t:"The coronation",f:"Shivaji was crowned at Raigad in June 1674 and took the title Chhatrapati.",q:"Where was Shivaji crowned?",a:["Raigad","Agra","Delhi"],c:0,r:{g:300}}],setup(n){n.hero("shivaji",0,.22,.24),mt(n,"shivaji"),n.lore(.36,.3,"raigad"),n.obj("t","Build 4 Watchtowers",{prog:()=>`${n.count(0,"tower")}/4`}),n.obj("g","Store 1,000 Grain",{prog:()=>`${Math.floor(n.res(0).g)}/1000`}),n.when(()=>n.count(0,"tower")>=4,()=>n.done("t")),n.when(()=>n.isDone("t")&&n.res(0).g>=1e3,()=>{n.done("g"),n.say("Herald","Hail the Chhatrapati!","\u{1F6A9}"),n.win()})}},sikh1:{camp:"sikh",title:"Lahore",year:"1799 CE",place:"Lahore",map:"plains",players:[Ee("sikh",0),Ee("sikh",1,{name:"Rival misl chiefs",civ:"rajput",mode:"defend"})],brief:["Ranjit Singh, a young leader of one Sikh misl, took Lahore in 1799 and was proclaimed Maharaja of Punjab in 1801.","Take Lahore and unite Punjab."],goals:["Destroy the rival capital at Lahore","Ranjit Singh must survive"],lore:[{id:"kohinoor",t:"Koh-i-Noor",f:"Ranjit Singh came to own the Koh-i-Noor diamond in 1813.",q:"Which famous diamond did Ranjit Singh own?",a:["Koh-i-Noor","Hope","Cullinan"],c:0,r:{s:300}}],setup(n){n.hero("ranjit",0,.22,.24),mt(n,"ranjit"),n.lore(.4,.3,"kohinoor"),Yi(n,1,"Destroy the rival capital")}},mb1:{camp:"mahabharata",title:"Khandava and Indraprastha",place:"Khandavaprastha",map:"ghats",players:[Ee("pandava",0,{res:{g:300,t:100,s:200}}),Ee("kaurava",1,{name:"Hastinapura",mode:"defend"})],brief:["Given a wild forest as their share of the kingdom, the Pandavas, with Krishna's help, clear the Khandava forest and the architect Maya builds them the splendid city of Indraprastha.","Clear the land and build your city."],goals:["Gather 1,500 Timber from the forest","Build 6 Houses and a Temple","Arjuna and Krishna must survive"],lore:[{id:"maya",t:"Maya Sabha",f:"In the epic, the asura architect Maya builds a wondrous assembly hall for the Pandavas, full of illusions of water and floors.",q:"Who built the assembly hall at Indraprastha?",a:["Maya","Vishwakarma alone","Drona"],c:0,r:{s:200}}],setup(n){n.hero("arjuna",0,.22,.25),n.hero("krishna",0,.24,.22),n.hero("yudhishthira",0,.2,.22),mt(n,"arjuna"),mt(n,"krishna"),n.lore(.34,.3,"maya"),n.obj("t","Gather 1,500 Timber",{prog:()=>`${Math.floor(n.gathered("t"))}/1500`}),n.obj("h","Build 6 Houses and a Temple",{prog:()=>`${n.count(0,"house")}/6`}),n.when(()=>n.gathered("t")>=1500,()=>n.done("t")),n.when(()=>n.count(0,"house")>=6&&n.count(0,"temple")>0,()=>n.done("h")),n.when(()=>n.isDone("t")&&n.isDone("h"),()=>n.win())}},mb2:{camp:"mahabharata",title:"The Rajasuya",place:"Girivraja (Magadha)",map:"plains",players:[Ee("pandava",0,{res:{g:600,t:600,s:400}}),Ee("kaurava",1,{name:"Magadha of Jarasandha",civ:"maurya"})],brief:["To hold the Rajasuya sacrifice, Yudhishthira must be acknowledged by the kings of the land. The mighty Jarasandha of Magadha stands in the way. In the epic, Bhima defeats him in a wrestling duel.","Choose: a duel, or a war."],goals:["Defeat Jarasandha"],setup(n){n.hero("bhima",0,.22,.25),n.hero("arjuna",0,.24,.22),n.hero("krishna",0,.2,.22),mt(n,"krishna"),n.hero("jarasandha",1,.78,.78),n.choice("How to face Jarasandha?","Krishna suggests going in disguise as Brahmins and challenging Jarasandha to single combat.",[{label:"The duel",d:"Epic: Bhima fights Jarasandha. Bring Bhima to the marked arena.",fn:()=>{n.flag("rajasuya","duel"),n.mark(.6,.6,"Wrestling arena"),n.obj("d","Bring Bhima to the arena"),n.when(()=>n.heroNear("bhima",.6,.6,3),()=>{n.done("d"),n.say("Krishna","Now, Bhima! Remember how he was joined together at birth.","\u{1FA88}"),n.attackWith("jarasandha",.6,.6),n.duel("bhima","jarasandha")})}},{label:"Open war",d:"Your story: march with an army and storm Girivraja.",fn:()=>{n.flag("rajasuya","war"),nn(n,0,.26,.3,[["spear",6],["archer",6]]),Yi(n,1,"Storm Girivraja")}}]),n.obj("k","Defeat Jarasandha"),n.when(()=>n.heroDead("jarasandha"),()=>{n.done("k"),n.win()})}},mb3:{camp:"mahabharata",title:"The Game of Dice",place:"Hastinapura",map:"plains",players:[Ee("pandava",0,{res:{g:400,t:400,s:300}}),Ee("kaurava",1,{name:"Kauravas",mode:"defend"})],brief:["Shakuni wins everything from Yudhishthira at dice, and Draupadi is humiliated in the hall. The Pandavas go into exile for 12 years, plus a 13th year in hiding.","Your story: accept exile as in the epic, or fight now."],goals:["Follow the path you choose"],setup(n){n.choice("After the dice","Bhima burns with anger. Yudhishthira insists that a promise is a promise.",[{label:"Accept the exile",d:"Epic: lead the Pandavas safely to the forest (marked).",fn:()=>{n.flag("exile",1),n.hero("yudhishthira",0,.22,.24),n.hero("bhima",0,.24,.22),n.hero("arjuna",0,.2,.22),n.mark(.1,.85,"Kamyaka forest"),n.obj("f","Reach the forest with all three brothers"),n.when(()=>["yudhishthira","bhima","arjuna"].every(e=>n.heroNear(e,.1,.85,4)),()=>{n.done("f"),n.win()}),$n(n,1,60,70,e=>[["axe",3+e]],[.7,.7],[.15,.7])}},{label:"Fight now",d:"Your story: war 13 years early, with a smaller army and fewer allies.",fn:()=>{n.flag("exile",0),n.hero("bhima",0,.24,.22),n.hero("arjuna",0,.2,.22),Yi(n,1,"Take Hastinapura")}}])}},mb4:{camp:"mahabharata",title:"Arjuna at Virata",place:"Matsya kingdom",map:"plains",when:n=>n.exile!==0,players:[Ee("pandava",0,{start:"none"}),Ee("kaurava",1,{name:"Kaurava raiders",start:"none",mode:"static"})],brief:["In the 13th year, hiding at the court of King Virata, Arjuna lives as Brihannala. When the Kauravas raid Virata's cattle, Arjuna takes up the Gandiva again and drives off Bhishma, Drona, Karna and the rest.","Save the herds of Matsya."],goals:["Arjuna must defeat the raiders","Arjuna must survive"],setup(n){n.hero("arjuna",0,.25,.3),mt(n,"arjuna"),n.spawn("horse",0,.27,.3,1),n.say("Uttara","So many! Brihannala, let us turn back!","\u{1F466}"),n.at(4,()=>n.say("Arjuna","Drive the chariot, prince. Watch the Gandiva.","\u{1F3F9}")),nn(n,1,.62,.6,[["spear",8],["archer",6]],1),n.hero("karna",1,.66,.64),n.obj("k","Drive off the raiders (defeat 15)",{prog:()=>`${n.kills()}/15`}),n.when(()=>n.kills()>=15,()=>{n.done("k"),n.win()})}},mb5:{camp:"mahabharata",title:"Choosing Sides",place:"Dwaraka and Upaplavya",map:"kurukshetra",players:[Ee("pandava",0,{res:{g:600,t:600,s:500}}),Ee("kaurava",1,{name:"Kauravas",mode:"defend"})],brief:["Both Arjuna and Duryodhana go to Krishna for help. Krishna offers a choice: himself, unarmed, as an adviser, or his great Narayani army.","Choose as Arjuna did, or choose differently. Then gather allies for the war."],goals:["Make your choice","Gather your allies: build 2 Barracks and train 20 soldiers"],setup(n){n.choice("Krishna's offer",'Krishna: "On one side, I alone, and I will not fight. On the other, my Narayani army." Arjuna chooses first.',[{label:"Krishna himself",d:"Epic: Krishna will be with you at Kurukshetra.",fn:()=>{n.flag("krishna",1),n.say("Arjuna","I want you, Keshava, even if you never lift a weapon.","\u{1F3F9}")}},{label:"The Narayani army",d:"Your story: a huge army now, but Krishna stays away from the war.",fn:()=>{n.flag("krishna",0),nn(n,0,.26,.3,[["horse",8],["spear",8],["archer",6]])}}]),n.obj("b","Build 2 Barracks and train 20 soldiers",{prog:()=>`${n.mil(0)}/20`}),n.when(()=>n.count(0,"barracks")>=2&&n.mil(0)>=20,()=>{n.done("b"),n.win()})}},mb6:{camp:"mahabharata",title:"Kurukshetra",place:"Kurukshetra",map:"kurukshetra",size:112,players:[Ee("pandava",0,{res:{g:800,t:800,s:600}}),Ee("kaurava",1,{name:"Kaurava host"})],brief:["Eighteen days of war. Bhishma commands the Kauravas first, then Drona, then Karna. On the field, Krishna speaks the Bhagavad Gita to Arjuna.","Defeat the great commanders and Duryodhana. Your earlier choices shape your army."],goals:["Defeat Bhishma, Drona and Karna","Defeat Duryodhana","Arjuna must survive"],lore:[{id:"gita",t:"The Bhagavad Gita",f:"The Bhagavad Gita, part of the Bhishma Parva of the Mahabharata, is a dialogue between Krishna and Arjuna on the battlefield of Kurukshetra.",q:"Who speaks the Bhagavad Gita to Arjuna?",a:["Krishna","Bhishma","Vyasa"],c:0,r:{g:300}}],setup(n){let e=n.flags();n.hero("arjuna",0,.22,.25),mt(n,"arjuna"),n.hero("bhima",0,.25,.22),n.hero("yudhishthira",0,.2,.21),n.hero("abhimanyu",0,.27,.26),n.lore(.35,.3,"gita"),e.krishna!==0?n.hero("krishna",0,.23,.23):nn(n,0,.28,.28,[["spear",6],["horse",4]]),e.exile===0?n.toast("\u26A0\uFE0F You went to war early: fewer allies stand with you"):nn(n,0,.3,.24,[["spear",6],["archer",6],["elephant",2]]),n.hero("bhishma",1,.7,.7),n.hero("drona",1,.78,.72),n.hero("karna",1,.72,.78),n.hero("duryodhana",1,.8,.8),nn(n,1,.68,.68,[["spear",10],["archer",8],["elephant",3]],1),n.obj("c","Defeat Bhishma, Drona and Karna"),n.obj("d","Defeat Duryodhana"),n.when(()=>n.heroDead("bhishma"),()=>n.say("Narrator","Bhishma lies on a bed of arrows, waiting for the sun to turn north.","\u{1F4DC}")),n.when(()=>n.heroDead("bhishma")&&n.heroDead("drona")&&n.heroDead("karna"),()=>n.done("c")),n.when(()=>n.heroDead("duryodhana"),()=>n.done("d")),n.when(()=>n.isDone("c")&&n.isDone("d"),()=>n.win()),n.at(300,()=>n.choice("The Chakravyuha","Drona forms the wheel formation. Only Abhimanyu knows how to break in, not how to get out.",[{label:"Send Abhimanyu in",d:"Epic: he breaks the formation but may be trapped. Bonus: the Kaurava army is weakened.",fn:()=>{n.flag("chakra",1),n.weaken(1,.25),n.at(n.t+30,()=>n.killHero("abhimanyu","Abhimanyu fell inside the Chakravyuha. Arjuna swears vengeance."))}},{label:"Hold the line",d:"Your story: Abhimanyu lives, but the formation stays strong.",fn:()=>{n.flag("chakra",0)}}]))}},ra1:{camp:"ramayana",title:"Vishvamitra's Yajna",place:"Forest near Siddhashrama",map:"ghats",players:[Ee("ayodhya",0,{start:"none"}),Ee("lanka",1,{name:"Tataka and Subahu",start:"none",mode:"static"})],brief:["The sage Vishvamitra asks King Dasharatha for young Rama and Lakshmana to guard his sacrifice from the demoness Tataka and the rakshasas Maricha and Subahu.","Guard the yajna fire for six days (minutes)."],goals:["Protect the yajna fire for 6 minutes","Rama and Lakshmana must survive"],setup(n){n.hero("rama",0,.3,.3),n.hero("lakshmana",0,.32,.28),mt(n,"rama"),mt(n,"lakshmana");let e=n.build("temple",0,.28,.24);n.keepBld(e,"The yajna fire must not be destroyed"),n.say("Vishvamitra","Six days and nights. Let no arrow of yours rest.","\u{1F525}"),Fp(n,360,"Protect the yajna"),n.hero("tataka",1,.7,.7),n.at(40,()=>n.attackWith("tataka",.3,.25)),$n(n,1,60,45,t=>[["axe",2+(t>>1)]],[.85,.7],[.3,.25],340)}},ra2:{camp:"ramayana",title:"Panchavati",place:"Dandaka forest",map:"ghats",players:[Ee("ayodhya",0,{start:"none",res:{g:200,t:400,s:100}}),Ee("lanka",1,{name:"Army of Khara and Dushana",start:"none",mode:"static"})],brief:["In exile, Rama, Sita and Lakshmana live at Panchavati. After Lakshmana punishes Shurpanakha, her brothers Khara and Dushana attack with a horde. In the epic, Rama fights them alone.","Your story: fight alone like Rama, or build defences first."],goals:["Defeat Khara","Rama must survive"],setup(n){n.hero("rama",0,.3,.3),n.hero("lakshmana",0,.26,.3),mt(n,"rama"),n.spawn("worker",0,.28,.26,3),n.choice("The horde approaches","Lakshmana offers to take Sita to a cave while Rama faces them.",[{label:"Rama stands alone",d:"Epic: Lakshmana leaves to guard Sita. Rama gets a power boost.",fn:()=>{n.flag("alone",1),n.removeHero("lakshmana"),n.boostHero("rama",2)}},{label:"Build a stockade",d:"Your story: both brothers fight, villagers build walls and towers.",fn:()=>{n.flag("alone",0),n.give(0,{s:300,t:200}),n.era(0,2)}}]),n.hero("khara",1,.75,.75),$n(n,1,90,50,e=>[["axe",3+e],["archer",1+(e>>1)]],[.8,.8],[.3,.3],400),n.at(420,()=>n.attackWith("khara",.3,.3)),n.obj("k","Defeat Khara"),n.when(()=>n.heroDead("khara"),()=>{n.done("k"),n.win()})}},ra3:{camp:"ramayana",title:"Kishkindha",place:"Kishkindha (near Hampi)",map:"deccan",players:[Ee("ayodhya",0,{start:"none"}),Ee("vanara",1,{name:"Vali of Kishkindha",mode:"defend"}),Ee("vanara",0,{name:"Sugriva",ai:!0,mode:"defend",start:"none"})],brief:["Sita has been carried off by Ravana. Searching, Rama and Lakshmana meet Hanuman and the exiled vanara prince Sugriva, whose brother Vali took his throne. Sugriva promises an army if Rama helps him.","Help Sugriva win back Kishkindha."],goals:["Defeat Vali","Rama must survive"],lore:[{id:"kishkindha",t:"Kishkindha today",f:"Tradition places Kishkindha near Hampi in Karnataka, by the Tungabhadra river, where Anjanadri hill is revered as the birthplace of Hanuman.",q:"Kishkindha is traditionally placed near which site?",a:["Hampi","Agra","Kolkata"],c:0,r:{g:200}}],setup(n){n.hero("rama",0,.22,.25),n.hero("lakshmana",0,.24,.22),n.hero("hanuman",2,.2,.2),n.hero("sugriva",2,.26,.26),nn(n,2,.23,.2,[["axe",6]]),mt(n,"rama"),n.hero("vali",1,.76,.76),n.lore(.4,.3,"kishkindha"),n.obj("k","Defeat Vali"),n.when(()=>n.heroDead("vali"),()=>{n.done("k"),n.say("Sugriva","Kishkindha is mine again. My army is yours, Rama.","\u{1F412}"),n.convertTeam(2,0),n.win()}),n.at(120,()=>n.say("Hanuman","Lead us, Rama. The vanaras follow Sugriva, and Sugriva follows you.","\u{1F412}"))}},ra4:{camp:"ramayana",title:"Hanuman in Lanka",place:"Lanka",map:"coast",players:[Ee("vanara",0,{start:"none"}),Ee("lanka",1,{name:"Lanka",mode:"static"})],brief:["Hanuman leaps across the sea and finds Sita in the Ashoka grove. Captured and led to Ravana, he has his tail set alight and burns the city of Lanka.","Find Sita, then set Lanka ablaze."],goals:["Reach the Ashoka grove","Destroy 6 buildings of Lanka","Hanuman must survive"],setup(n){n.hero("hanuman",0,.15,.15),mt(n,"hanuman"),n.reveal(.15,.15,10);for(let e=0;e<8;e++)n.build("house",1,.55+e%4*.07,.6+(e>>2)*.1);nn(n,1,.62,.62,[["axe",6],["archer",4]],1),n.mark(.4,.78,"Ashoka grove"),n.obj("g","Find Sita in the Ashoka grove"),n.when(()=>n.heroNear("hanuman",.4,.78,3),()=>{n.done("g"),n.unmark(),n.say("Sita","Tell Rama I am waiting. Here, take my jewel as a sign.","\u{1F338}"),n.boostHero("hanuman",1.5),n.obj("b","Burn Lanka: destroy 6 buildings",{prog:()=>`${n.razed(1)}/6`})}),n.when(()=>n.isDone("g")&&n.razed(1)>=6,()=>{n.done("b"),n.win()})}},ra5:{camp:"ramayana",title:"Setu: the Bridge",place:"Rameswaram",map:"coast",shape:"strait",players:[Ee("ayodhya",0,{res:{g:400,t:300,s:300}}),Ee("lanka",1,{name:"Lanka",mode:"defend"})],brief:["The vanara army reaches the sea. Led by the engineers Nala and Nila, they build a bridge of stones to Lanka. Ravana's brother Vibhishana, rejected by Ravana for urging him to return Sita, crosses over to Rama.","Build the Setu while Lanka harries you."],goals:["Store Stone and finish the bridge (5 stages)","Rama must survive"],setup(n){n.hero("rama",0,.22,.25),n.hero("lakshmana",0,.24,.22),n.hero("hanuman",0,.2,.22),mt(n,"rama"),nn(n,0,.26,.3,[["axe",8],["archer",4]]);let e=0;n.obj("b","Build the bridge: spend 300 Stone per stage at the shore",{prog:()=>`${e}/5`}),n.button("\u{1FAA8} Build bridge stage (300 Stone)",()=>{if(n.res(0).s<300){n.toast("Need 300 Stone");return}n.give(0,{s:-300}),e++,n.bridge(e/5),e>=5&&(n.done("b"),n.say("Nala","The Setu is complete! Lanka lies before us.","\u{1FAA8}"),n.win())}),$n(n,1,200,120,t=>[["axe",2+t],["archer",2]],[.8,.8],[.3,.3]),n.at(150,()=>n.choice("A rakshasa at the shore","Vibhishana, brother of Ravana, asks for refuge. Sugriva fears a trick.",[{label:"Welcome Vibhishana",d:"Epic: he joins you and reveals the secrets of Lanka.",fn:()=>{n.flag("vibhishana",1),n.hero("vibhishana",0,.26,.26),n.revealAll()}},{label:"Turn him away",d:"Your story: no help, and Lanka stays hidden.",fn:()=>n.flag("vibhishana",0)}]))}},ra6:{camp:"ramayana",title:"The War for Lanka",place:"Lanka",map:"coast",size:112,players:[Ee("ayodhya",0,{res:{g:800,t:600,s:600}}),Ee("lanka",1,{name:"Ravana of Lanka"}),Ee("vanara",0,{name:"Vanara Sena",ai:!0,mode:"full"})],brief:["The great war. Kumbhakarna is woken from his long sleep. Indrajit fights from the clouds. Finally Rama faces Ravana.","Defeat the champions of Lanka and Ravana himself."],goals:["Defeat Kumbhakarna and Indrajit","Defeat Ravana","Rama must survive"],setup(n){let e=n.flags();n.hero("rama",0,.22,.25),n.hero("lakshmana",0,.24,.22),n.hero("hanuman",0,.2,.22),mt(n,"rama"),e.vibhishana&&(n.hero("vibhishana",0,.26,.26),n.revealAll(),n.toast("\u{1FAB7} Vibhishana shows you the ways of Lanka")),n.hero("kumbhakarna",1,.7,.7),n.hero("indrajit",1,.78,.72),n.hero("ravana",1,.8,.8),nn(n,1,.72,.72,[["axe",10],["archer",8]],1),n.obj("c","Defeat Kumbhakarna and Indrajit"),n.obj("r","Defeat Ravana"),n.when(()=>n.heroDead("kumbhakarna")&&n.heroDead("indrajit"),()=>{n.done("c"),n.say("Ravana","Then I will go myself!","\u{1F451}"),n.attackWith("ravana",.3,.3)}),n.when(()=>n.heroDead("ravana"),()=>{n.done("r"),n.say("Rama","It is over. Let Vibhishana rule Lanka with justice.","\u{1F3F9}"),n.win()}),n.at(200,()=>n.attackWith("kumbhakarna",.3,.3)),n.at(260,()=>n.choice("Lakshmana is struck down","Indrajit's weapon fells Lakshmana. Only the sanjivani herb from a far mountain can save him.",[{label:"Send Hanuman",d:"Epic: Hanuman brings the whole mountain. Lakshmana rises; Hanuman is away for a minute.",fn:()=>{n.flag("sanjivani",1),n.hideHero("hanuman",60),n.reviveLater("lakshmana",60)}},{label:"Fight on without him",d:"Your story: Lakshmana is lost to this battle.",fn:()=>{n.flag("sanjivani",0),n.killHero("lakshmana","Lakshmana is carried from the field.")}}]))}}},fr=[{id:"maurya",name:"Maurya: From Chanakya to Ashoka",civ:"maurya",yrs:"322\u2013261 BCE",missions:["maurya1","maurya2","maurya3"]},{id:"satavahana",name:"Satavahana: Lords of the Deccan",civ:"satavahana",yrs:"1st\u20132nd century CE",missions:["satavahana1","satavahana2"]},{id:"gupta",name:"Gupta: The Golden Age",civ:"gupta",yrs:"350\u2013455 CE",missions:["gupta1","gupta2","gupta3"]},{id:"pallava",name:"Pallava: Conquerors of Vatapi",civ:"pallava",yrs:"642\u2013700 CE",missions:["pallava1","pallava2"]},{id:"chalukya",name:"Chalukya: Pulakeshin II",civ:"chalukya",yrs:"618 CE",missions:["chalukya1"]},{id:"chola",name:"Chola: Tigers of the South",civ:"chola",yrs:"985\u20131025 CE",missions:["chola1","chola2","chola3"]},{id:"pandya",name:"Pandya: Pearls and Poets",civ:"pandya",yrs:"Sangam age",missions:["pandya1","pandya2"]},{id:"kakatiya",name:"Kakatiya: Rudrama Devi",civ:"kakatiya",yrs:"1262\u20131289 CE",missions:["kakatiya1"]},{id:"vijayanagara",name:"Vijayanagara: City of Victory",civ:"vijayanagara",yrs:"1336\u20131565 CE",missions:["vijaya1","vijaya2","vijaya3"]},{id:"mughal",name:"Mughal: Babur and Akbar",civ:"mughal",yrs:"1526\u20131556 CE",missions:["mughal1","mughal2"]},{id:"rajput",name:"Mewar: Maharana Pratap",civ:"rajput",yrs:"1576 CE",missions:["rajput1"]},{id:"maratha",name:"Maratha: Rise of Shivaji",civ:"maratha",yrs:"1646\u20131674 CE",missions:["maratha1","maratha2","maratha3"]},{id:"sikh",name:"Sikh Empire: Ranjit Singh",civ:"sikh",yrs:"1799 CE",missions:["sikh1"]},{id:"mahabharata",name:"Mahabharata",civ:"pandava",yrs:"Epic",epic:1,missions:["mb1","mb2","mb3","mb4","mb5","mb6"]},{id:"ramayana",name:"Ramayana",civ:"ayodhya",yrs:"Epic",epic:1,missions:["ra1","ra2","ra3","ra4","ra5","ra6"]}];var ce=n=>document.querySelector(n),le=96,Hc=.05,Up=10,Qi=matchMedia("(pointer:coarse)").matches,a_=.75,Op={easy:{mul:.7,wave:600,workers:14,army:10},normal:{mul:.9,wave:420,workers:20,army:22},hard:{mul:1.2,wave:300,workers:28,army:40}},cd=7;function Ii(n,e){let t=n*374761393+e*668265263+cd*982451653|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function qp(n,e){let t=Math.floor(n),i=Math.floor(e),a=n-t,s=e-i,r=a*a*(3-2*a),o=s*s*(3-2*s),l=Ii(t,i),c=Ii(t+1,i),h=Ii(t,i+1),d=Ii(t+1,i+1);return l+(c-l)*r+(h-l)*o+(l-c-h+d)*r*o}function ys(n,e){let t=0,i=.5,a=1;for(let s=0;s<4;s++)t+=i*qp(n*a+31*s,e*a),i*=.5,a*=2.03;return t/.9375}var Vc=1;function Sn(){return Vc=Math.imul(Vc,1664525)+1013904223>>>0,Vc/4294967296}var ht=[[18,18],[78,78]],Kt=dr.plains,br=2,gr=null,ii=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function Ba(n,e,t,i,a,s){let r=a-t,o=s-i,l=Math.max(0,Math.min(1,((n-t)*r+(e-i)*o)/(r*r+o*o)));return Math.hypot(n-t-l*r,e-i-l*o)}function fd(n,e,t=le){return br===4?[[n,e],[t-n,t-e],[t-e,n],[e,t-n]]:br===2?[[n,e],[t-n,t-e]]:[[n,e]]}function Ro(n,e,t){let i=fd(e,t),a=0;for(let[s,r]of i)a+=n(s,r);return a/i.length}function s_(n,e){let t=fd(n,e,le-1),i=t[0];for(let a of t)a[1]*le+a[0]<i[1]*le+i[0]&&(i=a);return i}function Bp(n,e){return(ys(n*.055,e*.055)-.5)*Kt.amp}function Ha(n,e){if(gr&&gr.h){let r=gr.h(n,e,{fbm:ys,sstep:ii,segDist:Ba,N:le,rawH:Bp});if(r!=null)return r}let t=Ro(Bp,n,e)+1,i=le/2;if(Kt.dry&&(t=.9+Math.abs(Ro((r,o)=>ys(r*.09,o*.09)-.5,n,e))*2.2),Kt.mtn){let r=Ro((o,l)=>1-Math.abs(ys(o*.045+7,l*.045)*2-1),n,e);t+=ii(.62,.9,r)*5.5}let a=Math.min(n,e,le-n,le-e);if(Kt.edge&&a<11&&(t-=(11-a)*.38),!Kt.edge&&a<7&&(t+=(7-a)*.9),Kt.sea){let r=Ro((o,l)=>Math.max(0,1-Math.hypot(o-i,l-i)/(le*.21)),n,e);t-=r*3.2}if(Kt.lake){let r=Math.hypot(n-i,e-i);t=t*ii(4,8,r)+(1-ii(4,8,r))*-1.2}if(Kt.river){let r=Math.min(Math.abs(n-i+Math.sin(e*.12)*2),Math.abs(e-i+Math.sin(n*.12)*2));if(r<5){let o=Math.abs(n-i)<5?e:n,l=(o%24+24)%24<5||Math.abs(o-i)<4,c=ii(5,2.2,r);t=t*(1-c)+c*(l?.32:-1.1)}}if(Kt.dry){let r=Ro((o,l)=>Math.max(0,1-Math.hypot(o-i*.62,l-i*1.38)/4.5),n,e);t-=r*2.4}for(let[r,o]of ht){let l=Math.hypot(n-r,e-o),c=ii(15,8,l);t=t*(1-c)+1*c}let s=99;for(let r=0;r<ht.length;r++){s=Math.min(s,Ba(n,e,ht[r][0],ht[r][1],i,i));let o=ht[(r+1)%ht.length];ht.length>2&&(s=Math.min(s,Ba(n,e,ht[r][0],ht[r][1],o[0],o[1])))}if(ht.length===2&&(s=Math.min(s,Ba(n,e,ht[0][0],ht[0][1],le-ht[0][0],ht[0][1]),Ba(n,e,le-ht[0][0],ht[0][1],ht[1][0],ht[1][1]),Ba(n,e,ht[0][0],ht[0][1],ht[0][0],le-ht[0][1]),Ba(n,e,ht[0][0],le-ht[0][1],ht[1][0],ht[1][1]))),s<5&&!(gr&&gr.noRoads)){let r=ii(5,1.6,s);t=Math.max(t,t*(1-r)+.85*r),t>1.6&&(t=t*(1-r)+1.2*r)}return t}var jp=()=>2*le+1,Ei;function Rt(n,e){let t=jp(),i=Math.max(0,Math.min(t-1.001,n*2)),a=Math.max(0,Math.min(t-1.001,e*2)),s=Math.floor(i),r=Math.floor(a),o=i-s,l=a-r,c=Ei[r*t+s],h=Ei[r*t+s+1],d=Ei[(r+1)*t+s],u=Ei[(r+1)*t+s+1];return(c*(1-o)+h*o)*(1-l)+(d*(1-o)+u*o)*l}var vs,Ta,na,Pi,gi,Xp,et,Et,Ss,xr,We,an,Tt,Te,sn,Ai,yr,_s,gn,ea,Vn=(n,e)=>n>=0&&e>=0&&n<le&&e<le,rt=(n,e)=>e*le+n,Wn=(n,e)=>Vn(n,e)&&!vs[rt(n,e)]&&!Ta[rt(n,e)],Zn=(n,e)=>n>=0&&e>=0&&n!==e&&We[n]&&We[e]&&We[n].side!==We[e].side,ai=(n,e)=>n>=0&&e>=0&&We[n]&&We[e]&&We[n].side===We[e].side,Uo=n=>n>0&&We[n]&&We[n].ai,$c=n=>Uo(n)?Te.diff.mul*(We[n].mul||1):1,_r=n=>Jn[We[n].civ]||{mods:{}};function r_(n){let e=Jn[n]||{mods:{}},t=e.mods||{},i={};for(let a in Nn){let s=JSON.parse(JSON.stringify(Nn[a]));s.k=a;let r=(l,c)=>l?l[a]??l.all??c:c;s.unit&&(s.hp=Math.round(s.hp*r(t.hp,1)*(s.mil,1)),s.atk&&(s.atk={...s.atk},s.atk.d+=r(t.atk,0),s.atk.rng+=r(t.rng,0),t.atkMul&&s.mil&&(s.atk.d*=t.atkMul)),s.spd*=t.spd?(t.spd[a]??1)*(t.spd.all??1):1,s.arm=(s.arm||0)+r(t.arm,0)),s.bld&&(s.hp=Math.round(s.hp*(t.bldHp||1)),s.atk&&(s.atk={...s.atk},s.atk.rng+=r(t.rng,0)),s.pop&&a==="house"&&(s.pop+=t.pop||0)),s.research&&(s.time*=t.era||1);let o=t.cost?(t.cost[a]??1)*(s.unit&&s.mil?t.cost.all??1:1):1;for(let l in s.cost)s.cost[l]=Math.round(s.cost[l]*o);i[a]=s}if(e.uu){let[a,s,r]=e.uu,o=i[a];o.name=s,o.uu=1,r.atk&&(o.atk.d+=r.atk),r.hp&&(o.hp+=r.hp),r.rng&&(o.atk.rng+=r.rng),r.spd&&(o.spd*=r.spd),o.tip=`${e.name} special: `+o.tip}return i}function o_(n,e){let t=ad[n],i=an[e][t.base],a=JSON.parse(JSON.stringify(i));return Object.assign(a,{k:"hero_"+n,hero:1,mil:1,name:t.name,icon:t.icon||"\u2B50",tip:t.tip||"Hero",hp:t.hp||i.hp*4,cost:{},time:1}),a.atk={...i.atk,...t.atk||{}},t.atk&&t.atk.add&&(a.atk.d=i.atk.d+t.atk.add),_r(e).mods.hero&&(a.atk.d*=_r(e).mods.hero),a.arm=(i.arm||0)+(t.arm??2),a.spd=t.spd||i.spd*1.05,a.sight=(i.sight||6)+2,t.model&&(a.model=t.model),t.parts&&(a.parts=t.parts),t.mount!==void 0&&(a.mount=t.mount),t.tool!==void 0&&(a.tool=t.tool),t.heal&&(a.heal=t.heal),a.h=(i.h||1.15)*(t.scale||1.18),a.r=i.r*1.1,a.gold=t.gold??1,a.aura=t.aura??1,a.regen=t.regen??2,an[e][a.k]=a,a}function Kp(n){le=n.size||96,cd=n.seed||1+Math.floor(Math.random()*1e6),Vc=cd,Kt={...dr[n.map]||dr.plains,...n.mapOver||{}},gr=n.shape||null;let e=n.players;br=n.bases?1:e.length>2?4:2;let t=Math.round(le*.19);ht=n.bases?n.bases.map(a=>[a[0]*le,a[1]*le]):e.length>2?[[t,t],[le-t,le-t],[le-t,t],[t,le-t]].slice(0,Math.max(e.length,2)):[[t,t],[le-t,le-t]],e.length===3&&!n.bases&&(ht=ht.slice(0,3));let i=jp();Ei=new Float32Array(i*i);for(let a=0;a<i;a++)for(let s=0;s<i;s++)Ei[a*i+s]=Ha(s/2,a/2);vs=new Uint8Array(le*le),Ta=new Uint8Array(le*le),na=new Int32Array(le*le),Pi=new Int32Array(le*le),d_();for(let a=0;a<le;a++)for(let s=0;s<le;s++){let r=[Ei[2*a*i+2*s],Ei[2*a*i+2*s+2],Ei[(2*a+2)*i+2*s],Ei[(2*a+2)*i+2*s+2],Ei[(2*a+1)*i+2*s+1]],o=Math.min(...r),l=Math.max(...r);(o<.12||l-o>1.1||l>4.6)&&(vs[rt(s,a)]=1)}gi=new Map,Xp=1,et=[],Et=[],Ss=[],xr=[],ea=[],We=e.map((a,s)=>({g:200,t:200,s:150,era:1,ai:s>0&&a.ai!==!1,side:a.side??s,civ:a.civ,col:a.col??s,name:a.name||(Jn[a.civ]||{}).name||"Rival",mode:a.mode||"full",mul:a.mul||1,alive:!0,base:ht[s]||null})),We.forEach((a,s)=>{let r=(Jn[a.civ]||{mods:{}}).mods.start;if(r)for(let l in r)a[l]+=r[l];let o=e[s].res;o&&Object.assign(a,o)}),an=We.map(a=>r_(a.civ)),Tt=0,gn={trained:0,trainedW:0,lost:0,killed:0,gathered:0,built:0},Te={over:!1,diff:Op[n.diff]||Op.normal,diffName:n.diff||"normal",paused:!1,setup:n,mission:n.mission||null,wonder:null},_s=We.map(()=>({t:Sn(),wave:0,nextWave:Te.diff.wave,defend:0})),sn=new Uint8Array(le*le),yr=new Uint8Array(le*le),h_(n)}function pd(n){return n.id=Xp++,n.alive=!0,gi.set(n.id,n),n}function pr(n,e,t){if(!Vn(e,t)||vs[rt(e,t)]||Ta[rt(e,t)]||Pi[rt(e,t)])return null;let i=id[n],a=pd({node:1,k:n,res:i.res,amt:i.amt,max:i.amt,tx:e,tz:t,size:1,x:e+.5,z:t+.5,rot:Sn()*6.28,sc:.8+Sn()*.5,team:-1});return Ta[rt(e,t)]=1,Pi[rt(e,t)]=a.id,Ss.push(a),a}function l_(n,e,t=9){for(let[i,a]of ht)if(Math.hypot(n+.5-i,e+.5-a)<t)return!1;return!0}function c_(n,e){let t=le/2,i=99;for(let[a,s]of ht)i=Math.min(i,Ba(n,e,a,s,t,t));return i}function h_(n){let e=(s,r,o)=>{if(br===1){pr(s,r,o);return}for(let[l,c]of fd(r,o,le-1))pr(s,Math.round(l),Math.round(c))},t=(s,r,o)=>{let l=Math.atan2(le/2-r,le/2-s);for(let h=0;h<7;h++){let d=l+2.3+h*.17;o("bush",Math.floor(s+6*Math.cos(d)),Math.floor(r+6*Math.sin(d)))}for(let h=0;h<5+(Kt.rock||0)*2;h++){let d=l-2+h%2*.12;o("rock",Math.floor(s+(8+h*.55)*Math.cos(d)),Math.floor(r+(8+h*.55)*Math.sin(d)))}let c=l+Math.PI;for(let h=-6;h<=6;h++)for(let d=0;d<6;d++){let u=9+d,f=c+h*.09;Ii(d*3+1,h*5+2)<.65+Kt.trees*.2&&o("tree",Math.floor(s+u*Math.cos(f)),Math.floor(r+u*Math.sin(f)))}},i=n.players.map((s,r)=>r).filter(s=>n.players[s].start!=="none"&&ht[s]);if(br>1&&!n.bases)t(ht[0][0],ht[0][1],e);else for(let s of i)t(ht[s][0],ht[s][1],pr);let a=Kt.trees;for(let s=0;s<le;s++)for(let r=0;r<le;r++){if(!l_(r,s)||c_(r,s)<3)continue;let[o,l]=br>1?s_(r,s):[r,s],c=ys(o*.09+50,l*.09+20),h=Ii(o,l);c>.72-a*.2&&h<.55+a*.3?pr("tree",r,s):Kt.rock&&c<.25&&h<.05*Kt.rock?pr("rock",r,s):c<.3&&Ii(o*7,l*3)<.012&&pr("bush",r,s)}for(let s=0;s<4;s++)e("rock",Math.floor(le/2-8+s%2),Math.floor(le/2-14+(s>>1)));for(let s of i){let[r,o]=ht[s],l=n.players[s],c=vr("hall",s,Math.round(r-2),Math.round(o-2),!0);for(let h=0;h<(l.workers??4);h++)Do("worker",s,c,!0);Do("spear",s,c,!0),et.filter(h=>h.team===s&&h.k==="worker").forEach((h,d)=>{let u=Ci(d<2?"g":"t",h.x,h.z,30,s);u&&(h.order={type:"gather",tgt:u})})}}function Ri(n,e,t){if(t.unit)return Math.hypot(n-t.x,e-t.z)-t.d.r;let i=t.tx,a=t.tz,s=t.tx+t.size,r=t.tz+t.size,o=Math.max(i-n,0,n-s),l=Math.max(a-e,0,e-r);return Math.hypot(o,l)}function Io(n,e,t,i){let a=Nn[n].size;for(let s=t;s<t+a;s++)for(let r=e;r<e+a;r++){if(!Vn(r,s))return!1;let o=rt(r,s);if(vs[o]||Ta[o]||na[o]||i===0&&sn[o]===0)return!1}if(Uo(i)){for(let s=t-1;s<=t+a;s++)for(let r=e-1;r<=e+a;r++)if(Vn(r,s)&&na[rt(r,s)])return!1}return!0}function vr(n,e,t,i,a){let s=e>=0?an[e][n]:Nn[n],r=pd({bld:1,k:n,d:s,team:e,tx:t,tz:i,size:s.size,x:t+s.size/2,z:i+s.size/2,hp:a?s.hp:1,prog:a?1:0,done:!!a,queue:[],qt:0,cd:0,scan:0,rally:null});s.farm&&(r.res="g",r.amt=s.farm,r.max=s.farm);for(let o=i;o<i+s.size;o++)for(let l=t;l<t+s.size;l++)Vn(l,o)&&(na[rt(l,o)]=r.id,s.walk||(Ta[rt(l,o)]=1));return Et.push(r),ge.addBld(r),a&&n==="wonder"&&$p(r),r}function u_(n,e){let t=n.tx??Math.floor(n.x),i=n.tz??Math.floor(n.z),a=n.size||1;for(let s=1;s<9;s++){let r=[];for(let o=i-s;o<i+a+s;o++)for(let l=t-s;l<t+a+s;l++)l>t-s&&l<t+a+s-1&&o>i-s&&o<i+a+s-1||Wn(l,o)&&r.push([l,o]);if(r.length){let[o,l]=ge.camForward();return r.sort((c,h)=>e===0?c[0]*o+c[1]*l-(h[0]*o+h[1]*l):0),r[Math.floor(Sn()*Math.min(6,r.length))]}}return[Math.floor(n.x),Math.floor(n.z)]}function Do(n,e,t,i,a){let s=an[e][n]||Nn[n],[r,o]=a?[Math.floor(a[0]),Math.floor(a[1])]:u_(t,e),l=e===0?.8:3.9,c=pd({unit:1,k:n,d:s,team:e,x:r+.5,z:o+.5,px:r+.5,pz:o+.5,hp:s.hp,ry:l,face:l,order:null,path:null,pi:0,cd:0,scan:Sn()*.5,repath:0,carry:{r:"g",a:0},mv:0,work:0,stuck:0,buff:0});return et.push(c),i||(e===0&&(gn.trained++,n==="worker"&&gn.trainedW++),t&&t.rally&&Yc(c,t.rally.e&&t.rally.e.alive?t.rally.e:null,t.rally.x,t.rally.z,0,1)),c}var Xc=n=>Math.min(150,Et.reduce((e,t)=>e+(t.team===n&&t.done&&t.d.pop?t.d.pop:0),0)),Lo=n=>et.reduce((e,t)=>e+(t.team===n&&!t.d.hero?1:0),0),mi=(n,e)=>Object.entries(e).every(([t,i])=>We[n][t]>=i),Zi=(n,e,t=1)=>{for(let[i,a]of Object.entries(e))We[n][i]-=a*t},Kc=(n,e)=>{let t=Nn[e];return Te.mission&&Te.mission.lock&&Te.mission.lock.includes(e)?!1:!t.era||We[n].era>=t.era},xs=n=>!(Te.mission&&Te.mission.lock&&Te.mission.lock.includes(n)),Co,ta,Wc,qc,hd,jc;function d_(){let n=le*le;Co=new Float32Array(n),ta=new Float32Array(n),Wc=new Int32Array(n),qc=new Uint32Array(n),hd=new Uint32Array(n),jc=new Uint32Array(n),$i=1}var $i=1,qt=[];function zp(n){qt.push(n);let e=qt.length-1;for(;e>0;){let t=e-1>>1;if(ta[qt[t]]<=ta[qt[e]])break;[qt[t],qt[e]]=[qt[e],qt[t]],e=t}}function f_(){let n=qt[0],e=qt.pop();if(qt.length){qt[0]=e;let t=0;for(;;){let i=2*t+1,a=i+1,s=t;if(i<qt.length&&ta[qt[i]]<ta[qt[s]]&&(s=i),a<qt.length&&ta[qt[a]]<ta[qt[s]]&&(s=a),s===t)break;[qt[s],qt[t]]=[qt[t],qt[s]],t=s}}return n}function p_(n,e,t,i,a){$i++,qt.length=0;for(let d of t)jc[d]=$i;n=Math.max(0,Math.min(le-1,n)),e=Math.max(0,Math.min(le-1,e));let s=rt(n,e);Co[s]=0,ta[s]=Math.hypot(n-i,e-a),qc[s]=$i,Wc[s]=-1,zp(s);let r=s,o=ta[s],l=0;for(;qt.length&&l++<7e3;){let d=f_();if(hd[d]===$i)continue;if(hd[d]=$i,jc[d]===$i){r=d,o=0;break}let u=d%le,f=d/le|0,y=Math.hypot(u-i,f-a);y<o&&(o=y,r=d);for(let S=-1;S<=1;S++)for(let p=-1;p<=1;p++){if(!p&&!S)continue;let m=u+p,v=f+S;if(!Vn(m,v))continue;let T=rt(m,v);if(!(jc[T]===$i)&&!Wn(m,v)||p&&S&&(!Wn(u+p,f)||!Wn(u,f+S)))continue;let b=Co[d]+(p&&S?1.414:1);qc[T]===$i&&b>=Co[T]||(qc[T]=$i,Co[T]=b,Wc[T]=d,ta[T]=b+Math.hypot(m-i,v-a)*1.05,zp(T))}}let c=[],h=r;for(;h!==-1&&h!==s;)c.push([h%le+.5,(h/le|0)+.5]),h=Wc[h];return c.reverse(),{pts:c,reached:o===0}}function m_(n,e,t,i){let a=Math.hypot(t-n,i-e),s=Math.ceil(a/.3);for(let r=1;r<s;r++){let o=r/s;if(!Wn(Math.floor(n+(t-n)*o),Math.floor(e+(i-e)*o)))return!1}return!0}function g_(n,e,t){let i=[],a=n,s=e,r=0;for(;r<t.length;){let o=t.length-1;for(;o>r&&!m_(a,s,t[o][0],t[o][1]);)o--;i.push(t[o]),a=t[o][0],s=t[o][1],r=o+1}return i}function b_(n){let e=[],t=n.tx,i=n.tz,a=n.size;for(let s=i-1;s<=i+a;s++)for(let r=t-1;r<=t+a;r++){if(!Vn(r,s))continue;let o=r>=t&&r<t+a&&s>=i&&s<i+a;if(n.d&&n.d.walk){e.push(rt(r,s));continue}!o&&Wn(r,s)&&e.push(rt(r,s))}return e}function ms(n,e,t,i){let a=Math.floor(n.x),s=Math.floor(n.z),r,o,l;if(i&&!i.unit)r=b_(i),o=i.x,l=i.z,r.length||(r=[rt(Math.floor(e),Math.floor(t))]);else{let d=Math.max(0,Math.min(le-1,Math.floor(e))),u=Math.max(0,Math.min(le-1,Math.floor(t)));r=[rt(d,u)],o=d,l=u}let c=p_(a,s,r,o,l),h=c.pts;c.reached&&(!i||i.unit)&&Wn(Math.floor(e),Math.floor(t))&&(h.length?h[h.length-1]=[e,t]:h=[[e,t]]),n.path=g_(n.x,n.z,h),n.pi=0,n.stuck=0}function gs(n,e){if(!n.path||n.pi>=n.path.length)return!0;let[t,i]=n.path[n.pi],a=t-n.x,s=i-n.z,r=Math.hypot(a,s),o=n.d.spd*e;return n.mv=1,r>.01&&(n.face=Math.atan2(a,s)),r<=o?(n.x=t,n.z=i,n.pi++,n.pi>=n.path.length):(n.x+=a/r*o,n.z+=s/r*o,!1)}function sd(n,e,t){let i=Math.max(e.tx,Math.min(e.tx+e.size,n.x)),a=Math.max(e.tz,Math.min(e.tz+e.size,n.z)),s=i-n.x,r=a-n.z,o=Math.hypot(s,r);if(o<.01)return;let l=Math.min(o,n.d.spd*t),c=n.x+s/o*l,h=n.z+r/o*l;n.face=Math.atan2(s,r),n.mv=1,(Wn(Math.floor(c),Math.floor(h))||e.d&&e.d.walk)&&(n.x=c,n.z=h)}function Yc(n,e,t,i,a=0,s=0){if(n.path=null,n.work=0,e&&e.alive){if(Zn(e.team,n.team)&&n.d.atk){n.order={type:"attack",tgt:e};return}if(e.lore&&n.team===0){n.order={type:"move",x:e.x,z:e.z+.9};return}if(n.d.gather){if(e.node||e.d&&e.d.farm&&e.done&&e.team===n.team){n.order={type:"gather",tgt:e};return}if(e.bld&&e.team===n.team&&(!e.done||e.hp<e.d.hp)&&!e.d.farm){n.order={type:"build",tgt:e,prev:n.order&&n.order.type==="gather"?n.order.tgt:null};return}if(e.bld&&e.team===n.team&&e.d.drop&&n.carry.a>0){n.order={type:"return",back:null};return}}if(n.d.heal&&e.unit&&ai(e.team,n.team)){n.order={type:"heal",tgt:e};return}}let r=a*2.4,o=a?.6*Math.sqrt(a):0,l=t+Math.cos(r)*o,c=i+Math.sin(r)*o;Wn(Math.floor(l),Math.floor(c))||(l=t,c=i),n.order={type:s===2?"amove":"move",x:l,z:c}}function Ci(n,e,t,i,a){let s=null,r=i;for(let o of Ss){if(!o.alive||o.res!==n)continue;let l=Math.hypot(o.x-e,o.z-t);l<r&&(r=l,s=o)}for(let o of Et)if(o.team===a&&o.d.farm&&o.done&&o.res===n&&o.amt>0){let l=Math.hypot(o.x-e,o.z-t)+2;l<r&&(r=l,s=o)}return s}function x_(n){let e=null,t=1e9;for(let i of Et)if(i.team===n.team&&i.done&&i.d.drop){let a=Ri(n.x,n.z,i);a<t&&(t=a,e=i)}return e}function bs(n,e,t,i,a=!0){let s=null,r=t;for(let o of et)if(o.alive&&Zn(o.team,i)){let l=Math.hypot(o.x-n,o.z-e);l<r&&(r=l,s=o)}if(s&&a)return s;for(let o of Et)if(o.alive&&Zn(o.team,i)){let l=Ri(n,e,o);l<r&&(r=l,s=o)}return s}function Jc(n,e){let t=n.d.atk,i=t.d+(n.unit&&n.d.mil?We[n.team].era-1:0);n.d.bonus&&e.k&&n.d.bonus[e.k]&&(i*=n.d.bonus[e.k]),n.d.bonus&&e.d&&e.d.hero&&n.d.bonus[e.d.k&&e.d.k.replace(/^hero_.*/,"")]&&(i*=1),e.bld?i*=t.bm||(t.proj?.3:n.k==="worker"?1:1.2):t.unitMul&&(i*=t.unitMul),n.buff>Tt&&(i*=1.3),Uo(n.team)&&(i*=.85+.15*$c(n.team));let a=(e.d.arm||0)+(e.unit&&e.d.mil&&We[e.team]&&We[e.team].era>=3?1:0)+(t.proj&&e.d.parm?e.d.parm:0);return Math.max(1,i-a)}function md(n,e,t){e.alive&&(e.hp-=t,e.hitT=Tt,e.team===0&&Zn(n.team,0)&&y_(e),e.unit&&e.d.atk&&n.alive&&n.unit!==void 0&&(!e.order||e.order.type==="move"&&Uo(e.team)||e.order.type==="hold")&&(e.d.mil||e.k==="worker"&&n.k==="worker")&&(e.order={type:"attack",tgt:n,auto:{x:e.x,z:e.z}}),e.hp<=0&&ko(e,n))}var Hp=-99;function y_(n){Tt-Hp>12&&(Hp=Tt,yt.toast("\u26A0\uFE0F You are under attack!",n),je.play("alert"))}function Gp(n,e,t){let i=n.d.atk;return Ri(n.x,n.z,e)<=i.rng+.05?(n.path=null,n.face=Math.atan2(e.x-n.x,e.z-n.z),n.work=1,n.wk="attack",n.cd<=0&&(n.cd=i.cd,n.shot=Tt,i.proj?Jp(n,e):(md(n,e,Jc(n,e)),i.splash&&Yp(n,e.x,e.z,i.splash,Jc(n,e)*.5,e),je.at(n.d.mount==="Elephant"?"trumpet":"clash",n))),!0):(n.order&&n.order.type==="hold"||(n.repath-=t,(!n.path||n.pi>=n.path.length||n.repath<=0)&&(ms(n,e.x,e.z,e.unit?null:e),n.repath=.8+Sn()*.4),gs(n,t)),!1)}function Yp(n,e,t,i,a,s){for(let r of[...et,...Et])r.alive&&r!==s&&Zn(r.team,n.team)&&Ri(e,t,r)<i&&md(n,r,a)}function Jp(n,e){let t=n.bld?2.2:n.d.mount?1.5:.9;xr.push({orb:n.d.atk.orb,stone:n.d.atk.stone,x:n.x,y:Rt(n.x,n.z)+t,z:n.z,sx:n.x,sy:Rt(n.x,n.z)+t,sz:n.z,tgt:e,tx:e.x,tz:e.z,src:n,dmg:Jc(n,e),t:0,dur:Math.max(.25,Math.hypot(e.x-n.x,e.z-n.z)/(n.d.atk.stone?9:14))}),je.at(n.d.atk.stone?"thump":"arrow",n)}function ko(n,e){if(n.alive){if(n.alive=!1,gi.delete(n.id),n.node?ge.puff(n.x,n.z,6,n.res==="t"?4160053:n.res==="s"?10525328:9420618):ge.puff(n.x,n.z,n.bld?22:8,n.bld?9076594:9054752),n.unit)et.splice(et.indexOf(n),1),ge.unitDied(n),n.team===0?gn.lost++:e&&e.team===0&&gn.killed++,n.d.hero&&Tn.heroDown(n);else if(n.bld){Et.splice(Et.indexOf(n),1),ge.bldDied(n),Te.razed&&(Te.razed[n.team]=(Te.razed[n.team]||0)+1);for(let t=n.tz;t<n.tz+n.size;t++)for(let i=n.tx;i<n.tx+n.size;i++)Vn(i,t)&&(na[rt(i,t)]=0,Ta[rt(i,t)]=0);e&&e.team===0&&Zn(n.team,0)&&gn.killed++,Te.wonder&&Te.wonder.b===n&&(Te.wonder=null,yt.toast("\u{1F3EF} The Great Temple has fallen. The countdown stops.")),je.at("crash",n)}else n.node&&(Ss.splice(Ss.indexOf(n),1),Pi[rt(n.tx,n.tz)]=0,Ta[rt(n.tx,n.tz)]=0,ge.nodeGone(n));It.drop(n)}}function __(n){if(!Wn(Math.floor(n.x),Math.floor(n.z))&&!(na[rt(Math.floor(n.x),Math.floor(n.z))]&&gi.get(na[rt(Math.floor(n.x),Math.floor(n.z))])?.d.walk))for(let e=1;e<6;e++)for(let t=-e;t<=e;t++)for(let i=-e;i<=e;i++){let a=Math.floor(n.x)+i,s=Math.floor(n.z)+t;if(Wn(a,s)){n.x=a+.5,n.z=s+.5;return}}}function v_(n,e){let t=_r(n.team).mods,i=t.gather&&t.gather[e.res]||1;return!e.node&&t.farm&&(i*=t.farm),e.k==="bush"&&t.forage&&(i*=t.forage),i*$c(n.team)}function S_(n,e){n.cd-=e,n.mv=0,n.work=0,n.wk="",n.scan-=e,n.d.regen&&n.hp<n.d.hp&&Tt-(n.hitT||-9)>4&&(n.hp=Math.min(n.d.hp,n.hp+n.d.regen*e*(_r(n.team).mods.regen?2:1)));let t=n.order;if(!t||t.type==="hold"){if(n.d.heal&&n.scan<=0){n.scan=.6;let i=null,a=n.d.sight;for(let s of et)if(s!==n&&ai(s.team,n.team)&&s.hp<s.d.hp&&!s.d.siege){let r=Math.hypot(s.x-n.x,s.z-n.z);r<a&&(a=r,i=s)}if(i){n.order={type:"heal",tgt:i,home:t};return}}if(n.d.atk&&(n.d.mil||Uo(n.team)&&n.k!=="worker")&&n.scan<=0){n.scan=.5;let i=bs(n.x,n.z,t?Math.max(n.d.atk.rng+.5,3):n.d.sight,n.team);if(i){if(t&&t.type==="hold"){Gp(n,i,e);return}n.order={type:"attack",tgt:i,auto:{x:n.x,z:n.z}}}}return}switch(t.type){case"move":n.path||ms(n,t.x,t.z),gs(n,e)&&(n.order=null,n.path=null);break;case"amove":{if(n.scan<=0){n.scan=.5;let i=bs(n.x,n.z,n.d.sight,n.team);if(i){n.order={type:"attack",tgt:i,back:t},n.path=null;break}}n.path||ms(n,t.x,t.z),gs(n,e)&&(n.order=null,n.path=null);break}case"attack":{let i=t.tgt;if(!i.alive||!Zn(i.team,n.team)||i.unit&&n.team===0&&sn[rt(Math.floor(i.x),Math.floor(i.z))]<2&&!t.forced){if(n.path=null,n.order=t.back||null,t.auto){let a=bs(n.x,n.z,n.d.sight,n.team);n.order=a?{type:"attack",tgt:a,auto:t.auto}:null}break}if(t.auto&&Math.hypot(n.x-t.auto.x,n.z-t.auto.z)>12){n.order={type:"move",x:t.auto.x,z:t.auto.z},n.path=null;break}if(i.bld&&n.scan<=0&&!n.d.siege){n.scan=.7;let a=bs(n.x,n.z,Math.min(4,n.d.sight),n.team);if(a&&a.unit&&a.d.atk){n.order={type:"attack",tgt:a,back:t},n.path=null;break}}if(n.d.atk.unitMul&&i.unit&&n.scan<=0){n.scan=.7;let a=bs(n.x,n.z,12,n.team,!1);if(a&&a.bld){n.order={type:"attack",tgt:a};break}}Gp(n,i,e);break}case"heal":{let i=t.tgt;if(!i.alive||i.hp>=i.d.hp){n.order=t.home||null,n.path=null;break}Math.hypot(i.x-n.x,i.z-n.z)<3?(n.path=null,n.work=1,n.wk="heal",n.face=Math.atan2(i.x-n.x,i.z-n.z),i.hp=Math.min(i.d.hp,i.hp+n.d.heal*e),Math.random()<e*3&&ge.puff(i.x,i.z,1,9306040,.9)):(n.repath-=e,(!n.path||n.repath<=0)&&(ms(n,i.x,i.z),n.repath=1),gs(n,e));break}case"gather":{let i=t.tgt;if(!i.alive||i.amt<=0){let s=Ci(i.res,n.x,n.z,10,n.team);n.path=null,s?t.tgt=s:n.order=n.carry.a>0?{type:"return",back:null,res:i.res}:null;break}if(n.carry.a>0&&n.carry.r!==i.res){n.order={type:"return",back:i},n.path=null;break}if(n.carry.a>=Up){n.order={type:"return",back:i},n.path=null;break}let a=i.d&&i.d.walk?.2:.8;if(Ri(n.x,n.z,i)<=a){n.path=null,n.work=1,n.wk=i.res==="g"?"pick":"chop",n.face=Math.atan2(i.x-n.x,i.z-n.z);let s=(i.node?id[i.k].rate:a_)*v_(n,i),r=Math.min(s*e,i.amt,Up-n.carry.a);n.carry.r=i.res,n.carry.a+=r,i.amt-=r,Math.random()<e*1.2&&je.at(i.res==="t"?"chop":i.res==="s"?"pick":"rustle",n,.35),i.amt<=.001&&ko(i)}else if(n.repath-=e,(!n.path||n.repath<=0&&n.pi>=n.path.length)&&(ms(n,i.x,i.z,i),n.repath=2),gs(n,e)&&Ri(n.x,n.z,i)<=a+1.2)sd(n,i,e);else if(n.path&&n.pi>=n.path.length&&(n.path=null,n.stuck++,n.stuck>3)){let s=Ci(i.res,n.x+3*Sn()-1.5,n.z,12,n.team);n.order=s&&s!==i?{type:"gather",tgt:s}:null}break}case"return":{let i=x_(n);if(!i||n.carry.a<=0){n.order=t.back&&t.back.alive?{type:"gather",tgt:t.back}:null;break}if(Ri(n.x,n.z,i)<=.8){We[n.team][n.carry.r]+=n.carry.a,n.team===0&&(gn.gathered+=n.carry.a,gn.gat&&(gn.gat[n.carry.r]=(gn.gat[n.carry.r]||0)+n.carry.a));let a=n.carry.r;n.carry.a=0,n.path=null;let s=t.back&&t.back.alive?t.back:Ci(a,n.x,n.z,14,n.team);n.order=s?{type:"gather",tgt:s}:null}else n.path||ms(n,i.x,i.z,i),gs(n,e)&&(Ri(n.x,n.z,i)<=2?sd(n,i,e):n.path=null);break}case"build":{let i=t.tgt;if(!i.alive){n.order=null,n.path=null;break}if(i.done&&i.hp>=i.d.hp){if(n.path=null,i.d.farm){n.order={type:"gather",tgt:i};break}let a=Et.find(s=>s.team===n.team&&!s.done&&Math.hypot(s.x-n.x,s.z-n.z)<8);if(a){n.order={type:"build",tgt:a};break}if(t.prev&&t.prev.alive&&t.prev.amt>0){n.order={type:"gather",tgt:t.prev};break}if(n.team===0||i.d.drop){let s=Ci("t",n.x,n.z,8,n.team)||Ci("s",n.x,n.z,8,n.team)||Ci("g",n.x,n.z,8,n.team);n.order=s?{type:"gather",tgt:s}:null;break}n.order=null;break}if(Ri(n.x,n.z,i)<=(i.d.walk?.2:.8)){n.path=null,n.work=1,n.wk="build",n.face=Math.atan2(i.x-n.x,i.z-n.z);let a=e/i.d.time*$c(n.team)*(_r(n.team).mods.build||1);i.done?i.hp=Math.min(i.d.hp,i.hp+i.d.hp*a*.5):(i.prog=Math.min(1,i.prog+a),i.hp=Math.min(i.d.hp,i.hp+i.d.hp*a),i.prog>=1&&M_(i)),Math.random()<e*1.5&&je.at("hammer",n,.3)}else n.path||ms(n,i.x,i.z,i),gs(n,e)&&(Ri(n.x,n.z,i)<=2?sd(n,i,e):(n.path=null,n.stuck++,n.stuck>4&&(n.order=null)));break}}}function M_(n){n.done=!0,n.prog=1,ge.updBld(n),n.team===0&&(gn.built++,je.play("done"),yt.toast(`${n.d.icon} ${n.d.name} finished`)),n.k==="wonder"&&$p(n),Tn.event("built",n)}function $p(n){Te.mission&&!Te.mission.wonderWin||(Te.wonder={b:n,t:Tt+300},yt.toast(`\u{1F3EF} ${We[n.team].name} finished a Great Temple! Destroy it within 5 minutes or they win.`),je.play("alert"))}function w_(n,e){if(n.done){if(n.queue.length){let t=n.queue[0],i=an[n.team][t];i.unit&&Lo(n.team)>=Xc(n.team)?n.popBlock=!0:(n.popBlock=!1,n.qt+=e*$c(n.team),n.qt>=i.time&&(n.qt=0,n.queue.shift(),i.research?(We[n.team].era=i.research,n.team===0?(yt.toast(`${i.icon} ${i.name} reached!`),je.play("done")):Zn(n.team,0)&&yt.toast(`${We[n.team].name} advanced to the ${i.name}`)):(Do(t,n.team,n),n.team===0&&je.play("train"))))}if(n.d.atk&&(n.cd-=e,n.scan-=e,n.cd<=0&&n.scan<=0)){n.scan=.4;let t=bs(n.x,n.z,n.d.atk.rng,n.team);t&&(n.cd=n.d.atk.cd,Jp(n,t))}}}function T_(){let n=et.length;for(let e=0;e<n;e++){let t=et[e];for(let i=e+1;i<n;i++){let a=et[i],s=a.x-t.x,r=a.z-t.z,o=(t.d.r+a.d.r)*.85;if(Math.abs(s)>o||Math.abs(r)>o)continue;let l=Math.hypot(s,r);if(l>=o)continue;let c=(o-l)*.5,h=l>1e-4?s/l:Math.cos(e+i),d=l>1e-4?r/l:Math.sin(e+i),u=(t.work?.15:1)/t.d.r,f=(a.work?.15:1)/a.d.r,y=u+f,S=t.x-h*c*2*u/y,p=t.z-d*c*2*u/y;Wn(Math.floor(S),Math.floor(p))&&(t.x=S,t.z=p);let m=a.x+h*c*2*f/y,v=a.z+d*c*2*f/y;Wn(Math.floor(m),Math.floor(v))&&(a.x=m,a.z=v)}}}function E_(n){for(let e=xr.length-1;e>=0;e--){let t=xr[e];t.t+=n;let i=Math.min(1,t.t/t.dur);t.tgt.alive&&!t.stone&&(t.tx=t.tgt.x,t.tz=t.tgt.z);let a=t.tx,s=t.tz,r=Rt(a,s)+(t.tgt.bld?1:.6);if(t.px=t.x,t.py=t.y,t.pz=t.z,t.x=t.sx+(a-t.sx)*i,t.z=t.sz+(s-t.sz)*i,t.y=t.sy+(r-t.sy)*i+Math.sin(i*Math.PI)*t.dur*(t.stone?4:2.2),i>=1){xr.splice(e,1);let o=t.src.d.atk.splash;o&&(ge.puff(t.x,t.z,12,t.stone?10127984:12160255,.2),Yp(t.src,t.x,t.z,o,t.dmg*.6,t.tgt),t.stone&&je.at("crash",t,.5)),t.tgt.alive&&Ri(t.x,t.z,t.tgt)<1.2&&md(t.src,t.tgt,t.dmg)}}}function A_(){for(let n of et)if(n.d.hero&&n.d.aura)for(let e of et)e!==n&&e.team===n.team&&e.d.mil&&Math.abs(e.x-n.x)<6&&Math.abs(e.z-n.z)<6&&(e.buff=Math.max(e.buff,Tt+.6))}function ud(n){Tt+=n;for(let e of et)e.px=e.x,e.pz=e.z;for(let e=et.length-1;e>=0;e--){let t=et[e];t.alive&&S_(t,n)}T_();for(let e of et)__(e);for(let e=Et.length-1;e>=0;e--)Et[e].alive&&w_(Et[e],n);E_(n);for(let e=1;e<We.length;e++)We[e].ai&&We[e].alive&&(_s[e].t-=n,_s[e].t<=0&&(_s[e].t=1,Zp(e)));Te.chk=(Te.chk||0)-n,Te.chk<=0&&wa&&(Te.chk=1,A_(),R_(),Tn.tick())}function dd(n,e,t,i,a,s){let r=Nn[e].size;for(let o=0;o<160;o++){let l=Sn()*6.283,c=a+Sn()*(s-a),h=Math.floor(t+Math.cos(l)*c-r/2),d=Math.floor(i+Math.sin(l)*c-r/2);if(Io(e,h,d,n))return vr(e,n,h,d,!1)}return null}function Ji(n,e,t,i,a,s,r=1){let o=an[n][e];if(!mi(n,o.cost)||!xs(e))return null;let l=dd(n,e,t,i,a,s);if(!l)return null;Zi(n,o.cost);let c=et.filter(h=>h.team===n&&h.k==="worker"&&(!h.order||h.order.type==="gather")).sort((h,d)=>Math.hypot(h.x-l.x,h.z-l.z)-Math.hypot(d.x-l.x,d.z-l.z)).slice(0,r);for(let h of c)h.order={type:"build",tgt:l,prev:h.order&&h.order.type==="gather"?h.order.tgt:h.order&&h.order.back},h.path=null;return l}function Zp(n){if(Te.over)return;let e=We[n],t=_s[n],i=an[n];if(e.mode==="static")return Vp(n);let a=Et.find(b=>b.team===n&&b.k==="hall");if(!a)return Vp(n);let s=et.filter(b=>b.team===n),r=s.filter(b=>b.k==="worker"),o=s.filter(b=>b.d.mil&&!b.d.hero),l=Et.filter(b=>b.team===n),c=b=>l.filter(_=>_.k===b).length,h=l.some(b=>!b.done&&b.k!=="farm");r.length<Te.diff.workers&&a.queue.length===0&&mi(n,i.worker.cost)&&Lo(n)<Xc(n)&&(Zi(n,i.worker.cost),a.queue.push("worker"));let d=e.era>=2?{g:.5,t:.3,s:.2}:{g:.55,t:.35,s:.1};e.t>500&&(d.t=.15,d.g+=.2),e.s>600&&(d.s=.05,d.g+=.15);let u={g:0,t:0,s:0};for(let b of r)b.order&&b.order.type==="gather"&&u[b.order.tgt.res]++;for(let b of r)if(!b.order){let _="g",x=-1;for(let D of"gts"){let C=d[D]*r.length-u[D];C>x&&(x=C,_=D)}let M=Ci(_,a.x,a.z,_==="g"?12:28,n);if(!M&&_==="g"&&mi(n,i.farm.cost)){let D=dd(n,"farm",a.x,a.z,4,14);if(D){Zi(n,i.farm.cost),b.order={type:"build",tgt:D},u.g++;continue}}M||(M=Ci("t",b.x,b.z,40,n)),M&&(b.order={type:"gather",tgt:M},u[M.res]++)}if(u.g<d.g*r.length-1&&e.t>=120&&!Ci("g",a.x,a.z,12,n)){let b=r.find(_=>_.order&&_.order.type==="gather"&&_.order.tgt.res!=="g");if(b){let _=dd(n,"farm",a.x,a.z,4,14);_&&(Zi(n,i.farm.cost),b.order={type:"build",tgt:_},b.path=null)}}let f=Lo(n),y=Xc(n),S=Te.diffName==="hard",p=Te.diffName==="easy",m=(b,_,x=!0)=>!h&&x&&c(b)<_&&xs(b)&&Kc(n,b);if(!h&&y-f<=3&&y<150)Ji(n,"house",a.x,a.z,5,11);else if(m("barracks",1,r.length>=7))Ji(n,"barracks",a.x,a.z,5,10,2);else if(m("range",1,r.length>=11))Ji(n,"range",a.x,a.z,5,11,2);else if(m("store",1,r.length>=9)){let b=Ci("t",a.x,a.z,30,n);b&&Math.hypot(b.x-a.x,b.z-a.z)>7&&Ji(n,"store",b.x,b.z,2,4)}else m("stable",1,e.era>=2)?Ji(n,"stable",a.x,a.z,6,12,2):m("gaja",1,e.era>=2&&!p&&(e.civ==="maurya"||e.civ==="kaurava"||e.civ==="vijayanagara"||e.civ==="chola"||e.g>600))?Ji(n,"gaja",a.x,a.z,6,12,2):m("temple",1,e.era>=2&&!p)?Ji(n,"temple",a.x,a.z,6,11,2):m("workshop",1,e.era>=2&&_s[n].wave>=1)?Ji(n,"workshop",a.x,a.z,6,12,2):m("barracks",2,r.length>=18||e.t>700)?Ji(n,"barracks",a.x,a.z,6,12,2):m("tower",p?0:2,e.era>=2)&&Ji(n,"tower",a.x-5,a.z-5,3,8);e.era<2&&r.length>=14&&!a.queue.some(b=>i[b].research)&&mi(n,i.era2.cost)&&xs("era2")&&(Zi(n,i.era2.cost),a.queue.push("era2")),e.era===2&&(S||!p&&Tt>600)&&r.length>=(S?22:18)&&!a.queue.some(b=>i[b].research)&&mi(n,i.era3.cost)&&xs("era3")&&(Zi(n,i.era3.cost),a.queue.push("era3"));let v=e.era<2&&r.length>=14&&!a.queue.includes("era2")&&Tt-t.defend>30,T=Te.diff.army*(e.armyMul||1);for(let b of l)if(!v&&o.length<T&&b.done&&b.d.trains&&b.k!=="hall"&&b.queue.length<2){let _=b.d.trains.filter(M=>Kc(n,M)&&xs(M)&&(M!=="ram"||_s[n].wave>=1));if(!_.length)continue;let x=_[Math.floor(Sn()*_.length)];mi(n,i[x].cost)&&(e.era>=2||r.length>=10||Tt>240)&&(Zi(n,i[x].cost),b.queue.push(x))}let g=et.find(b=>Zn(b.team,n)&&Math.hypot(b.x-a.x,b.z-a.z)<16);if(g){for(let b of o)(!b.order||b.order.type!=="attack")&&(b.order={type:"attack",tgt:g},b.path=null);t.defend=Tt}if(e.mode!=="defend"){let b=4+t.wave*3;if(Tt>=t.nextWave&&o.length>=b&&Tt-t.defend>20){let _=null,x=1e9;for(let M of Et)if(Zn(M.team,n)&&M.k!=="wall"){let D=Math.hypot(M.x-a.x,M.z-a.z)+(M.k==="hall"?-10:0);D<x&&(x=D,_=M)}_&&(o.forEach((M,D)=>{M.order={type:"amove",x:_.x+D%5*.4-1,z:_.z+(D/5|0)*.4-1},M.path=null}),t.wave++,t.nextWave=Tt+150-Math.min(60,t.wave*10),_.team===0?yt.toast(`\u{1F525} ${e.name} war party is marching on you!`):ai(_.team,0)&&yt.toast(`\u{1F525} ${e.name} is attacking your ally`))}}for(let b of o)!b.order&&Math.hypot(b.x-a.x,b.z-a.z)>14&&Tt-t.defend>10&&(b.order={type:"amove",x:a.x+(Sn()-.5)*8,z:a.z+(Sn()-.5)*8},b.path=null)}function Vp(n){for(let e of et)if(e.team===n&&e.d.mil&&!e.order){let t=bs(e.x,e.z,e.d.sight+2,n);t&&(e.order={type:"attack",tgt:t,auto:{x:e.x,z:e.z}})}}function Qp(n){return!Et.some(e=>e.team===n&&e.k==="hall")&&!et.some(e=>e.team===n&&(e.k==="worker"||e.d.mil))}function R_(){if(!Te.over){for(let n=0;n<We.length;n++)We[n].alive&&Qp(n)&&!(Te.mission&&Te.mission.noElim&&n>0)&&(We[n].alive=!1,n>0&&yt.toast(`${Zn(n,0)?"\u{1F3F3}\uFE0F":"\u{1F494}"} ${We[n].name} has been defeated`));if(Te.wonder&&Tt>=Te.wonder.t&&Te.wonder.b.alive){Po(ai(Te.wonder.b.team,0),"wonder");return}if(!Te.mission){if(!We[0].alive){Po(!1);return}We.some((n,e)=>n.alive&&Zn(e,0))||Po(!0)}}}function Po(n,e){if(!Te.over){if(Te.over=!0,Te.won=n,Te.why=e,je.play(n?"win":"lose"),Te.mission)Tn.finish(n);else{let t=JSON.parse(localStorage.getItem("ew.record")||'{"w":0,"l":0}');n?t.w++:t.l++,localStorage.setItem("ew.record",JSON.stringify(t))}setTimeout(()=>yt.end(n),1400)}}function No(){for(let e=0;e<le*le;e++)sn[e]===2&&(sn[e]=1);let n=(e,t,i)=>{let a=i*i;for(let s=Math.max(0,Math.floor(t-i));s<=Math.min(le-1,Math.ceil(t+i));s++)for(let r=Math.max(0,Math.floor(e-i));r<=Math.min(le-1,Math.ceil(e+i));r++){let o=r+.5-e,l=s+.5-t;o*o+l*l<=a&&(sn[rt(r,s)]=2)}};for(let e of et)ai(e.team,0)&&n(e.x,e.z,e.d.sight);for(let e of Et)ai(e.team,0)&&n(e.x,e.z,e.d.sight+e.size/2);for(let e of Te.reveals||[])n(e[0],e[1],e[2]);Te.reveal&&sn.fill(2);for(let e=0;e<le*le;e++)yr[e]=sn[e]===2?255:sn[e]===1?128:0;Ai&&Ai.image.data===yr&&(Ai.needsUpdate=!0)}var Di=n=>{if(n.team>=0&&ai(n.team,0))return!0;let e=n.size||1,t=Math.floor(n.tx??n.x),i=Math.floor(n.tz??n.z);if(n.unit||n.team===9)return Vn(Math.floor(n.x),Math.floor(n.z))&&sn[rt(Math.floor(n.x),Math.floor(n.z))]===2;for(let a=i;a<i+e;a++)for(let s=t;s<t+e;s++)if(Vn(s,a)&&sn[rt(s,a)]>=1)return!0;return!1},ge=(()=>{let n,e,t,i,a,s,r=new uo,o={value:0},l={value:96},c,h={},d={m:null,n:0},u,f,y,S,p,m,v,T,g,b=[],_=[],x=[],M=[],D=new Map;window.__ewV=D;let C=new V,F=new it,z=new _n,I=new V,R=new Mi,k={x:18,z:18,d:22,tx:18,tz:18,td:22,yaw:Math.PI*1.25,pitch:.9},N=localStorage.getItem("ew.q")||(Qi?"med":"high"),L={world:null,chars:{},tmpl:{},models:{},fit:{},beasts:{},beastS:{},anims:[]};window.__ewA=L;let Y=Math.PI*1.25;function G(A){return A.userData.fogged||(A.userData.fogged=1,A.onBeforeCompile=B=>{B.uniforms.uFog=c,B.uniforms.uTime=o,B.uniforms.uN=l,B.vertexShader=`varying vec2 vWXZ;
uniform float uTime;
`+B.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vWXZ = (modelMatrix * instanceMatrix * vec4(transformed,1.0)).xz;
        #else
          vWXZ = (modelMatrix * vec4(transformed,1.0)).xz;
        #endif`),A.userData.sway&&(B.vertexShader=B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        { float ph = instanceMatrix[3].x*.7 + instanceMatrix[3].z*.45; float sw = sin(uTime*1.4+ph)*.035*max(position.y-.35,0.);
          transformed.x += sw; transformed.z += sw*.6; }
        #endif`)),A.userData.water&&(B.vertexShader=B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        transformed.z += sin(position.x*.5+uTime*1.1)*.05 + cos(position.y*.43+uTime*.9)*.05;`)),B.fragmentShader=`varying vec2 vWXZ;
uniform sampler2D uFog;
uniform float uTime;
uniform float uN;
`+B.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
        { float f = texture2D(uFog, vWXZ / uN).r;
          vec3 c = gl_FragColor.rgb; float g = dot(c, vec3(.3,.59,.11));
          vec3 dim = mix(vec3(g), c, .55) * .55;
          gl_FragColor.rgb = f < .5 ? mix(vec3(.05,.07,.1), dim, f*2.) : mix(dim, c, (f-.5)*2.); }`),A.userData.water&&(B.fragmentShader=B.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = normalize(normal + vec3(sin(vWXZ.x*1.7+uTime*1.3)*.12 + sin(vWXZ.y*2.3-uTime)*.08, 0., cos(vWXZ.y*1.9+uTime*1.1)*.12));`))}),A}let Z=(A={})=>G(new vn({roughness:.8,metalness:0,flatShading:!0,...A}));function ee(A,B){let K=new Vt;for(let[J,oe]of[["position",3],["normal",3],["uv",2]]){let Ke=A.attributes[J];if(!Ke){K.setAttribute(J,new vt(new Float32Array(A.attributes.position.count*oe),oe));continue}let Ne=new Float32Array(Ke.count*oe);for(let pe=0;pe<Ke.count;pe++)for(let Fe=0;Fe<oe;Fe++)Ne[pe*oe+Fe]=Ke.getComponent(pe,Fe);K.setAttribute(J,new Ot(Ne,oe))}if(B){let J=A.attributes.skinIndex,oe=A.attributes.skinWeight,Ke=J.count,Ne=new Uint16Array(Ke*4),pe=new Float32Array(Ke*4);for(let Fe=0;Fe<Ke;Fe++)for(let He=0;He<4;He++)Ne[Fe*4+He]=J.getComponent(Fe,He),pe[Fe*4+He]=oe.getComponent(Fe,He);K.setAttribute("skinIndex",new Ot(Ne,4)),K.setAttribute("skinWeight",new Ot(pe,4))}let ae=A.index?Uint32Array.from(A.index.array):Uint32Array.from({length:A.attributes.position.count},(J,oe)=>oe);return K.setIndex(new Ot(ae,1)),K}function ue(A){let B=Object.keys(A[0].attributes),K=new Vt,ae=0,J=0;for(let pe of A)ae+=pe.attributes.position.count,J+=pe.index.count;for(let pe of B){let Fe=A[0].attributes[pe],He=new Fe.array.constructor(ae*Fe.itemSize),xt=0;for(let bn of A)He.set(bn.attributes[pe].array,xt),xt+=bn.attributes[pe].array.length;K.setAttribute(pe,new Ot(He,Fe.itemSize))}let oe=new Uint32Array(J),Ke=0,Ne=0;for(let pe of A){let Fe=pe.index.array;for(let He=0;He<Fe.length;He++)oe[Ke++]=Fe[He]+Ne;Ne+=pe.attributes.position.count}return K.setIndex(new Ot(oe,1)),K.computeBoundingSphere(),K}function Ae(A){let B=L.models[A];B.updateMatrixWorld(!0);let K=[];return B.traverse(ae=>{if(ae.isMesh){let J=ee(ae.geometry,!1);J.applyMatrix4(ae.matrixWorld),K.push(J)}}),ue(K)}function $(A){let B=[];for(let[K,ae,J=[0,0,0],oe=[0,0,0],Ke=[1,1,1]]of A){let Ne=K.index?K.toNonIndexed():K.clone();Ne.applyMatrix4(F.compose(C.set(...J),z.setFromEuler(R.set(...oe)),I.set(...Ke)));let pe=new Le(ae),Fe=Ne.attributes.position.count,He=new Float32Array(Fe*3);for(let xt=0;xt<Fe;xt++)He[xt*3]=pe.r,He[xt*3+1]=pe.g,He[xt*3+2]=pe.b;Ne.setAttribute("color",new Ot(He,3)),Ne.deleteAttribute("uv"),B.push(xe(Ne))}return ue(B)}function xe(A){let B=new Vt;for(let K of["position","normal","color"])B.setAttribute(K,A.attributes[K]);return B.setIndex(Array.from({length:A.attributes.position.count},(K,ae)=>ae)),B}let de=new Le(16762432);function Ie(A,B,K,ae){let J=A.clone();return J.customProgramCacheKey=()=>"tint"+ae,J.onBeforeCompile=oe=>{oe.uniforms.uTeam={value:B},oe.fragmentShader=`uniform vec3 uTeam;
`+oe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (.55 + .6 * dot(diffuseColor.rgb, vec3(.33))), ${K.toFixed(2)});`)},J}function Ce(A,B){let K=L.chars[A.model],ae=hr(K.scene);ae.updateMatrixWorld(!0);let J=A.gold?de:new Le(Ao[B]),oe=(A.gold?"g":"")+B,Ke=[];ae.traverse(pe=>{pe.isMesh&&!pe.isSkinnedMesh&&(A.parts.includes(pe.name)?/Cape|Mage_Hat|Shield/.test(pe.name)&&(pe.material=Ie(pe.material,J,.8,oe)):Ke.push(pe))});for(let pe of Ke)pe.parent.remove(pe);if(A.gold&&ae.traverse(pe=>{pe.isSkinnedMesh&&(pe.material=Ie(pe.material,de,.12,"gb"))}),A.tool){let pe=L.chars[A.tool[0]].scene.getObjectByName(A.tool[1]),Fe=ae.getObjectByName(A.tool[2]);pe&&Fe&&Fe.add(pe.clone())}let Ne=new Ht().setFromObject(ae);return ae.scale.setScalar((A.h||1.15)/(Ne.max.y-Ne.min.y)),ae.userData.clips=K.animations.concat(L.anims),ae}function Ye(A,B){let K=L.models[A].clone(),ae=new Ht().setFromObject(K),J=B/(ae.max.y-ae.min.y);K.scale.setScalar(J),K.position.set(-(ae.min.x+ae.max.x)/2*J,-ae.min.y*J,-(ae.min.z+ae.max.z)/2*J);let oe=new dn;return oe.add(K),oe.userData.len=(ae.max.z-ae.min.z)*J,oe}let kt=null;function Je(A,B){let K=new dn,ae=A.stat?"siege":A.mount==="Elephant"?"elephant":A.mount?"horse":"foot";if(K.userData.kind=ae,ae==="foot"){let J=Ce(A,B);J.name="body",K.add(J)}else if(ae==="horse"){let J=hr(L.beasts[A.mount].scene);J.name="mount",J.scale.setScalar(L.beastS[A.mount]*(A.hero?1.1:1)),J.rotation.y=0,K.add(J),J.userData.clips=L.beasts[A.mount].animations;let oe=Ce(A,B);oe.name="body",oe.position.set(0,L.seatY*(A.hero?1.1:1),L.seatZ),K.add(oe)}else if(ae==="elephant"){let J=Ye("__elephant",2.3*(A.hero?1.1:1));J.name="beast",K.add(J),kt||(kt=$([[new ci(.95,.1,1.15),16777215,[0,0,0]],[new ci(.75,.28,.85),8014372,[0,.19,0]],...[[-.33,-.38],[.33,-.38],[-.33,.38],[.33,.38]].map(pe=>[new ns(.025,.025,.55,4),5913116,[pe[0],.55,pe[1]]])]));let oe=new Wt(kt,new vn({vertexColors:!0,roughness:.8,flatShading:!0}));oe.position.set(0,L.eleBack,L.eleZ),K.add(oe);let Ke=new Wt(new ci(.98,.5,1.05),new vn({color:A.gold?16762432:Ao[B],roughness:.9}));Ke.position.set(0,L.eleBack-.24,L.eleZ),Ke.scale.set(1.02,1,1),K.add(Ke);let Ne=Ce(A,B);Ne.name="body",Ne.position.set(0,L.eleBack+.02,L.eleZ-.05),K.add(Ne)}else{let J=Ye(A.stat,A.h);J.rotation.y=A.stat==="siege_ram"?Math.PI:0;let oe=new dn;oe.add(J),oe.name="beast",K.add(oe);let Ke=Mt("flag_"+ps[B],.5,1);Ke.position.set(.25,A.h*.9,0),K.add(Ke)}return K}function St(A,B){let K=new co(A),ae={},J=null,oe="",Ke=Ne=>{if(!ae[Ne]){let pe=ya.findByName(B,Ne);if(!pe)return null;ae[Ne]=K.clipAction(pe)}return ae[Ne]};return{mixer:K,get:Ke,play(Ne,pe=1,Fe=!1){let He=Ke(Ne);return He?(He.timeScale=pe,oe===Ne||(He.reset(),He.setLoop(Fe?wc:Tc,1/0),He.clampWhenFinished=Fe,He.play(),J&&He.crossFadeFrom(J,.18,!1),J=He,oe=Ne),!0):!1}}}function Ct(A){let B=We[A.team].col,K=A.d.k+"|"+B+"|"+A.team;L.tmpl[K]||(L.tmpl[K]=Je(A.d,B));let ae=hr(L.tmpl[K]);ae.traverse(Ne=>{Ne.isMesh&&(Ne.castShadow=N==="high",Ne.frustumCulled=!1)});let J={obj:ae,kind:L.tmpl[K].userData.kind,t:Math.random()*9},oe=ae.getObjectByName("body"),Ke=ae.getObjectByName("mount");return oe&&(J.body=St(oe,L.tmpl[K].getObjectByName("body").userData.clips)),Ke&&(J.mount=St(Ke,L.tmpl[K].getObjectByName("mount").userData.clips)),J.beast=ae.getObjectByName("beast"),e.add(ae),D.set(A.id,J),J}let ut={worker:"1H_Melee_Attack_Chop",spear:"1H_Melee_Attack_Slice_Diagonal",axe:"2H_Melee_Attack_Chop",archer:"2H_Ranged_Shoot",priest:"Spellcast_Shoot"};function cn(A,B,K){let ae=ut[B.d.k]||ut[(B.d.k||"").replace(/^hero_.*/,"")]||(B.d.atk&&B.d.atk.proj?"2H_Ranged_Shoot":B.d.model==="Barbarian"?"2H_Melee_Attack_Chop":B.d.model==="Mage"?"Spellcast_Shoot":"1H_Melee_Attack_Slice_Diagonal");if(A.kind==="foot"){let J=A.body;if(B.mv)J.play(B.d.spd>2.6?"Running_A":"Walking_A",B.d.spd>2.6?B.d.spd/3.2:B.d.spd/2.1);else if(B.wk==="attack"){let oe=J.get(ae);J.play(ae,oe?oe.getClip().duration/Math.max(.6,B.d.atk.cd)*1.05:1)}else B.wk==="chop"||B.wk==="build"?J.play("1H_Melee_Attack_Chop",.85):B.wk==="pick"?J.play("Interact",1):B.wk==="heal"?J.play("Spellcast_Shoot",.7):B.cheer>Tt?J.play("Cheer",1):J.play("Idle",1);J.mixer.update(K)}else if(A.kind==="horse"){A.body.play((B.wk==="attack"&&B.d.atk.proj,"Sit_Chair_Idle")),A.body.mixer.update(K);let J=A.mount;B.mv?J.play(B.d.spd>2.8?"Gallop":"Walk",B.d.spd/3.4):B.wk==="attack"&&!B.d.atk.proj?J.play("Attack_Kick",1.2):J.play("Idle",1),J.mixer.update(K);let oe=B.mv?Math.abs(Math.sin(A.t*9))*.06:0;A.body.mixer.getRoot().position.y=L.seatY*(B.d.hero?1.1:1)+oe}else if(A.kind==="elephant"){A.body.play("Sit_Chair_Idle"),A.body.mixer.update(K);let J=B.mv?Math.sin(A.t*5):0;A.beast.position.y=Math.abs(J)*.05,A.beast.rotation.z=J*.03,A.beast.rotation.x=B.wk==="attack"?Math.max(0,Math.sin((Tt-(B.shot||0))*6))*-.12:0}else{let J=B.mv?Math.sin(A.t*8):0;A.beast.position.y=Math.abs(J)*.03;let oe=Tt-(B.shot||-9);A.beast.position.z=B.d.stat==="siege_ram"&&oe<.5?Math.sin(oe/.5*Math.PI)*.25:0,A.beast.rotation.x=B.d.stat==="siege_catapult"&&oe<.4?-Math.sin(oe/.4*Math.PI)*.12:0}A.t+=K}function Jt(A){let B=D.get(A.id);B&&(D.delete(A.id),B.kind==="foot"?B.body.play(Math.random()<.5?"Death_A":"Death_B",1,!0):B.kind==="horse"&&(B.mount.play("Death",1,!0),B.body.mixer.getRoot().visible=!1),x.push({v:B,t:0}))}async function En(A){let B=new Fc;B.setMeshoptDecoder(Lp);let K=["world","Barbarian","Knight","Rogue_Hooded","Mage","Rogue","anims","Horse","Horse_White","Elephant"],ae=0,J=await Promise.all(K.map(pe=>B.loadAsync(`assets/${pe}.glb`).then(Fe=>(A(++ae/K.length),Fe))));L.world=J[0];for(let pe of L.world.scenes)L.models[pe.name]=pe;K.slice(1,6).forEach((pe,Fe)=>{L.chars[pe]=J[Fe+1]}),L.anims=J[6].animations,L.beasts={Horse:J[7],Horse_White:J[8]};let oe=J[9].scene,Ke=new vn({color:9341316,roughness:.92,metalness:0});oe.traverse(pe=>{pe.isMesh&&(pe.geometry.deleteAttribute("normal"),pe.geometry=Ep(pe.geometry.deleteAttribute("uv")||pe.geometry,.02),pe.geometry.computeVertexNormals(),pe.material=Ke,pe.castShadow=!0)});let Ne=new dn;Ne.add(oe),L.models.__elephant=Ne;for(let pe in L.beasts){let Fe=L.beasts[pe].scene;Fe.updateMatrixWorld(!0);let He=new Ht().setFromObject(Fe,!0);L.beastS[pe]=1.45/(He.max.y-He.min.y),L.beastBox=He,console.log("beast",pe,He.min.toArray().map(xt=>xt.toFixed(2)),He.max.toArray().map(xt=>xt.toFixed(2)))}L.seatY=.6,L.seatZ=.14,L.eleBack=1.72,L.eleZ=-.05,Zt(),L.world.scenes.forEach(pe=>pe.traverse(Fe=>{Fe.isMesh&&(G(Fe.material),Fe.castShadow=Fe.receiveShadow=!0)}));for(let pe of Object.values(L.beasts))pe.scene.traverse(Fe=>{Fe.isMesh&&(Fe.castShadow=!0)})}function Mt(A,B,K=1){let ae=L.models[A];if(!L.fit[A]){let Fe=new Ht().setFromObject(ae);L.fit[A]=Fe}let J=L.fit[A],oe=Math.max(J.max.x-J.min.x,J.max.z-J.min.z),Ke=ae.clone(),Ne=B*K/oe;Ke.scale.setScalar(Ne),Ke.position.set(-(J.min.x+J.max.x)/2*Ne,-J.min.y*Ne,-(J.min.z+J.max.z)/2*Ne);let pe=new dn;return pe.add(Ke),pe}function si(A){n=new Lc({canvas:A,antialias:!0,powerPreference:"high-performance"}),n.toneMapping=po,n.toneMappingExposure=1.1,n.shadowMap.type=Ol,e=new Or,e.background=new Le(11129834),e.fog=new Ur(11129834,50,120),t=new un(40,1,.5,240),e.add(new ao(14479359,6969916,1.25)),i=new ss(16773334,2.7),i.castShadow=!0,i.shadow.camera.near=1,i.shadow.camera.far=90,i.shadow.bias=-5e-4,i.shadow.normalBias=.04,e.add(i,i.target),$t(N);let B=new Jr(.36,20);B.rotateX(-Math.PI/2),f=new zn(B,new Dn({color:16777215,transparent:!0,opacity:.45,depthWrite:!1}),400),f.count=0,f.frustumCulled=!1,f.renderOrder=1,e.add(f);let K=new $s(.44,.55,36);K.rotateX(-Math.PI/2),u=new zn(K,new Dn({color:16777215,transparent:!0,opacity:.95,depthWrite:!1}),400),u.count=0,u.frustumCulled=!1,u.renderOrder=2,e.add(u);let ae=$([[new ns(.018,.018,.7,4),7031339,[0,0,0],[Math.PI/2,0,0]],[new $r(.045,.14,4),13225686,[0,0,.4],[Math.PI/2,0,0]],[new ci(.08,.002,.12),15921906,[0,0,-.32]]]);y=new zn(ae,new Dn({vertexColors:!0}),300),y.count=0,y.frustumCulled=!1,e.add(y),S=new zn(new pa(.16,1),new Dn({color:14071551}),100),S.count=0,S.frustumCulled=!1,e.add(S),p=new zn(new Qr(.2,0),new vn({color:9077624,flatShading:!0}),60),p.count=0,p.frustumCulled=!1,e.add(p),m=new zn(new pa(.1,0),new vn({roughness:1,flatShading:!0}),800),m.count=0,m.frustumCulled=!1,e.add(m);let J=new $s(.3,.45,28);J.rotateX(-Math.PI/2),T=new zn(J,new Dn({color:16773544,transparent:!0,opacity:.9,depthWrite:!1}),20),T.count=0,T.frustumCulled=!1,e.add(T)}function $t(A){N=A,localStorage.setItem("ew.q",A);let B=window.devicePixelRatio||1;n.setPixelRatio(A==="high"?Math.min(B,2):A==="med"?Math.min(B,1.5):1),n.shadowMap.enabled=A!=="low",i.shadow.mapSize.set(A==="high"?2048:1024,A==="high"?2048:1024),i.shadow.map&&(i.shadow.map.dispose(),i.shadow.map=null);for(let K of D.values())K.obj.traverse(ae=>{ae.isMesh&&(ae.castShadow=A==="high")});e.traverse(K=>{K.material&&(K.material.needsUpdate=!0)}),re()}function qn(){let A=document.createElement("canvas");A.width=A.height=256;let B=A.getContext("2d");B.fillStyle="#808080",B.fillRect(0,0,256,256);for(let ae=0;ae<2600;ae++){let J=100+Math.random()*70|0;B.fillStyle=`rgba(${J},${J},${J},.35)`;let oe=Math.random()*256,Ke=Math.random()*256;B.fillRect(oe,Ke,1+Math.random()*2,2+Math.random()*5)}for(let ae=0;ae<60;ae++){let J=150+Math.random()*40|0;B.fillStyle=`rgba(${J},${J},${J},.12)`,B.beginPath(),B.arc(Math.random()*256,Math.random()*256,6+Math.random()*18,0,7),B.fill()}let K=new Xr(A);return K.wrapS=K.wrapT=Ui,K.repeat.set(le/3,le/3),K.colorSpace=Qt,K.anisotropy=4,K}function jn(){for(let $e of[...e.children])$e.userData.world&&e.remove($e);for(let $e of D.values())e.remove($e.obj);D.clear();for(let $e of x)e.remove($e.v.obj);x.length=0,M.length=0,b.length=0,Ai=new Na(yr,le,le,rr,Ln),Ai.magFilter=Ai.minFilter=tn,Ai.needsUpdate=!0,c?c.value=Ai:c={value:Ai},l.value=le,L.tmpl={};let A=new Bi(le,le,2*le,2*le);A.rotateX(-Math.PI/2),A.translate(le/2,0,le/2);let B=A.attributes.position,K=[],ae=A.attributes.uv,J=Kt.pal,oe=new Le,Ke=new Le(J[0]),Ne=new Le(J[1]),pe=new Le(J[2]),Fe=new Le(J[3]),He=new Le(10128748),xt=new Le(J[4]),bn=new Le(Kt.dry?13215594:11901546),Gt=new Le(16054010);for(let $e=0;$e<B.count;$e++){let Yt=B.getX($e),w=B.getZ($e),O=Ha(Yt,w);B.setY($e,O);let X=ys(Yt*.15+9,w*.15),W=qp(Yt*.9,w*.9);oe.copy(Ke).lerp(Ne,X).lerp(pe,Math.max(0,ys(Yt*.05+70,w*.05)-.55)*2.2);let q=99;for(let[Ue,me]of ht)q=Math.min(q,Math.abs(Math.hypot(Yt-Ue,w-me)-6.5));q<1.2&&oe.lerp(bn,(1.2-q)/1.2*.45),O<.45&&oe.lerp(Fe,ii(.45,.22,O)),O<.1&&oe.copy(Fe).lerp(He,ii(.1,-.4,O));let Me=Math.abs(Ha(Yt+.5,w)-Ha(Yt-.5,w))+Math.abs(Ha(Yt,w+.5)-Ha(Yt,w-.5));(Me>.9||O>2.6)&&oe.lerp(xt,Math.min(1,Math.max(ii(.9,1.5,Me),ii(2.6,3.2,O)))),Kt.snow&&O>3.6&&oe.lerp(Gt,ii(3.6,4.6,O)),oe.multiplyScalar(.95+W*.1),K.push(oe.r,oe.g,oe.b)}A.setAttribute("color",new vt(K,3)),A.computeVertexNormals();for(let $e=0;$e<ae.count;$e++)ae.setXY($e,B.getX($e)/le,B.getZ($e)/le);a=new Wt(A,Z({vertexColors:!0,flatShading:!1,roughness:.95,map:qn()})),a.receiveShadow=!0,a.userData.world=1,e.add(a);let rn=new Wt(new Bi(400,400).rotateX(-Math.PI/2),new vn({color:4156272,roughness:1}));rn.position.set(le/2,-4.2,le/2),rn.userData.world=1,e.add(rn);let Mn=Z({color:3837877,roughness:.1,metalness:.2,transparent:!0,opacity:.8,flatShading:!1});Mn.userData.water=1,s=new Wt(new Bi(400,400,120,120),Mn),s.rotation.x=-Math.PI/2,s.position.set(le/2,0,le/2),s.receiveShadow=!0,s.userData.world=1,e.add(s);let se={tree_single_A:[],tree_single_B:[],trees_A_small:[],palm_detailed_straight:[],palm_detailed_bend:[],bush:[],rock_single_A:[],rock_single_B:[],rock_single_C:[],rock_single_D:[]};for(let $e of Ss){let Yt=Ii($e.tx,$e.tz*3),w;if($e.k==="tree"){let O=Ii($e.tz*5+1,$e.tx*7);w=O<Kt.palm?O<Kt.palm/2?"palm_detailed_straight":"palm_detailed_bend":Yt<.45?"tree_single_A":Yt<.85?"tree_single_B":"trees_A_small"}else $e.k==="bush"?w="bush":w=["rock_single_A","rock_single_B","rock_single_C","rock_single_D"][Math.floor(Yt*4)];$e.vk=w,$e.vi=se[w].length,se[w].push($e)}let ke=L.world?L.models.tree_single_A.getObjectByProperty("isMesh",!0).material.clone():Z();ke.userData={sway:1},G(ke);let zt=$([[new pa(.36,1),4164154,[0,.3,0],[0,0,0],[1,.8,1]],[new pa(.25,1),5085764,[.22,.25,.1]],...[[.2,.48,.18],[-.18,.42,.22],[.05,.58,-.18],[-.22,.36,-.15],[.3,.3,-.08],[0,.5,.25],[-.1,.55,0]].map($e=>[new pa(.055,0),14100043,$e])]);for(let $e in se){let Yt=$e.startsWith("tree"),w=$e.startsWith("palm"),O=$e==="bush"?zt:Ae($e),X=$e==="bush"?Z({vertexColors:!0,flatShading:!1,roughness:.7}):Yt?ke:L.models[$e].getObjectByProperty("isMesh",!0).material;if(!se[$e].length)continue;let W=new Ht().setFromBufferAttribute(O.attributes.position),q=Math.max(W.max.x-W.min.x,W.max.z-W.min.z),Me=W.max.y-W.min.y,Ue=$e==="bush"?1:w?2.1/Me:Yt?($e==="trees_A_small"?1.2:1)/q:1/q,me=new zn(O,X,Math.max(1,se[$e].length));me.castShadow=!0,me.receiveShadow=!0,me.userData.world=1,se[$e].forEach((we,ze)=>{let tt=Ue*($e.startsWith("rock")?.85+we.sc*.35:.85+we.sc*.3);we.vs=tt,me.setMatrixAt(ze,F.compose(C.set(we.x+(Ii(we.tx,we.tz)-.5)*.25,Rt(we.x,we.z)-.03,we.z+(Ii(we.tz,we.tx)-.5)*.25),z.setFromEuler(R.set(0,we.rot,0)),I.setScalar(tt)))}),me.instanceMatrix.needsUpdate=!0,e.add(me),h[$e]=me}let hn=Ae("tree_single_A_cut"),ki=new Ht().setFromBufferAttribute(hn.attributes.position);d.m=new zn(hn,L.models.tree_single_A_cut.getObjectByProperty("isMesh",!0).material,400),d.m.count=0,d.n=0,d.s=1/Math.max(ki.max.x-ki.min.x,ki.max.z-ki.min.z),d.m.userData.world=1,d.m.receiveShadow=!0,e.add(d.m);let Ga=L.models.waterlily_A;for(let $e=0;$e<40;$e++){let Yt=Sn()*le,w=Sn()*le,O=Ha(Yt,w);if(O<-.05&&O>-.6){let X=Mt("waterlily_A",.8+Sn()*.5);X.position.set(Yt,.02,w),X.rotation.y=Sn()*6,X.userData.world=1,e.add(X)}}for(let $e of Et)Xe($e)}function Xn(A){let B=h[A.vk];B&&(B.setMatrixAt(A.vi,F.makeScale(0,0,0)),B.instanceMatrix.needsUpdate=!0,A.k==="tree"&&d.n<400&&(d.m.setMatrixAt(d.n++,F.compose(C.set(A.x,Rt(A.x,A.z)-.03,A.z),z.setFromEuler(R.set(0,A.rot,0)),I.setScalar(d.s*.9))),d.m.count=d.n,d.m.instanceMatrix.needsUpdate=!0))}let H={hall:"building_castle",house:"building_home_A",farm:"building_grain",store:"building_market",barracks:"building_barracks",range:"building_archeryrange",tower:"building_tower_A",temple:"building_church",stable:"building_tavern",gaja:"building_blacksmith",workshop:"building_lumbermill",wonder:"__wonder",wall:"wall_straight",ruin:"building_destroyed"},Fn={hall:1.05,house:1,farm:1.12,store:1,barracks:1.05,range:1.05,tower:1.15,temple:1.05,stable:1.05,gaja:1.05,workshop:1.05,wonder:1,wall:1.15,ruin:1},Nt={farm:1,wall:1,ruin:1};function Ft(A){let B=H[A.k];return Nt[A.k]?B:A.k==="wonder"?"__wonder_"+ps[We[A.team].col]:(A.k==="house"&&A.id%2?"building_home_B":B)+"_"+ps[A.team>=0?We[A.team].col:0]}function Pe(A){let B="__wonder_"+A;if(L.models[B])return;let K=new dn,ae=[[1,0],[.78,.55],[.58,1.05],[.4,1.5]];for(let[pe,Fe]of ae){let He=L.models["building_tower_base_"+A].clone(),xt=new Ht().setFromObject(He),bn=Math.max(xt.max.x-xt.min.x,xt.max.z-xt.min.z),Gt=4.6*pe/bn;He.scale.set(Gt,Gt*.55,Gt),He.position.y=Fe*2.2-xt.min.y*Gt*.55,K.add(He)}let J=L.models["building_tower_B_"+A].clone(),oe=new Ht().setFromObject(J),Ke=1.6/Math.max(oe.max.x-oe.min.x,oe.max.z-oe.min.z);J.scale.setScalar(Ke),J.position.y=4.4-oe.min.y*Ke,K.add(J);let Ne=new Wt(new eo(.22,12,8),G(new vn({color:16762432,metalness:.6,roughness:.3})));Ne.position.y=4.4+(oe.max.y-oe.min.y)*Ke+.15,K.add(Ne);for(let[pe,Fe]of[[-2.1,-2.1],[2.1,-2.1],[-2.1,2.1],[2.1,2.1]]){let He=L.models["building_tower_A_"+A].clone(),xt=new Ht().setFromObject(He),bn=1/Math.max(xt.max.x-xt.min.x,xt.max.z-xt.min.z);He.scale.setScalar(bn),He.position.set(pe,-xt.min.y*bn,Fe),K.add(He)}L.models[B]=K}function Zt(){for(let A of ps){let B=L.models["building_church_"+A];if(!B||B.userData.stripped)continue;B.userData.stripped=1,B.updateMatrixWorld(!0);let K=new Ht().setFromObject(B),ae=K.max.y-(K.max.y-K.min.y)*.13;B.traverse(Ne=>{if(!Ne.isMesh)return;let pe=Ne.geometry.index?Ne.geometry.toNonIndexed():Ne.geometry.clone(),Fe=pe.attributes.position,He=[],xt=new V;for(let Gt=0;Gt<Fe.count;Gt+=3){let rn=0;for(let Mn=0;Mn<3;Mn++)xt.fromBufferAttribute(Fe,Gt+Mn).applyMatrix4(Ne.matrixWorld),xt.y>ae&&rn++;rn<3&&He.push(Gt,Gt+1,Gt+2)}let bn=new Vt;for(let Gt in pe.attributes){let rn=pe.attributes[Gt],Mn=new Float32Array(He.length*rn.itemSize);He.forEach((se,ke)=>{for(let zt=0;zt<rn.itemSize;zt++)Mn[ke*rn.itemSize+zt]=rn.getComponent(se,zt)}),bn.setAttribute(Gt,new Ot(Mn,rn.itemSize))}Ne.geometry=bn});let J=L.models.flag_yellow.clone(),oe=new Ht().setFromObject(J),Ke=(K.max.y-K.min.y)*.22/(oe.max.y-oe.min.y);J.scale.setScalar(Ke),J.position.set((K.min.x+K.max.x)/2,ae-.02-oe.min.y*Ke,(K.min.z+K.max.z)/2),B.add(J)}}function Xe(A){if(!e||!L.world)return;A.grp&&P(A);let B=new dn;B.userData.world=1;let K=1e9,ae=-1e9;for(let J=A.tz;J<=A.tz+A.size;J++)for(let oe=A.tx;oe<=A.tx+A.size;oe++)K=Math.min(K,Rt(oe,J)),ae=Math.max(ae,Rt(oe,J));if(B.position.set(A.x,A.d.farm?(K+ae)/2-.02:K,A.z),!A.d.farm&&A.k!=="wall"){let J=Mt("building_dirt",A.size*1.25);J.position.y=(ae-K)*.5-.05,J.scale.y=.5,B.add(J),B.userData.pad=J}A.grp=B,A.stage=-1,e.add(B),Ze(A)}function Ze(A){if(!A.grp)return;let B=A.done?3:A.prog<.34?0:A.prog<.67?1:2;if(B!==A.stage){A.model&&A.grp.remove(A.model);let K=B===3?Ft(A):A.d.farm?"building_grain":["building_stage_A","building_stage_B","building_stage_C"][B];A.k==="wonder"&&B===3&&Pe(ps[We[A.team].col]),A.model=Mt(K,A.size,B===3?Fn[A.k]:.95),A.model.rotation.y=A.k==="wall"?A.rot||0:Y+(A.k==="house"?(A.id%3-1)*.5:0),A.d.farm&&!A.done&&(A.model.scale.y=.3),A.model.traverse(ae=>{ae.isMesh&&(ae.castShadow=ae.receiveShadow=!0),/fan|saw/.test(ae.name)&&(A.spin=ae)}),A.grp.add(A.model),A.stage=B,B===3&&A.team===0&&wa&&j(A.x,A.z,14,14207136)}A.d.farm&&A.done&&(A.model.scale.y=.25+.75*(A.amt/A.max))}function P(A){A.grp&&(e.remove(A.grp),A.grp=null,A.model=null)}function E(A){P(A);let B=Mt("building_destroyed",A.size,.95);B.position.set(A.x,Rt(A.x,A.z),A.z),B.rotation.y=Sn()*6,B.userData.world=1,e.add(B),M.push({o:B,t:0})}function j(A,B,K,ae,J=.3){for(let oe=0;oe<K&&b.length<800;oe++)b.push({x:A+(Math.random()-.5),y:Rt(A,B)+J+Math.random()*.6,z:B+(Math.random()-.5),vx:(Math.random()-.5)*2.2,vy:Math.random()*2.5+.5,vz:(Math.random()-.5)*2.2,life:.6+Math.random()*.6,c:new Le(ae).offsetHSL(0,0,(Math.random()-.5)*.15)})}function he(A,B,K=16773544){_.push({x:A,z:B,t:0,c:new Le(K)})}function re(){if(!n)return;let A=innerWidth,B=innerHeight;n.setSize(A,B,!1),t.aspect=A/B,t.fov=t.aspect<1.25?2*Math.atan(Math.tan(20*Math.PI/180)*1/t.aspect)*180/Math.PI:40,t.updateProjectionMatrix()}function ye(){return[-Math.sin(k.yaw),-Math.cos(k.yaw)]}function Re(){return[Math.cos(k.yaw),-Math.sin(k.yaw)]}function te(){let A=Math.max(.5,Rt(k.x,k.z));t.position.set(k.x+Math.sin(k.yaw)*Math.cos(k.pitch)*k.d,A+Math.sin(k.pitch)*k.d,k.z+Math.cos(k.yaw)*Math.cos(k.pitch)*k.d),t.lookAt(k.x,A,k.z),i.position.set(k.x-16,A+30,k.z+10),i.target.position.set(k.x,A,k.z),i.target.updateMatrixWorld();let B=Math.max(18,k.d*.9);i.shadow.camera.left=i.shadow.camera.bottom=-B,i.shadow.camera.right=i.shadow.camera.top=B,i.shadow.camera.updateProjectionMatrix()}let ne=new ho,_e=new nt;function U(A,B){_e.set(A/innerWidth*2-1,-B/innerHeight*2+1),ne.setFromCamera(_e,t);let K=ne.ray.origin,ae=ne.ray.direction,J=Rt(k.x,k.z),oe=null;for(let Ke=0;Ke<6;Ke++){let Ne=(J-K.y)/ae.y;if(Ne<0)return null;oe=[K.x+ae.x*Ne,K.z+ae.z*Ne],J=Math.max(Rt(oe[0],oe[1]),-.1)}return oe}function ie(A,B,K){return C.set(A,B,K).project(t),[(C.x+1)/2*innerWidth,(1-C.y)/2*innerHeight,C.z]}let Q=new Oi,ve=new it,be=new In;function Se(A,B,K){let ae=Math.min(.05,r.getDelta()),J=r.elapsedTime;o.value=J,k.x+=(k.tx-k.x)*Math.min(1,ae*12),k.z+=(k.tz-k.z)*Math.min(1,ae*12),k.d+=(k.td-k.d)*Math.min(1,ae*10),te(),t.updateMatrixWorld(),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Q.setFromProjectionMatrix(ve);let oe=0,Ke=new Le;for(let se of et){let ke=se.px+(se.x-se.px)*A,zt=se.pz+(se.z-se.pz)*A;se.rx=ke,se.rz=zt;let hn=D.get(se.id);if(!(Di(se)&&Q.intersectsSphere(be.set(C.set(ke,Rt(ke,zt)+.6,zt),1.2)))){hn&&(hn.obj.visible=!1);continue}if(!hn){if(!L.world)continue;hn=Ct(se)}hn.obj.visible=!0;let Ga=se.face-se.ry;Ga=Math.atan2(Math.sin(Ga),Math.cos(Ga)),se.ry+=Ga*Math.min(1,ae*10),hn.obj.position.set(ke,Rt(ke,zt),zt),hn.obj.rotation.y=se.ry,cn(hn,se,ae*(Te&&!Te.paused?Te.speed||1:0)),oe<400&&(f.setMatrixAt(oe,F.compose(C.set(ke,Rt(ke,zt)+.04,zt),z.identity(),I.setScalar(se.d.r*2.6))),f.setColorAt(oe,Ke.set(se.d.hero?16766810:Ao[We[se.team].col])),oe++)}f.count=oe,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0);for(let[se,ke]of D)gi.has(se)||(D.delete(se),e.remove(ke.obj));for(let se=x.length-1;se>=0;se--){let ke=x[se];ke.t+=ae,ke.v.body&&ke.v.body.mixer.update(ae),ke.v.mount&&ke.v.mount.mixer.update(ae),ke.v.beast&&ke.v.kind!=="horse"&&(ke.v.obj.rotation.z=Math.min(1.5,ke.t*2)),ke.t>2.4&&(ke.v.obj.position.y-=ae*.5),ke.t>4&&(e.remove(ke.v.obj),x.splice(se,1))}for(let se=M.length-1;se>=0;se--){let ke=M[se];ke.t+=ae,ke.t>30&&(ke.o.position.y-=ae*.3,ke.t>34&&(e.remove(ke.o),M.splice(se,1)))}for(let se of Et)se.grp&&(se.grp.visible=Di(se),Ze(se),se.spin&&se.done&&(se.spin.rotation.z+=ae*1.2));let Ne=0,pe=new Le,Fe=(se,ke,zt)=>{if(Ne>=400)return;let hn=se.unit?se.rx??se.x:se.x,ki=se.unit?se.rz??se.z:se.z;u.setMatrixAt(Ne,F.compose(C.set(hn,Rt(hn,ki)+.07,ki),z.identity(),I.set(zt,1,zt))),u.setColorAt(Ne,pe.set(ke)),Ne++};for(let se of B)se.alive&&Fe(se,se.team===0?9306040:se.team>=0&&ai(se.team,0)?10474495:se.team>0?16739163:16769162,se.unit?se.d.r*2.4:se.size*1.05);for(let se of ea)se.alive&&sn[rt(Math.floor(se.x),Math.floor(se.z))]&&Fe(se,se.mark?16766810:16773544,1.2+Math.sin(J*3)*.25);for(let se of et)se.d.hero&&Di(se)&&!B.includes(se)&&Fe(se,16766810,se.d.r*2.2);K&&K.alive&&!B.includes(K)&&Fe(K,16777215,K.unit?K.d.r*2.4:(K.size||1)*1.05),u.count=Ne,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),g||(g=Mt("flag_blue",.6,1),g.userData.col=0,e.add(g));let He=B.length===1&&B[0].bld&&B[0].team===0&&B[0].rally?B[0]:null;g&&g.userData.col!==We[0].col&&(e.remove(g),g=Mt("flag_"+ps[We[0].col],.6,1),g.userData.col=We[0].col,e.add(g)),g&&(g.visible=!!He,He&&g.position.set(He.rally.x,Rt(He.rally.x,He.rally.z),He.rally.z));let xt=0,bn=0,Gt=0;for(let se of xr){if(!ai(se.src.team,0)&&!Di({x:se.x,z:se.z,team:9,unit:1}))continue;if(se.stone){p.setMatrixAt(Gt++,F.compose(C.set(se.x,se.y,se.z),z.setFromEuler(R.set(J*5,J*3,0)),I.setScalar(1)));continue}if(se.orb){S.setMatrixAt(bn++,F.compose(C.set(se.x,se.y,se.z),z.identity(),I.setScalar(1+Math.sin(J*20)*.15))),Math.random()<.5&&b.push({x:se.x,y:se.y,z:se.z,vx:0,vy:.3,vz:0,life:.3,c:new Le(12160255)});continue}let ke=se.x-(se.px??se.sx),zt=se.y-(se.py??se.sy),hn=se.z-(se.pz??se.sz);F.lookAt(C.set(0,0,0),I.set(-ke,-zt,-hn),Bt.DEFAULT_UP),F.setPosition(se.x,se.y,se.z),y.setMatrixAt(xt++,F)}y.count=xt,y.instanceMatrix.needsUpdate=!0,p.count=Gt,p.instanceMatrix.needsUpdate=!0,S.count=bn,S.instanceMatrix.needsUpdate=!0;let rn=0;for(let se=b.length-1;se>=0;se--){let ke=b[se];if(ke.life-=ae,ke.life<=0){b.splice(se,1);continue}ke.vy-=6*ae,ke.x+=ke.vx*ae,ke.y+=ke.vy*ae,ke.z+=ke.vz*ae;let zt=Rt(ke.x,ke.z);ke.y<zt&&(ke.y=zt,ke.vy*=-.3,ke.vx*=.6,ke.vz*=.6),m.setMatrixAt(rn,F.compose(C.set(ke.x,ke.y,ke.z),z.identity(),I.setScalar(Math.min(1,ke.life*1.6)))),m.setColorAt(rn,ke.c),rn++}m.count=rn,m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0);let Mn=0;for(let se=_.length-1;se>=0;se--){let ke=_[se];if(ke.t+=ae,ke.t>.6){_.splice(se,1);continue}T.setMatrixAt(Mn,F.compose(C.set(ke.x,Rt(ke.x,ke.z)+.08,ke.z),z.identity(),I.setScalar(1+ke.t*2.5))),T.setColorAt(Mn,ke.c),Mn++}T.count=Mn,T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),n.render(e,t)}function Ge(A,B,K,ae){if(!A){v&&(v.visible=!1);return}if(!v||v.userData.k!==A){v&&e.remove(v);let oe=new vn({color:9306040,transparent:!0,opacity:.5,depthWrite:!1});A==="wonder"&&Pe("blue");let Ke=A==="farm"?"building_grain":A==="wonder"?"__wonder_blue":H[A]+"_blue";v=Mt(Ke,Nn[A].size,Fn[A]),v.children[0].rotation.y=Y,v.traverse(Fe=>{Fe.isMesh&&(Fe.material=oe)});let Ne=Nn[A].size,pe=new Wt(new Bi(Ne,Ne).rotateX(-Math.PI/2),oe);pe.position.y=.05,v.add(pe),v.userData.k=A,v.userData.mat=oe,e.add(v)}let J=Nn[A].size;v.visible=!0,v.position.set(B+J/2,Rt(B+J/2,K+J/2)+.02,K+J/2),v.userData.mat.color.set(ae?9306040:16734794)}function lt(A){let B=D.get(A.id);B&&(e.remove(B.obj),D.delete(A.id))}let fe=new ci(1.25,.14,.5),qe=new vn({color:9071173,roughness:.9});function ot(A,B){let K=new Wt(fe,qe);K.position.set(A,Math.max(Rt(A,B),0)+.06,B),K.rotation.y=Math.PI/4+(Math.random()-.5)*.3,K.receiveShadow=!0,e.add(K)}return{refresh:lt,plank:ot,init:si,load:En,buildWorld:jn,frame:Se,resize:re,cam:k,groundAt:U,toScreen:ie,addBld:Xe,removeBld:P,updBld:Ze,bldDied:E,unitDied:Jt,nodeGone:Xn,puff:j,ping:he,setGhost:Ge,setQuality:$t,get quality(){return N},camForward:ye,camRight:Re,get camera(){return t},get renderer(){return n},get ready(){return!!L.world}}})(),je=(()=>{let n=null,e=localStorage.getItem("ew.snd")!=="0",t={};function i(){if(!n)try{n=new(window.AudioContext||window.webkitAudioContext)}catch{}n&&n.state==="suspended"&&n.resume()}function a(h){let d=n.createBuffer(1,n.sampleRate*h,n.sampleRate),u=d.getChannelData(0);for(let y=0;y<u.length;y++)u[y]=Math.random()*2-1;let f=n.createBufferSource();return f.buffer=d,f}function s(h,d,u,f,y){let S=n.createGain();return S.gain.setValueAtTime(0,d),S.gain.linearRampToValueAtTime(y,d+u),S.gain.exponentialRampToValueAtTime(1e-4,d+u+f),h.connect(S),S.connect(n.destination),S}function r(h,d,u,f,y,S,p){let m=n.createOscillator();m.type=h,m.frequency.setValueAtTime(d,f),u&&m.frequency.exponentialRampToValueAtTime(u,f+y+S),s(m,f,y,S,p),m.start(f),m.stop(f+y+S+.05)}function o(h,d,u,f,y,S){let p=a(d+.05),m=n.createBiquadFilter();m.type=u,m.frequency.value=f,m.Q.value=y,p.connect(m),s(m,h,.005,d,S),p.start(h)}function l(h,d=1){if(!e||(i(),!n))return;let u=n.currentTime;if(t[h]&&u-t[h]<.07)return;t[h]=u;let f=d;switch(h){case"click":r("sine",660,990,u,.005,.08,.12*f);break;case"cmd":r("triangle",420,560,u,.005,.1,.14*f);break;case"chop":o(u,.09,"bandpass",900,2,.4*f),r("square",180,90,u,.002,.06,.05*f);break;case"pick":o(u,.05,"highpass",3e3,1,.3*f),r("triangle",1500,1200,u,.002,.08,.05*f);break;case"rustle":o(u,.15,"highpass",2500,.5,.12*f);break;case"hammer":r("square",240,120,u,.002,.05,.07*f),o(u,.04,"bandpass",1800,3,.2*f);break;case"clash":o(u,.12,"bandpass",3200,6,.35*f),r("triangle",1900,1400,u,.002,.15,.06*f);break;case"arrow":o(u,.18,"bandpass",1400,1,.12*f);break;case"crash":o(u,.7,"lowpass",500,1,.6*f);break;case"train":r("sine",520,0,u,.01,.12,.12),r("sine",780,0,u+.1,.01,.18,.12);break;case"done":[523,659,784].forEach((y,S)=>r("sine",y,0,u+S*.09,.01,.35,.12));break;case"alert":r("sawtooth",220,0,u,.05,.5,.1),r("sawtooth",165,0,u+.35,.05,.6,.1);break;case"win":[523,659,784,1046].forEach((y,S)=>r("triangle",y,0,u+S*.15,.02,.6,.14));break;case"lose":[392,330,262,196].forEach((y,S)=>r("triangle",y,0,u+S*.22,.02,.7,.12));break;case"err":r("square",160,120,u,.005,.12,.06);break;case"thump":r("sine",120,50,u,.005,.25,.3*f),o(u,.2,"lowpass",300,1,.3*f);break;case"trumpet":r("sawtooth",330,520,u,.05,.45,.07*f),r("sawtooth",495,700,u+.02,.05,.4,.04*f);break;case"horn":r("sawtooth",220,0,u,.08,.9,.09),r("sawtooth",330,0,u+.05,.08,.9,.06);break;case"page":o(u,.25,"highpass",2e3,.7,.12);break}}function c(h,d,u=1){if(!ge.cam)return;let f=Math.hypot(d.x-ge.cam.x,d.z-ge.cam.z);f>ge.cam.d*.9||d.team>0&&!Di(d)||l(h,u*Math.max(.15,1-f/(ge.cam.d*.9)))}return{play:l,at:c,ensure:i,get on(){return e},set on(h){e=h,localStorage.setItem("ew.snd",h?"1":"0")}}})(),It={list:[],drop(n){let e=this.list.indexOf(n);e>=0&&(this.list.splice(e,1),yt.panel())},set(n){this.list=n,yt.panel()}},at={place:null,hover:null,boxMode:!1,amove:!1},yt=(()=>{let n=ce("#toasts");function e(h,d){let u=document.createElement("div");for(u.className="toast",u.textContent=h,d&&(u.onclick=()=>{ge.cam.tx=d.x,ge.cam.tz=d.z},u.classList.add("tap")),n.prepend(u),setTimeout(()=>u.classList.add("out"),3800),setTimeout(()=>u.remove(),4400);n.children.length>4;)n.lastChild.remove()}let t=h=>Object.entries(h).map(([d,u])=>`<span class="c ${"r"+d}">${fs[d].icon}${u}</span>`).join("");function i(h,d,u,f,y,S,p=""){let m=document.createElement("button");return m.className="act"+(f?"":" no")+p,m.innerHTML=`<i>${h}</i><b>${d}</b>${u?`<small>${t(u)}</small>`:""}`,m.title=S||d,m.onclick=v=>{v.stopPropagation(),je.ensure(),y()},m}let a=document.getElementById("bDesel"),s="";function r(){let h=ce("#info"),d=ce("#acts"),u=document.createElement("div"),f=document.createElement("div");o(u,f),ce("#panel").classList.toggle("empty",!It.list.some(S=>S.alive)&&!at.place);let y=It.list.map(S=>S.id).join(",")+(at.place?"P":"")+(u.innerHTML+"|"+f.innerHTML).replace(/width:[\d.]+%/g,"").replace(/\d+/g,"#");if(y===s){let S=h.querySelectorAll("[data-d]"),p=u.querySelectorAll("[data-d]");if(S.length===p.length){S.forEach((m,v)=>{m.textContent!==p[v].textContent&&(m.textContent=p[v].textContent),p[v].style.width&&(m.style.width=p[v].style.width)});return}}s=y,h.replaceChildren(...u.childNodes),h.append(a),d.replaceChildren(...f.childNodes)}function o(h,d){let u=It.list.filter(S=>S.alive);if(at.place){h.innerHTML=`<div class="nm">${an[0][at.place.k].icon} Place ${an[0][at.place.k].name}</div><div class="sub">${Qi?"Tap the map to move it, then tap Place.":"Click to place. Shift-click to place more. Right-click to cancel."}</div>`,d.append(i("\u2705","Place",null,at.place.ok,()=>Li.confirmPlace()),i("\u2716\uFE0F","Cancel",null,!0,()=>Li.cancelPlace()));return}if(!u.length){h.innerHTML=`<div class="sub hint">${Qi?"Tap a unit to select it. Drag to look around, pinch to zoom. \u25A2 lets you drag a box.":"Click or drag a box to select. Right-click to move, gather, build or attack."}</div>`;return}let f=u[0];if(u.length===1){let S=f.hp!=null?`<div class="hp"><div data-d style="width:${Math.max(0,100*f.hp/f.d.hp)}%"></div></div><div class="sub" data-d>${Math.ceil(f.hp)} / ${f.d.hp} health</div>`:"",p="";(f.node||f.d&&f.d.farm&&f.done)&&(p=`<div class="sub" data-d>${fs[f.res].icon} ${Math.ceil(f.amt)} ${fs[f.res].name} left</div>`),f.unit&&f.d.hero&&(p+=`<div class="sub">\u2B50 Hero${f.d.heal?" \xB7 heals":""}${f.d.aura?" \xB7 inspires nearby soldiers":""}</div>`),f.unit&&f.k==="worker"&&f.team===0&&(p+=`<div class="sub" data-d>${f.carry.a>=1?`Carrying ${fs[f.carry.r].icon} ${Math.floor(f.carry.a)}`:f.order?{gather:"Gathering",return:"Carrying goods home",build:"Building",move:"Walking",attack:"Fighting"}[f.order.type]||"Busy":"Idle"}</div>`),f.bld&&!f.done&&(p+=`<div class="sub" data-d>Building\u2026 ${Math.floor(f.prog*100)}%</div>`),f.unit&&f.d.atk&&(p+=`<div class="sub">\u2694 ${Jc(f,{k:"",d:{}}).toFixed(0)} \xB7 ${f.d.atk.rng>1?"range "+f.d.atk.rng.toFixed(1).replace(".0",""):"melee"}${f.d.arm?" \xB7 \u{1F6E1} "+f.d.arm:""}</div>`),f.d&&f.d.uu&&(p+=`<div class="sub" style="color:var(--gold)">\u2605 ${_r(f.team).name} special unit</div>`);let m=f.node?{tree:"Tree",bush:"Berry bush",rock:"Stone"}[f.k]:f.d.name,v=f.node?fs[f.res].icon:f.d.icon;if(h.innerHTML=`<div class="nm">${v} ${m} ${f.team>=0?`<span class="fac f${f.team===0?0:ai(f.team,0)?2:1}">${f.team===0?"You":(ai(f.team,0)?"Ally \xB7 ":"")+We[f.team].name}</span>`:""}</div>${S}${p}`,f.bld&&f.queue.length){let T=document.createElement("div");T.className="queue",f.queue.forEach((g,b)=>{let _=document.createElement("button");_.className="qi",_.innerHTML=`${an[f.team][g].icon}${b===0?`<span data-d style="width:${100*f.qt/an[f.team][g].time}%"></span>`:""}`,_.title="Cancel",_.onclick=x=>{x.stopPropagation(),f.team===0&&(f.queue.splice(b,1),b===0&&(f.qt=0),Zi(0,an[0][g].cost,-1),r())},T.append(_)}),h.append(T),f.popBlock&&h.insertAdjacentHTML("beforeend",'<div class="sub warn">Need more houses</div>')}}else{let S={};for(let m of u)S[m.k]=(S[m.k]||0)+1;h.innerHTML=`<div class="nm"><span data-d>${u.length}</span> selected</div>`;let p=document.createElement("div");p.className="groups";for(let m in S){let v=document.createElement("button");v.className="grp";let T=u.find(g=>g.k===m).d;v.innerHTML=`${T.icon} <span data-d>${S[m]}</span>`,v.title="Select only "+T.name,v.onclick=g=>{g.stopPropagation(),It.set(u.filter(b=>b.k===m))},p.append(v)}h.append(p)}if(f.team!==0)return;let y=u.filter(S=>S.team===0);if(y.some(S=>S.k==="worker"))for(let S of kp){if(!xs(S))continue;let p=an[0][S],m=!Kc(0,S),v=Bc[Nn[S].era||1];d.append(i(p.icon,p.name,p.cost,!m&&mi(0,p.cost),()=>{if(m){e(`Needs the ${v} (advance at the Capital)`),je.play("err");return}if(!mi(0,p.cost)){e("Not enough resources"),je.play("err");return}Li.startPlace(S)},m?"Needs the "+v:p.tip,m?" lock":""))}if(y.some(S=>S.unit)&&(d.append(i("\u270B","Stop",null,!0,()=>{for(let S of y)S.unit&&(S.order=null,S.path=null)})),y.some(S=>S.d.mil)&&d.append(i("\u{1F525}","Charge",null,!0,()=>{at.amove=!0,e(Qi?"Tap where to charge: soldiers fight anything on the way":"Click where to charge")},"Attack-move"))),u.length===1&&f.bld&&f.done&&f.d.trains){for(let S of f.d.trains){if(!xs(S))continue;let p=an[0][S];if(p.research&&(We[0].era>=p.research||f.queue.some(T=>an[0][T].research)))continue;let m=!Kc(0,S),v=Bc[Nn[S].era||1];d.append(i(p.icon,p.name,p.cost,!m&&mi(0,p.cost)&&f.queue.length<6,()=>{if(m){e(`Needs the ${v}`),je.play("err");return}if(!(f.queue.length>=6)){if(!mi(0,p.cost)){e("Not enough resources"),je.play("err");return}Zi(0,p.cost),f.queue.push(S),je.play("click"),r()}},m?"Needs the "+v:p.tip,m?" lock":""))}d.append(i("\u{1F6A9}","Rally",null,!0,()=>{at.rally=f,e("Tap where new units should go")},"Set where new units gather"))}}function l(){let h=We[0];for(let p of"gts")ce("#r"+p).textContent=Math.floor(h[p]);let d=Lo(0),u=Xc(0);ce("#pop").textContent=`${d}/${u}`,ce("#pop").parentElement.classList.toggle("full",d>=u),ce("#era").textContent=Bc[h.era];let f=Math.floor(Tt/60),y=Math.floor(Tt%60);ce("#clock").textContent=`${f}:${String(y).padStart(2,"0")}`;let S=et.filter(p=>p.team===0&&p.k==="worker"&&!p.order).length;ce("#idleN").textContent=S,ce("#bIdle").classList.toggle("dim",!S)}function c(h){let d=Te.mission;ce("#endT").textContent=h?"Victory":"Defeat",ce("#endS").textContent=d?h?d.winText||"History remembers this day.":Te.loseText||"The day is lost. Try again, perhaps another way.":Te.why==="wonder"?h?"Your Great Temple stood for five years of seasons. The age is yours.":"A rival Great Temple stood unbroken. Their age has come.":h?"Every rival has fallen. The land is yours.":"Your capital has fallen. Regroup and try again.";let u=Math.floor(Tt/60),f=JSON.parse(localStorage.getItem("ew.record")||'{"w":0,"l":0}');ce("#endStats").innerHTML=`<div><b>${u}m</b>game time</div><div><b>${gn.trained}</b>trained</div><div><b>${gn.killed}</b>defeated</div><div><b>${Math.floor(gn.gathered)}</b>gathered</div><div><b>${d?Tn.learned()+" \u{1F4DC}":f.w+"\u2013"+f.l}</b>${d?"history":"record"}</div>`;let y=d&&h?Tn.nextOf(d):null;ce("#again").textContent=y?"Next mission \u25B6":d?h?"Back to campaign":"Try again":"Play again",ce("#again").onclick=()=>{ce("#end").classList.remove("show"),y?pi.brief(y):d&&h?pi.camp(d.camp):d?pi.startMission(d.id):Fo(Te.setup)},ce("#end").classList.add("show"),ce("#end").classList.toggle("won",h)}return{toast:e,panel:r,top:l,end:c}})(),Li=(()=>{let n=ce("#gl"),e=ce("#ov"),t=e.getContext("2d"),i=new Map,a=null,s={t:0,e:null},r=null,o={};function l(I,R){let k=null,N=Qi?34:24;for(let Ae of et){if(!Di(Ae))continue;let[$,xe,de]=ge.toScreen(Ae.rx??Ae.x,Rt(Ae.x,Ae.z)+.5,Ae.rz??Ae.z);if(de>1)continue;let Ie=Math.hypot($-I,xe-R);Ie<N&&(N=Ie,k=Ae)}if(k)return k;for(let Ae of ea){if(!Ae.alive||!sn[rt(Math.floor(Ae.x),Math.floor(Ae.z))])continue;let[$,xe,de]=ge.toScreen(Ae.x,Rt(Ae.x,Ae.z)+.8,Ae.z);if(de<1&&Math.hypot($-I,xe-R)<N+6)return Ae}let L=ge.groundAt(I,R);if(!L)return null;let Y=Math.floor(L[0]),G=Math.floor(L[1]);if(Vn(Y,G)&&na[rt(Y,G)]){let Ae=gi.get(na[rt(Y,G)]);if(Ae&&Di(Ae))return Ae}let Z=null,ee=1.3,ue=Qi?30:22;for(let Ae=-4;Ae<=4;Ae++)for(let $=-4;$<=4;$++){if(!Vn(Y+$,G+Ae))continue;let xe=Pi[rt(Y+$,G+Ae)];if(!xe)continue;let de=gi.get(xe);if(!de||sn[rt(de.tx,de.tz)]===0)continue;let[Ie,Ce]=ge.toScreen(de.x,Rt(de.x,de.z)+(de.k==="tree"?1:.35),de.z),Ye=Math.hypot(Ie-I,Ce-R);Ye<ue&&(ue=Ye,Z=de)}if(Z)return Z;for(let Ae=-1;Ae<=1;Ae++)for(let $=-1;$<=1;$++){if(!Vn(Y+$,G+Ae))continue;let xe=Pi[rt(Y+$,G+Ae)];if(!xe)continue;let de=gi.get(xe);if(!de||sn[rt(de.tx,de.tz)]===0)continue;let Ie=Math.hypot(de.x-L[0],de.z-L[1]);Ie<ee&&(ee=Ie,Z=de)}return Z}function c(I,R,k){let N=l(I,R);if(!N){It.set([]);return}if(N.lore){It.list.some(L=>L.alive&&L.team===0&&L.unit)?d(I,R):yt.toast(N.mark?"\u{1F6A9} "+(N.label||"Objective"):"\u{1F4DC} Send any unit here to read this history card");return}if(k&&N.team===0&&N.unit){It.set(et.filter(L=>L.team===0&&L.k===N.k&&h(L))),je.play("click");return}It.set([N]),je.play("click")}let h=I=>{let[R,k,N]=ge.toScreen(I.x,Rt(I.x,I.z),I.z);return N<1&&R>0&&k>0&&R<innerWidth&&k<innerHeight};function d(I,R){let k=It.list.filter(ee=>ee.alive&&ee.team===0);if(!k.length)return!1;let N=ge.groundAt(I,R);if(!N)return!1;let L=l(I,R);if(at.rally||k.length===1&&k[0].bld){let ee=at.rally||k[0];return ee.d.trains?(ee.rally={x:N[0],z:N[1],e:L&&(L.node||L.bld)?L:null},at.rally=null,ge.ping(N[0],N[1],10474495),je.play("cmd"),yt.toast("\u{1F6A9} Rally point set"),!0):!1}let Y=k.filter(ee=>ee.unit);if(!Y.length)return!1;let G=at.amove;at.amove=!1;let Z=0;for(let ee of Y)G&&ee.d.atk&&!L?Yc(ee,null,N[0],N[1],Z++,2):Yc(ee,L,N[0],N[1],Z++),L&&L.alive&&ee.order&&ee.order.type==="attack"&&(ee.order.forced=1);return ge.ping(L?L.x:N[0],L?L.z:N[1],L&&Zn(L.team,0)?16739163:G?16754253:16773544),je.play("cmd"),!0}function u(I){at.place={k:I,tx:0,tz:0,ok:!1};let R=ge.cam;f(R.x,R.z),yt.panel()}function f(I,R){let k=at.place;if(!k)return;let N=Nn[k.k].size;k.tx=Math.round(I-N/2),k.tz=Math.round(R-N/2),k.ok=Io(k.k,k.tx,k.tz,0),ge.setGhost(k.k,k.tx,k.tz,k.ok);let L=document.querySelector("#acts .act");L&&L.classList.toggle("no",!k.ok)}function y(I){let R=at.place;if(!R)return;let k=an[0][R.k];if(!R.ok){yt.toast("Can't build there"),je.play("err");return}if(!mi(0,k.cost)){yt.toast("Not enough resources"),je.play("err");return}Zi(0,k.cost);let N=vr(R.k,0,R.tx,R.tz,!1);je.play("cmd");let L=It.list.filter(Y=>Y.alive&&Y.team===0&&Y.k==="worker");for(let Y of L)Y.order={type:"build",tgt:N,prev:Y.order&&Y.order.type==="gather"?Y.order.tgt:Y.order&&Y.order.back},Y.path=null;if(I&&mi(0,k.cost)){f(R.tx+k.size/2,R.tz+k.size/2);return}S()}function S(){at.place=null,ge.setGhost(null),yt.panel()}function p(I){if(je.ensure(),n.setPointerCapture(I.pointerId),i.set(I.pointerId,{x:I.clientX,y:I.clientY,sx:I.clientX,sy:I.clientY,t:performance.now(),b:I.button}),i.size===2){let[R,k]=[...i.values()];a={type:"pinch",d:Math.hypot(R.x-k.x,R.y-k.y),cd:ge.cam.td,mx:(R.x+k.x)/2,my:(R.y+k.y)/2},r=null;return}I.pointerType==="mouse"?I.button===1?a={type:"pan"}:I.button===0?a=at.place?{type:"none"}:{type:"box"}:a={type:"none"}:a={type:at.boxMode?"box":"pan"}}function m(I){let R=i.get(I.pointerId);if(!R){if(I.pointerType==="mouse"&&(b.x=I.clientX,b.y=I.clientY,at.place)){let Y=ge.groundAt(I.clientX,I.clientY);Y&&f(Y[0],Y[1])}return}let k=I.clientX-R.x,N=I.clientY-R.y;if(R.x=I.clientX,R.y=I.clientY,b.x=I.clientX,b.y=I.clientY,!a)return;if(a.type==="pinch"&&i.size===2){let[Y,G]=[...i.values()],Z=Math.hypot(Y.x-G.x,Y.y-G.y);ge.cam.td=Math.max(9,Math.min(48,a.cd*a.d/Math.max(20,Z)));let ee=(Y.x+G.x)/2,ue=(Y.y+G.y)/2;v(ee-a.mx,ue-a.my),a.mx=ee,a.my=ue;return}if(Math.hypot(I.clientX-R.sx,I.clientY-R.sy)>(I.pointerType==="mouse"?5:10)){if(R.moved=!0,a.type==="pan")v(k,N);else if(a.type==="box")r={x0:R.sx,y0:R.sy,x1:I.clientX,y1:I.clientY};else if(at.place&&I.pointerType==="mouse"){let Y=ge.groundAt(I.clientX,I.clientY);Y&&f(Y[0],Y[1])}}}function v(I,R){let k=ge.cam,N=2*k.d*Math.tan(ge.camera.fov/2*Math.PI/180)/innerHeight,[L,Y]=ge.camRight(),[G,Z]=ge.camForward();k.tx-=L*I*N,k.tz-=Y*I*N,k.tx+=G*R*N/Math.sin(k.pitch),k.tz+=Z*R*N/Math.sin(k.pitch),T(),k.x=k.tx,k.z=k.tz}function T(){let I=ge.cam;I.tx=Math.max(4,Math.min(le-4,I.tx)),I.tz=Math.max(4,Math.min(le-4,I.tz))}function g(I){let R=i.get(I.pointerId);if(i.delete(I.pointerId),!R)return;let k=a;if(i.size===0&&(a=null),k&&k.type==="pinch"){i.size===0?a=null:a={type:"none"};return}let N=I.clientX,L=I.clientY;if(r&&k&&k.type==="box"){let ue=Math.min(r.x0,r.x1),Ae=Math.max(r.x0,r.x1),$=Math.min(r.y0,r.y1),xe=Math.max(r.y0,r.y1);r=null;let de=et.filter(Ie=>Ie.team===0).filter(Ie=>{let[Ce,Ye,kt]=ge.toScreen(Ie.rx??Ie.x,Rt(Ie.x,Ie.z)+.4,Ie.rz??Ie.z);return kt<1&&Ce>=ue&&Ce<=Ae&&Ye>=$&&Ye<=xe});de.some(Ie=>Ie.d.mil)&&!I.shiftKey&&(de=de.filter(Ie=>Ie.d.mil)),It.set(I.shiftKey?[...new Set([...It.list,...de])]:de),de.length&&je.play("click"),Qi&&(at.boxMode=!1,ce("#bBox").classList.remove("on"));return}if(r=null,R.moved)return;if(I.pointerType==="mouse"){if(R.b===2){if(at.place){S();return}if(at.amove||at.rally){at.amove=!1,at.rally=null;return}d(N,L);return}if(R.b!==0)return;if(at.place){y(I.shiftKey);return}if(at.amove||at.rally){d(N,L);return}let ue=performance.now(),Ae=ue-s.t<320;s.t=ue,c(N,L,Ae);return}if(at.place){let ue=ge.groundAt(N,L);ue&&f(ue[0],ue[1]);return}if(at.amove||at.rally){d(N,L);return}let Y=performance.now(),G=l(N,L),Z=Y-s.t<350&&G&&s.e===G;s={t:Y,e:G};let ee=It.list.filter(ue=>ue.alive&&ue.team===0);if(G&&G.team===0&&(G.unit||!ee.some(ue=>ue.k==="worker")||G.done)){if(ee.some(ue=>ue.k==="worker")&&G.bld&&(!G.done||G.d.farm||G.d.drop&&ee.some(ue=>ue.carry&&ue.carry.a>0))){d(N,L);return}c(N,L,Z);return}if(G&&G.team===0&&G.bld&&!G.done&&ee.some(ue=>ue.k==="worker")){d(N,L);return}if((ee.some(ue=>ue.unit)||ee.length===1&&ee[0].bld&&ee[0].d.trains&&!G)&&!(ee.length===1&&ee[0].bld&&G)){d(N,L);return}c(N,L,Z)}let b={x:-1,y:-1};n.addEventListener("pointerdown",p),addEventListener("pointermove",m),addEventListener("pointerup",g),addEventListener("pointercancel",I=>{i.delete(I.pointerId),a=null,r=null}),n.addEventListener("contextmenu",I=>I.preventDefault()),n.addEventListener("wheel",I=>{I.preventDefault(),ge.cam.td=Math.max(9,Math.min(48,ge.cam.td*(1+Math.sign(I.deltaY)*.12)))},{passive:!1}),addEventListener("keydown",I=>{o[I.key.toLowerCase()]=1,I.key==="Escape"&&(at.place?S():at.amove||at.rally?(at.amove=!1,at.rally=null):It.set([])),I.key===" "&&(I.preventDefault(),_()),I.key==="."&&M(),I.key.toLowerCase()==="q"&&D()}),addEventListener("keyup",I=>{o[I.key.toLowerCase()]=0});function _(){let I=Et.find(R=>R.team===0&&R.k==="hall")||et.find(R=>R.team===0&&R.d.hero)||et.find(R=>R.team===0);I&&(ge.cam.tx=I.x,ge.cam.tz=I.z)}let x=0;function M(){let I=et.filter(k=>k.team===0&&k.k==="worker"&&!k.order);if(!I.length){yt.toast("No idle workers");return}let R=I[x++%I.length];It.set([R]),ge.cam.tx=R.x,ge.cam.tz=R.z,je.play("click")}function D(){let I=et.filter(R=>R.team===0&&R.d.mil);if(!I.length){yt.toast("No soldiers yet: build a Barracks");return}It.set(I),je.play("click")}function C(I){let R=ge.cam.d*1.2*I,k=0,N=0;if((o.a||o.arrowleft)&&(k+=1),(o.d||o.arrowright)&&(k-=1),(o.w||o.arrowup)&&(N+=1),(o.s||o.arrowdown)&&(N-=1),k||N){let L=2*ge.cam.d*Math.tan(ge.camera.fov/2*Math.PI/180)/innerHeight;v(k*R/L,N*R/L*Math.sin(ge.cam.pitch))}}function F(){let I=Math.min(2,devicePixelRatio||1);e.width!==innerWidth*I&&(e.width=innerWidth*I,e.height=innerHeight*I),t.setTransform(I,0,0,I,0,0),t.clearRect(0,0,innerWidth,innerHeight);let R=(N,L,Y)=>{let[G,Z,ee]=ge.toScreen(N.unit?N.rx??N.x:N.x,Rt(N.x,N.z)+Y,N.unit?N.rz??N.z:N.z);if(ee>1||G<-40||G>innerWidth+40)return;let ue=Math.max(0,N.hp/N.d.hp);t.fillStyle="rgba(0,0,0,.55)",t.fillRect(G-L/2-1,Z-1,L+2,5),t.fillStyle=N.team===0?ue>.5?"#5dff9b":ue>.25?"#ffd35d":"#ff5d5d":ai(N.team,0)?"#8fc8ff":"#ff6b5b",t.fillRect(G-L/2,Z,L*ue,3),N.d.hero&&(t.font="700 11px system-ui",t.textAlign="center",t.fillStyle="rgba(0,0,0,.6)",t.fillText(N.d.name,G+1,Z-4),t.fillStyle="#ffd75a",t.fillText(N.d.name,G,Z-5),t.textAlign="start"),N.bld&&!N.done&&(t.fillStyle="#9fd3ff",t.fillRect(G-L/2,Z+5,L*N.prog,2))};for(let N of et)Di(N)&&(It.list.includes(N)||N.hp<N.d.hp||N.d.hero)&&R(N,N.d.hero?34:26,N.d.mount==="Elephant"?3:N.d.mount?2:N.d.stat?1.6:(N.d.h||1.15)+.15);for(let N of ea)if(N.alive&&sn[rt(Math.floor(N.x),Math.floor(N.z))]){let[L,Y,G]=ge.toScreen(N.x,Rt(N.x,N.z)+1.2,N.z);G<1&&(t.font="22px system-ui",t.textAlign="center",t.fillText(N.mark?"\u{1F6A9}":"\u{1F4DC}",L,Y+Math.sin(performance.now()/300)*3),N.label&&(t.font="700 12px system-ui",t.fillStyle="rgba(0,0,0,.6)",t.fillText(N.label,L+1,Y+17),t.fillStyle="#ffe9a8",t.fillText(N.label,L,Y+16)),t.textAlign="start")}for(let N of Et)Di(N)&&N.k!=="wall"&&(It.list.includes(N)||N.hp<N.d.hp||!N.done)&&R(N,18+N.size*10,N.k==="tower"?5.4:N.k==="hall"?5.2:N.k==="wonder"?6.5:2.4);let k=It.list.length===1&&It.list[0].bld&&It.list[0].rally?It.list[0]:null;if(k){let[N,L,Y]=ge.toScreen(k.rally.x,Rt(k.rally.x,k.rally.z),k.rally.z);Y<1&&(t.font="22px system-ui",t.fillText("\u{1F6A9}",N-4,L-2))}if(r){t.strokeStyle="#7dffb0",t.lineWidth=1.5,t.fillStyle="rgba(125,255,176,.12)";let N=Math.min(r.x0,r.x1),L=Math.min(r.y0,r.y1),Y=Math.abs(r.x1-r.x0),G=Math.abs(r.y1-r.y0);t.fillRect(N,L,Y,G),t.strokeRect(N,L,Y,G)}}function z(){return Qi||b.x<0||i.size?null:l(b.x,b.y)}return{startPlace:u,confirmPlace:y,cancelPlace:S,homeCam:_,idleWorker:M,armySel:D,keyPan:C,overlay:F,hover:z,clampCam:T}})(),em=(()=>{let n=ce("#mini"),e=n.getContext("2d"),t=2,i;function a(){t=le>100?1.5:2,t=2,n.width=n.height=le*t,i=e.createImageData(le*t,le*t);let o=new Le;for(let l=0;l<le;l++)for(let c=0;c<le;c++){let h=Ha(c+.5,l+.5);if(h<.1?o.set(3108752):h<.45?o.set(Kt.pal[3]):o.set(Kt.pal[1]).lerp(new Le(Kt.pal[4]),ii(2.4,3.2,h)),Pi[rt(c,l)]){let d=gi.get(Pi[rt(c,l)]);o.set(d.k==="tree"?2972202:d.k==="bush"?12596045:12105904)}for(let d=0;d<t*t;d++){let u=((l*t+(d>>1))*le*t+c*t+(d&1))*4;i.data[u]=o.r*255,i.data[u+1]=o.g*255,i.data[u+2]=o.b*255,i.data[u+3]=255}}}function s(){if(!i)return;let o=e.createImageData(le*t,le*t),l=o.data,c=i.data;for(let u=0;u<le*t;u++)for(let f=0;f<le*t;f++){let y=(u*le*t+f)*4,S=rt(f/t|0,u/t|0),p=sn[S]===2?1:sn[S]===1?.45:0;!(!Pi[S]&&!1)&&Pi[S]&&!gi.get(Pi[S])&&(p*=1),l[y]=c[y]*p+8*(1-p),l[y+1]=c[y+1]*p+10*(1-p),l[y+2]=c[y+2]*p+14*(1-p),l[y+3]=255}e.putImageData(o,0,0);let h=u=>"#"+new Le(Ao[We[u].col]).getHexString();for(let u of Et)Di(u)&&(e.fillStyle=u.k==="wall"?"#ccc":h(u.team),e.fillRect(u.tx*t-1,u.tz*t-1,u.size*t+2,u.size*t+2));for(let u of ea)u.alive&&u.mark&&(e.fillStyle="#ffd75a",e.beginPath(),e.arc(u.x*t,u.z*t,4,0,7),e.fill());for(let u of et)Di(u)&&(e.fillStyle=u.d.hero?"#ffd75a":h(u.team),e.fillRect(u.x*t-1.5,u.z*t-1.5,3,3));let d=[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]].map(([u,f])=>ge.groundAt(u,f)||null);d.every(Boolean)&&(e.strokeStyle="rgba(255,255,255,.9)",e.lineWidth=1.5,e.beginPath(),d.forEach((u,f)=>f?e.lineTo(u[0]*t,u[1]*t):e.moveTo(u[0]*t,u[1]*t)),e.closePath(),e.stroke())}function r(o){o.stopPropagation();let l=n.getBoundingClientRect(),c=l.left+l.width/2,h=l.top+l.height/2,d=o.clientX-c,u=o.clientY-h,f=135*Math.PI/180,y=n.offsetWidth*.7071,S=d*Math.cos(f)-u*Math.sin(f),p=d*Math.sin(f)+u*Math.cos(f),m=(S/y+.5)*le,v=(p/y+.5)*le;It.list.some(T=>T.team===0&&T.unit)&&o.button===2||(ge.cam.tx=m,ge.cam.tz=v,Li.clampCam())}return n.addEventListener("pointerdown",o=>{r(o);let l=h=>r(h),c=()=>{removeEventListener("pointermove",l),removeEventListener("pointerup",c)};addEventListener("pointermove",l),addEventListener("pointerup",c)}),{build:a,draw:s}})(),C_={strait:{noRoads:1,h(n,e,t){let i=(n+e-t.N)/1.414,a=Math.abs(i);if(a>8)return null;let s=t.sstep(8,4.5,a);return(.9+(t.fbm(n*.07,e*.07)-.5)*1.5)*(1-s)-1.3*s}}},Tn=(()=>{let n=null,e=null,t=()=>JSON.parse(localStorage.getItem("ew.camp")||'{"done":{},"flags":{},"chron":[]}'),i=g=>localStorage.setItem("ew.camp",JSON.stringify(g)),a=new Map,s=(g,b)=>a.get(g+","+b)||[g*le,b*le];function r(g,b){let _=Math.floor(g),x=Math.floor(b);if(Wn(_,x))return[_,x];for(let M=1;M<10;M++)for(let D=-M;D<=M;D++)for(let C=-M;C<=M;C++)if(Wn(_+C,x+D))return[_+C,x+D];return[_,x]}let o=[],l=0,c={get t(){return Tt},get over(){return Te.over},spawn(g,b,_,x,M=1,D){let C=[],[F,z]=s(_,x);for(let I=0;I<M;I++){let[R,k]=r(F+I%4*.9-1.4,z+Math.floor(I/4)*.9-1),N=Do(g,b,null,!0,[R,k]);D==="hold"&&(N.order={type:"hold"}),C.push(N)}return C},hero(g,b,_,x){o_(g,b);let[M]=c.spawn("hero_"+g,b,_,x,1);return M.heroKey=g,e.heroes[g]=M,M},must(g){e.must.add(g)},build(g,b,_,x,M=!0){let[D,C]=s(_,x),F=Nn[g].size,z=Math.round(D-F/2),I=Math.round(C-F/2);for(let R=0;R<8&&!Io(g,z,I,-1);R++)z+=(R%2?1:-1)*R,I+=(R%2?-1:1)*(R>>1);return Io(g,z,I,-1)?vr(g,b,z,I,M):null},wallRing(g,b,_,x){let[M,D]=s(b,_),C=x*le,F=Math.ceil(C*6.3);for(let z=0;z<F;z++){let I=z/F*6.283;if(Math.abs(Math.sin(I*2))<.14)continue;let R=Math.floor(M+Math.cos(I)*C),k=Math.floor(D+Math.sin(I)*C);if(!Vn(R,k)||vs[rt(R,k)]||Ta[rt(R,k)]||na[rt(R,k)])continue;let N=vr("wall",g,R,k,!0);N.rot=-I,ge.addBld(N)}},obj(g,b,_={}){e.objs.push({id:g,text:b,..._,from:_.from??Tt,state:0}),e.setup||yt.toast("\u{1F3AF} "+b)},done(g){let b=e.objs.find(_=>_.id===g&&!_.state);b&&(b.state=1,je.play("done"),yt.toast("\u2705 "+b.text))},isDone(g){let b=e.objs.find(_=>_.id===g);return!!(b&&b.state===1)},win(g){Te.over||(e.objs.forEach(b=>{b.keep&&!b.state&&(b.state=1)}),g&&(n.winText=g),Po(!0))},lose(g){Te.over||(Te.loseText=g,Po(!1))},at(g,b){e.timers.push({t:g,fn:b})},when(g,b){e.conds.push({c:g,fn:b})},send(g,b,_,x){let M=[];for(let[F,z]of b)M.push(...c.spawn(F,g,_[0],_[1],z));let[D,C]=s(x[0],x[1]);return M.forEach((F,z)=>{F.order={type:"amove",x:D+z%5*.5-1,z:C+Math.floor(z/5)*.5-1}}),M},attackWith(g,b,_){let x=e.heroes[g];if(x&&x.alive){let[M,D]=s(b,_);x.order={type:"amove",x:M,z:D},x.path=null}},attackAll(g,b,_){let[x,M]=s(b,_);et.filter(D=>D.team===g&&D.d.mil).forEach((D,C)=>{D.order={type:"amove",x:x+C%6*.5,z:M+Math.floor(C/6)*.5},D.path=null})},duel(g,b){let _=e.heroes[g],x=e.heroes[b];_&&x&&_.alive&&x.alive&&(_.order={type:"attack",tgt:x,forced:1},x.order={type:"attack",tgt:_,forced:1})},say(g,b,_="\u{1F4AC}"){o.push({who:g,text:b,icon:_})},toast(g){yt.toast(g)},lore(g,b,_){let x=n.lore&&n.lore.find(z=>z.id===_);if(!x)return;let[M,D]=s(g,b),[C,F]=r(M,D);ea.push({lore:1,alive:!0,x:C+.5,z:F+.5,team:-1,card:x})},mark(g,b,_){let[x,M]=r(...s(g,b)),D=x+.5,C=M+.5;a.set(g+","+b,[D,C]),ea.push({lore:1,mark:1,label:_,alive:!0,x:D,z:C,team:-1}),Te.reveals=(Te.reveals||[]).concat([[D,C,3]])},unmark(){for(let g of ea)g.mark&&(g.alive=!1)},reveal(g,b,_){let[x,M]=s(g,b);Te.reveals=(Te.reveals||[]).concat([[x,M,_]])},revealAll(){Te.reveal=!0,No()},choice(g,b,_){e.choices.push({title:g,text:b,opts:_})},flag(g,b){if(b===void 0)return e.flags[g];e.flags[g]=b},flags(){return e.flags},give(g,b){for(let _ in b)We[g][_]=Math.max(0,We[g][_]+b[_])},res(g){return We[g]},ally(g,b){We[g].side=b,yt.toast(`\u{1F91D} ${We[g].name} ${ai(g,0)?"joins your side":"turns against you"}`)},convert(g,b){for(let _ of g)_.alive&&(_.team=b,an[b][_.k]?_.d.hero||(_.d=an[b][_.k]):an[b][_.k]=_.d,_.order=null,ge.refresh(_))},convertTeam(g,b){c.convert(et.filter(_=>_.team===g),b);for(let _ of Et.filter(x=>x.team===g))_.team=b,ge.addBld(_)},hallDown(g){return!Et.some(b=>b.team===g&&b.k==="hall")},heroDead(g){let b=e.heroes[g];return!!b&&!b.alive&&!b.hidden},heroNear(g,b,_,x){let M=e.heroes[g];if(!M||!M.alive)return!1;let[D,C]=s(b,_);return Math.hypot(M.x-D,M.z-C)<x},near(g,b,_,x,M){let[D,C]=s(b,_);return et.some(F=>F.team===g&&(!M||F.k===M)&&Math.hypot(F.x-D,F.z-C)<x)},count(g,b){return et.filter(_=>_.team===g&&_.k===b).length+Et.filter(_=>_.team===g&&_.k===b&&_.done).length},bldCount(g){return Et.filter(b=>b.team===g&&b.k!=="wall").length},done0(g){return Et.some(b=>b.team===0&&b.k===g&&b.done)},era(g,b){We[g].era=Math.max(We[g].era,b)},era0(){return We[0].era},pop(g){return Lo(g)},mil(g){return et.filter(b=>b.team===g&&b.d.mil&&!b.d.hero).length},kills(){return gn.killed},gathered(g){return gn.gat[g]||0},razed(g){return(Te.razed||{})[g]||0},keepBld(g,b){g&&(e.objs.push({id:"kb"+g.id,text:b,keep:1,state:0,from:0}),c.when(()=>!g.alive,()=>c.lose(b.replace("must not be destroyed","was destroyed"))))},button(g,b){let _=ce("#mbtn");_.textContent=g,_.classList.add("show"),_.onclick=x=>{x.stopPropagation(),je.ensure(),b()}},bridge(g){let b=le/2,_=22,x=Math.floor(_*g);for(let M=0;M<=x;M++){let D=M/_-.5,C=b+D*_*.7071,F=b+D*_*.7071;for(let z=-1;z<=1;z++){let I=Math.floor(C+z*.7071),R=Math.floor(F-z*.7071);Vn(I,R)&&(vs[rt(I,R)]=0)}ge.plank(C,F)}},weaken(g,b){let _=et.filter(x=>x.team===g&&x.d.mil&&!x.d.hero);for(let x of _)Sn()<b&&ko(x)},killHero(g,b){let _=e.heroes[g];_&&_.alive&&(e.must.delete(g),ko(_),b&&c.say("Narrator",b,"\u{1F4DC}"))},removeHero(g){let b=e.heroes[g];b&&b.alive&&(b.alive=!1,gi.delete(b.id),et.splice(et.indexOf(b),1),b.hidden=!0,ge.refresh(b))},boostHero(g,b){let _=e.heroes[g];_&&(_.d={..._.d,hp:_.d.hp*b,atk:{..._.d.atk,d:_.d.atk.d*b}},_.hp=_.d.hp,ge.puff(_.x,_.z,16,16766810,.6))},hideHero(g,b){let _=e.heroes[g];if(!_||!_.alive)return;let x=e.must.has(g);c.removeHero(g),c.at(Tt+b,()=>{_.alive=!0,_.hidden=!1,_.hp=_.d.hp,_.order=null,_.path=null;let[M,D]=r(_.x,_.z);_.x=_.px=M+.5,_.z=_.pz=D+.5,gi.set(_.id,_),et.push(_),x&&e.must.add(g),c.toast(`\u2B50 ${_.d.name} returns!`),ge.puff(_.x,_.z,16,16766810,.6)})},reviveLater(g,b){c.hideHero(g,b)}};function h(g){n=g,a.clear();let b=t();e={objs:[],timers:[],conds:[],choices:[],heroes:{},must:new Set,flags:{...b.flags[g.camp]||{}},learned:0},o.length=0,l=0,ce("#mbtn").classList.remove("show"),e.setup=1,g.setup(c),e.setup=0,n.lore&&n.lore.length&&e.objs.push({id:"_lore",text:`Optional: find ${n.lore.length} history card${n.lore.length>1?"s":""} \u{1F4DC}`,opt:1,state:0,from:0,prog:()=>`${e.learned}/${n.lore.length}`})}function d(){if(!(!n||Te.over)){for(let g=e.timers.length-1;g>=0;g--)Tt>=e.timers[g].t&&e.timers.splice(g,1)[0].fn();for(let g=e.conds.length-1;g>=0;g--){let b=e.conds[g],_=!1;try{_=b.c()}catch{}_&&(e.conds.splice(g,1),b.fn())}!ce("#choice").classList.contains("show")&&e.choices.length&&!Te.over&&y(e.choices.shift());for(let g of ea)if(g.alive&&!g.mark&&et.some(b=>b.team===0&&Math.hypot(b.x-g.x,b.z-g.z)<1.8)){g.alive=!1,S(g.card);break}Qp(0)&&!Te.over&&c.lose("Your forces were defeated.")}}function u(g){!n||!g.heroKey||e.must.has(g.heroKey)&&!Te.over&&setTimeout(()=>c.lose(`${g.d.name} has fallen.`),50)}function f(g){if(!n)return;l-=g;let b=ce("#say");if(l<=0)if(o.length){let _=o.shift();b.querySelector(".pic").textContent=_.icon,b.querySelector("b").textContent=_.who,b.querySelector("p").textContent=_.text,b.classList.add("show"),l=Math.max(4,_.text.length/16),je.play("page")}else b.classList.remove("show")}function y(g){Te.paused=!0,ce("#chT").textContent=g.title,ce("#chX").textContent=g.text;let b=ce("#chO");b.innerHTML="";for(let _ of g.opts){let x=document.createElement("button");x.className="opt",x.innerHTML=`<b>${_.label}</b><small>${_.d||""}</small>`,x.onclick=()=>{ce("#choice").classList.remove("show"),Te.paused=!1,je.play("click"),_.fn(),yt.panel()},b.append(x)}ce("#choice").classList.add("show"),je.play("horn")}function S(g){Te.paused=!0,je.play("page"),ce("#loT").textContent=g.t,ce("#loF").textContent=g.f,ce("#loQ").textContent=g.q;let b=ce("#loO");b.innerHTML="";let _=g.a.map((x,M)=>M).sort(()=>Math.random()-.5);for(let x of _){let M=document.createElement("button");M.className="opt",M.innerHTML=`<b>${g.a[x]}</b>`,M.onclick=()=>{let D=x===g.c;[...b.children].forEach((R,k)=>{R.disabled=!0,_[k]===g.c?R.classList.add("good"):R===M&&R.classList.add("bad")});let C=g.r&&Object.keys(g.r).length?g.r:{g:100};D?(c.give(0,C),je.play("done")):je.play("err");let F=document.createElement("p");F.textContent=D?`Correct! Reward: ${Object.entries(C).map(([R,k])=>fs[R].icon+" "+k).join("  ")}`:"Not quite. The answer is marked in green. You still keep the card.",b.append(F);let z=document.createElement("button");z.className="big",z.textContent="Continue",z.style.marginTop="8px",z.onclick=()=>{ce("#loreM").classList.remove("show"),Te.paused=!1},b.append(z),e.learned++;let I=t();I.chron.includes(g.id)||I.chron.push(g.id),i(I)},b.append(M)}ce("#loreM").classList.add("show")}function p(g){if(!n||!g)return;let b=t();b.done[n.id]=1,b.flags[n.camp]=e.flags,i(b)}function m(g,b=t()){let _=Ma[g];return!_.when||_.when(b.flags[_.camp]||{})}function v(g){let b=fr.find(M=>M.id===g.camp),_=t(),x=b.missions.indexOf(g.id);for(let M of b.missions.slice(x+1))if(m(M,_))return M;return null}function T(){return n?e.objs.map(g=>{let b="";if(g.timer&&!g.state){let _=Math.max(0,g.from+g.timer-Tt);b=`${Math.floor(_/60)}:${String(Math.floor(_%60)).padStart(2,"0")}`}else g.prog&&!g.state&&(b=g.prog());return`<div class="o ${g.state?"d":""}">${g.state?"\u2705":g.opt?"\u{1F4DC}":g.keep?"\u2B50":"\u2B1C"} <span style="display:inline">${g.text}</span>${b?`<em>${b}</em>`:""}</div>`}).join(""):""}return{begin:h,tick:d,heroDown:u,event(){},frameUI:f,finish:p,nextOf:v,avail:m,save:t,objHTML:T,learned:()=>e?e.learned:0,get def(){return n},clear(){n=null,e=null,ce("#mbtn").classList.remove("show"),ce("#say").classList.remove("show")}}})(),mr=[{t:"Train 3 Villagers at your Capital",h:"Tap the Capital, then Villager.",ok:()=>gn.trainedW>=3},{t:"Build a House",h:"Tap a Villager, then House, then pick a spot.",ok:()=>Et.some(n=>n.team===0&&n.k==="house"&&n.done)},{t:"Build a Barracks",h:"Needs 150 Timber. Put more Villagers on trees.",ok:()=>Et.some(n=>n.team===0&&n.k==="barracks"&&n.done)},{t:"Advance to the Kingdom Age",h:"At the Capital (400 Grain, 200 Timber). Farms give steady Grain.",ok:()=>We[0].era>=2},{t:"Train horses or elephants",h:"Build a Stable or Elephant Stable.",ok:()=>et.some(n=>n.team===0&&(n.k==="horse"||n.k==="elephant"))},{t:"Defeat every rival",h:"Select your army (\u2694\uFE0F), then tap an enemy Capital.",ok:()=>Te.won}],za=0;function P_(){let n=ce("#quest");if(!n||!Te)return;if(Te.mission){n.style.display=wa?"":"none";let i="<b>\u{1F3AF} Goals</b>"+Tn.objHTML();n.innerHTML!==i&&(n.innerHTML=i);return}for(;za<mr.length&&mr[za].ok();)za++,za<mr.length&&(je.play("done"),yt.toast("\u2705 Goal done! Next: "+mr[za].t));let e=mr[za];if(n.style.display=e&&wa?"":"none",!e)return;let t=`<b>\u{1F3AF} ${e.t}</b><span>${e.h}</span><i>${za+1}/${mr.length}</i>`;n.innerHTML!==t&&(n.innerHTML=t)}var pi=(()=>{let n=u=>{document.querySelectorAll(".screen").forEach(f=>f.classList.toggle("show",f.id===u))},e=localStorage.getItem("ew.diff")||"normal",t=null,i=null;function a(){let u=Tn.save(),f=ce("#campList");f.innerHTML="";for(let y of fr){let S=y.missions.filter(m=>u.done[m]).length,p=document.createElement("button");p.className="crd",p.innerHTML=`<span class="ic">${y.epic?"\u{1F4D6}":"\u{1F3F0}"}</span><span><b>${y.name}</b><small>${y.yrs} \xB7 ${Jn[y.civ].name}</small></span><span class="st">${S}/${y.missions.length}</span>`,p.onclick=()=>{je.play("click"),s(y.id)},f.append(p)}n("camps")}function s(u){t=fr.find(p=>p.id===u);let f=Tn.save();ce("#cvT").textContent=t.name,ce("#cvS").textContent=`${Jn[t.civ].name}: ${Jn[t.civ].bonus}`;let y=ce("#cvList");y.innerHTML="";let S=!0;t.missions.forEach((p,m)=>{let v=Ma[p],T=Tn.avail(p,f),g=f.done[p],b=!S&&!g,_=document.createElement("button");_.className="crd"+(b?" lock":"")+(T?"":" skip"),_.innerHTML=`<span class="ic">${g?"\u2705":b?"\u{1F512}":"\u2694\uFE0F"}</span><span><b>${m+1}. ${v.title}</b><small>${v.year?v.year+" \xB7 ":""}${v.place}${T?"":" \xB7 path not taken"}</small></span>`,_.onclick=()=>{if(b){yt.toast("Win the mission before this one first");return}je.play("click"),r(p)},y.append(_),T&&!g&&(S=!1)}),n("campView")}function r(u){let f=Ma[u];i=u,t=fr.find(S=>S.id===f.camp),ce("#bY").textContent=`${t.name.toUpperCase()} \xB7 ${f.year?f.year+" \xB7 ":""}${f.place}`,ce("#bT").textContent=f.title;let y=[...new Set(f.players.map(S=>S.civ))];ce("#bBody").innerHTML=f.brief.map(S=>`<p style="color:var(--ink)">${S}</p>`).join("")+`<b>Your goals</b><ul>${f.goals.map(S=>`<li>${S}</li>`).join("")}</ul>`+(f.lore?`<p>\u{1F4DC} ${f.lore.length} history card${f.lore.length>1?"s":""} hidden on the map.</p>`:"")+`<p class="civinfo">You play the ${Jn[f.players[0].civ].name}: ${Jn[f.players[0].civ].bonus}</p>`+(Ma[u].camp==="mahabharata"||Ma[u].camp==="ramayana"?'<p class="civinfo">Your choices can change how the epic unfolds in later missions.</p>':""),ce("#bGo").onclick=()=>{je.ensure(),je.play("horn"),o(u)},n("brief")}function o(u){let f=Ma[u];f.id=u,Fo({map:f.map,size:f.size||96,diff:e,players:f.players.map(y=>({...y})),mission:f,shape:f.shape?C_[f.shape]:null,bases:f.bases})}let l=JSON.parse(localStorage.getItem("ew.custom")||"null")||{me:"maurya",map:"plains",size:96,n:1,opp:[{civ:"rand",side:1},{civ:"rand",side:2},{civ:"rand",side:3}],diff:"normal"};function c(){let u=ce("#cuBody"),f=(p,m)=>(m?'<option value="rand">\u{1F3B2} Random</option>':"")+zc.map(v=>`<option value="${v}" ${v===p?"selected":""}>${Jn[v].name} (${Jn[v].yrs})</option>`).join(""),y=p=>[["Enemy","e"],["Ally","a"]].map(([m,v])=>`<option value="${v}" ${(p===0?"a":"e")===v?"selected":""}>${m}</option>`).join("");u.innerHTML=`<div class="row"><label>Your dynasty</label><select id="cuMe">${f(l.me)}</select></div><div class="civinfo" id="cuMeI"></div>
      <div class="row"><label>Rivals</label>${[1,2,3].map(p=>`<button class="pill ${l.n===p?"on":""}" data-n="${p}">${p}</button>`).join("")}</div>
      ${[0,1,2].map(p=>`<div class="row" style="${p<l.n?"":"display:none"}"><label>Player ${p+2}</label><select data-oc="${p}">${f(l.opp[p].civ,1)}</select><select data-os="${p}" style="flex:0 0 92px">${y(l.opp[p].side)}</select></div>`).join("")}
      <div class="row"><label>Terrain</label><select id="cuMap">${Np.map(p=>`<option value="${p}" ${p===l.map?"selected":""}>${dr[p].name}</option>`).join("")}</select></div><div class="civinfo" id="cuMapI"></div>
      <div class="row"><label>Map size</label>${[[96,"Normal"],[128,"Large"]].map(([p,m])=>`<button class="pill ${l.size===p?"on":""}" data-sz="${p}">${m}</button>`).join("")}</div>
      <div class="row"><label>Difficulty</label>${[["easy","Gentle"],["normal","Fair"],["hard","Fierce"]].map(([p,m])=>`<button class="pill ${l.diff===p?"on":""}" data-df="${p}">${m}</button>`).join("")}</div>
      <div class="civinfo">Win by defeating every enemy, or by keeping a Great Temple standing for 5 minutes.</div>`;let S=()=>{ce("#cuMeI").textContent=Jn[l.me].bonus+" Special unit: "+Jn[l.me].uu[1]+".",ce("#cuMapI").textContent=dr[l.map].d};S(),ce("#cuMe").onchange=p=>{l.me=p.target.value,S()},ce("#cuMap").onchange=p=>{l.map=p.target.value,S()},u.querySelectorAll("[data-n]").forEach(p=>p.onclick=()=>{l.n=+p.dataset.n,c()}),u.querySelectorAll("[data-sz]").forEach(p=>p.onclick=()=>{l.size=+p.dataset.sz,c()}),u.querySelectorAll("[data-df]").forEach(p=>p.onclick=()=>{l.diff=p.dataset.df,c()}),u.querySelectorAll("[data-oc]").forEach(p=>p.onchange=()=>{l.opp[+p.dataset.oc].civ=p.value}),u.querySelectorAll("[data-os]").forEach(p=>p.onchange=()=>{l.opp[+p.dataset.os].side=p.value==="a"?0:+p.dataset.os+1}),ce("#cuGo").onclick=()=>{let p=l.opp.slice(0,l.n);if(!p.some(v=>v.side!==0)){yt.toast("You need at least one enemy"),je.play("err");return}localStorage.setItem("ew.custom",JSON.stringify(l)),je.ensure(),je.play("horn");let m=v=>v==="rand"?zc[Math.floor(Math.random()*zc.length)]:v;Fo({map:l.map,size:l.size,diff:l.diff,players:[{civ:l.me,side:0},...p.map(v=>({civ:m(v.civ),side:v.side}))]})},n("customS")}function h(){let u=Tn.save(),f=Object.entries(Ma).flatMap(([S,p])=>(p.lore||[]).map(m=>({...m,m:p}))),y=ce("#chList");y.innerHTML=`<div class="civinfo">${u.chron.length} of ${f.length} found.</div>`+f.map(S=>u.chron.includes(S.id)?`<div class="chron"><b>\u{1F4DC} ${S.t}</b><small>${S.m.title}</small><div style="margin-top:4px">${S.f}</div></div>`:`<div class="chron" style="opacity:.45"><b>\u{1F512} Undiscovered</b><small>${S.m.title}</small></div>`).join(""),n("chron")}function d(){document.querySelectorAll("[data-diff]").forEach(u=>{u.classList.toggle("on",u.dataset.diff===e),u.onclick=()=>{e=u.dataset.diff,localStorage.setItem("ew.diff",e),document.querySelectorAll("[data-diff]").forEach(f=>f.classList.toggle("on",f===u)),je.play("click")}}),document.querySelectorAll("[data-back]").forEach(u=>u.onclick=()=>{je.play("click");let f=u.dataset.back;f==="camps"?a():f==="campView"&&t?s(t.id):n(f)})}return{show:n,camps:a,camp:s,brief:r,startMission:o,custom:c,chron:h,init:d}})(),Gc=0,Wp=0,rd=0,od=0,ld=0,wa=!1;function tm(n){requestAnimationFrame(tm);let e=Math.min(.25,(n-Wp)/1e3||0);if(Wp=n,!wa){if(ge.ready&&Te){let t=performance.now()/14e3;ge.cam.tx=19+Math.sin(t)*3,ge.cam.tz=19+Math.cos(t)*3,ud(Math.min(e,.05)),ge.frame(1,[],null)}return}if(!Te.paused&&!Te.over){Gc+=e*(Te.speed||1);let t=0;for(;Gc>=Hc&&t++<10;)ud(Hc),Gc-=Hc;rd-=e,rd<=0&&(rd=.2,No())}Li.keyPan(e),ge.frame(Math.min(1,Gc/Hc),It.list,Li.hover()),Li.overlay(),Tn.frameUI(Te.paused?0:e),od-=e,od<=0&&(od=.25,yt.top(),P_(),It.list.length&&!at.place&&yt.panel(),document.body.classList.toggle("panelup",!ce("#panel").classList.contains("empty"))),ld-=e,ld<=0&&(ld=.5,em.draw())}function Fo(n){It.list=[],at.place=null,at.amove=!1,at.rally=null,ce("#toasts").innerHTML="",za=0,Tn.clear(),Kp(n),gn.gat={g:0,t:0,s:0},Te.razed={},No(),ge.buildWorld(),em.build(),n.mission&&Tn.begin(n.mission),No();let e=ht[0];ge.cam.tx=ge.cam.x=e[0]+1,ge.cam.tz=ge.cam.z=e[1]+1,ge.cam.td=ge.cam.d=Qi?15:20,pi.show(null),ce("#end").classList.remove("show"),ce("#menu").classList.remove("show"),ce("#choice").classList.remove("show"),ce("#loreM").classList.remove("show"),wa=!0,yt.panel(),yt.top(),localStorage.setItem("ew.diff",n.diff||"normal")}function I_(){ge.init(ce("#gl")),addEventListener("resize",ge.resize),ge.resize(),pi.init(),ce("#play").onclick=()=>{ge.ready&&(je.ensure(),je.play("click"),pi.camps())},ce("#custom").onclick=()=>{ge.ready&&(je.ensure(),je.play("click"),pi.custom())},ce("#chronBtn").onclick=()=>{je.play("click"),pi.chron()},ce("#howBtn").onclick=()=>ce("#how").classList.toggle("show"),ce("#toTitle").onclick=()=>{ce("#end").classList.remove("show"),pi.show("title"),wa=!1,Tn.clear(),ce("#quest").style.display="none"},ce("#bMenu").onclick=t=>{t.stopPropagation(),Te.paused=!0,ce("#menu").classList.add("show"),n()},ce("#resume").onclick=()=>{Te.paused=ce("#choice").classList.contains("show")||ce("#loreM").classList.contains("show"),ce("#menu").classList.remove("show")},ce("#restart").onclick=()=>{Te.mission?pi.startMission(Te.mission.id):Fo(Te.setup)},ce("#quit").onclick=()=>{ce("#menu").classList.remove("show"),pi.show("title"),wa=!1,Tn.clear(),ce("#quest").style.display="none"},ce("#snd").onclick=()=>{je.on=!je.on,n()},ce("#qual").onclick=()=>{let t={high:"med",med:"low",low:"high"}[ge.quality];ge.setQuality(t),n()},ce("#spd").onclick=()=>{Te.speed=Te.speed===1.5?1:1.5,n()},ce("#say").onclick=()=>{ce("#say").classList.remove("show")},ce("#quest").onclick=()=>ce("#quest").classList.toggle("min");function n(){ce("#snd").textContent="Sound: "+(je.on?"on":"off"),ce("#qual").textContent="Graphics: "+{high:"High",med:"Medium",low:"Battery saver"}[ge.quality],ce("#spd").textContent="Game speed: "+((Te&&Te.speed)===1.5?"Fast":"Normal")}ce("#bIdle").onclick=t=>{t.stopPropagation(),Li.idleWorker()},ce("#bArmy").onclick=t=>{t.stopPropagation(),Li.armySel()},ce("#bHome").onclick=t=>{t.stopPropagation(),Li.homeCam()},ce("#bBox").onclick=t=>{t.stopPropagation(),at.boxMode=!at.boxMode,ce("#bBox").classList.toggle("on",at.boxMode),at.boxMode&&yt.toast("Drag on the map to select a group")},ce("#bDesel").onclick=t=>{t.stopPropagation(),at.place&&Li.cancelPlace(),It.set([])},document.body.classList.toggle("touch",Qi);let e=JSON.parse(localStorage.getItem("ew.record")||'{"w":0,"l":0}');e.w+e.l&&(ce("#rec").textContent=`Custom battles: ${e.w} won, ${e.l} lost`),ce("#play").textContent="Loading 3D world\u2026 0%",ce("#play").classList.add("wait"),ge.load(t=>{ce("#play").textContent=`Loading 3D world\u2026 ${Math.round(t*100)}%`}).then(()=>{Kp({map:"plains",size:96,diff:"normal",players:[{civ:"maurya",side:0,ai:!0},{civ:"chola",side:1}]}),We[0].ai=!0,sn.fill(1);for(let t=0;t<le*le;t++)yr[t]=230;ge.buildWorld(),Ai.needsUpdate=!0,ge.cam.tx=ge.cam.x=18,ge.cam.tz=ge.cam.z=18,ge.cam.td=ge.cam.d=16,ce("#play").textContent="Campaigns",ce("#play").classList.remove("wait")}).catch(t=>{ce("#play").textContent="Could not load. Check your connection and reload.",console.error(t)}),requestAnimationFrame(tm),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{}),window.__ew={kill:ko,foe:Zn,spawnUnit:Do,revealFog(){sn.fill(2),yr.fill(255),Ai.needsUpdate=!0},get stats(){return gn},groundY:Rt,get units(){return et},get blds(){return Et},get teams(){return We},get nodes(){return Ss},get lore(){return ea},tick:ud,start:Fo,R:ge,T:Nn,get D(){return an},commandUnit:Yc,placeBld:vr,canPlace:Io,get simTime(){return Tt},get game(){return Te},runAI:Zp,updateFog:No,get fogVis(){return sn},Sel:It,UI:yt,Menus:pi,Mission:Tn,MISSIONS:Ma,CAMPAIGNS:fr,get N(){return le},get running(){return wa}}}I_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
