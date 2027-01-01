(()=>{var xu=0,Wf=1,vu=2;var Ks=1,_u=2,Br=3,Ts=0,Pn=1,Te=2,js=0,zr=1,gn=2,qf=3,Xf=4,Dl=5;var Qs=100,yu=101,Mu=102,bu=103,Su=104,wu=200,Nl=201,Eu=202,Tu=203,Yf=204,Wa=205,Au=206,Ru=207,Cu=208,Iu=209,Pu=210,Lu=211,Du=212,Nu=213,Uu=214,jo=0,Qo=1,tl=2,Tr=3,el=4,nl=5,il=6,sl=7,Zf=0,Fu=1,Ou=2,fi=0,$f=1,Jf=2,Kf=3,jf=4,Qf=5,th=6,eh=7;var nh=300,os=301,As=302,qa=303,Xa=304,Ws=1e3,Vn=1001,rl=1002,sn=1003,Ul=1004;var ih=1005;var vn=1006,Bu=1007;var hi=1008;var $n=1009,sh=1010,rh=1011,kr=1012,Fl=1013,Si=1014,qn=1015,Bn=1016,Ol=1017,Bl=1018,tr=1020,ah=35902,oh=35899,lh=1021,ch=1022,wi=1023,Ui=1026,Hi=1027,zl=1028,kl=1029,Rs=1030,Hl=1031;var Gl=1033,Ya=33776,Za=33777,$a=33778,Ja=33779,Vl=35840,Wl=35841,ql=35842,Xl=35843,Yl=36196,Zl=37492,$l=37496,Jl=37488,Kl=37489,Ka=37490,jl=37491,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,fc=37819,hc=37820,dc=37821,uc=36492,pc=36494,mc=36495,gc=36283,xc=36284,ja=36285,vc=36286;var ua=2300,al=2301,Jo=2302,Lf=2303,Df=2400,Nf=2401,Uf=2402;var zu=3200;var _c=0,ku=1,ls="",An="srgb",pa="srgb-linear",ma="linear",Fe="srgb";var Ko=7680;var Hu=519,Gu=512,Vu=513,Wu=514,fh=515,qu=516,Xu=517,hh=518,dh=519,Yu=35044,uh=35048;var ph="300 es",li=2e3,Ar=2001;function Zm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var $m={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($m.Float16Array=Float16Array);function Jm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zu(){let n=ga("canvas");return n.style.display="block",n}var Ud={},Rr=null;function mh(...n){let t="THREE."+n.shift();Rr?Rr("log",t,...n):console.log(t,...n)}function $u(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=$u(n);let t="THREE."+n.shift();if(Rr)Rr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=$u(n);let t="THREE."+n.shift();if(Rr)Rr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ci(...n){let t=n.join(" ");t in Ud||(Ud[t]=!0,ie(...n))}function Ju(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ku={[jo]:jo,[tl]:il,[el]:el,[Tr]:nl,[Qo]:Qo,[il]:tl,[sl]:sl,[nl]:Tr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rf=Math.PI/180,xa=180/Math.PI;function Hr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function Km(n,t){return(n%t+t)%t}function af(n,t,e){return(1-e)*n+e*t}function yc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function gh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Qm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var bh=class bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bh.prototype.isVector2=!0;var pt=bh,Ae=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],f=i[s+1],u=i[s+2],p=i[s+3],c=r[a+0],h=r[a+1],d=r[a+2],x=r[a+3];if(p!==x||l!==c||f!==h||u!==d){let m=l*c+f*h+u*d+p*x;m<0&&(c=-c,h=-h,d=-d,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,o=Math.sin(o*_)/b,l=l*g+c*o,f=f*g+h*o,u=u*g+d*o,p=p*g+x*o}else{l=l*g+c*o,f=f*g+h*o,u=u*g+d*o,p=p*g+x*o;let _=1/Math.sqrt(l*l+f*f+u*u+p*p);l*=_,f*=_,u*=_,p*=_}}t[e]=l,t[e+1]=f,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],f=i[s+2],u=i[s+3],p=r[a],c=r[a+1],h=r[a+2],d=r[a+3];return t[e]=o*d+u*p+l*h-f*c,t[e+1]=l*d+u*c+f*p-o*h,t[e+2]=f*d+u*h+o*c-l*p,t[e+3]=u*d-o*p-l*c-f*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,f=o(i/2),u=o(s/2),p=o(r/2),c=l(i/2),h=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=c*u*p+f*h*d,this._y=f*h*p-c*u*d,this._z=f*u*d+c*h*p,this._w=f*u*p-c*h*d;break;case"YXZ":this._x=c*u*p+f*h*d,this._y=f*h*p-c*u*d,this._z=f*u*d-c*h*p,this._w=f*u*p+c*h*d;break;case"ZXY":this._x=c*u*p-f*h*d,this._y=f*h*p+c*u*d,this._z=f*u*d+c*h*p,this._w=f*u*p-c*h*d;break;case"ZYX":this._x=c*u*p-f*h*d,this._y=f*h*p+c*u*d,this._z=f*u*d-c*h*p,this._w=f*u*p+c*h*d;break;case"YZX":this._x=c*u*p+f*h*d,this._y=f*h*p+c*u*d,this._z=f*u*d-c*h*p,this._w=f*u*p-c*h*d;break;case"XZY":this._x=c*u*p-f*h*d,this._y=f*h*p-c*u*d,this._z=f*u*d+c*h*p,this._w=f*u*p+c*h*d;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],f=e[2],u=e[6],p=e[10],c=i+o+p;if(c>0){let h=.5/Math.sqrt(c+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-f)*h,this._z=(a-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+f)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(r-f)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-s)/h,this._x=(r+f)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,f=e._z,u=e._w;return this._x=i*u+a*o+s*f-r*l,this._y=s*u+a*l+r*o-i*f,this._z=r*u+a*f+i*l-s*o,this._w=a*u-i*o-s*l-r*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let f=Math.acos(o),u=Math.sin(f);l=Math.sin(l*f)/u,e=Math.sin(e*f)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sh=class Sh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,f=2*(a*s-o*i),u=2*(o*e-r*s),p=2*(r*i-a*e);return this.x=e+l*f+a*p-o*u,this.y=i+l*u+o*f-r*p,this.z=s+l*p+r*u-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return of.copy(this).projectOnVector(t),this.sub(of)}reflect(t){return this.sub(of.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sh.prototype.isVector3=!0;var D=Sh,of=new D,Fd=new Ae,wh=class wh{constructor(t,e,i,s,r,a,o,l,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,f)}set(t,e,i,s,r,a,o,l,f){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],f=i[1],u=i[4],p=i[7],c=i[2],h=i[5],d=i[8],x=s[0],m=s[3],g=s[6],_=s[1],b=s[4],y=s[7],w=s[2],M=s[5],v=s[8];return r[0]=a*x+o*_+l*w,r[3]=a*m+o*b+l*M,r[6]=a*g+o*y+l*v,r[1]=f*x+u*_+p*w,r[4]=f*m+u*b+p*M,r[7]=f*g+u*y+p*v,r[2]=c*x+h*_+d*w,r[5]=c*m+h*b+d*M,r[8]=c*g+h*y+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],u=t[8];return e*a*u-e*o*f-i*r*u+i*o*l+s*r*f-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],u=t[8],p=u*a-o*f,c=o*l-u*r,h=f*r-a*l,d=e*p+i*c+s*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=p*x,t[1]=(s*f-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=c*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=h*x,t[7]=(i*l-f*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),f=Math.sin(r);return this.set(i*l,i*f,-i*(l*a+f*o)+a+t,-s*f,s*l,-s*(-f*a+l*o)+o+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lf.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lf.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wh.prototype.isMatrix3=!0;var oe=wh,lf=new oe,Od=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){let n={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pa]:{primaries:t,whitePoint:i,transfer:ma,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:Fe,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var we=t0();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hr,ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hr===void 0&&(hr=ga("canvas")),hr.width=t.width,hr.height=t.height;let s=hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=hr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e0=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cf(s[a].image)):r.push(cf(s[a]))}else r=cf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function cf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var n0=0,ff=new D,Wn=class n extends Fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vn,s=Vn,r=vn,a=hi,o=wi,l=$n,f=n.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Hr(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ff).x}get height(){return this.source.getSize(ff).y}get depth(){return this.source.getSize(ff).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=nh;Wn.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,f=l[0],u=l[4],p=l[8],c=l[1],h=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-c)<.01&&Math.abs(p-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(p+x)<.1&&Math.abs(d+m)<.1&&Math.abs(f+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(f+1)/2,y=(h+1)/2,w=(g+1)/2,M=(u+c)/4,v=(p+x)/4,S=(d+m)/4;return b>y&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=v/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-d)*(m-d)+(p-x)*(p-x)+(c-u)*(c-u));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(p-x)/_,this.z=(c-u)/_,this.w=Math.acos((f+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var Be=Eh,ll=class extends Fi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ll{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},va=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ll=class Ll{constructor(t,e,i,s,r,a,o,l,f,u,p,c,h,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,f,u,p,c,h,d,x,m)}set(t,e,i,s,r,a,o,l,f,u,p,c,h,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=f,g[6]=u,g[10]=p,g[14]=c,g[3]=h,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),f=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let c=a*u,h=a*p,d=o*u,x=o*p;e[0]=l*u,e[4]=-l*p,e[8]=f,e[1]=h+d*f,e[5]=c-x*f,e[9]=-o*l,e[2]=x-c*f,e[6]=d+h*f,e[10]=a*l}else if(t.order==="YXZ"){let c=l*u,h=l*p,d=f*u,x=f*p;e[0]=c+x*o,e[4]=d*o-h,e[8]=a*f,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=h*o-d,e[6]=x+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*u,h=l*p,d=f*u,x=f*p;e[0]=c-x*o,e[4]=-a*p,e[8]=d+h*o,e[1]=h+d*o,e[5]=a*u,e[9]=x-c*o,e[2]=-a*f,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*u,h=a*p,d=o*u,x=o*p;e[0]=l*u,e[4]=d*f-h,e[8]=c*f+x,e[1]=l*p,e[5]=x*f+c,e[9]=h*f-d,e[2]=-f,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,h=a*f,d=o*l,x=o*f;e[0]=l*u,e[4]=x-c*p,e[8]=d*p+h,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-f*u,e[6]=h*p+d,e[10]=c-x*p}else if(t.order==="XZY"){let c=a*l,h=a*f,d=o*l,x=o*f;e[0]=l*u,e[4]=-p,e[8]=f*u,e[1]=c*p+x,e[5]=a*u,e[9]=h*p-d,e[2]=d*p-h,e[6]=o*u,e[10]=x*p+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,s0)}lookAt(t,e,i){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),gs.crossVectors(i,ti),gs.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),gs.crossVectors(i,ti)),gs.normalize(),yo.crossVectors(ti,gs),s[0]=gs.x,s[4]=yo.x,s[8]=ti.x,s[1]=gs.y,s[5]=yo.y,s[9]=ti.y,s[2]=gs.z,s[6]=yo.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],f=i[12],u=i[1],p=i[5],c=i[9],h=i[13],d=i[2],x=i[6],m=i[10],g=i[14],_=i[3],b=i[7],y=i[11],w=i[15],M=s[0],v=s[4],S=s[8],A=s[12],E=s[1],P=s[5],B=s[9],N=s[13],q=s[2],C=s[6],U=s[10],L=s[14],V=s[3],z=s[7],$=s[11],J=s[15];return r[0]=a*M+o*E+l*q+f*V,r[4]=a*v+o*P+l*C+f*z,r[8]=a*S+o*B+l*U+f*$,r[12]=a*A+o*N+l*L+f*J,r[1]=u*M+p*E+c*q+h*V,r[5]=u*v+p*P+c*C+h*z,r[9]=u*S+p*B+c*U+h*$,r[13]=u*A+p*N+c*L+h*J,r[2]=d*M+x*E+m*q+g*V,r[6]=d*v+x*P+m*C+g*z,r[10]=d*S+x*B+m*U+g*$,r[14]=d*A+x*N+m*L+g*J,r[3]=_*M+b*E+y*q+w*V,r[7]=_*v+b*P+y*C+w*z,r[11]=_*S+b*B+y*U+w*$,r[15]=_*A+b*N+y*L+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],f=t[13],u=t[2],p=t[6],c=t[10],h=t[14],d=t[3],x=t[7],m=t[11],g=t[15],_=l*h-f*c,b=o*h-f*p,y=o*c-l*p,w=a*h-f*u,M=a*c-l*u,v=a*p-o*u;return e*(x*_-m*b+g*y)-i*(d*_-m*w+g*M)+s*(d*b-x*w+g*v)-r*(d*y-x*M+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],f=t[6],u=t[10];return e*(a*u-o*f)-i*(r*u-o*l)+s*(r*f-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],u=t[8],p=t[9],c=t[10],h=t[11],d=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,b=e*l-s*a,y=e*f-r*a,w=i*l-s*o,M=i*f-r*o,v=s*f-r*l,S=u*x-p*d,A=u*m-c*d,E=u*g-h*d,P=p*m-c*x,B=p*g-h*x,N=c*g-h*m,q=_*N-b*B+y*P+w*E-M*A+v*S;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/q;return t[0]=(o*N-l*B+f*P)*C,t[1]=(s*B-i*N-r*P)*C,t[2]=(x*v-m*M+g*w)*C,t[3]=(c*M-p*v-h*w)*C,t[4]=(l*E-a*N-f*A)*C,t[5]=(e*N-s*E+r*A)*C,t[6]=(m*y-d*v-g*b)*C,t[7]=(u*v-c*y+h*b)*C,t[8]=(a*B-o*E+f*S)*C,t[9]=(i*E-e*B-r*S)*C,t[10]=(d*M-x*y+g*_)*C,t[11]=(p*y-u*M-h*_)*C,t[12]=(o*A-a*P-l*S)*C,t[13]=(e*P-i*A+s*S)*C,t[14]=(x*b-d*w-m*_)*C,t[15]=(u*w-p*b+c*_)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,f=r*a,u=r*o;return this.set(f*a+i,f*o-s*l,f*l+s*o,0,f*o+s*l,u*o+i,u*l-s*a,0,f*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,f=r+r,u=a+a,p=o+o,c=r*f,h=r*u,d=r*p,x=a*u,m=a*p,g=o*p,_=l*f,b=l*u,y=l*p,w=i.x,M=i.y,v=i.z;return s[0]=(1-(x+g))*w,s[1]=(h+y)*w,s[2]=(d-b)*w,s[3]=0,s[4]=(h-y)*M,s[5]=(1-(c+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(d+b)*v,s[9]=(m-_)*v,s[10]=(1-(c+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=dr.set(s[0],s[1],s[2]).length(),o=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let f=1/a,u=1/o,p=1/l;return vi.elements[0]*=f,vi.elements[1]*=f,vi.elements[2]*=f,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=p,vi.elements[9]*=p,vi.elements[10]*=p,e.setFromRotationMatrix(vi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=li,l=!1){let f=this.elements,u=2*r/(e-t),p=2*r/(i-s),c=(e+t)/(e-t),h=(i+s)/(i-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===li)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ar)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=u,f[4]=0,f[8]=c,f[12]=0,f[1]=0,f[5]=p,f[9]=h,f[13]=0,f[2]=0,f[6]=0,f[10]=d,f[14]=x,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=li,l=!1){let f=this.elements,u=2/(e-t),p=2/(i-s),c=-(e+t)/(e-t),h=-(i+s)/(i-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===li)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ar)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=u,f[4]=0,f[8]=0,f[12]=c,f[1]=0,f[5]=p,f[9]=0,f[13]=h,f[2]=0,f[6]=0,f[10]=d,f[14]=x,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ll.prototype.isMatrix4=!0;var se=Ll,dr=new D,vi=new se,i0=new D(0,0,0),s0=new D(1,1,1),gs=new D,yo=new D,ti=new D,zd=new se,kd=new Ae,mn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],f=s[5],u=s[9],p=s[2],c=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,f),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(c,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,f),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,Hd=new D,ur=new Ae,Zi=new se,Mo=new D,sa=new D,a0=new D,o0=new Ae,Gd=new D(1,0,0),Vd=new D(0,1,0),Wd=new D(0,0,1),qd={type:"added"},l0={type:"removed"},pr={type:"childadded",child:null},hf={type:"childremoved",child:null},df=!0,uf=!0,Cn=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new mn,i=new Ae,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new oe}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=df,this.matrixWorldAutoUpdate=uf,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mo.copy(t):Mo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(sa,Mo,this.up):Zi.lookAt(Mo,sa,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Zi),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qd),pr.child=t,this.dispatchEvent(pr),pr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),hf.child=t,this.dispatchEvent(hf),hf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qd),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,u=l.length;f<u;f++){let p=l[f];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),f=a(t.textures),u=a(t.images),p=a(t.shapes),c=a(t.skeletons),h=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),f.length>0&&(i.textures=f),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),c.length>0&&(i.skeletons=c),h.length>0&&(i.animations=h),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let f in o){let u=o[f];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),df}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),df=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uf=t}};Cn.DEFAULT_UP=new D(0,1,0);var je=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(f,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],c=u.position.distanceTo(p.position),h=.02,d=.005;f.inputState.pinching&&c>h+d?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&c<=h-d&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function pf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=Km(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=pf(a,r,t+1/3),this.g=pf(a,r,t),this.b=pf(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return we.workingToColorSpace(On.copy(this),t),Math.round(pe(On.r*255,0,255))*65536+Math.round(pe(On.g*255,0,255))*256+Math.round(pe(On.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,f,u=(o+a)/2;if(o===a)l=0,f=0;else{let p=a-o;switch(f=u<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=f,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=An){we.workingToColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Bs),_i.s===0&&(_i.h=Bs.h),Bs.s===0&&(Bs.h=_i.h);let i=af(_i.h,Bs.h,e),s=af(_i.s,Bs.s,e),r=af(_i.l,Bs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new zt;zt.NAMES=ju;var ya=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oi=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new D,$i=new D,mf=new D,Ji=new D,mr=new D,gr=new D,Xd=new D,gf=new D,xf=new D,vf=new D,_f=new Be,yf=new Be,Mf=new Be,Ma=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yi.subVectors(s,e),$i.subVectors(i,e),mf.subVectors(t,e);let a=yi.dot(yi),o=yi.dot($i),l=yi.dot(mf),f=$i.dot($i),u=$i.dot(mf),p=a*f-o*o;if(p===0)return r.set(0,0,0),null;let c=1/p,h=(f*l-o*u)*c,d=(a*u-o*l)*c;return r.set(1-h-d,d,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return _f.setScalar(0),yf.setScalar(0),Mf.setScalar(0),_f.fromBufferAttribute(t,e),yf.fromBufferAttribute(t,i),Mf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_f,r.x),a.addScaledVector(yf,r.y),a.addScaledVector(Mf,r.z),a}static isFrontFacing(t,e,i,s){return yi.subVectors(i,e),$i.subVectors(t,e),yi.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),yi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;mr.subVectors(s,i),gr.subVectors(r,i),gf.subVectors(t,i);let l=mr.dot(gf),f=gr.dot(gf);if(l<=0&&f<=0)return e.copy(i);xf.subVectors(t,s);let u=mr.dot(xf),p=gr.dot(xf);if(u>=0&&p<=u)return e.copy(s);let c=l*p-u*f;if(c<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(mr,a);vf.subVectors(t,r);let h=mr.dot(vf),d=gr.dot(vf);if(d>=0&&h<=d)return e.copy(r);let x=h*f-l*d;if(x<=0&&f>=0&&d<=0)return o=f/(f-d),e.copy(i).addScaledVector(gr,o);let m=u*d-h*p;if(m<=0&&p-u>=0&&h-d>=0)return Xd.subVectors(r,s),o=(p-u)/(p-u+(h-d)),e.copy(s).addScaledVector(Xd,o);let g=1/(m+x+c);return a=x*g,o=c*g,e.copy(i).addScaledVector(mr,a).addScaledVector(gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ra),So.subVectors(this.max,ra),xr.subVectors(t.a,ra),vr.subVectors(t.b,ra),_r.subVectors(t.c,ra),!bf(f0,xr,vr,_r,So)))return!1;xs.subVectors(vr,xr),vs.subVectors(_r,vr),zs.subVectors(xr,_r);let e=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-zs.z,zs.y,xs.z,0,-xs.x,vs.z,0,-vs.x,zs.z,0,-zs.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-zs.y,zs.x,0];return bf(e,xr,vr,_r,So)?(wo.crossVectors(xs,vs),e=[wo.x,wo.y,wo.z],bf(e,xr,vr,_r,So)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new D,new D,new D,new D,new D,new D,new D,new D],Mi=new D,bo=new Bi,xr=new D,vr=new D,_r=new D,xs=new D,vs=new D,zs=new D,ra=new D,So=new D,wo=new D,ks=new D,f0=[1,0,0,0,1,0,0,0,1];function bf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ks.fromArray(n,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),f=e.dot(ks),u=i.dot(ks);if(Math.max(-Math.max(l,f,u),Math.min(l,f,u))>o)return!1}return!0}var pn=new D,Eo=new pt,h0=0,$e=class extends Fi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qm(t,this.array)}};var Pr=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lr=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},d0=new Bi,aa=new D,Sf=new D,ts=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):d0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Sf)),this.expandByPoint(aa.copy(t.center).sub(Sf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},u0=0,oi=new se,wf=new Cn,yr=new D,ei=new Bi,oa=new Bi,Di=new D,To=new D,Ao=new D,me=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zm(t)?Lr:Pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return wf.lookAt(t),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,ei.min),Ao.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(To.addVectors(ei.min,oa.min),Ao.addVectors(ei.max,oa.max),ei.expandByPoint(To),ei.expandByPoint(Ao)):(ei.expandByPoint(oa.min),ei.expandByPoint(oa.max))}ei.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let f=0,u=o.count;f<u;f++)Di.fromBufferAttribute(o,f),l&&(yr.fromBufferAttribute(t,f),Di.add(yr)),s=Math.max(s,i.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $e(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],f=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new D,l[A]=new D;let u=new D,p=new D,c=new D,h=new pt,d=new pt,x=new pt,m=new D,g=new D;function _(A,E,P){f[A]=f[E]=f[P]=1,u.fromBufferAttribute(i,A),p.fromBufferAttribute(i,E),c.fromBufferAttribute(i,P),h.fromBufferAttribute(r,A),d.fromBufferAttribute(r,E),x.fromBufferAttribute(r,P),p.sub(u),c.sub(u),d.sub(h),x.sub(h);let B=1/(d.x*x.y-x.x*d.y);isFinite(B)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(c,-d.y).multiplyScalar(B),g.copy(c).multiplyScalar(d.x).addScaledVector(p,-x.x).multiplyScalar(B),o[A].add(m),o[E].add(m),o[P].add(m),l[A].add(g),l[E].add(g),l[P].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,E=b.length;A<E;++A){let P=b[A],B=P.start,N=P.count;for(let q=B,C=Math.min(t.count,B+N);q<C;q+=3)_(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let y=new D,w=new D,M=new D,v=new D;function S(A){M.fromBufferAttribute(s,A),v.copy(M);let E=o[A];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),w.crossVectors(v,E);let B=w.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,B)}for(let A=0,E=i.count;A<E;++A)f[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,h=i.count;c<h;c++)i.setXYZ(c,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,f=new D,u=new D,p=new D;if(t)for(let c=0,h=t.count;c<h;c+=3){let d=t.getX(c+0),x=t.getX(c+1),m=t.getX(c+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),f.fromBufferAttribute(i,m),o.add(u),l.add(u),f.add(u),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,f.x,f.y,f.z)}else for(let c=0,h=e.count;c<h;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(c+0,u.x,u.y,u.z),i.setXYZ(c+1,u.x,u.y,u.z),i.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(o,l){let f=o.array,u=o.itemSize,p=o.normalized,c=new f.constructor(l.length*u),h=0,d=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let g=0;g<u;g++)c[d++]=f[h++]}return new $e(c,u,p)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],f=t(l,i);e.setAttribute(o,f)}let r=this.morphAttributes;for(let o in r){let l=[],f=r[o];for(let u=0,p=f.length;u<p;u++){let c=f[u],h=t(c,i);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(t[f]=l[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let f=i[l];t.data.attributes[l]=f.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],u=[];for(let p=0,c=f.length;p<c;p++){let h=f[p];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let u=s[f];this.setAttribute(f,u.clone(e))}let r=t.morphAttributes;for(let f in r){let u=[],p=r[f];for(let c=0,h=p.length;c<h;c++)u.push(p[c].clone(e));this.morphAttributes[f]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,u=a.length;f<u;f++){let p=a[f];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ef=new D,p0=new D,m0=new oe,bi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ef.subVectors(i,e).cross(p0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ef),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||m0.getNormalMatrix(t),s=this.coplanarPoint(Ef).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},g0=0,es=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=zr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yf,this.blendDst=Wa,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ji=new D,Tf=new D,Ro=new D,Co=new D,ba=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tf.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Co.copy(this.origin).sub(Tf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ro),o=Co.dot(this.direction),l=-Co.dot(Ro),f=Co.lengthSq(),u=Math.abs(1-a*a),p,c,h,d;if(u>0)if(p=a*l-o,c=a*o-l,d=r*u,p>=0)if(c>=-d)if(c<=d){let x=1/u;p*=x,c*=x,h=p*(p+a*c+2*o)+c*(a*p+c+2*l)+f}else c=r,p=Math.max(0,-(a*c+o)),h=-p*p+c*(c+2*l)+f;else c=-r,p=Math.max(0,-(a*c+o)),h=-p*p+c*(c+2*l)+f;else c<=-d?(p=Math.max(0,-(-a*r+o)),c=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+c*(c+2*l)+f):c<=d?(p=0,c=Math.min(Math.max(-r,-l),r),h=c*(c+2*l)+f):(p=Math.max(0,-(a*r+o)),c=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+c*(c+2*l)+f);else c=a>0?-r:r,p=Math.max(0,-(a*c+o)),h=-p*p+c*(c+2*l)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Tf).addScaledVector(Ro,c),h}intersectSphere(t,e){if(t.radius<0)return null;ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,f=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,c=this.origin;return f>=0?(i=(t.min.x-c.x)*f,s=(t.max.x-c.x)*f):(i=(t.max.x-c.x)*f,s=(t.min.x-c.x)*f),u>=0?(r=(t.min.y-c.y)*u,a=(t.max.y-c.y)*u):(r=(t.max.y-c.y)*u,a=(t.min.y-c.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-c.z)*p,l=(t.max.z-c.z)*p):(o=(t.max.z-c.z)*p,l=(t.min.z-c.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,f=o.y,u=o.z,p=t.x-a.x,c=t.y-a.y,h=t.z-a.z,d=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,b=i.z-a.z,y=Math.abs(l),w=Math.abs(f),M=Math.abs(u),v,S,A,E,P,B,N,q,C,U,L,V;if(y>=w&&y>=M?(A=l,B=p,C=d,V=g,l>=0?(v=f,S=u,E=c,P=h,N=x,q=m,U=_,L=b):(v=u,S=f,E=h,P=c,N=m,q=x,U=b,L=_)):w>=M?(A=f,B=c,C=x,V=_,f>=0?(v=u,S=l,E=h,P=p,N=m,q=d,U=b,L=g):(v=l,S=u,E=p,P=h,N=d,q=m,U=g,L=b)):(A=u,B=h,C=m,V=b,u>=0?(v=l,S=f,E=p,P=c,N=d,q=x,U=g,L=_):(v=f,S=l,E=c,P=p,N=x,q=d,U=_,L=g)),A===0)return null;let z=v/A,$=S/A,J=1/A,K=E-z*B,nt=P-$*B,G=N-z*C,Z=q-$*C,Y=U-z*V,F=L-$*V,H=Y*Z-F*G,it=K*F-nt*Y,ot=G*nt-Z*K;if(s){if(H<0||it<0||ot<0)return null}else if((H<0||it<0||ot<0)&&(H>0||it>0||ot>0))return null;let rt=H+it+ot;if(rt===0)return null;let vt=J*(H*B+it*C+ot*V);return(rt>0?vt<0:vt>0)?null:this.at(vt/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yd=new se,Hs=new ba,Io=new ts,Zd=new D,Po=new D,Lo=new D,Do=new D,$d=new D,Jd=new D,Kd=new D,No=new pt,Uo=new pt,Fo=new pt,Af=new Be,Oo=new Be,jd=new D,Bo=new D,Qt=class extends Cn{constructor(t=new me,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Oo.setScalar(0);for(let f=0,u=a.length;f<u;f++){let p=l[f];p!==0&&(Af.fromBufferAttribute(a[f],e),o?Oo.addScaledVector(Af,p):Oo.addScaledVector(Af.sub(i),p))}i.add(Oo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(Io.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Io,Zd)===null||Hs.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Yd.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(Yd),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,f=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,c=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=c.length;d<x;d++){let m=c[d],g=a[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,w=b;y<w;y+=3){let M=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=zo(this,g,t,i,f,u,p,M,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=d,g=x;m<g;m+=3){let _=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=zo(this,a,t,i,f,u,p,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=c.length;d<x;d++){let m=c[d],g=a[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,w=b;y<w;y+=3){let M=y,v=y+1,S=y+2;s=zo(this,g,t,i,f,u,p,M,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=d,g=x;m<g;m+=3){let _=m,b=m+1,y=m+2;s=zo(this,a,t,i,f,u,p,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function x0(n,t,e,i,s,r,a,o){let l;if(t.side===Pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ts,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(Bo);return f<e.near||f>e.far?null:{distance:f,point:Bo.clone(),object:n}}function zo(n,t,e,i,s,r,a,o,l,f){n.getVertexAttribute("position",o,Po),n.getVertexAttribute("position",l,Lo),n.getVertexAttribute("position",f,Do);let u=x0(n,t,e,i,Po,Lo,Do,jd);if(u){let p=new D;Ma.getBarycoord(jd,Po,Lo,Do,p),s&&(n.getVertexAttribute("uv",o,No),n.getVertexAttribute("uv",l,Uo),n.getVertexAttribute("uv",f,Fo),u.uv=new pt().addScaledVector(No,p.x).addScaledVector(Uo,p.y).addScaledVector(Fo,p.z)),r&&(n.getVertexAttribute("uv1",o,No),n.getVertexAttribute("uv1",l,Uo),n.getVertexAttribute("uv1",f,Fo),u.uv1=new pt().addScaledVector(No,p.x).addScaledVector(Uo,p.y).addScaledVector(Fo,p.z)),a&&(n.getVertexAttribute("normal",o,$d),n.getVertexAttribute("normal",l,Jd),n.getVertexAttribute("normal",f,Kd),u.normal=new D().addScaledVector($d,p.x).addScaledVector(Jd,p.y).addScaledVector(Kd,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:f,normal:new D,materialIndex:0};Ma.getNormal(Po,Lo,Do,c.normal),u.face=c,u.barycoord=p}return u}var ns=class extends Wn{constructor(t=null,e=1,i=1,s,r,a,o,l,f=sn,u=sn,p,c){super(null,a,o,l,f,u,s,r,p,c),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends $e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new se,Qd=new se,ko=[],tu=new Bi,v0=new se,la=new Qt,ca=new ts,_n=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,v0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mr),tu.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mr),ca.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),Qd.multiplyMatrices(i,Mr),la.matrixWorld=Qd,la.raycast(t,ko);for(let a=0,o=ko.length;a<o;a++){let l=ko[a];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(s*this.count),s,this.count,zl,qn));let r=this.morphTexture.source.data.data,a=0;for(let f=0;f<i.length;f++)a+=i[f];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new ts,_0=new pt(.5,.5),Ho=new D,ys=class{constructor(t=new bi,e=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=li,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],f=r[3],u=r[4],p=r[5],c=r[6],h=r[7],d=r[8],x=r[9],m=r[10],g=r[11],_=r[12],b=r[13],y=r[14],w=r[15];if(s[0].setComponents(f-a,h-u,g-d,w-_).normalize(),s[1].setComponents(f+a,h+u,g+d,w+_).normalize(),s[2].setComponents(f+o,h+p,g+x,w+b).normalize(),s[3].setComponents(f-o,h-p,g-x,w-b).normalize(),i)s[4].setComponents(l,c,m,y).normalize(),s[5].setComponents(f-l,h-c,g-m,w-y).normalize();else if(s[4].setComponents(f-l,h-c,g-m,w-y).normalize(),e===li)s[5].setComponents(f+l,h+c,g+m,w+y).normalize();else if(e===Ar)s[5].setComponents(l,c,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=_0.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new se,fl=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ys),i[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ys),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var hl=class extends es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nu=new se,Ff=new ba,Go=new ts,Vo=new D,is=class extends Cn{constructor(t=new me,e=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;nu.copy(s).invert(),Ff.copy(t.ray).applyMatrix4(nu);let o=r/s.getMaxScaleOnAxis(),l=o*o,f=i.index,p=i.attributes.position;if(f!==null){let c=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let d=c,x=h;d<x;d++){let m=f.getX(d);Vo.fromBufferAttribute(p,m),iu(Vo,m,l,s,t,e,this)}}else{let c=Math.max(0,a.start),h=Math.min(p.count,a.start+a.count);for(let d=c,x=h;d<x;d++)Vo.fromBufferAttribute(p,d),iu(Vo,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function iu(n,t,e,i,s,r,a){let o=Ff.distanceSqToPoint(n);if(o<e){let l=new D;Ff.closestPointToPoint(n,l),l.applyMatrix4(i);let f=s.ray.origin.distanceTo(l);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Sa=class extends Wn{constructor(t=[],e=os,i,s,r,a,o,l,f,u){super(t,e,i,s,r,a,o,l,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends Wn{constructor(t,e,i,s,r,a,o,l,f){super(t,e,i,s,r,a,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends Wn{constructor(t,e,i=Si,s,r,a,o=sn,l=sn,f,u=Ui,p=1){if(u!==Ui&&u!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:p};super(c,s,r,a,o,l,u,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends ss{constructor(t,e=Si,i=os,s,r,a=sn,o=sn,l,f=Ui){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,f),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ta=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class n extends me{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],f=[],u=[],p=[],c=0,h=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,s,a,2),d("x","z","y",1,-1,t,i,-e,s,a,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(p,2));function d(x,m,g,_,b,y,w,M,v,S,A){let E=y/v,P=w/S,B=y/2,N=w/2,q=M/2,C=v+1,U=S+1,L=0,V=0,z=new D;for(let $=0;$<U;$++){let J=$*P-N;for(let K=0;K<C;K++){let nt=K*E-B;z[x]=nt*_,z[m]=J*b,z[g]=q,f.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[g]=M>0?1:-1,u.push(z.x,z.y,z.z),p.push(K/v),p.push(1-$/S),L+=1}}for(let $=0;$<S;$++)for(let J=0;J<v;J++){let K=c+J+C*$,nt=c+J+C*($+1),G=c+(J+1)+C*($+1),Z=c+(J+1)+C*$;l.push(K,nt,Z),l.push(nt,G,Z),V+=6}o.addGroup(h,V,A),h+=V,c+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ni=class n extends me{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],f=[],u=e/2,p=Math.PI/2*t,c=e,h=2*p+c,d=i*2+r,x=s+1,m=new D,g=new D;for(let _=0;_<=d;_++){let b=0,y=0,w=0,M=0;if(_<=i){let A=_/i,E=A*Math.PI/2;y=-u-t*Math.cos(E),w=t*Math.sin(E),M=-t*Math.cos(E),b=A*p}else if(_<=i+r){let A=(_-i)/r;y=-u+A*e,w=t,M=0,b=p+A*c}else{let A=(_-i-r)/i,E=A*Math.PI/2;y=u+t*Math.sin(E),w=t*Math.cos(E),M=t*Math.sin(E),b=p+c+A*p}let v=Math.max(0,Math.min(1,b/h)),S=0;_===0?S=-.5/s:_===d&&(S=.5/s);for(let A=0;A<=s;A++){let E=A/s,P=E*Math.PI*2,B=Math.sin(P),N=Math.cos(P);g.x=-w*N,g.y=y,g.z=w*B,o.push(g.x,g.y,g.z),m.set(-w*N,M,w*B),m.normalize(),l.push(m.x,m.y,m.z),f.push(E+S,v)}if(_>0){let A=(_-1)*x;for(let E=0;E<s;E++){let P=A+E,B=A+E+1,N=_*x+E,q=_*x+E+1;a.push(P,B,N),a.push(B,q,N)}}}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Aa=class n extends me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],f=new D,u=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,c=3;p<=e;p++,c+=3){let h=i+p/e*s;f.x=t*Math.cos(h),f.y=t*Math.sin(h),a.push(f.x,f.y,f.z),o.push(0,0,1),u.x=(a[c]/t+1)/2,u.y=(a[c+1]/t+1)/2,l.push(u.x,u.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nr=class n extends me{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let f=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],c=[],h=[],d=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2));function _(){let y=new D,w=new D,M=0,v=(e-t)/i;for(let S=0;S<=r;S++){let A=[],E=S/r,P=E*(e-t)+t;for(let B=0;B<=s;B++){let N=B/s,q=N*l+o,C=Math.sin(q),U=Math.cos(q);w.x=P*C,w.y=-E*i+m,w.z=P*U,p.push(w.x,w.y,w.z),y.set(C,v,U).normalize(),c.push(y.x,y.y,y.z),h.push(N,1-E),A.push(d++)}x.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let E=x[A][S],P=x[A+1][S],B=x[A+1][S+1],N=x[A][S+1];(t>0||A!==0)&&(u.push(E,P,N),M+=3),(e>0||A!==r-1)&&(u.push(P,B,N),M+=3)}f.addGroup(g,M,0),g+=M}function b(y){let w=d,M=new pt,v=new D,S=0,A=y===!0?t:e,E=y===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,m*E,0),c.push(0,E,0),h.push(.5,.5),d++;let P=d;for(let B=0;B<=s;B++){let q=B/s*l+o,C=Math.cos(q),U=Math.sin(q);v.x=A*U,v.y=m*E,v.z=A*C,p.push(v.x,v.y,v.z),c.push(0,E,0),M.x=C*.5+.5,M.y=U*.5*E+.5,h.push(M.x,M.y),d++}for(let B=0;B<s;B++){let N=w+B,q=P+B;y===!0?u.push(q,q+1,N):u.push(q+1,q,N),S+=3}f.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rs=class n extends Nr{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dl=class n extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),f(i),u(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new D,y=new D,w=new D;for(let M=0;M<e.length;M+=3)h(e[M+0],b),h(e[M+1],y),h(e[M+2],w),l(b,y,w,_)}function l(_,b,y,w){let M=w+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let A=_.clone().lerp(y,S/M),E=b.clone().lerp(y,S/M),P=M-S;for(let B=0;B<=P;B++)B===0&&S===M?v[S][B]=A:v[S][B]=A.clone().lerp(E,B/P)}for(let S=0;S<M;S++)for(let A=0;A<2*(M-S)-1;A++){let E=Math.floor(A/2);A%2===0?(c(v[S][E+1]),c(v[S+1][E]),c(v[S][E])):(c(v[S][E+1]),c(v[S+1][E+1]),c(v[S+1][E]))}}function f(_){let b=new D;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let _=new D;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(y,1-w)}d(),p()}function p(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],w=a[_+4],M=Math.max(b,y,w),v=Math.min(b,y,w);M>.9&&v<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function c(_){r.push(_.x,_.y,_.z)}function h(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function d(){let _=new D,b=new D,y=new D,w=new D,M=new pt,v=new pt,S=new pt;for(let A=0,E=0;A<r.length;A+=9,E+=6){_.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),M.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),w.copy(_).add(b).add(y).divideScalar(3);let P=m(w);x(M,E+0,_,P),x(v,E+2,b,P),x(S,E+4,y,P)}}function x(_,b,y,w){w<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,f;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),f=i[s]-a,f<0)o=s+1;else if(f>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],c=i[s+1]-u,h=(a-u)/c;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new se;for(let h=0;h<=t;h++){let d=h/t;s[h]=this.getTangentAt(d,new D)}r[0]=new D,a[0]=new D;let f=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=f&&(f=u,i.set(1,0,0)),p<=f&&(f=p,i.set(0,1,0)),c<=f&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(pe(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,d))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(pe(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],h*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends ii{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),c=l-this.aX,h=f-this.aY;l=c*u-h*p+this.aX,f=c*p+h*u+this.aY}return i.set(l,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends Ur{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,f){s(a,o,f*(o-r),f*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,f,u,p){let c=(a-r)/f-(o-r)/(f+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+p)+(l-o)/p;c*=u,h*=u,s(a,o,c,h)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var su=new D,ru=new D,Rf=new xh,Cf=new xh,If=new xh,ki=class extends ii{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let f,u;this.closed||o>0?f=s[(o-1)%r]:(ru.subVectors(s[0],s[1]).add(s[0]),f=ru);let p=s[o%r],c=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(su.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=su),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(f.distanceToSquared(p),h),x=Math.pow(p.distanceToSquared(c),h),m=Math.pow(c.distanceToSquared(u),h);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),Rf.initNonuniformCatmullRom(f.x,p.x,c.x,u.x,d,x,m),Cf.initNonuniformCatmullRom(f.y,p.y,c.y,u.y,d,x,m),If.initNonuniformCatmullRom(f.z,p.z,c.z,u.z,d,x,m)}else this.curveType==="catmullrom"&&(Rf.initCatmullRom(f.x,p.x,c.x,u.x,this.tension),Cf.initCatmullRom(f.y,p.y,c.y,u.y,this.tension),If.initCatmullRom(f.z,p.z,c.z,u.z,this.tension));return i.set(Rf.calc(l),Cf.calc(l),If.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function au(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function y0(n,t){let e=1-n;return e*e*t}function M0(n,t){return 2*(1-n)*n*t}function b0(n,t){return n*n*t}function ha(n,t,e,i){return y0(n,t)+M0(n,e)+b0(n,i)}function S0(n,t){let e=1-n;return e*e*e*t}function w0(n,t){let e=1-n;return 3*e*e*n*t}function E0(n,t){return 3*(1-n)*n*n*t}function T0(n,t){return n*n*n*t}function da(n,t,e,i,s){return S0(n,t)+w0(n,e)+E0(n,i)+T0(n,s)}var Ra=class extends ii{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends ii{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y),da(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends ii{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends ii{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends ii{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ha(t,s.x,r.x,a.x),ha(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends ii{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ha(t,s.x,r.x,a.x),ha(t,s.y,r.y,a.y),ha(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],f=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(au(o,l.x,f.x,u.x,p.x),au(o,l.y,f.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:ki,CubicBezierCurve:Ra,CubicBezierCurve3:pl,EllipseCurve:Ur,LineCurve:Ca,LineCurve3:ml,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:Pa,SplineCurve:La}),xl=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),f=l===0?0:1-a/l;return o.getPointAt(f,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let f=0;f<l.length;f++){let u=l[f];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new gl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qs=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ca(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ia(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ra(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new La(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let f=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+f,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let f=new Ur(t,e,i,s,r,a,o,l);if(this.curves.length>0){let p=f.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(f);let u=f.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ms=class extends qs{constructor(t){super(t),this.uuid=Hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new qs().fromJSON(s))}return this}};function A0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Qu(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,f;if(i&&(r=L0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,p=l;for(let c=e;c<s;c+=e){let h=n[c],d=n[c+1];h<o&&(o=h),d<l&&(l=d),h>u&&(u=h),d>p&&(p=d)}f=Math.max(u-o,p-l),f=f!==0?32767/f:0}return Da(r,a,e,o,l,f,0),a}function Qu(n,t,e,i,s){let r;if(s===V0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=ou(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=ou(a/i|0,n[a],n[a+1],r);return r&&Fr(r,r.next)&&(Ua(r),r=r.next),r}function Xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Fr(e,e.next)||nn(e.prev,e,e.next)===0)){if(Ua(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Da(n,t,e,i,s,r,a){if(!n)return;!a&&r&&O0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,f=n.next;if(r?C0(n,i,s,r):R0(n)){t.push(l.i,n.i,f.i),Ua(n),n=f.next,o=f.next;continue}if(n=f,n===o){a?a===1?(n=I0(Xs(n),t),Da(n,t,e,i,s,r,2)):a===2&&P0(n,t,e,i,s,r):Da(Xs(n),t,e,i,s,r,1);break}}}function R0(n){let t=n.prev,e=n,i=n.next;if(nn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,f=i.y,u=Math.min(s,r,a),p=Math.min(o,l,f),c=Math.max(s,r,a),h=Math.max(o,l,f),d=i.next;for(;d!==t;){if(d.x>=u&&d.x<=c&&d.y>=p&&d.y<=h&&fa(s,o,r,l,a,f,d.x,d.y)&&nn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function C0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,f=a.x,u=s.y,p=r.y,c=a.y,h=Math.min(o,l,f),d=Math.min(u,p,c),x=Math.max(o,l,f),m=Math.max(u,p,c),g=Of(h,d,t,e,i),_=Of(x,m,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=g&&y&&y.z<=_;){if(b.x>=h&&b.x<=x&&b.y>=d&&b.y<=m&&b!==s&&b!==a&&fa(o,u,l,p,f,c,b.x,b.y)&&nn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=h&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&fa(o,u,l,p,f,c,y.x,y.y)&&nn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=h&&b.x<=x&&b.y>=d&&b.y<=m&&b!==s&&b!==a&&fa(o,u,l,p,f,c,b.x,b.y)&&nn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=h&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&fa(o,u,l,p,f,c,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function I0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Fr(i,s)&&ep(i,e,e.next,s)&&Na(i,s)&&Na(s,i)&&(t.push(i.i,e.i,s.i),Ua(e),Ua(e.next),e=n=s),e=e.next}while(e!==n);return Xs(e)}function P0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&k0(a,o)){let l=np(a,o);a=Xs(a,a.next),l=Xs(l,l.next),Da(a,t,e,i,s,r,0),Da(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function L0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,f=Qu(n,o,l,i,!1);f===f.next&&(f.steiner=!0),s.push(z0(f))}s.sort(D0);for(let r=0;r<s.length;r++)e=N0(s[r],e);return e}function D0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function N0(n,t){let e=U0(n,t);if(!e)return t;let i=np(e,n);return Xs(i,i.next),Xs(e,e.next)}function U0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Fr(n,e))return e;do{if(Fr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,f=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&tp(s<f?i:r,s,l,f,s<f?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);Na(e,n)&&(p<u||p===u&&(e.x>a.x||e.x===a.x&&F0(a,e)))&&(a=e,u=p)}e=e.next}while(e!==o);return a}function F0(n,t){return nn(n.prev,n,t.prev)<0&&nn(t.next,n,n.next)<0}function O0(n,t,e,i){let s=n;do s.z===0&&(s.z=Of(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,B0(s)}function B0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let f=0;f<e&&(o++,a=a.nextZ,!!a);f++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Of(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function z0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function tp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function fa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&tp(n,t,e,i,s,r,a,o)}function k0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!H0(n,t)&&(Na(n,t)&&Na(t,n)&&G0(n,t)&&(nn(n.prev,n,t.prev)||nn(n,t.prev,t))||Fr(n,t)&&nn(n.prev,n,n.next)>0&&nn(t.prev,t,t.next)>0)}function nn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Fr(n,t){return n.x===t.x&&n.y===t.y}function ep(n,t,e,i){let s=qo(nn(n,t,e)),r=qo(nn(n,t,i)),a=qo(nn(e,i,n)),o=qo(nn(e,i,t));return!!(s!==r&&a!==o||s===0&&Wo(n,e,t)||r===0&&Wo(n,i,t)||a===0&&Wo(e,n,i)||o===0&&Wo(e,t,i))}function Wo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qo(n){return n>0?1:n<0?-1:0}function H0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ep(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Na(n,t){return nn(n.prev,n,n.next)<0?nn(n,t,n.next)>=0&&nn(n,n.prev,t)>=0:nn(n,t,n.prev)<0||nn(n,n.next,t)<0}function G0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function np(n,t){let e=Bf(n.i,n.x,n.y),i=Bf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ou(n,t,e,i){let s=Bf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var zf=class{static triangulate(t,e,i=2){return A0(t,e,i)}},Vs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lu(t),cu(i,t);let a=t.length;e.forEach(lu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,cu(i,e[l]);let o=zf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ys=class n extends me{constructor(t=new Ms([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let f=t[o];a(f)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let l=[],f=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:W0,b,y=!1,w,M,v,S;if(g){b=g.getSpacedPoints(u),y=!0,c=!1;let et=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,et),M=new D,v=new D,S=new D}c||(m=0,h=0,d=0,x=0);let A=o.extractPoints(f),E=A.shape,P=A.holes;!Vs.isClockWise(E)&&(E=E.reverse());for(let et=0,ut=P.length;et<ut;et++){let ht=P[et];Vs.isClockWise(ht)&&(P[et]=ht.reverse())}function N(et){let ht=10000000000000001e-36,It=et[0];for(let Mt=1;Mt<=et.length;Mt++){let le=Mt%et.length,Yt=et[le],xe=Yt.x-It.x,be=Yt.y-It.y,Le=xe*xe+be*be,X=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(It.x),Math.abs(It.y)),dn=ht*X*X;if(Le<=dn){et.splice(le,1),Mt--;continue}It=Yt}}N(E),P.forEach(N);let q=P.length,C=E;for(let et=0;et<q;et++){let ut=P[et];E=E.concat(ut)}function U(et,ut,ht){return ut||ee("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ut,ht)}let L=E.length;function V(et,ut,ht){let It,Mt,le,Yt=et.x-ut.x,xe=et.y-ut.y,be=ht.x-et.x,Le=ht.y-et.y,X=Yt*Yt+xe*xe,dn=Yt*Le-xe*be;if(Math.abs(dn)>Number.EPSILON){let ve=Math.sqrt(X),He=Math.sqrt(be*be+Le*Le),bt=ut.x-xe/ve,an=ut.y+Yt/ve,te=ht.x-Le/He,ae=ht.y+be/He,I=((te-bt)*Le-(ae-an)*be)/(Yt*Le-xe*be);It=bt+Yt*I-et.x,Mt=an+xe*I-et.y;let T=It*It+Mt*Mt;if(T<=2)return new pt(It,Mt);le=Math.sqrt(T/2)}else{let ve=!1;Yt>Number.EPSILON?be>Number.EPSILON&&(ve=!0):Yt<-Number.EPSILON?be<-Number.EPSILON&&(ve=!0):Math.sign(xe)===Math.sign(Le)&&(ve=!0),ve?(It=-xe,Mt=Yt,le=Math.sqrt(X)):(It=Yt,Mt=xe,le=Math.sqrt(X/2))}return new pt(It/le,Mt/le)}let z=[];for(let et=0,ut=C.length,ht=ut-1,It=et+1;et<ut;et++,ht++,It++)ht===ut&&(ht=0),It===ut&&(It=0),z[et]=V(C[et],C[ht],C[It]);let $=[],J,K=z.concat();for(let et=0,ut=q;et<ut;et++){let ht=P[et];J=[];for(let It=0,Mt=ht.length,le=Mt-1,Yt=It+1;It<Mt;It++,le++,Yt++)le===Mt&&(le=0),Yt===Mt&&(Yt=0),J[It]=V(ht[It],ht[le],ht[Yt]);$.push(J),K=K.concat(J)}let nt;if(m===0)nt=Vs.triangulateShape(C,P);else{let et=[],ut=[];for(let ht=0;ht<m;ht++){let It=ht/m,Mt=h*Math.cos(It*Math.PI/2),le=d*Math.sin(It*Math.PI/2)+x;for(let Yt=0,xe=C.length;Yt<xe;Yt++){let be=U(C[Yt],z[Yt],le);it(be.x,be.y,-Mt),It===0&&et.push(be)}for(let Yt=0,xe=q;Yt<xe;Yt++){let be=P[Yt];J=$[Yt];let Le=[];for(let X=0,dn=be.length;X<dn;X++){let ve=U(be[X],J[X],le);it(ve.x,ve.y,-Mt),It===0&&Le.push(ve)}It===0&&ut.push(Le)}}nt=Vs.triangulateShape(et,ut)}let G=nt.length,Z=d+x;for(let et=0;et<L;et++){let ut=c?U(E[et],K[et],Z):E[et];y?(v.copy(w.normals[0]).multiplyScalar(ut.x),M.copy(w.binormals[0]).multiplyScalar(ut.y),S.copy(b[0]).add(v).add(M),it(S.x,S.y,S.z)):it(ut.x,ut.y,0)}for(let et=1;et<=u;et++)for(let ut=0;ut<L;ut++){let ht=c?U(E[ut],K[ut],Z):E[ut];y?(v.copy(w.normals[et]).multiplyScalar(ht.x),M.copy(w.binormals[et]).multiplyScalar(ht.y),S.copy(b[et]).add(v).add(M),it(S.x,S.y,S.z)):it(ht.x,ht.y,p/u*et)}for(let et=m-1;et>=0;et--){let ut=et/m,ht=h*Math.cos(ut*Math.PI/2),It=d*Math.sin(ut*Math.PI/2)+x;for(let Mt=0,le=C.length;Mt<le;Mt++){let Yt=U(C[Mt],z[Mt],It);it(Yt.x,Yt.y,p+ht)}for(let Mt=0,le=P.length;Mt<le;Mt++){let Yt=P[Mt];J=$[Mt];for(let xe=0,be=Yt.length;xe<be;xe++){let Le=U(Yt[xe],J[xe],It);y?it(Le.x,Le.y+b[u-1].y,b[u-1].x+ht):it(Le.x,Le.y,p+ht)}}}Y(),F();function Y(){let et=s.length/3;if(c){let ut=0,ht=L*ut;for(let It=0;It<G;It++){let Mt=nt[It];ot(Mt[2]+ht,Mt[1]+ht,Mt[0]+ht)}ut=u+m*2,ht=L*ut;for(let It=0;It<G;It++){let Mt=nt[It];ot(Mt[0]+ht,Mt[1]+ht,Mt[2]+ht)}}else{for(let ut=0;ut<G;ut++){let ht=nt[ut];ot(ht[2],ht[1],ht[0])}for(let ut=0;ut<G;ut++){let ht=nt[ut];ot(ht[0]+L*u,ht[1]+L*u,ht[2]+L*u)}}i.addGroup(et,s.length/3-et,0)}function F(){let et=s.length/3,ut=0;H(C,ut),ut+=C.length;for(let ht=0,It=P.length;ht<It;ht++){let Mt=P[ht];H(Mt,ut),ut+=Mt.length}i.addGroup(et,s.length/3-et,1)}function H(et,ut){let ht=et.length;for(;--ht>=0;){let It=ht,Mt=ht-1;Mt<0&&(Mt=et.length-1);for(let le=0,Yt=u+m*2;le<Yt;le++){let xe=L*le,be=L*(le+1),Le=ut+It+xe,X=ut+Mt+xe,dn=ut+Mt+be,ve=ut+It+be;rt(Le,X,dn,ve)}}}function it(et,ut,ht){l.push(et),l.push(ut),l.push(ht)}function ot(et,ut,ht){vt(et),vt(ut),vt(ht);let It=s.length/3,Mt=_.generateTopUV(i,s,It-3,It-2,It-1);Bt(Mt[0]),Bt(Mt[1]),Bt(Mt[2])}function rt(et,ut,ht,It){vt(et),vt(ut),vt(It),vt(ut),vt(ht),vt(It);let Mt=s.length/3,le=_.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);Bt(le[0]),Bt(le[1]),Bt(le[3]),Bt(le[1]),Bt(le[2]),Bt(le[3])}function vt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Bt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return q0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gl[s.type]().fromJSON(s)),new n(i,t.options)}},W0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],f=t[s*3],u=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(f,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],f=t[i*3],u=t[i*3+1],p=t[i*3+2],c=t[s*3],h=t[s*3+1],d=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-f)?[new pt(a,1-l),new pt(f,1-p),new pt(c,1-d),new pt(x,1-g)]:[new pt(o,1-l),new pt(u,1-p),new pt(h,1-d),new pt(m,1-g)]}};function q0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fa=class n extends dl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Oa=class n extends me{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=pe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],f=[],u=1/e,p=new D,c=new pt,h=new D,d=new D,x=new D,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,h.x=g*1,h.y=-m,h.z=g*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,h.x=g*1,h.y=-m,h.z=g*0,d.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(d)}for(let _=0;_<=e;_++){let b=i+_*u*s,y=Math.sin(b),w=Math.cos(b);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*y,p.y=t[M].y,p.z=t[M].x*w,a.push(p.x,p.y,p.z),c.x=_/e,c.y=M/(t.length-1),o.push(c.x,c.y);let v=l[3*M+0]*y,S=l[3*M+1],A=l[3*M+0]*w;f.push(v,S,A)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let y=b+_*t.length,w=y,M=y+t.length,v=y+t.length+1,S=y+1;r.push(w,M,S),r.push(v,S,M)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ke=class n extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),f=o+1,u=l+1,p=t/o,c=e/l,h=[],d=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*c-a;for(let b=0;b<f;b++){let y=b*p-r;d.push(y,-_,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let b=_+f*g,y=_+f*(g+1),w=_+1+f*(g+1),M=_+1+f*g;h.push(b,y,M),h.push(y,w,M)}this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ba=class n extends me{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],f=[],u=[],p=t,c=(e-t)/s,h=new D,d=new pt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;h.x=p*Math.cos(g),h.y=p*Math.sin(g),l.push(h.x,h.y,h.z),f.push(0,0,1),d.x=(h.x/e+1)/2,d.y=(h.y/e+1)/2,u.push(d.x,d.y)}p+=c}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,b=_,y=_+i+1,w=_+i+2,M=_+1;o.push(b,y,M),o.push(y,w,M)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var In=class n extends me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),f=0,u=[],p=new D,c=new D,h=[],d=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],b=g/i,y=a+b*o,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let A=S/e,E=s+A*r;p.x=-M*Math.cos(E),p.y=w,p.z=M*Math.sin(E),d.push(p.x,p.y,p.z),c.copy(p).normalize(),x.push(c.x,c.y,c.z),m.push(A+v,1-b),_.push(f++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let b=u[g][_+1],y=u[g][_],w=u[g+1][_],M=u[g+1][_+1];(g!==0||a>0)&&h.push(b,y,M),(g!==i-1||l<Math.PI)&&h.push(y,w,M)}this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zs=class n extends me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],f=[],u=[],p=[],c=new D,h=new D,d=new D;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let _=g/s*r;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),f.push(h.x,h.y,h.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(h,c).normalize(),u.push(d.x,d.y,d.z),p.push(g/s),p.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var za=class n extends me{constructor(t=new Pa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,f=new pt,u=new D,p=[],c=[],h=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),_(),g()}function m(b){u=t.getPointAt(b/e,u);let y=a.normals[b],w=a.binormals[b];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,S=Math.sin(v),A=-Math.cos(v);l.x=A*y.x+S*w.x,l.y=A*y.y+S*w.y,l.z=A*y.z+S*w.z,l.normalize(),c.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let w=(s+1)*(b-1)+(y-1),M=(s+1)*b+(y-1),v=(s+1)*b+y,S=(s+1)*(b-1)+y;d.push(w,M,S),d.push(M,v,S)}}function _(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)f.x=b/e,f.y=y/s,h.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(fu(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(fu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function zn(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function fu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function X0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var ip={clone:er,merge:zn},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=X0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vl=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zn=class extends Ee{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var _l=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Xo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Df,endingEnd:Df}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nf:r=t,o=2*e-i;break;case Uf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nf:a=t,l=2*i-e;break;case Uf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let f=(i-e)*.5,u=this.valueSize;this._weightPrev=f/(e-o),this._weightNext=f/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,u=this._offsetPrev,p=this._offsetNext,c=this._weightPrev,h=this._weightNext,d=(i-e)/(s-e),x=d*d,m=x*d,g=-c*m+2*c*x-c*d,_=(1+c)*m+(-1.5-2*c)*x+(-.5+c)*d+1,b=(-1-h)*m+(1.5+h)*x+.5*d,y=h*m-h*x;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+_*a[f+w]+b*a[l+w]+y*a[p+w];return r}},bl=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,u=(i-e)/(s-e),p=1-u;for(let c=0;c!==o;++c)r[c]=a[f+c]*p+a[l+c]*u;return r}},Sl=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends bs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let d=(i-e)/(s-e),x=1-d;for(let m=0;m!==o;++m)r[m]=a[f+m]*x+a[l+m]*d;return r}let c=o*2,h=t-1;for(let d=0;d!==o;++d){let x=a[f+d],m=a[l+d],g=h*c+d*2,_=p[g],b=p[g+1],y=t*c+d*2,w=u[y],M=u[y+1],v=J0(i,e,_,w,s);r[d]=sp(v,x,b,M,m)}return r}};function sp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function J0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=sp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=$0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Xo(t.settings)&&(i.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case al:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case Lf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Lf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Xo(this.settings)&&(hu(this.settings.inTangents,t),hu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Xo(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Jm(s))for(let o=0,l=s.length;o!==l;++o){let f=s[o];if(isNaN(f)){ee("KeyframeTrack: Value is not a valid number.",this,o,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,f=t[o],u=t[o+1];if(f!==u&&(o!==1||f!==t[0]))if(s)l=!0;else{let p=o*i,c=p-i,h=p+i;for(let d=0;d!==i;++d){let x=e[p+d];if(x!==e[c+d]||x!==e[h+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*i,c=a*i;for(let h=0;h!==i;++h)e[c+h]=e[p+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,f=0;f!==i;++f)e[l+f]=e[o+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function du(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=al;var Ss=class extends si{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ua;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="color";var Tl=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};Tl.prototype.ValueTypeName="number";var Al=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),f=t*o;for(let u=f+o;f!==u;f+=4)Ae.slerpFlat(r,0,a,f-o,a,f,l);return r}},ka=class extends si{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends si{constructor(t,e,i){super(t,e,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=ua;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends si{constructor(t,e,i,s){super(t,e,i,s)}};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return f.push(u,p),this},this.removeHandler=function(u){let p=f.indexOf(u);return p!==-1&&f.splice(p,2),this},this.getHandler=function(u){for(let p=0,c=f.length;p<c;p+=2){let h=f[p],d=f[p+1];if(h.global&&(h.lastIndex=0),h.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rp=new Cl,Il=class{constructor(t){this.manager=t!==void 0?t:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$s=class extends Or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pf=new se,uu=new D,pu=new D,Ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(uu),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Pf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,f=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),e.multiply(Pf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yo=new D,Zo=new Ae,Ni=new D,Js=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,Zo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Yo,Zo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new D,mu=new pt,gu=new pt,Rn=class extends Js{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(rf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/f,s*=a.width/l,i*=a.height/f}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kf=class extends Ha{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=xa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ga=class extends Or{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Va=class extends Js{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hf=class extends Ha{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Hf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Sr=-90,wr=1,Es=class extends Cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Sr,wr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Sr,wr,t,e);r.layers=this.layers,this.add(r);let a=new Rn(Sr,wr,t,e);a.layers=this.layers,this.add(a);let o=new Rn(Sr,wr,t,e);o.layers=this.layers,this.add(o);let l=new Rn(Sr,wr,t,e);l.layers=this.layers,this.add(l);let f=new Rn(Sr,wr,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let f of e)this.remove(f);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,f,u]=this.children,p=t.getRenderTarget(),c=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,c,h),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Pl=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",K0=new RegExp("["+_h+"]","g"),yh="[^"+_h+"]",j0="[^"+_h.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",yh),tg=/(WCOD+)?/.source.replace("WCOD",j0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),ig=new RegExp("^"+Q0+tg+eg+ng+"$"),sg=["material","materials","bones","map"],$o=["__proto__","constructor","prototype"],Gf=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(t){let e=ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if($o.includes(i)||$o.includes(e.objectIndex)||$o.includes(s)||$o.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===f){f=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[s];if(a===void 0){let f=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Gf;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lM=new Float32Array(1);var Th=class Th{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Th.prototype.isMatrix2=!0;var Vf=Th;function Mh(n,t,e,i){let s=rg(i);switch(e){case lh:return n*t;case zl:return n*t/s.components*s.byteLength;case kl:return n*t/s.components*s.byteLength;case Rs:return n*t*2/s.components*s.byteLength;case Hl:return n*t*2/s.components*s.byteLength;case ch:return n*t*3/s.components*s.byteLength;case wi:return n*t*4/s.components*s.byteLength;case Gl:return n*t*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $a:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:case Xl:return Math.max(n,16)*Math.max(t,8)/4;case Vl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case Yl:case Zl:case Jl:case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $l:case Ka:case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case uc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ja:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(n){switch(n){case $n:case sh:return{byteLength:1,components:1};case kr:case rh:case Bn:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Si:case Fl:case qn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ap(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ug(n){let t=new WeakMap;function e(l,f){let u=l.array,p=l.usage,c=u.byteLength,h=n.createBuffer();n.bindBuffer(f,h),n.bufferData(f,u,p),l.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,f,u){let p=f.array,c=f.updateRanges;if(n.bindBuffer(u,l),c.length===0)n.bufferSubData(u,0,p);else{c.sort(s);let h=0;for(let d=1;d<c.length;d++){let x=c[h],m=c[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++h,c[h]=m)}c.length=h+1;for(let d=0,x=c.length;d<x;d++){let m=c[d];n.bufferSubData(u,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l,f){return l.start-f.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=t.get(l);f&&(n.deleteBuffer(f.buffer),t.delete(l))}function o(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,f));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,f),u.version=l.version}}return{get:r,remove:a,update:o}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r1=`#ifdef USE_ANISOTROPY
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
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
#endif`,h1=`uniform sampler2D dfgLUT;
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
}`,d1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,w1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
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
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,I1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform float backgroundBlurriness;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:vg,alphatest_pars_fragment:_g,aomap_fragment:yg,aomap_pars_fragment:Mg,batching_pars_vertex:bg,batching_vertex:Sg,begin_vertex:wg,beginnormal_vertex:Eg,bsdfs:Tg,iridescence_fragment:Ag,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Ng,color_pars_vertex:Ug,color_vertex:Fg,common:Og,defaultnormal_vertex:Bg,displacementmap_pars_vertex:zg,displacementmap_vertex:kg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Gg,colorspace_fragment:Vg,colorspace_pars_fragment:Wg,envmap_fragment:qg,envmap_common_pars_fragment:Xg,envmap_pars_fragment:Yg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:r1,envmap_vertex:$g,fog_vertex:Jg,fog_pars_vertex:Kg,fog_fragment:jg,fog_pars_fragment:Qg,gradientmap_pars_fragment:t1,lightmap_pars_fragment:e1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:s1,lights_toon_fragment:a1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:c1,lights_physical_fragment:f1,lights_physical_pars_fragment:h1,lights_fragment_begin:d1,lights_fragment_maps:u1,lights_fragment_end:p1,lightprobes_pars_fragment:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:_1,map_fragment:y1,map_pars_fragment:M1,map_particle_fragment:b1,map_particle_pars_fragment:S1,metalnessmap_fragment:w1,metalnessmap_pars_fragment:E1,morphinstance_vertex:T1,morphcolor_vertex:A1,morphnormal_vertex:R1,morphtarget_pars_vertex:C1,morphtarget_vertex:I1,normal_fragment_begin:P1,normal_fragment_maps:L1,normal_pars_fragment:D1,normal_pars_vertex:N1,normal_vertex:U1,normalmap_pars_fragment:F1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:k1,opaque_fragment:H1,packing:G1,premultiplied_alpha_fragment:V1,project_vertex:W1,dithering_fragment:q1,dithering_pars_fragment:X1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:$1,shadowmap_pars_vertex:J1,shadowmap_vertex:K1,shadowmask_pars_fragment:j1,skinbase_vertex:Q1,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ax,transmission_fragment:ox,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:fx,uv_vertex:hx,worldpos_vertex:dx,background_vert:ux,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:vx,depth_vert:_x,depth_frag:yx,distance_vert:Mx,distance_frag:bx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Ex,linedashed_frag:Tx,meshbasic_vert:Ax,meshbasic_frag:Rx,meshlambert_vert:Cx,meshlambert_frag:Ix,meshmatcap_vert:Px,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Nx,meshphong_vert:Ux,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Hx,points_frag:Gx,shadow_vert:Vx,shadow_frag:Wx,sprite_vert:qx,sprite_frag:Xx},nr=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:js});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=vn),new Es(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Es(1,10,null),this._boxMesh=new Qt(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===os||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wc(n,t,e){return new nr(n,{minFilter:hi,generateMipmaps:t,type:Bn,colorSpace:pa,depthBuffer:e})}function Wr(n,t,e){return new Ne({name:n,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Pn,blending:js,depthTest:!1,depthWrite:!1})}function ap(n){return Wr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function op(n){return Wr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yx=256,lp=256,Zx=512,Ch=class{constructor(t){this._cubeMapGenerator=new Sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yc(6/r),16),Yx),o=Math.min(2*a,lp),l=2/o,f=2/a,u=Math.max(Math.sqrt(Math.max(r*r-f*f/3-l*l/6,0)),.25*f);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=wc(a,!1,!1),i.texture.minFilter=vn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$x());let c=this._blurMaterial.uniforms;return c.envMap.value=p.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(p.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===os||t.mapping===As?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yc(s),lp),Zx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $x(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Vi={basic:{uniforms:zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:zn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:zn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new zt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:zn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:zn([Dt.points,Dt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:zn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:zn([Dt.common,Dt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:zn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:zn([Dt.sprite,Dt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:zn([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:zn([Dt.lights,Dt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Vi.physical={uniforms:zn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Mc={r:0,b:0,g:0},Jx=new se,Rp=new oe;Rp.set(-1,0,0,0,1,0,0,0,1);function Kx(n,t,e,i,s,r){let a=new zt(0),o=s===!0?0:1,l,f,u=null,p=0,c=null,h=new WeakMap,d=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let v=M.mapping;(v===os||v===As||v===qa||v===Xa)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=t.get(M)}return M}function m(w){let M=w.background,v=h.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},h.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==S){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;d===null&&(d=new Ch(n)),v.renderTarget=d.fromTexture(M,S,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(w){let M=!1,v=x(w);v===null?b(a,o):v&&v.isColor&&(b(v,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,M){let v=x(M);v&&v.isCubeTexture?(f===void 0&&(f=new Qt(new Yn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:er(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=v,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Rp),f.material.toneMapped=we.getTransfer(v.colorSpace)!==Fe,(u!==v||p!==v.version||c!==n.toneMapping)&&(f.material.needsUpdate=!0,u=v,p=v.version,c=n.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Qt(new ke(2,2),new Ne({name:"BackgroundMaterial",uniforms:er(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=we.getTransfer(v.colorSpace)!==Fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||p!==v.version||c!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,p=v.version,c=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,M){w.getRGB(Mc,vh(n)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,M,r)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:g,addToRenderList:_,dispose:y}}function jx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,a=!1;function o(P,B,N,q,C){let U=!1,L=p(P,q,N,B);r!==L&&(r=L,f(r.object)),U=h(P,q,N,C),U&&d(P,q,N,C),C!==null&&t.update(C,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(P,B,N,q),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return n.createVertexArray()}function f(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function p(P,B,N,q){let C=q.wireframe===!0,U=i[B.id];U===void 0&&(U={},i[B.id]=U);let L=P.isInstancedMesh===!0?P.id:0,V=U[L];V===void 0&&(V={},U[L]=V);let z=V[N.id];z===void 0&&(z={},V[N.id]=z);let $=z[C];return $===void 0&&($=c(l()),z[C]=$),$}function c(P){let B=[],N=[],q=[];for(let C=0;C<e;C++)B[C]=0,N[C]=0,q[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:q,object:P,attributes:{},index:null}}function h(P,B,N,q){let C=r.attributes,U=B.attributes,L=0,V=N.getAttributes();for(let z in V)if(V[z].location>=0){let J=C[z],K=U[z];if(K===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;L++}return r.attributesNum!==L||r.index!==q}function d(P,B,N,q){let C={},U=B.attributes,L=0,V=N.getAttributes();for(let z in V)if(V[z].location>=0){let J=U[z];J===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),C[z]=K,L++}r.attributes=C,r.attributesNum=L,r.index=q}function x(){let P=r.newAttributes;for(let B=0,N=P.length;B<N;B++)P[B]=0}function m(P){g(P,0)}function g(P,B){let N=r.newAttributes,q=r.enabledAttributes,C=r.attributeDivisors;N[P]=1,q[P]===0&&(n.enableVertexAttribArray(P),q[P]=1),C[P]!==B&&(n.vertexAttribDivisor(P,B),C[P]=B)}function _(){let P=r.newAttributes,B=r.enabledAttributes;for(let N=0,q=B.length;N<q;N++)B[N]!==P[N]&&(n.disableVertexAttribArray(N),B[N]=0)}function b(P,B,N,q,C,U,L){L===!0?n.vertexAttribIPointer(P,B,N,C,U):n.vertexAttribPointer(P,B,N,q,C,U)}function y(P,B,N,q){x();let C=q.attributes,U=N.getAttributes(),L=B.defaultAttributeValues;for(let V in U){let z=U[V];if(z.location>=0){let $=C[V];if($===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let J=$.normalized,K=$.itemSize,nt=t.get($);if(nt===void 0)continue;let G=nt.buffer,Z=nt.type,Y=nt.bytesPerElement,F=Z===n.INT||Z===n.UNSIGNED_INT||$.gpuType===Fl;if($.isInterleavedBufferAttribute){let H=$.data,it=H.isInterleavedBuffer===!0?H.stride:H.itemSize,ot=$.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)g(z.location+rt,H.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let rt=0;rt<z.locationSize;rt++)b(z.location+rt,K/z.locationSize,Z,J,it*Y,(ot+K/z.locationSize*rt)*Y,F)}else{if($.isInstancedBufferAttribute){for(let H=0;H<z.locationSize;H++)g(z.location+H,$.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let H=0;H<z.locationSize;H++)m(z.location+H);n.bindBuffer(n.ARRAY_BUFFER,G);for(let H=0;H<z.locationSize;H++)b(z.location+H,K/z.locationSize,Z,J,K*Y,K/z.locationSize*H*Y,F)}}else if(L!==void 0){let J=L[V];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}_()}function w(){A();for(let P in i){let B=i[P];for(let N in B){let q=B[N];for(let C in q){let U=q[C];for(let L in U)u(U[L].object),delete U[L];delete q[C]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let B=i[P.id];for(let N in B){let q=B[N];for(let C in q){let U=q[C];for(let L in U)u(U[L].object),delete U[L];delete q[C]}}delete i[P.id]}function v(P){for(let B in i){let N=i[B];for(let q in N){let C=N[q];if(C[P.id]===void 0)continue;let U=C[P.id];for(let L in U)u(U[L].object),delete U[L];delete C[P.id]}}}function S(P){for(let B in i){let N=i[B],q=P.isInstancedMesh===!0?P.id:0,C=N[q];if(C!==void 0){for(let U in C){let L=C[U];for(let V in L)u(L[V].object),delete L[V];delete C[U]}delete N[q],Object.keys(N).length===0&&delete i[B]}}}function A(){E(),a=!0,r!==s&&(r=s,f(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Qx(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function a(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),e.update(f,i,u))}function o(l,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let c=0;for(let h=0;h<u;h++)c+=f[h];e.update(c,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==wi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==$n&&v!==qn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",u=l(f);u!==f&&(ie("WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:M}}function ev(n){let t=this,e=null,i=0,s=!1,r=!1,a=new bi,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,c){let h=p.length!==0||c||i!==0||s;return s=c,i=p.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,c){e=u(p,c,0)},this.setState=function(p,c,h){let d=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||d===null||d.length===0||r&&!m)r?u(null):f();else{let _=r?0:i,b=_*4,y=g.clippingState||null;l.value=y,y=u(d,c,b,h);for(let w=0;w!==b;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function f(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,c,h,d){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=h+x*4,_=c.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=h;b!==x;++b,y+=4)a.copy(p[b]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var cp=256,nv=3,iv=20,Cp=256,Ip=16,sv=3,rv=new D,av=new zt,Vr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=rv}=r,l=this._renderer;this._setSize(a);let f=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,c=l.autoClearColor,h=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(av));let m=new Es(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=c,l.autoClearDepth=h,l.autoClearStencil=d,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cp,yc(t))}_fromTexture(t,e){t.mapping===os||t.mapping===As?this._setSize(t.image.length===0?cp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wc(t,!1,!1),i=Math.log2(t)-nv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ov(),this._integrationMaterial=lv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ip);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-sv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ov(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cp}u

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
	`)}function lv(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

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
	`)}function cv(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iv}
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
	`)}function fv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(c,h=!1){return c==null?null:h?a(c):r(c)}function r(c){if(c&&c.isTexture){let h=c.mapping;if(h===qa||h===Xa)if(t.has(c)){let d=t.get(c).texture;return o(d,c.mapping)}else{let d=c.image;if(d&&d.height>0){let x=new nr(d.height);return x.fromEquirectangularTexture(n,c),t.set(c,x),c.addEventListener("dispose",f),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,d=h===qa||h===Xa,x=h===os||h===As;if(d||x){let m=e.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return i===null&&(i=new Vr(n)),m=d?i.fromEquirectangular(c,m):i.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),m.texture;if(m!==void 0)return m.texture;{let _=c.image;return d&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Vr(n)),m=d?i.fromEquirectangular(c):i.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),c.addEventListener("dispose",u),m.texture):null}}}return c}function o(c,h){return h===qa?c.mapping=os:h===Xa&&(c.mapping=As),c}function l(c){let h=0,d=6;for(let x=0;x<d;x++)c[x]!==void 0&&h++;return h===d}function f(c){let h=c.target;h.removeEventListener("dispose",f);let d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function u(c){let h=c.target;h.removeEventListener("dispose",u);let d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function hv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ci("WebGLRenderer: "+i+" extension not supported."),s}}}function dv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function f(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(d){let x=d.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function p(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,b=m.count>=65535?Lr:Pr,y=new b(Math.ceil(_/3)*6,1),w=y.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,A=0;S<_;S+=3){let E=v[S+0],P=v[S+1],B=v[S+2];w[A++]=E,w[A++]=P,w[A++]=P,w[A++]=B,w[A++]=B,w[A++]=E}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let A=v+0,E=v+1,P=v+2;w[S++]=A,w[S++]=E,w[S++]=E,w[S++]=P,w[S++]=P,w[S++]=A}}y.version=g;let M=r.get(d);M&&t.remove(M),r.set(d,y)}function c(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&p(d)}else p(d);return r.get(d)}function h(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:f,update:u,getWireframeAttribute:c,dispose:h}}function uv(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,c){n.drawElements(i,c,r,p*a),e.update(c,i,1)}function f(p,c,h){h!==0&&(n.drawElementsInstanced(i,c,r,p*a,h),e.update(c,i,h))}function u(p,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,p,0,h);let x=0;for(let m=0;m<h;m++)x+=c[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=u}function pv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function mv(n,t,e){let i=new WeakMap,s=new Be;function r(a,o,l){let f=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,c=i.get(o);if(c===void 0||c.count!==p){let A=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",A)};c!==void 0&&c.texture.dispose();let h=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;h===!0&&(b=1),d===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*p),v=new va(M,y,w,p);v.type=qn,v.needsUpdate=!0;let S=b*4;for(let E=0;E<p;E++){let P=m[E],B=g[E],N=_[E],q=y*w*4*E;for(let C=0;C<P.count;C++){let U=C*S;h===!0&&(s.fromBufferAttribute(P,C),M[q+U+0]=s.x,M[q+U+1]=s.y,M[q+U+2]=s.z,M[q+U+3]=0),d===!0&&(s.fromBufferAttribute(B,C),M[q+U+4]=s.x,M[q+U+5]=s.y,M[q+U+6]=s.z,M[q+U+7]=0),x===!0&&(s.fromBufferAttribute(N,C),M[q+U+8]=s.x,M[q+U+9]=s.y,M[q+U+10]=s.z,M[q+U+11]=N.itemSize===4?s.w:1)}}c={count:p,texture:v,size:new pt(y,w)},i.set(o,c),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<f.length;x++)h+=f[x];let d=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",f)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:r}}function gv(n,t,e,i,s){let r=new WeakMap;function a(f){let u=s.render.frame,p=f.geometry,c=t.get(f,p);if(r.get(c)!==u&&(t.update(c),r.set(c,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),r.get(f)!==u&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),r.set(f,u))),f.isSkinnedMesh){let h=f.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return c}function o(){r=new WeakMap}function l(f){let u=f.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var xv={[$f]:"LINEAR_TONE_MAPPING",[Jf]:"REINHARD_TONE_MAPPING",[Kf]:"CINEON_TONE_MAPPING",[jf]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[Qf]:"CUSTOM_TONE_MAPPING"};function vv(n,t,e,i,s,r){let a=new En(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,f=null,u=new me;u.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let p=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Qt(u,p),h=new Va(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,_=null,b=[],y=!1,w=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let S=0;S<b.length;S++){let A=b[S];A.setSize&&A.setSize(M,v)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let v=a.width,S=a.height;b.length>0&&o===null&&(o=new En(v,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new En(v,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&b.some(E=>E.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&f===null&&(f=new ss(v,S),r===!0&&(f.format=Hi,f.type=tr)),a.dispose(),a.depthTexture=A?f:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let E=0;E<b.length;E++){let P=b[E];P.setSize&&P.setSize(v,S),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(f)}},this.begin=function(M,v){if(m||M.toneMapping===fi&&b.length===0)return!1;if(_=v,v!==null){let S=v.width,A=v.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=fi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let A=a,E=o;for(let P=0;P<b.length;P++){let B=b[P];B.enabled!==!1&&(B.render(M,E,A,S),B.needsSwap!==!1&&(A=E,E=E===o?l:o))}if(d!==M.outputColorSpace||x!==M.toneMapping){d=M.outputColorSpace,x=M.toneMapping,p.defines={},we.getTransfer(d)===Fe&&(p.defines.SRGB_TRANSFER="");let P=xv[x];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(_),M.render(c,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),u.dispose(),p.dispose()}}var Pp=new Wn,Lp=new ss(1,1),Dp=new Ea(1),Np=new va,Up=new cl,Fp=new Sa,fp=[],hp=[],dp=new Float32Array(16),up=new Float32Array(9),pp=new Float32Array(4);function qr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=fp[s];if(r===void 0&&(r=new Float32Array(s),fp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Tc(n,t){let e=hp[t];e===void 0&&(e=new Int32Array(t),hp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2fv(this.addr,t),Mn(e,t)}}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;n.uniform3fv(this.addr,t),Mn(e,t)}}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4fv(this.addr,t),Mn(e,t)}}function Sv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,i))return;pp.set(i),n.uniformMatrix2fv(this.addr,!1,pp),Mn(e,i)}}function wv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,i))return;up.set(i),n.uniformMatrix3fv(this.addr,!1,up),Mn(e,i)}}function Ev(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,i))return;dp.set(i),n.uniformMatrix4fv(this.addr,!1,dp),Mn(e,i)}}function Tv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2iv(this.addr,t),Mn(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3iv(this.addr,t),Mn(e,t)}}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4iv(this.addr,t),Mn(e,t)}}function Iv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2uiv(this.addr,t),Mn(e,t)}}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3uiv(this.addr,t),Mn(e,t)}}function Dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4uiv(this.addr,t),Mn(e,t)}}function Ac(n){return n.version===0&&(n.compareFunction=dh,n.needsUpdate=!0),n}function Nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ac(Lp):r=Pp,e.setTexture2D(t||r,s)}function Uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Up,s)}function Fv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ac(Dp):r=Fp,e.setTextureCube(t||r,s)}function Ov(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Np,s)}function Bv(n){switch(n){case 5126:return _v;case 35664:return yv;case 35665:return Mv;case 35666:return bv;case 35674:return Sv;case 35675:return wv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Iv;case 36294:return Pv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function zv(n,t){n.uniform1fv(this.addr,t)}function kv(n,t){let e=qr(t,this.size,2);n.uniform2fv(this.addr,e)}function Hv(n,t){let e=qr(t,this.size,3);n.uniform3fv(this.addr,e)}function Gv(n,t){let e=qr(t,this.size,4);n.uniform4fv(this.addr,e)}function Vv(n,t){let e=qr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Wv(n,t){let e=qr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function qv(n,t){let e=qr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Xv(n,t){n.uniform1iv(this.addr,t)}function Yv(n,t){n.uniform2iv(this.addr,t)}function Zv(n,t){n.uniform3iv(this.addr,t)}function $v(n,t){n.uniform4iv(this.addr,t)}function Jv(n,t){n.uniform1uiv(this.addr,t)}function Kv(n,t){n.uniform2uiv(this.addr,t)}function jv(n,t){n.uniform3uiv(this.addr,t)}function Qv(n,t){n.uniform4uiv(this.addr,t)}function t_(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ac(Lp):a=Pp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function e_(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Up,r[a])}function n_(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ac(Dp):a=Fp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function i_(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Np,r[a])}function s_(n){switch(n){case 5126:return zv;case 35664:return kv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return Wv;case 35676:return qv;case 5124:case 35670:return Xv;case 35667:case 35671:return Yv;case 35668:case 35672:return Zv;case 35669:case 35673:return $v;case 5125:return Jv;case 36294:return Kv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}var Ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bv(e.type)}},Ph=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s_(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function mp(n,t){n.seq.push(t),n.map[t.id]=t}function r_(n,t,e){let i=n.name,s=i.length;for(Ah.lastIndex=0;;){let r=Ah.exec(i),a=Ah.lastIndex,o=r[1],l=r[2]==="]",f=r[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===s){mp(e,f===void 0?new Ih(o,n,t):new Ph(o,n,t));break}else{let p=e.map[o];p===void 0&&(p=new Lh(o),mp(e,p)),e=p}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);r_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function gp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var a_=37297,o_=0;function l_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var xp=new oe;function c_(n){we._getMatrix(xp,we.workingColorSpace,n);let t=`mat3( ${xp.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case ma:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function vp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+l_(n.getShaderSource(t),o)}else return r}function f_(n,t){let e=c_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h_={[$f]:"Linear",[Jf]:"Reinhard",[Kf]:"Cineon",[jf]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[Qf]:"Custom"};function d_(n,t){let e=h_[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bc=new D;function u_(){we.getLuminanceCoefficients(bc);let n=bc.x.toFixed(4),t=bc.y.toFixed(4),e=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function m_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function g_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function to(n){return n!==""}function _p(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(n){return n.replace(x_,v_)}function v_(n,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dh(e)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(n){return n.replace(__,y_)}function y_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var M_={[Ks]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function b_(n){return M_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S_={[As]:"ENVMAP_MODE_REFRACTION"};function w_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":S_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E_={[Zf]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function T_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":E_[n.combine]||"ENVMAP_BLENDING_NONE"}function A_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=b_(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=w_(e),p=T_(e),c=p_(e),h=m_(r),d=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(to).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(to).join(`
`),m.length>0&&(m+=`
`)):(x=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?fe.tonemapping_pars_fragment:"",e.toneMapping!==fi?d_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,f_("linearToOutputTexel",e.outputColorSpace),u_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),a=Dh(a),a=_p(a,e),a=yp(a,e),o=Dh(o),o=_p(o,e),o=yp(o,e),a=Mp(a),o=Mp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,b=g+m+o,y=gp(s,s.VERTEX_SHADER,_),w=gp(s,s.FRAGMENT_SHADER,b);s.attachShader(d,y),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(E){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(w)||"",q=P.trim(),C=B.trim(),U=N.trim(),L=!0,V=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,y,w);else{let z=vp(s,y,"vertex"),$=vp(s,w,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+q+`
`+z+`
`+$)}else q!==""?ie("WebGLProgram: Program Info Log:",q):(C===""||U==="")&&(V=!1);V&&(E.diagnostics={runnable:L,programLog:q,vertexShader:{log:C,prefix:x},fragmentShader:{log:U,prefix:m}})}s.deleteShader(y),s.deleteShader(w),v=new Gr(s,d),S=g_(s,d)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,a_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=w,this}var R_=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uh(t),e.set(t,i)),i}},Uh=class{constructor(t){this.id=R_++,this.code=t,this.usedTimes=0}};function C_(n){return n===Rs||n===Ka||n===ja}function I_(n,t,e,i,s,r){let a=new _a,o=new Nh,l=new Set,f=[],u=new Map,p=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,S,A,E,P,B){let N=E.fog,q=P.geometry,C=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,L=t.get(v.envMap||C,U),V=c[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&ie("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let $=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,J=$!==void 0?$.length:0,K=0;q.morphAttributes.position!==void 0&&(K=1),q.morphAttributes.normal!==void 0&&(K=2),q.morphAttributes.color!==void 0&&(K=3);let nt,G,Z,Y;if(V){let Lt=Vi[V];nt=Lt.vertexShader,G=Lt.fragmentShader}else{nt=v.vertexShader,G=v.fragmentShader;let Lt=o.getVertexShaderStage(v),ue=o.getFragmentShaderStage(v);o.update(v,Lt,ue),Z=Lt.id,Y=ue.id}let F=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),it=P.isInstancedMesh===!0,ot=P.isBatchedMesh===!0,rt=!!v.map,vt=!!v.matcap,Bt=!!L,et=Bt&&L.isPMREMTexture===!0,ut=!!v.aoMap,ht=!!v.lightMap,It=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,le=!!v.displacementMap,Yt=!!v.emissiveMap,xe=!!v.metalnessMap,be=!!v.roughnessMap,Le=v.anisotropy>0,X=v.clearcoat>0,dn=v.diffuseRoughness>0,ve=v.dispersion>0,He=v.retroreflectivity>0,bt=v.iridescence>0,an=v.sheen>0,te=v.transmission>0,ae=Le&&!!v.anisotropyMap,I=X&&!!v.clearcoatMap,T=X&&!!v.clearcoatNormalMap,j=X&&!!v.clearcoatRoughnessMap,mt=dn&&!!v.diffuseRoughnessMap,ft=bt&&!!v.iridescenceMap,St=bt&&!!v.iridescenceThicknessMap,Et=an&&!!v.sheenColorMap,lt=an&&!!v.sheenRoughnessMap,ct=!!v.specularMap,wt=!!v.specularColorMap,kt=!!v.specularIntensityMap,O=te&&!!v.transmissionMap,at=te&&!!v.thicknessMap,gt=!!v.gradientMap,_t=!!v.alphaMap,Rt=v.alphaTest>0,Pt=!!v.alphaHash,ne=!!v.extensions,xt=fi;v.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(xt=n.toneMapping);let he=et?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Xt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:G,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:ot,batchingColor:ot&&P._colorsTexture!==null,instancing:it,instancingColor:it&&P.instanceColor!==null,instancingMorph:it&&P.morphTexture!==null,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:rt,matcap:vt,envMap:Bt,envMapMode:Bt&&L.mapping,envMapPMREM:et,envMapMaxLod:et?he.length-1:null,envMapSize:et?he[0].width:null,aoMap:ut,lightMap:ht,bumpMap:It,normalMap:Mt,displacementMap:le,emissiveMap:Yt,normalMapObjectSpace:Mt&&v.normalMapType===ku,normalMapTangentSpace:Mt&&v.normalMapType===_c,packedNormalMap:Mt&&v.normalMapType===_c&&C_(v.normalMap.format),metalnessMap:xe,roughnessMap:be,anisotropy:Le,anisotropyMap:ae,clearcoat:X,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:dn,diffuseRoughnessMap:mt,dispersion:ve,retroreflection:He,iridescence:bt,iridescenceMap:ft,iridescenceThicknessMap:St,sheen:an,sheenColorMap:Et,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:wt,specularIntensityMap:kt,transmission:te,transmissionMap:O,thicknessMap:at,gradientMap:gt,opaque:v.transparent===!1&&v.blending===zr&&v.alphaToCoverage===!1,alphaMap:_t,alphaTest:Rt,alphaHash:Pt,combine:v.combine,mapUv:rt&&h(v.map.channel),aoMapUv:ut&&h(v.aoMap.channel),lightMapUv:ht&&h(v.lightMap.channel),bumpMapUv:It&&h(v.bumpMap.channel),normalMapUv:Mt&&h(v.normalMap.channel),displacementMapUv:le&&h(v.displacementMap.channel),emissiveMapUv:Yt&&h(v.emissiveMap.channel),metalnessMapUv:xe&&h(v.metalnessMap.channel),roughnessMapUv:be&&h(v.roughnessMap.channel),anisotropyMapUv:ae&&h(v.anisotropyMap.channel),clearcoatMapUv:I&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:St&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:lt&&h(v.sheenRoughnessMap.channel),specularMapUv:ct&&h(v.specularMap.channel),specularColorMapUv:wt&&h(v.specularColorMap.channel),specularIntensityMapUv:kt&&h(v.specularIntensityMap.channel),transmissionMapUv:O&&h(v.transmissionMap.channel),thicknessMapUv:at&&h(v.thicknessMap.channel),alphaMapUv:_t&&h(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Mt||Le),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!q.attributes.uv&&(rt||_t),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:H,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:K,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:rt&&v.map.isVideoTexture===!0&&we.getTransfer(v.map.colorSpace)===Fe,decodeVideoTextureEmissive:Yt&&v.emissiveMap.isVideoTexture===!0&&we.getTransfer(v.emissiveMap.colorSpace)===Fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Te,flipSided:v.side===Pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ne&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&v.extensions.multiDraw===!0||ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)S.push(A),S.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=c[v.type],A;if(S){let E=Vi[S];A=ip.clone(E.uniforms)}else A=v.uniforms;return A}function b(v,S){let A=u.get(S);return A!==void 0?++A.usedTimes:(A=new A_(n,S,v,s),f.push(A),u.set(S,A)),A}function y(v){if(--v.usedTimes===0){let S=f.indexOf(v);f[S]=f[f.length-1],f.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:f,dispose:M}}function P_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function L_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Sp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(c){let h=0;return c.isInstancedMesh&&(h+=2),c.isSkinnedMesh&&(h+=1),h}function o(c,h,d,x,m,g){let _=n[t];return _===void 0?(_={id:c.id,object:c,geometry:h,material:d,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:m,group:g},n[t]=_):(_.id=c.id,_.object=c,_.geometry=h,_.material=d,_.materialVariant=a(c),_.groupOrder=x,_.renderOrder=c.renderOrder,_.z=m,_.group=g),t++,_}function l(c,h,d,x,m,g,_){_.reversedDepth===!0&&(m=-m);let b=o(c,h,d,x,m,g);d.transmission>0?i.push(b):d.transparent===!0?s.push(b):e.push(b)}function f(c,h,d,x,m,g){let _=o(c,h,d,x,m,g);d.transmission>0?i.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function u(c,h){e.length>1&&e.sort(c||L_),i.length>1&&i.sort(h||Sp),s.length>1&&s.sort(h||Sp)}function p(){for(let c=t,h=n.length;c<h;c++){let d=n[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:f,finish:p,sort:u}}function D_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new wp,n.set(i,[a])):s>=r.length?(a=new wp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function N_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function U_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var F_=0;function O_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function B_(n){let t=new N_,e=U_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new se,a=new se;function o(f){let u=0,p=0,c=0,h=0,d=0,x=0,m=0,g=0,_=0,b=0,y=0,w=0,M=0,v=0,S=0,A=0;f.sort(O_);for(let P=0,B=f.length;P<B;P++){let N=f[P],q=N.color,C=N.intensity,U=N.distance,L=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Rs?L=N.shadow.map.texture:L=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=q.r*C,p+=q.g*C,c+=q.b*C;else if(N.isSunLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,$=e.get(N);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[d]=$,i.sunShadowMap[d]=L;let J=z.getViewportCount();for(let K=0;K<J;K++)i.sunShadowMatrix[x+K]=z.getMatrix(K),i.sunShadowCascade[x+K]=z._cascadeData[K];x+=J,d++}i.sun[h]=V,h++}else if(N.isDirectionalLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,$=e.get(N);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=L,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=V,m++}else if(N.isSpotLight){let V=t.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(q).multiplyScalar(C),V.distance=U,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,i.spot[_]=V;let z=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,z.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[_]=z.matrix,N.castShadow){let $=e.get(N);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=L,v++}_++}else if(N.isRectAreaLight){let V=t.get(N);V.color.copy(q).multiplyScalar(C),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=V,b++}else if(N.isPointLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let z=N.shadow,$=e.get(N);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,$.shadowCameraNear=z.camera.near,$.shadowCameraFar=z.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=N.shadow.matrix,M++}i.point[g]=V,g++}else if(N.isHemisphereLight){let V=t.get(N);V.skyColor.copy(N.color).multiplyScalar(C),V.groundColor.copy(N.groundColor).multiplyScalar(C),i.hemi[y]=V,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=c;let E=i.hash;(E.sunLength!==h||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==b||E.hemiLength!==y||E.numSunShadows!==d||E.numDirectionalShadows!==w||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==S)&&(i.sun.length=h,i.directional.length=m,i.spot.length=_,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,E.sunLength=h,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=b,E.hemiLength=y,E.numSunShadows=d,E.numDirectionalShadows=w,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=S,i.version=F_++)}function l(f,u){let p=0,c=0,h=0,d=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,b=f.length;_<b;_++){let y=f[_];if(y.isSunLight){let w=i.sun[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}else if(y.isDirectionalLight){let w=i.directional[c];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),c++}else if(y.isSpotLight){let w=i.spot[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=i.point[h];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Ep(n){let t=new B_(n),e=[],i=[],s=[];function r(p){u.camera=p,e.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){i.push(p)}function l(){t.setup(e),s.sort((p,c)=>p.priority-c.priority||p.id-c.id)}function f(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o}}function z_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ep(n),t.set(s,[o])):r>=a.length?(o=new Ep(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,G_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],V_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Tp=new se,Qa=new D,Rh=new D;function W_(n,t,e){let i=new ys,s=new pt,r=new pt,a=new Be,o=new _l,l=new yl,f={},u=e.maxTextureSize,p={[Ts]:Pn,[Pn]:Ts,[Te]:Te},c=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:k_,fragmentShader:H_}),h=c.clone();h.defines.HORIZONTAL_PASS=1;let d=new me;d.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(d,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let g=this.type;this.render=function(M,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===_u&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(js),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=g!==this.type;N&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(C=>C.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,C=M.length;q<C;q++){let U=M[q],L=U.shadow;if(L===void 0){ie("WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let V=L.getFrameExtents();s.multiply(V),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,L.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=z,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Br){if(U.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new En(s.x,s.y,{format:Rs,type:Bn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),L.map.texture.name=U.name+".shadowMap",L.map.depthTexture=new ss(s.x,s.y,qn),L.map.depthTexture.name=U.name+".shadowMapDepth",L.map.depthTexture.format=Ui,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=sn,L.map.depthTexture.magFilter=sn}else U.isPointLight?(L.map=new nr(s.x),L.map.depthTexture=new Ea(s.x,Si)):(L.map=new En(s.x,s.y),L.map.depthTexture=new ss(s.x,s.y,Si)),L.map.depthTexture.name=U.name+".shadowMap",L.map.depthTexture.format=Ui,this.type===Ks?(L.map.depthTexture.compareFunction=z?hh:fh,L.map.depthTexture.minFilter=vn,L.map.depthTexture.magFilter=vn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=sn,L.map.depthTexture.magFilter=sn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let $=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();U.isPointLight!==!0&&L.updateMatrices(U,S);let J=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:S.layers;for(let K=0;K<$;K++){let nt=L.getCamera(K);if(U.isPointLight){let G=L.camera,Z=L.matrix,Y=U.distance||G.far;Y!==G.far&&(G.far=Y,G.updateProjectionMatrix()),Qa.setFromMatrixPosition(U.matrixWorld),G.position.copy(Qa),Rh.copy(G.position),Rh.add(G_[K]),G.up.copy(V_[K]),G.lookAt(Rh),G.updateMatrixWorld(),Z.makeTranslation(-Qa.x,-Qa.y,-Qa.z),Tp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Tp,G.coordinateSystem,G.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,K),n.clear();else{K===0&&(n.setRenderTarget(L.map),n.clear());let G=L.getViewport(K);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),B.viewport(a)}i=L.getFrustum(K),y(v,S,nt,U,J,this.type)}L.isPointLightShadow!==!0&&this.type===Br&&_(L,S),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(A,E,P)};function _(M,v){let S=t.update(x);c.defines.VSM_SAMPLES!==M.blurSamples&&(c.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,c.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new En(s.x,s.y,{format:Rs,type:Bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),c.uniforms.shadow_pass.value=M.map.depthTexture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,S,c,x,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,S,h,x,null)}function b(M,v,S,A){let E=null,P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)E=P;else if(E=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=E.uuid,N=v.uuid,q=f[B];q===void 0&&(q={},f[B]=q);let C=q[N];C===void 0&&(C=E.clone(),q[N]=C,v.addEventListener("dispose",w)),E=C}if(E.visible=v.visible,E.wireframe=v.wireframe,A===Br?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:p[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=n.properties.get(E);B.light=S}return E}function y(M,v,S,A,E,P){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Br)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let q=t.update(M),C=M.material;if(Array.isArray(C)){let U=q.groups;for(let L=0,V=U.length;L<V;L++){let z=U[L],$=C[z.materialIndex];if($&&$.visible){let J=b(M,$,A,P);M.onBeforeShadow(n,M,v,S,q,J,z),n.renderBufferDirect(S,null,q,J,M,z),M.onAfterShadow(n,M,v,S,q,J,z)}}}else if(C.visible){let U=b(M,C,A,P);M.onBeforeShadow(n,M,v,S,q,U,null),n.renderBufferDirect(S,null,q,U,M,null),M.onAfterShadow(n,M,v,S,q,U,null)}}let N=M.children;for(let q=0,C=N.length;q<C;q++)y(N[q],v,S,A,E,P)}function w(M){M.target.removeEventListener("dispose",w);for(let S in f){let A=f[S],E=M.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function q_(n,t){function e(){let O=!1,at=new Be,gt=null,_t=new Be(0,0,0,0);return{setMask:function(Rt){gt!==Rt&&!O&&(n.colorMask(Rt,Rt,Rt,Rt),gt=Rt)},setLocked:function(Rt){O=Rt},setClear:function(Rt,Pt,ne,xt,he){he===!0&&(Rt*=xt,Pt*=xt,ne*=xt),at.set(Rt,Pt,ne,xt),_t.equals(at)===!1&&(n.clearColor(Rt,Pt,ne,xt),_t.copy(at))},reset:function(){O=!1,gt=null,_t.set(-1,0,0,0)}}}function i(){let O=!1,at=!1,gt=null,_t=null,Rt=null;return{setReversed:function(Pt){if(at!==Pt){let ne=t.get("EXT_clip_control");Pt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),at=Pt;let xt=Rt;Rt=null,this.setClear(xt)}},getReversed:function(){return at},setTest:function(Pt){Pt?H(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(Pt){gt!==Pt&&!O&&(n.depthMask(Pt),gt=Pt)},setFunc:function(Pt){if(at&&(Pt=Ku[Pt]),_t!==Pt){switch(Pt){case jo:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case tl:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case nl:n.depthFunc(n.GEQUAL);break;case il:n.depthFunc(n.GREATER);break;case sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Pt}},setLocked:function(Pt){O=Pt},setClear:function(Pt){Rt!==Pt&&(Rt=Pt,at&&(Pt=1-Pt),n.clearDepth(Pt))},reset:function(){O=!1,gt=null,_t=null,Rt=null,at=!1}}}function s(){let O=!1,at=null,gt=null,_t=null,Rt=null,Pt=null,ne=null,xt=null,he=null;return{setTest:function(Xt){O||(Xt?H(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(Xt){at!==Xt&&!O&&(n.stencilMask(Xt),at=Xt)},setFunc:function(Xt,Lt,ue){(gt!==Xt||_t!==Lt||Rt!==ue)&&(n.stencilFunc(Xt,Lt,ue),gt=Xt,_t=Lt,Rt=ue)},setOp:function(Xt,Lt,ue){(Pt!==Xt||ne!==Lt||xt!==ue)&&(n.stencilOp(Xt,Lt,ue),Pt=Xt,ne=Lt,xt=ue)},setLocked:function(Xt){O=Xt},setClear:function(Xt){he!==Xt&&(n.clearStencil(Xt),he=Xt)},reset:function(){O=!1,at=null,gt=null,_t=null,Rt=null,Pt=null,ne=null,xt=null,he=null}}}let r=new e,a=new i,o=new s,l={},f=new WeakMap,u={},p={},c={},h=new WeakMap,d=[],x=null,m=!1,g=null,_=null,b=null,y=null,w=null,M=null,v=null,S=new zt(0,0,0),A=0,E=!1,P=null,B=null,N=null,q=null,C=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,V=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=V>=2);let $=null,J={},K=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),G=new Be().fromArray(K),Z=new Be().fromArray(nt);function Y(O,at,gt,_t){let Rt=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(O,Pt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<gt;ne++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(at+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Pt}let F={};F[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(n.DEPTH_TEST),a.setFunc(Tr),Mt(!1),le(Wf),H(n.CULL_FACE),ht(js);function H(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function it(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function ot(O,at){return O===n.FRAMEBUFFER?c[n.DRAW_FRAMEBUFFER]===at&&c[n.READ_FRAMEBUFFER]===at?!1:(n.bindFramebuffer(n.FRAMEBUFFER,at),c[n.DRAW_FRAMEBUFFER]=at,c[n.READ_FRAMEBUFFER]=at,!0):c[O]===at?!1:(n.bindFramebuffer(O,at),c[O]=at,!0)}function rt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),c[O]||null}function vt(O,at){let gt=d,_t=!1;if(O){gt=h.get(at),gt===void 0&&(gt=[],h.set(at,gt));let Rt=O.textures;if(gt.length!==Rt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,ne=Rt.length;Pt<ne;Pt++)gt[Pt]=n.COLOR_ATTACHMENT0+Pt;gt.length=Rt.length,_t=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(gt)}function Bt(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let et={[Qs]:n.FUNC_ADD,[yu]:n.FUNC_SUBTRACT,[Mu]:n.FUNC_REVERSE_SUBTRACT};et[bu]=n.MIN,et[Su]=n.MAX;let ut={[wu]:n.ZERO,[Nl]:n.ONE,[Eu]:n.SRC_COLOR,[Yf]:n.SRC_ALPHA,[Pu]:n.SRC_ALPHA_SATURATE,[Cu]:n.DST_COLOR,[Au]:n.DST_ALPHA,[Tu]:n.ONE_MINUS_SRC_COLOR,[Wa]:n.ONE_MINUS_SRC_ALPHA,[Iu]:n.ONE_MINUS_DST_COLOR,[Ru]:n.ONE_MINUS_DST_ALPHA,[Lu]:n.CONSTANT_COLOR,[Du]:n.ONE_MINUS_CONSTANT_COLOR,[Nu]:n.CONSTANT_ALPHA,[Uu]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(O,at,gt,_t,Rt,Pt,ne,xt,he,Xt){if(O===js){m===!0&&(it(n.BLEND),m=!1);return}if(m===!1&&(H(n.BLEND),m=!0),O!==Dl){if(O!==g||Xt!==E){if((_!==Qs||w!==Qs)&&(n.blendEquation(n.FUNC_ADD),_=Qs,w=Qs),Xt)switch(O){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.ONE,n.ONE);break;case qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",O);break}else switch(O){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qf:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",O);break}b=null,y=null,M=null,v=null,S.set(0,0,0),A=0,g=O,E=Xt}return}Rt=Rt||at,Pt=Pt||gt,ne=ne||_t,(at!==_||Rt!==w)&&(n.blendEquationSeparate(et[at],et[Rt]),_=at,w=Rt),(gt!==b||_t!==y||Pt!==M||ne!==v)&&(n.blendFuncSeparate(ut[gt],ut[_t],ut[Pt],ut[ne]),b=gt,y=_t,M=Pt,v=ne),(xt.equals(S)===!1||he!==A)&&(n.blendColor(xt.r,xt.g,xt.b,he),S.copy(xt),A=he),g=O,E=!1}function It(O,at){O.side===Te?it(n.CULL_FACE):H(n.CULL_FACE);let gt=O.side===Pn;at&&(gt=!gt),Mt(gt),O.blending===zr&&O.transparent===!1?ht(js):ht(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let _t=O.stencilWrite;o.setTest(_t),_t&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),xe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(O){P!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),P=O)}function le(O){O!==xu?(H(n.CULL_FACE),O!==B&&(O===Wf?n.cullFace(n.BACK):O===vu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),B=O}function Yt(O){O!==N&&(L&&n.lineWidth(O),N=O)}function xe(O,at,gt){O?(H(n.POLYGON_OFFSET_FILL),(q!==at||C!==gt)&&(q=at,C=gt,a.getReversed()&&(at=-at,gt=-gt),n.polygonOffset(at,gt))):it(n.POLYGON_OFFSET_FILL)}function be(O){O?H(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function Le(O){O===void 0&&(O=n.TEXTURE0+U-1),$!==O&&(n.activeTexture(O),$=O)}function X(O,at,gt){gt===void 0&&($===null?gt=n.TEXTURE0+U-1:gt=$);let _t=J[gt];_t===void 0&&(_t={type:void 0,texture:void 0},J[gt]=_t),(_t.type!==O||_t.texture!==at)&&($!==gt&&(n.activeTexture(gt),$=gt),n.bindTexture(O,at||F[O]),_t.type=O,_t.texture=at)}function dn(){let O=J[$];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function He(){try{n.compressedTexImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function bt(){try{n.texSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function an(){try{n.texSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function I(){try{n.texStorage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function j(){try{n.texImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function mt(){try{n.texImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function ft(O){return p[O]!==void 0?p[O]:n.getParameter(O)}function St(O,at){p[O]!==at&&(n.pixelStorei(O,at),p[O]=at)}function Et(O){G.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),G.copy(O))}function lt(O){Z.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function ct(O,at){let gt=f.get(at);gt===void 0&&(gt=new WeakMap,f.set(at,gt));let _t=gt.get(O);_t===void 0&&(_t=n.getUniformBlockIndex(at,O.name),n.uniformBlockBinding(at,_t,_t),gt.set(O,_t))}function wt(O,at,gt){let Rt=f.get(at).get(O);l[Rt]!==gt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,gt),l[Rt]=gt)}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},$=null,J={},c={},l={},h=new WeakMap,d=[],x=null,m=!1,g=null,_=null,b=null,y=null,w=null,M=null,v=null,S=new zt(0,0,0),A=0,E=!1,P=null,B=null,N=null,q=null,C=null,G.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:it,bindFramebuffer:ot,getBoundFramebuffer:rt,drawBuffers:vt,useProgram:Bt,setBlending:ht,setMaterial:It,setFlipSided:Mt,setCullFace:le,setLineWidth:Yt,setPolygonOffset:xe,setScissorTest:be,activeTexture:Le,bindTexture:X,unbindTexture:dn,compressedTexImage2D:ve,compressedTexImage3D:He,texImage2D:j,texImage3D:mt,pixelStorei:St,getParameter:ft,updateUBOMapping:ct,uniformBlockBinding:wt,texStorage2D:I,texStorage3D:T,texSubImage2D:bt,texSubImage3D:an,compressedTexSubImage2D:te,compressedTexSubImage3D:ae,scissor:Et,viewport:lt,reset:kt}}function X_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new pt,u=new WeakMap,p=new Set,c,h=new WeakMap,d=new Set,x=new FinalizationRegistry(I=>d.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):ga("canvas")}function _(I,T,j){let mt=1,ft=ae(I);if((ft.width>j||ft.height>j)&&(mt=j/Math.max(ft.width,ft.height)),mt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let St=Math.floor(mt*ft.width),Et=Math.floor(mt*ft.height);c===void 0&&(c=g(St,Et));let lt=T?g(St,Et):c;return lt.width=St,lt.height=Et,lt.getContext("2d").drawImage(I,0,0,St,Et),ie("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+St+"x"+Et+")."),lt}else return"data"in I&&ie("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),I;return I}function b(I){return I.type===qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,T,j,mt,ft,St=!1){if(I!==null){if(n[I]!==void 0)return n[I];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Et;mt&&(Et=t.get("EXT_texture_norm16"),Et||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=T;if(T===n.RED&&(j===n.FLOAT&&(lt=n.R32F),j===n.HALF_FLOAT&&(lt=n.R16F),j===n.UNSIGNED_BYTE&&(lt=n.R8),j===n.UNSIGNED_SHORT&&Et&&(lt=Et.R16_EXT),j===n.SHORT&&Et&&(lt=Et.R16_SNORM_EXT)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(lt=n.R8UI),j===n.UNSIGNED_SHORT&&(lt=n.R16UI),j===n.UNSIGNED_INT&&(lt=n.R32UI),j===n.BYTE&&(lt=n.R8I),j===n.SHORT&&(lt=n.R16I),j===n.INT&&(lt=n.R32I)),T===n.RG&&(j===n.FLOAT&&(lt=n.RG32F),j===n.HALF_FLOAT&&(lt=n.RG16F),j===n.UNSIGNED_BYTE&&(lt=n.RG8),j===n.UNSIGNED_SHORT&&Et&&(lt=Et.RG16_EXT),j===n.SHORT&&Et&&(lt=Et.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(lt=n.RG8UI),j===n.UNSIGNED_SHORT&&(lt=n.RG16UI),j===n.UNSIGNED_INT&&(lt=n.RG32UI),j===n.BYTE&&(lt=n.RG8I),j===n.SHORT&&(lt=n.RG16I),j===n.INT&&(lt=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),j===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),j===n.UNSIGNED_INT&&(lt=n.RGB32UI),j===n.BYTE&&(lt=n.RGB8I),j===n.SHORT&&(lt=n.RGB16I),j===n.INT&&(lt=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),j===n.UNSIGNED_INT&&(lt=n.RGBA32UI),j===n.BYTE&&(lt=n.RGBA8I),j===n.SHORT&&(lt=n.RGBA16I),j===n.INT&&(lt=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_SHORT&&Et&&(lt=Et.RGB16_EXT),j===n.SHORT&&Et&&(lt=Et.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(lt=n.R11F_G11F_B10F)),T===n.RGBA){let ct=St?ma:we.getTransfer(ft);j===n.FLOAT&&(lt=n.RGBA32F),j===n.HALF_FLOAT&&(lt=n.RGBA16F),j===n.UNSIGNED_BYTE&&(lt=ct===Fe?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Et&&(lt=Et.RGBA16_EXT),j===n.SHORT&&Et&&(lt=Et.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function v(I,T){let j;return I?T===null||T===Si||T===tr?j=n.DEPTH24_STENCIL8:T===qn?j=n.DEPTH32F_STENCIL8:T===kr&&(j=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===tr?j=n.DEPTH_COMPONENT24:T===qn?j=n.DEPTH_COMPONENT32F:T===kr&&(j=n.DEPTH_COMPONENT16),j}function S(I,T){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==sn&&I.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){let T=new WeakRef(I);i.get(I).__ref=T,d.add(T),x.register(I,T,T)}function E(I){let T=i.get(I).__ref;T!==void 0&&(d.delete(T),x.unregister(T))}function P(I){N(I.target)}function B(I){q(I.target)}function N(I){I.removeEventListener("dispose",P),E(I),U(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&p.delete(I)}function q(I){I.removeEventListener("dispose",B),E(I),V(I)}function C(){for(let I of d){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?q(T):N(T))}d.clear(),p.clear()}function U(I){let T=i.get(I);if(T.__webglInit===void 0)return;let j=I.source,mt=h.get(j);if(mt){let ft=mt[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&L(I),Object.keys(mt).length===0&&h.delete(j)}i.remove(I)}function L(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let j=I.source,mt=h.get(j);delete mt[T.__cacheKey],a.memory.textures--}function V(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=I.depthTexture;if(j&&j.renderTarget===I&&N(j),I.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let St=0;St<T.__webglFramebuffer[ft].length;St++)n.deleteFramebuffer(T.__webglFramebuffer[ft][St]);else n.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[ft]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let mt=I.textures;for(let ft=0,St=mt.length;ft<St;ft++){let Et=i.get(mt[ft]);Et.__webglTexture&&(n.deleteTexture(Et.__webglTexture),a.memory.textures--),i.remove(mt[ft])}i.remove(I)}let z=0;function $(){z=0}function J(){return z}function K(I){z=I}function nt(){let I=z;return I>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function G(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Z(I,T){let j=i.get(I);if(I.isVideoTexture&&an(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){let mt=I.image;if(mt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(j,I,T);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function Y(I,T){let j=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){ht(j,I,T);return}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function F(I,T){let j=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){ht(j,I,T);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function H(I,T){let j=i.get(I);if(I.version>0&&j.__version!==I.version){It(j,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}let it={[Ws]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},ot={[sn]:n.NEAREST,[Ul]:n.NEAREST_MIPMAP_NEAREST,[ih]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Bu]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},rt={[Gu]:n.NEVER,[dh]:n.ALWAYS,[Vu]:n.LESS,[fh]:n.LEQUAL,[Wu]:n.EQUAL,[hh]:n.GEQUAL,[qu]:n.GREATER,[Xu]:n.NOTEQUAL};function vt(I,T){let j=T.magFilter,mt=T.minFilter;if(T.type===qn&&T.format!==Ui&&T.format!==Hi&&t.has("OES_texture_float_linear")===!1&&((j!==sn||mt!==sn&&mt!==Ul)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=sn,mt=mt!==sn&&mt!==vn&&T.mipmaps.length>0?Ul:sn),n.texParameteri(I,n.TEXTURE_WRAP_S,it[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,it[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,it[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ot[j]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ot[mt]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,rt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==ih&&T.minFilter!==hi||T.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(I,T){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P),A(T));let mt=T.source,ft=h.get(mt);ft===void 0&&(ft={},h.set(mt,ft));let St=G(T);if(St!==I.__cacheKey){ft[St]===void 0&&(ft[St]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ft[St].usedTimes++;let Et=ft[I.__cacheKey];Et!==void 0&&(ft[I.__cacheKey].usedTimes--,Et.usedTimes===0&&L(T)),I.__cacheKey=St,I.__webglTexture=ft[St].texture}return j}function et(I,T,j){return Math.floor(Math.floor(I/j)/T)}function ut(I,T,j,mt){let St=I.updateRanges;if(St.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,mt,T.data);else{St.sort((kt,O)=>kt.start-O.start);let Et=0;for(let kt=1;kt<St.length;kt++){let O=St[Et],at=St[kt],gt=O.start+O.count,_t=et(at.start,T.width,4),Rt=et(O.start,T.width,4);at.start<=gt+1&&_t===Rt&&et(at.start+at.count-1,T.width,4)===_t?O.count=Math.max(O.count,at.start+at.count-O.start):(++Et,St[Et]=at)}St.length=Et+1;let lt=e.getParameter(n.UNPACK_ROW_LENGTH),ct=e.getParameter(n.UNPACK_SKIP_PIXELS),wt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let kt=0,O=St.length;kt<O;kt++){let at=St[kt],gt=Math.floor(at.start/4),_t=Math.ceil(at.count/4),Rt=gt%T.width,Pt=Math.floor(gt/T.width),ne=_t,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,Rt,Pt,ne,xt,j,mt,T.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,lt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt)}}function ht(I,T,j){let mt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=n.TEXTURE_3D);let ft=Bt(I,T),St=T.source;e.bindTexture(mt,I.__webglTexture,n.TEXTURE0+j);let Et=i.get(St);if(St.version!==Et.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let xt=we.getPrimaries(we.workingColorSpace),he=T.colorSpace===ls?null:we.getPrimaries(T.colorSpace),Xt=T.colorSpace===ls||xt===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=_(T.image,!1,s.maxTextureSize);ct=te(T,ct);let wt=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),O=M(T.internalFormat,wt,kt,T.normalized,T.colorSpace,T.isVideoTexture);vt(mt,T);let at,gt=T.mipmaps,_t=T.isVideoTexture!==!0,Rt=Et.__version===void 0||ft===!0,Pt=St.dataReady,ne=S(T,ct);if(T.isDepthTexture)O=v(T.format===Hi,T.type),Rt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,O,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,O,ct.width,ct.height,0,wt,kt,null));else if(T.isDataTexture)if(gt.length>0){_t&&Rt&&e.texStorage2D(n.TEXTURE_2D,ne,O,gt[0].width,gt[0].height);for(let xt=0,he=gt.length;xt<he;xt++)at=gt[xt],_t?Pt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,at.width,at.height,wt,kt,at.data):e.texImage2D(n.TEXTURE_2D,xt,O,at.width,at.height,0,wt,kt,at.data);T.generateMipmaps=!1}else _t?(Rt&&e.texStorage2D(n.TEXTURE_2D,ne,O,ct.width,ct.height),Pt&&ut(T,ct,wt,kt)):e.texImage2D(n.TEXTURE_2D,0,O,ct.width,ct.height,0,wt,kt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,O,gt[0].width,gt[0].height,ct.depth);for(let xt=0,he=gt.length;xt<he;xt++)if(at=gt[xt],T.format!==wi)if(wt!==null)if(_t){if(Pt)if(T.layerUpdates.size>0){let Xt=Mh(at.width,at.height,T.format,T.type);for(let Lt of T.layerUpdates){let ue=at.data.subarray(Lt*Xt/at.data.BYTES_PER_ELEMENT,(Lt+1)*Xt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,Lt,at.width,at.height,1,wt,ue)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,at.width,at.height,ct.depth,wt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,O,at.width,at.height,ct.depth,0,at.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,at.width,at.height,ct.depth,wt,kt,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,O,at.width,at.height,ct.depth,0,wt,kt,at.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&Rt&&e.texStorage2D(n.TEXTURE_2D,ne,O,gt[0].width,gt[0].height);for(let xt=0,he=gt.length;xt<he;xt++)at=gt[xt],T.format!==wi?wt!==null?_t?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,at.width,at.height,wt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,O,at.width,at.height,0,at.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Pt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,at.width,at.height,wt,kt,at.data):e.texImage2D(n.TEXTURE_2D,xt,O,at.width,at.height,0,wt,kt,at.data)}else if(T.isDataArrayTexture)if(_t){if(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,O,ct.width,ct.height,ct.depth),Pt)if(T.layerUpdates.size>0){let xt=Mh(ct.width,ct.height,T.format,T.type);for(let he of T.layerUpdates){let Xt=ct.data.subarray(he*xt/ct.data.BYTES_PER_ELEMENT,(he+1)*xt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,ct.width,ct.height,1,wt,kt,Xt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,wt,kt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,ct.width,ct.height,ct.depth,0,wt,kt,ct.data);else if(T.isData3DTexture)_t?(Rt&&e.texStorage3D(n.TEXTURE_3D,ne,O,ct.width,ct.height,ct.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,wt,kt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,O,ct.width,ct.height,ct.depth,0,wt,kt,ct.data);else if(T.isFramebufferTexture){if(Rt)if(_t)e.texStorage2D(n.TEXTURE_2D,ne,O,ct.width,ct.height);else{let xt=ct.width,he=ct.height;for(let Xt=0;Xt<ne;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,O,xt,he,0,wt,kt,null),xt>>=1,he>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let xt=n.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==xt){xt.appendChild(ct),p.add(T),xt.onpaint=ue=>{let un=ue.changedElements;for(let gi of p)un.includes(gi.image)&&(gi.needsUpdate=!0)},xt.requestPaint();return}let he;try{he=xt.getElementImageDefaultSize(ct)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;xt.requestPaint();return}let Xt=Math.ceil(he.width),Lt=Math.ceil(he.height);if(Xt===0||Lt===0)return;(Rt||I.__width!==Xt||I.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Xt,I.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ct,{width:Xt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(gt.length>0){if(_t&&Rt){let xt=ae(gt[0]);e.texStorage2D(n.TEXTURE_2D,ne,O,xt.width,xt.height)}for(let xt=0,he=gt.length;xt<he;xt++)at=gt[xt],_t?Pt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,wt,kt,at):e.texImage2D(n.TEXTURE_2D,xt,O,wt,kt,at);T.generateMipmaps=!1}else if(_t){if(Rt){let xt=ae(ct);e.texStorage2D(n.TEXTURE_2D,ne,O,xt.width,xt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,kt,ct)}else e.texImage2D(n.TEXTURE_2D,0,O,wt,kt,ct);b(T)&&T.mipmapsAutoUpdate===!0&&y(mt),Et.__version=St.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function It(I,T,j){if(T.image.length!==6)return;let mt=Bt(I,T),ft=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+j);let St=i.get(ft);if(ft.version!==St.__version||mt===!0){e.activeTexture(n.TEXTURE0+j);let Et=we.getPrimaries(we.workingColorSpace),lt=T.colorSpace===ls?null:we.getPrimaries(T.colorSpace),ct=T.colorSpace===ls||Et===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let wt=T.isCompressedTexture||T.image[0].isCompressedTexture,kt=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Lt=0;Lt<6;Lt++)!wt&&!kt?O[Lt]=_(T.image[Lt],!0,s.maxCubemapSize):O[Lt]=kt?T.image[Lt].image:T.image[Lt],O[Lt]=te(T,O[Lt]);let at=O[0],gt=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),Rt=M(T.internalFormat,gt,_t,T.normalized,T.colorSpace),Pt=T.isVideoTexture!==!0,ne=St.__version===void 0||mt===!0,xt=ft.dataReady,he=S(T,at);vt(n.TEXTURE_CUBE_MAP,T);let Xt;if(T.isDepthTexture){if(Rt=v(T.format===Hi,T.type),ne)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Rt,at.width,at.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,at.width,at.height,0,gt,_t,null)}else if(wt){Pt&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,he,Rt,at.width,at.height);for(let Lt=0;Lt<6;Lt++){Xt=O[Lt].mipmaps;for(let ue=0;ue<Xt.length;ue++){let un=Xt[ue];T.format!==wi?gt!==null?Pt?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue,0,0,un.width,un.height,gt,un.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue,Rt,un.width,un.height,0,un.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue,0,0,un.width,un.height,gt,_t,un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue,Rt,un.width,un.height,0,gt,_t,un.data)}}}else{if(Xt=T.mipmaps,Pt&&ne){Xt.length>0&&he++;let Lt=ae(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,he,Rt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(kt){Pt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,O[Lt].width,O[Lt].height,gt,_t,O[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,O[Lt].width,O[Lt].height,0,gt,_t,O[Lt].data);for(let ue=0;ue<Xt.length;ue++){let gi=Xt[ue].image[Lt].image;Pt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue+1,0,0,gi.width,gi.height,gt,_t,gi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue+1,Rt,gi.width,gi.height,0,gt,_t,gi.data)}}else{Pt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,gt,_t,O[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,gt,_t,O[Lt]);for(let ue=0;ue<Xt.length;ue++){let un=Xt[ue];Pt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue+1,0,0,gt,_t,un.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ue+1,Rt,gt,_t,un.image[Lt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),St.__version=ft.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Mt(I,T,j,mt,ft,St){let Et=r.convert(j.format,j.colorSpace),lt=r.convert(j.type),ct=M(j.internalFormat,Et,lt,j.normalized,j.colorSpace),wt=i.get(T),kt=i.get(j);if(kt.__renderTarget=T,!wt.__hasExternalTextures){let O=Math.max(1,T.width>>St),at=Math.max(1,T.height>>St);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,St,ct,O,at,T.depth,0,Et,lt,null):e.texImage2D(ft,St,ct,O,at,0,Et,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),bt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,ft,kt.__webglTexture,0,He(T)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mt,ft,kt.__webglTexture,St),e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(I,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let mt=T.depthTexture,ft=mt&&mt.isDepthTexture?mt.type:null,St=v(T.stencilBuffer,ft),Et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(T),St,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(T),St,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,St,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,I)}else{let mt=T.textures;for(let ft=0;ft<mt.length;ft++){let St=mt[ft],Et=r.convert(St.format,St.colorSpace),lt=r.convert(St.type),ct=M(St.internalFormat,Et,lt,St.normalized,St.colorSpace);bt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(T),ct,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(T),ct,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ct,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(I,T,j){let mt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(T.depthTexture);ft.__renderTarget=T;let St=mt?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),mt?H(T.depthTexture,0):Z(T.depthTexture,0);let Et=ft.__webglTexture,lt=He(T),ct=mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,wt=T.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ui)bt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,ct,Et,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,wt,ct,Et,0);else if(T.depthTexture.format===Hi)bt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,ct,Et,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,wt,ct,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(I){let T=i.get(I),j=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let mt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",ft)};mt.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=mt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let mt=0;mt<6;mt++)Yt(T.__webglFramebuffer[mt],I,mt);else I.texture.mipmaps.length>0?Yt(T.__webglFramebuffer[0],I,0):Yt(T.__webglFramebuffer,I,0);else if(j){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=n.createRenderbuffer(),le(T.__webglDepthbuffer[mt],I,!1);else{let ft=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[mt];n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,St)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),le(T.__webglDepthbuffer,I,!1);else{let ft=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,St)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(I,T,j){let mt=i.get(I);T!==void 0&&Mt(mt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&xe(I)}function Le(I){let T=I.texture,j=i.get(I),mt=i.get(T);I.addEventListener("dispose",B),A(I);let ft=I.textures,St=I.isWebGLCubeRenderTarget===!0,Et=ft.length>1;if(Et||(mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture()),mt.__version=T.version,a.memory.textures++),St){j.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0){j.__webglFramebuffer[lt]=[];for(let ct=0;ct<T.mipmaps.length;ct++)j.__webglFramebuffer[lt][ct]=n.createFramebuffer()}else j.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)j.__webglFramebuffer[lt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Et)for(let lt=0,ct=ft.length;lt<ct;lt++){let wt=i.get(ft[lt]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&bt(I)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let lt=0;lt<ft.length;lt++){let ct=ft[lt];j.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[lt]);let wt=r.convert(ct.format,ct.colorSpace),kt=r.convert(ct.type),O=M(ct.internalFormat,wt,kt,ct.normalized,ct.colorSpace,I.isXRRenderTarget===!0),at=He(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,O,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,j.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),le(j.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(St){e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),vt(n.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)Mt(j.__webglFramebuffer[lt][ct],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Mt(j.__webglFramebuffer[lt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);b(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let lt=0,ct=ft.length;lt<ct;lt++){let wt=ft[lt],kt=i.get(wt),O=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,kt.__webglTexture),vt(O,wt),Mt(j.__webglFramebuffer,I,wt,n.COLOR_ATTACHMENT0+lt,O,0),b(wt)&&y(O)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(lt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,mt.__webglTexture),vt(lt,T),T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)Mt(j.__webglFramebuffer[ct],I,T,n.COLOR_ATTACHMENT0,lt,ct);else Mt(j.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,lt,0);b(T)?y(lt):T.mipmaps.length>0&&n.texParameteri(lt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&xe(I)}function X(I){let T=I.textures;for(let j=0,mt=T.length;j<mt;j++){let ft=T[j];if(b(ft)&&ft.mipmapsAutoUpdate===!0){let St=w(I),Et=i.get(ft).__webglTexture;e.bindTexture(St,Et),y(St),e.unbindTexture()}}}let dn=[];function ve(I){if(I.samples>0){if(bt(I)===!1){let T=I.textures,j=I.width,mt=I.height,ft=n.COLOR_BUFFER_BIT,St=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(I),lt=T.length>1;if(lt)for(let wt=0;wt<T.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let wt=0;wt<T.length;wt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let kt=i.get(T[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,j,mt,0,0,j,mt,ft,n.NEAREST),l===!0&&(dn.length=0,dn.push(n.COLOR_ATTACHMENT0+wt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&dn.push(St),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let wt=0;wt<T.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let kt=i.get(T[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function He(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function an(I){let T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function te(I,T){let j=I.colorSpace,mt=I.format,ft=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==pa&&j!==ls&&(we.getTransfer(j)===Fe?(mt!==wi||ft!==$n)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",j)),T}function ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=nt,this.resetTextureUnits=$,this.getTextureUnits=J,this.setTextureUnits=K,this.setTexture2D=Z,this.setTexture2DArray=Y,this.setTexture3D=F,this.setTextureCube=H,this.rebindTextures=be,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=bt,this.dispose=C}function Y_(n,t){function e(i,s=ls){let r,a=we.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return n.BYTE;if(i===rh)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===Fl)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===ch)return n.RGB;if(i===wi)return n.RGBA;if(i===Ui)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===zl)return n.RED;if(i===kl)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===Ya||i===Za||i===$a||i===Ja)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Wl||i===ql||i===Xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Zl||i===$l||i===Jl||i===Kl||i===Ka||i===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===Zl)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$l)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jl)return r.COMPRESSED_R11_EAC;if(i===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ka)return r.COMPRESSED_RG11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===fc||i===hc||i===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ql)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===uc)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===xc||i===ja||i===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ne({vertexShader:Z_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Fi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,f=null,u=null,p=null,c=null,h=null,d=null,x=typeof XRWebGLBinding<"u",m=new Fh,g={},_=e.getContextAttributes(),b=null,y=null,w=[],M=[],v=new pt,S=null,A=null,E=new Rn;E.viewport=new Be;let P=new Rn;P.viewport=new Be;let B=[E,P],N=new Pl,q=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=w[G];return Z===void 0&&(Z=new Ir,w[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=w[G];return Z===void 0&&(Z=new Ir,w[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=w[G];return Z===void 0&&(Z=new Ir,w[G]=Z),Z.getHandSpace()};function U(G){let Z=M.indexOf(G.inputSource);if(Z===-1)return;let Y=w[Z];Y!==void 0&&(Y.update(G.inputSource,G.frame,f||a),Y.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let G=0;G<w.length;G++){let Z=M[G];Z!==null&&(M[G]=null,w[G].disconnect(Z))}q=null,C=null,m.reset();for(let G in g)delete g[G];if(t.setRenderTarget(b),h=null,c=null,p=null,s=null,y=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(G){f=G},this.getBaseLayer=function(){return c!==null?c:h},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,F=null,H=null;_.depth&&(H=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=_.stencil?Hi:Ui,F=_.stencil?tr:Si);let it={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};p=this.getBinding(),c=p.createProjectionLayer(it),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),y=new En(c.textureWidth,c.textureHeight,{format:wi,type:$n,depthTexture:new ss(c.textureWidth,c.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new En(h.framebufferWidth,h.framebufferHeight,{format:wi,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(G){for(let Z=0;Z<G.removed.length;Z++){let Y=G.removed[Z],F=M.indexOf(Y);F>=0&&(M[F]=null,w[F].disconnect(Y))}for(let Z=0;Z<G.added.length;Z++){let Y=G.added[Z],F=M.indexOf(Y);if(F===-1){for(let it=0;it<w.length;it++)if(it>=M.length){M.push(Y),F=it;break}else if(M[it]===null){M[it]=Y,F=it;break}if(F===-1)break}let H=w[F];H&&H.connect(Y)}}function z(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Z=G.near,Y=G.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),N.near=P.near=E.near=Z,N.far=P.far=E.far=Y,(q!==N.near||C!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),q=N.near,C=N.far),N.layers.mask=G.layers.mask|6,E.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let F=G.parent,H=N.cameras;z(N,F);for(let it=0;it<H.length;it++)z(H[it],F);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),$(G,N,F)};function $(G,Z,Y){Y===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(Y.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=xa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(c===null&&h===null))return l},this.setFoveation=function(G){l=G,c!==null&&(c.fixedFoveation=G),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(G){return g[G]};let J=null;function K(G,Z){if(u=Z.getViewerPose(f||a),d=Z,u!==null){let Y=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let F=!1;Y.length!==N.cameras.length&&(N.cameras.length=0,F=!0);for(let rt=0;rt<Y.length;rt++){let vt=Y[rt],Bt=null;if(h!==null)Bt=h.getViewport(vt);else{let ut=p.getViewSubImage(c,vt);Bt=ut.viewport,rt===0&&(t.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(y))}let et=B[rt];et===void 0&&(et=new Rn,et.layers.enable(rt),et.viewport=new Be,B[rt]=et),et.matrix.fromArray(vt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(vt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),rt===0&&(N.matrix.copy(et.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),F===!0&&N.cameras.push(et)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let rt=p.getDepthInformation(Y[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,s.renderState)}if(H&&H.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let rt=0;rt<Y.length;rt++){let vt=Y[rt].camera;if(vt){let Bt=g[vt];Bt||(Bt=new Ta,g[vt]=Bt);let et=p.getCameraImage(vt);Bt.sourceTexture=et}}}}for(let Y=0;Y<w.length;Y++){let F=M[Y],H=w[Y];F!==null&&H!==void 0&&H.update(F,Z,f||a)}J&&J(G,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),d=null}let nt=new Ap;nt.setAnimationLoop(K),this.setAnimationLoop=function(G){J=G},this.dispose=function(){}}},J_=new se,Op=new oe;Op.set(-1,0,0,0,1,0,0,0,1);function K_(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,vh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),c(m,g),g.isMeshPhysicalMaterial&&h(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?f(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Op),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function c(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j_(n,t,e,i){let s={},r={};function a(_,b){let y=b.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,b){let y=s[_.id];y===void 0&&(d(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let w=b.program;i.updateUBOMapping(_,w);let M=t.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function l(_){let b=n.createBuffer(),y=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function f(_){let b=s[_.id],y=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,v=y.length;M<v;M++){let S=y[M];if(Array.isArray(S))for(let A=0,E=S.length;A<E;A++)u(S[A],M,A,w);else u(S,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,b,y,w){if(c(_,b,y,w)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let A=0;A<v.length;A++){let E=v[A],P=x(E,!0);p(E,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function p(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function c(_,b,y,w){let M=_.value,v=b+"_"+y;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let S=w[v],A=!1;for(let E=0;E<M.length;E++)h(M[E],S,E)===!0&&(A=!0);return A}return h(M,w,v)}function h(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let w=b[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function d(_){let b=_.uniforms,y=0,w=16;for(let v=0,S=b.length;v<S;v++){let A=Array.isArray(b[v])?b[v]:[b[v]];for(let E=0,P=A.length;E<P;E++){let B=A[E],N=Array.isArray(B.value)?B.value:[B.value],q=Array.isArray(b[v])||Array.isArray(B.value),C=y;for(let L=0,V=N.length;L<V;L++){let z=N[L],$=x(z,q),J=y%w,K=J%$.boundary,nt=J+K;y+=K,nt!==0&&w-nt<$.storage&&(y+=w-nt),L===0&&(C=y),y+=$.storage}let U=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new U((y-C)/Float32Array.BYTES_PER_ELEMENT),B.__offset=C}}let M=y%w;return M>0&&(y+=w-M),_.__size=y,_.__cache={},this}function x(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let b=_.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function ty(){return Gi===null&&(Gi=new ns(Q_,16,16,Rs,Bn),Gi.name="DFG_LUT",Gi.minFilter=vn,Gi.magFilter=vn,Gi.wrapS=Vn,Gi.wrapT=Vn,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Ec=class{constructor(t={}){let{canvas:e=Zu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:c=!1,outputBufferType:h=$n}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=h,m=new Set([Gl,Hl,kl]),g=new Set([$n,Si,kr,tr,Ol,Bl]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,v=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,B=null,N=null,q=null,C=null;this._outputColorSpace=An;let U=0,L=0,V=null,z=-1,$=null,J=new Be,K=new Be,nt=null,G=new zt(0),Z=0,Y=e.width,F=e.height,H=1,it=null,ot=null,rt=new Be(0,0,Y,F),vt=new Be(0,0,Y,F),Bt=!1,et=new ys,ut=new fl,ht=!1,It=!1,Mt=new se,le=new D,Yt=new Be,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Le(){return V===null?H:1}let X=i;function dn(R,W){return e.getContext(R,W)}let ve,He,bt,an,te,ae,I,T,j,mt,ft,St,Et,lt,ct,wt,kt,O,at,gt,_t,Rt,Pt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),X===null){let W="webgl2";if(X=dn(W,R),X===null)throw dn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(R){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ee("WebGLRenderer: "+R.message),R}function ne(){ve=new hv(X),ve.init(),_t=new Y_(X,ve),He=new tv(X,ve,t,_t),bt=new q_(X,ve),He.reversedDepthBuffer&&c&&bt.buffers.depth.setReversed(!0),N=X.createFramebuffer(),q=X.createFramebuffer(),C=X.createFramebuffer(),an=new pv(X),te=new P_,ae=new X_(X,ve,bt,te,He,_t,an),I=new fv(E),T=new ug(X),Rt=new jx(X,T),j=new dv(X,T,an,Rt),mt=new gv(X,j,T,Rt,an),O=new mv(X,He,ae),ct=new ev(te),ft=new I_(E,I,ve,He,Rt,ct),St=new K_(E,te),Et=new D_,lt=new z_(ve),kt=new Kx(E,I,bt,mt,d,l),wt=new W_(E,mt,He),Pt=new j_(X,an,He,bt),at=new Qx(X,ve,an),gt=new uv(X,ve,an),an.programs=ft.programs,E.capabilities=He,E.extensions=ve,E.properties=te,E.renderLists=Et,E.shadowMap=wt,E.state=bt,E.info=an}x!==$n&&(A=new vv(x,e.width,e.height,o,s,r));let xt=new Oh(E,X);this.xr=xt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=ve.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ve.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R===void 0||R===H||(H=R,this.setSize(Y,F,!1))},this.getSize=function(R){return R.set(Y,F)},this.setSize=function(R,W,st=!0){if(xt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,F=W,e.width=Math.floor(R*H),e.height=Math.floor(W*H),st===!0&&(e.style.width=R+"px",e.style.height=W+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Y*H,F*H).floor()},this.setDrawingBufferSize=function(R,W,st){Y=R,F=W,H=st,e.width=Math.floor(R*st),e.height=Math.floor(W*st),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(x===$n){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(rt)},this.setViewport=function(R,W,st,Q){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,W,st,Q),bt.viewport(J.copy(rt).multiplyScalar(Le()).round())},this.getScissor=function(R){return R.copy(vt)},this.setScissor=function(R,W,st,Q){R.isVector4?vt.set(R.x,R.y,R.z,R.w):vt.set(R,W,st,Q),bt.scissor(K.copy(vt).multiplyScalar(Le()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(R){bt.setScissorTest(Bt=R)},this.setOpaqueSort=function(R){it=R},this.setTransparentSort=function(R){ot=R},this.getClearColor=function(R){return R.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,st=!0){let Q=0;if(R){let tt=!1;if(V!==null){let Tt=V.texture.format;tt=m.has(Tt)}if(tt){let Tt=V.texture.type,Ht=g.has(Tt),At=kt.getClearColor(),Ut=kt.getClearAlpha(),Kt=At.r,re=At.g,Se=At.b;Ht?(_[0]=Kt,_[1]=re,_[2]=Se,_[3]=Ut,X.clearBufferuiv(X.COLOR,0,_)):(b[0]=Kt,b[1]=re,b[2]=Se,b[3]=Ut,X.clearBufferiv(X.COLOR,0,b))}else Q|=X.COLOR_BUFFER_BIT}W&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),A!==null&&A.dispose(),kt.dispose(),Et.dispose(),lt.dispose(),ae.dispose(),te.dispose(),I.dispose(),mt.dispose(),j.dispose(),Rt.dispose(),Pt.dispose(),ft.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Ed),xt.removeEventListener("sessionend",Td),Us.stop()};function he(R){R.preventDefault(),mh("WebGLRenderer: Context Lost."),P=!0}function Xt(){mh("WebGLRenderer: Context Restored."),P=!1;let R=an.autoReset,W=wt.enabled,st=wt.autoUpdate,Q=wt.needsUpdate,tt=wt.type;ne(),an.autoReset=R,wt.enabled=W,wt.autoUpdate=st,wt.needsUpdate=Q,wt.type=tt}function Lt(R){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ue(R){let W=R.target;W.removeEventListener("dispose",ue),un(W)}function un(R){gi(R),te.remove(R)}function gi(R){let W=te.get(R).programs;W!==void 0&&(W.forEach(function(st){ft.releaseProgram(st)}),(R.isShaderMaterial||R.isNodeMaterial)&&ft.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,st,Q,tt,Tt){W===null&&(W=xe);let Ht=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,At=qm(R,W,st,Q,tt);bt.setMaterial(Q,Ht);let Ut=st.index,Kt=1;if(Q.wireframe===!0){if(Ut=j.getWireframeAttribute(st),Ut===void 0)return;Kt=2}let re=st.drawRange,Se=st.attributes.position,qt=re.start*Kt,_e=(re.start+re.count)*Kt;Tt!==null&&(qt=Math.max(qt,Tt.start*Kt),_e=Math.min(_e,(Tt.start+Tt.count)*Kt)),Ut!==null?(qt=Math.max(qt,0),_e=Math.min(_e,Ut.count)):Se!=null&&(qt=Math.max(qt,0),_e=Math.min(_e,Se.count));let on=_e-qt;if(on<0||on===1/0)return;Rt.setup(tt,Q,At,st,Ut);let Xe,Ge=at;if(Ut!==null&&(Xe=T.get(Ut),Ge=gt,Ge.setIndex(Xe)),tt.isMesh)Q.wireframe===!0?(bt.setLineWidth(Q.wireframeLinewidth*Le()),Ge.setMode(X.LINES)):Ge.setMode(X.TRIANGLES);else if(tt.isLine){let Nn=Q.linewidth;Nn===void 0&&(Nn=1),bt.setLineWidth(Nn*Le()),tt.isLineSegments?Ge.setMode(X.LINES):tt.isLineLoop?Ge.setMode(X.LINE_LOOP):Ge.setMode(X.LINE_STRIP)}else tt.isPoints?Ge.setMode(X.POINTS):tt.isSprite&&Ge.setMode(X.TRIANGLES);if(tt.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Ge.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Nn=tt._multiDrawStarts,Gt=tt._multiDrawCounts,Gn=tt._multiDrawCount,De=Ut?T.get(Ut).bytesPerElement:1,Fs=te.get(Q).currentProgram.getUniforms();for(let Un=0;Un<Gn;Un++)Fs.setValue(X,"_gl_DrawID",Un),Ge.render(Nn[Un]/De,Gt[Un])}else if(tt.isInstancedMesh)Ge.renderInstances(qt,on,tt.count);else if(st.isInstancedBufferGeometry){let Nn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Gt=Math.min(st.instanceCount,Nn);Ge.renderInstances(qt,on,Gt)}else Ge.render(qt,on)};function wd(R,W,st,Q){B!==null&&R.isNodeMaterial&&B.setObject(Q,R),ht===!0&&ct.setState(R,st,!1),R.transparent===!0&&R.side===Te&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,ia(R,W,Q),R.side=Ts,R.needsUpdate=!0,ia(R,W,Q),R.side=Te):ia(R,W,Q)}this.compile=function(R,W,st=null){st===null&&(st=R),B!==null&&B.renderStart(R,W,st),M=lt.get(st),M.init(W),S.push(M),st.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),R!==st&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),It=this.localClippingEnabled,ht=ct.init(this.clippingPlanes,It),ht===!0&&ct.setGlobalState(this.clippingPlanes,W),B!==null&&wt.render(M.state.shadowsArray,st,W);let Q=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Tt=tt.material;if(Tt)if(Array.isArray(Tt))for(let Ht=0;Ht<Tt.length;Ht++){let At=Tt[Ht];wd(At,st,W,tt),Q.add(At)}else wd(Tt,st,W,tt),Q.add(Tt)}),M=S.pop(),B!==null&&B.renderEnd(),Q},this.compileAsync=function(R,W,st=null){let Q=this.compile(R,W,st);return new Promise(tt=>{function Tt(){if(Q.forEach(function(Ht){let Ut=te.get(Ht).currentProgram;(Ut===void 0||Ut.isReady())&&Q.delete(Ht)}),Q.size===0){tt(R);return}setTimeout(Tt,10)}ve.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let nf=null;function Vm(R){nf&&nf(R)}function Ed(){Us.stop()}function Td(){Us.start()}let Us=new Ap;Us.setAnimationLoop(Vm),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(R){nf=R,xt.setAnimationLoop(R),R===null?Us.stop():Us.start()},xt.addEventListener("sessionstart",Ed),xt.addEventListener("sessionend",Td),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(R,W);let st=xt.enabled===!0&&xt.isPresenting===!0,Q=A!==null&&(V===null||st)&&A.begin(E,V);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(W),W=xt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,W,V),M=lt.get(R,S.length),M.init(W),M.state.textureUnits=ae.getTextureUnits(),S.push(M),Mt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ut.setFromArrayCamera(W):et.setFromProjectionMatrix(Mt,li,W.reversedDepth),It=this.localClippingEnabled,ht=ct.init(this.clippingPlanes,It),w=Et.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Ht=E.xr.getDepthSensingMesh();Ht!==null&&sf(Ht,W,-1/0,E.sortObjects)}sf(R,W,0,E.sortObjects),w.finish(),B!==null&&B.updateLights(M.state.lightsArray),E.sortObjects===!0&&w.sort(it,ot),be=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,be&&kt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),ht===!0&&ct.beginShadows();let tt=M.state.shadowsArray;if(wt.render(tt,R,W),ht===!0&&ct.endShadows(),(Q&&A.hasRenderPass())===!1){let Ht=w.opaque,At=w.transmissive;if(M.setupLights(),W.isArrayCamera){let Ut=W.cameras;if(At.length>0)for(let Kt=0,re=Ut.length;Kt<re;Kt++){let Se=Ut[Kt];Rd(Ht,At,R,Se)}be&&kt.render(R);for(let Kt=0,re=Ut.length;Kt<re;Kt++){let Se=Ut[Kt];Ad(w,R,Se,Se.viewport)}}else At.length>0&&Rd(Ht,At,R,W),be&&kt.render(R),Ad(w,R,W)}V!==null&&L===0&&(ae.updateMultisampleRenderTarget(V),ae.updateRenderTargetMipmap(V)),Q&&A.end(E),R.isScene===!0&&R.onAfterRender(E,R,W),Rt.resetDefaultState(),z=-1,$=null,S.pop(),S.length>0?(M=S[S.length-1],ae.setTextureUnits(M.state.textureUnits),ht===!0&&ct.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,B!==null&&B.renderEnd()};function sf(R,W,st,Q){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Ht=W.isArrayCamera?ut:et;if(!R.frustumCulled||R.intersectsFrustum(Ht)){Q&&Yt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Mt);let At=mt.update(R),Ut=R.material;Ut.visible&&w.push(R,At,Ut,st,Yt.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Ht=W.isArrayCamera?ut:et;if(!R.frustumCulled||R.intersectsFrustum(Ht)){let At=mt.update(R),Ut=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Yt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Yt.copy(At.boundingSphere.center)),Yt.applyMatrix4(R.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ut)){let Kt=At.groups;for(let re=0,Se=Kt.length;re<Se;re++){let qt=Kt[re],_e=Ut[qt.materialIndex];_e&&_e.visible&&w.push(R,At,_e,st,Yt.z,qt,W)}}else Ut.visible&&w.push(R,At,Ut,st,Yt.z,null,W)}}}let Tt=R.children;for(let Ht=0,At=Tt.length;Ht<At;Ht++)sf(Tt[Ht],W,st,Q)}function Ad(R,W,st,Q){let{opaque:tt,transmissive:Tt,transparent:Ht}=R;M.setupLightsView(st),ht===!0&&ct.setGlobalState(E.clippingPlanes,st),Q&&bt.viewport(J.copy(Q)),tt.length>0&&vo(tt,W,st),Tt.length>0&&vo(Tt,W,st),Ht.length>0&&vo(Ht,W,st),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Rd(R,W,st,Q){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let qt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new En(1,1,{generateMipmaps:!0,type:qt?Bn:$n,minFilter:hi,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Tt=M.state.transmissionRenderTarget[Q.id],Ht=Q.viewport||J;Tt.setSize(Ht.z*E.transmissionResolutionScale,Ht.w*E.transmissionResolutionScale);let At=E.getRenderTarget(),Ut=E.getActiveCubeFace(),Kt=E.getActiveMipmapLevel();E.setRenderTarget(Tt),E.getClearColor(G),Z=E.getClearAlpha(),Z<1&&E.setClearColor(16777215,.5),E.clear(),be&&kt.render(st);let re=E.toneMapping;E.toneMapping=fi;let Se=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),ht===!0&&ct.setGlobalState(E.clippingPlanes,Q),vo(R,st,Q),ae.updateMultisampleRenderTarget(Tt),ae.updateRenderTargetMipmap(Tt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let _e=0,on=W.length;_e<on;_e++){let Xe=W[_e],{object:Ge,geometry:Nn,material:Gt,group:Gn}=Xe;if(Gt.side===Te&&Ge.layers.test(Q.layers)){let De=Gt.side;Gt.side=Pn,Gt.needsUpdate=!0,Cd(Ge,st,Q,Nn,Gt,Gn),Gt.side=De,Gt.needsUpdate=!0,qt=!0}}qt===!0&&(ae.updateMultisampleRenderTarget(Tt),ae.updateRenderTargetMipmap(Tt))}E.setRenderTarget(At,Ut,Kt),E.setClearColor(G,Z),Se!==void 0&&(Q.viewport=Se),E.toneMapping=re}function vo(R,W,st){let Q=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,Tt=R.length;tt<Tt;tt++){let Ht=R[tt],{object:At,geometry:Ut,group:Kt}=Ht,re=Ht.material;re.allowOverride===!0&&Q!==null&&(re=Q),At.layers.test(st.layers)&&Cd(At,W,st,Ut,re,Kt)}}function Cd(R,W,st,Q,tt,Tt){B!==null&&tt.isNodeMaterial&&B.setObject(R,tt),R.onBeforeRender(E,W,st,Q,tt,Tt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(E,W,st,Q,R,Tt),tt.transparent===!0&&tt.side===Te&&tt.forceSinglePass===!1?(tt.side=Pn,tt.needsUpdate=!0,E.renderBufferDirect(st,W,Q,tt,R,Tt),tt.side=Ts,tt.needsUpdate=!0,E.renderBufferDirect(st,W,Q,tt,R,Tt),tt.side=Te):E.renderBufferDirect(st,W,Q,tt,R,Tt),R.onAfterRender(E,W,st,Q,tt,Tt)}function Id(R){let W=0;for(let st of R)st.texture!==null&&W++;return W}function ia(R,W,st){W.isScene!==!0&&(W=xe);let Q=te.get(R),tt=M.state.lights,Tt=M.state.shadowsArray,Ht=tt.state.version,At=ft.getParameters(R,tt.state,Tt,W,st,M.state.lightProbeGridArray),Ut=ft.getProgramCacheKey(At),Kt=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let re=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=I.get(R.envMap||Q.environment,re),Q.envMapRotation=Q.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",ue),Kt=new Map,Q.programs=Kt,Q.programVariants=new Map);let Se=Kt.get(Ut);if(Se!==void 0){if(Q.currentProgram===Se&&Q.lightsStateVersion===Ht)return Ld(R,At),Se}else At.uniforms=ft.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,st,At),R.onBeforeCompile(At,E),Se=ft.acquireProgram(At,Ut),Kt.set(Ut,Se),Q.uniforms=At.uniforms;let qt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qt.clippingPlanes=ct.uniform),Ld(R,At),Q.needsLights=Ym(R),Q.lightsStateVersion=Ht,Q.needsLights&&(qt.ambientLightColor.value=tt.state.ambient,qt.sunLights.value=tt.state.sun,qt.sunLightShadows.value=tt.state.sunShadow,qt.directionalLights.value=tt.state.directional,qt.directionalLightShadows.value=tt.state.directionalShadow,qt.spotLights.value=tt.state.spot,qt.spotLightShadows.value=tt.state.spotShadow,qt.rectAreaLights.value=tt.state.rectArea,qt.ltc_1.value=tt.state.rectAreaLTC1,qt.ltc_2.value=tt.state.rectAreaLTC2,qt.pointLights.value=tt.state.point,qt.pointLightShadows.value=tt.state.pointShadow,qt.hemisphereLights.value=tt.state.hemi,qt.sunShadowMatrix.value=tt.state.sunShadowMatrix,qt.sunShadowCascade.value=tt.state.sunShadowCascade,qt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,qt.spotLightMatrix.value=tt.state.spotLightMatrix,qt.spotLightMap.value=tt.state.spotLightMap,qt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Id(M.state.lightProbeGridArray),Q.currentProgram=Se,Q.uniformsList=null,Se}function Wm(R,W,st,Q,tt){let Tt=te.get(R),Ht=Tt.currentProgram.id+","+Q+","+tt,At=Tt.programVariants.get(Ht);return At===void 0?(At=ia(R,W,st),Tt.programVariants.set(Ht,At)):(Tt.currentProgram=At,Tt.uniformsList=null,Tt.outputColorSpace=Q,Tt.toneMapping=tt),At}function Pd(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Gr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Ld(R,W){let st=te.get(R);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function qm(R,W,st,Q,tt){W.isScene!==!0&&(W=xe),ae.resetTextureUnits();let Tt=W.fog,Ht=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,At=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:we.workingColorSpace,Ut=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Kt=I.get(Q.envMap||Ht,Ut),re=Q.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Se=!!st.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qt=!!st.morphAttributes.position,_e=!!st.morphAttributes.normal,on=!!st.morphAttributes.color,Xe=fi;Q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Xe=E.toneMapping);let Ge=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Nn=Ge!==void 0?Ge.length:0,Gt=te.get(Q),Gn=M.state.lights;if(ht===!0&&(It===!0||R!==$)){let Ye=R===$&&Q.id===z;ct.setState(Q,R,Ye)}let De=!1,Fs=!1;Q.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Gn.state.version||tt.isBatchedMesh&&Gt.batching===!1||!tt.isBatchedMesh&&Gt.batching===!0||tt.isBatchedMesh&&Gt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Gt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Gt.instancing===!1||!tt.isInstancedMesh&&Gt.instancing===!0||tt.isSkinnedMesh&&Gt.skinning===!1||!tt.isSkinnedMesh&&Gt.skinning===!0||tt.isInstancedMesh&&Gt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Gt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Gt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Gt.instancingMorph===!1&&tt.morphTexture!==null||Gt.envMap!==Kt||Q.fog===!0&&Gt.fog!==Tt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ct.numPlanes||Gt.numIntersection!==ct.numIntersection)||Gt.vertexAlphas!==re||Gt.vertexTangents!==Se||Gt.morphTargets!==qt||Gt.morphNormals!==_e||Gt.morphColors!==on||Gt.morphTargetsCount!==Nn||Gt.numLightProbeGrids!==Id(M.state.lightProbeGridArray)?De=!0:(Gt.outputColorSpace!==At||Gt.toneMapping!==Xe)&&(Fs=!0):(De=!0,Gt.__version=Q.version);let Un=Gt.currentProgram;(De===!0||Fs===!0)&&(Un=Fs===!0?Wm(Q,W,tt,At,Xe):ia(Q,W,tt),B&&Q.isNodeMaterial&&B.onUpdateProgram(Q,Un,Gt));let _o=!1,ms=!1,Os=!1,Ce=Un.getUniforms(),wn=Gt.uniforms;if(bt.useProgram(Un.program)&&(_o=!0,ms=!0,Os=!0),Q.id!==z&&(z=Q.id,ms=!0),_o||$!==R){bt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ce.setValue(X,"projectionMatrix",R.projectionMatrix),Ce.setValue(X,"viewMatrix",R.matrixWorldInverse);let xn=Ce.map.cameraPosition;xn!==void 0&&xn.setValue(X,le.setFromMatrixPosition(R.matrixWorld)),He.logarithmicDepthBuffer&&Ce.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ce.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,ms=!0,Os=!0)}if(Gt.needsLights&&(Gn.state.sunShadowMap.length>0&&Ce.setValue(X,"sunShadowMap",Gn.state.sunShadowMap,ae),Gn.state.directionalShadowMap.length>0&&Ce.setValue(X,"directionalShadowMap",Gn.state.directionalShadowMap,ae),Gn.state.spotShadowMap.length>0&&Ce.setValue(X,"spotShadowMap",Gn.state.spotShadowMap,ae),Gn.state.pointShadowMap.length>0&&Ce.setValue(X,"pointShadowMap",Gn.state.pointShadowMap,ae)),tt.isSkinnedMesh){Ce.setOptional(X,tt,"bindMatrix"),Ce.setOptional(X,tt,"bindMatrixInverse");let Ye=tt.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Ce.setValue(X,"boneTexture",Ye.boneTexture,ae))}tt.isBatchedMesh&&(Ce.setOptional(X,tt,"batchingTexture"),Ce.setValue(X,"batchingTexture",tt._matricesTexture,ae),Ce.setOptional(X,tt,"batchingIdTexture"),Ce.setValue(X,"batchingIdTexture",tt._indirectTexture,ae),Ce.setOptional(X,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ce.setValue(X,"batchingColorTexture",tt._colorsTexture,ae));let xi=st.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&O.update(tt,st,Un),(ms||Gt.receiveShadow!==tt.receiveShadow)&&(Gt.receiveShadow=tt.receiveShadow,Ce.setValue(X,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(wn.envMapIntensity.value=W.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=ty()),ms){if(Ce.setValue(X,"toneMappingExposure",E.toneMappingExposure),Gt.needsLights&&Xm(wn,Os),Tt&&Q.fog===!0&&St.refreshFogUniforms(wn,Tt),St.refreshMaterialUniforms(wn,Q,H,F,M.state.transmissionRenderTarget[R.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ye=y,xn=0;for(let Li of M.state.lightProbeGridArray)Li.texture!==null&&(Ye.textures[xn]=Li.texture,Ye.min[xn]=Li.boundingBox.min,Ye.max[xn]=Li.boundingBox.max,Ye.resolution[xn]=Li.resolution,Ye.intensity[xn]=Li.intensity,xn++);for(let Li in Ye)Ye[Li].length=xn;wn.probesSH.value=Ye.textures,wn.probesMin.value=Ye.min,wn.probesMax.value=Ye.max,wn.probesResolution.value=Ye.resolution,wn.probesIntensity.value=Ye.intensity}Gr.upload(X,Pd(Gt),wn,ae)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Gr.upload(X,Pd(Gt),wn,ae),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ce.setValue(X,"center",tt.center),Ce.setValue(X,"modelViewMatrix",tt.modelViewMatrix),Ce.setValue(X,"normalMatrix",tt.normalMatrix),Ce.setValue(X,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Ye=Q.uniformsGroups;for(let xn=0,Li=Ye.length;xn<Li;xn++){let Nd=Ye[xn];Pt.update(Nd,Un),Pt.bind(Nd,Un)}}return Un}function Xm(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Ym(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,W,st){let Q=te.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),te.get(R.texture).__webglTexture=W,te.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:st,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let st=te.get(R);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,st=0){V=R,U=W,L=st;let Q=null,tt=!1,Tt=!1;if(R){let At=te.get(R);if(At.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(X.FRAMEBUFFER,At.__webglFramebuffer),J.copy(R.viewport),K.copy(R.scissor),nt=R.scissorTest,bt.viewport(J),bt.scissor(K),bt.setScissorTest(nt),z=-1;return}else if(At.__webglFramebuffer===void 0)ae.setupRenderTarget(R);else if(At.__hasExternalTextures)ae.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let re=R.depthTexture;if(At.__boundDepthTexture!==re){if(re!==null&&te.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(R)}}let Ut=R.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Tt=!0);let Kt=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[W])?Q=Kt[W][st]:Q=Kt[W],tt=!0):R.samples>0&&ae.useMultisampledRTT(R)===!1?Q=te.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?Q=Kt[st]:Q=Kt,J.copy(R.viewport),K.copy(R.scissor),nt=R.scissorTest}else J.copy(rt).multiplyScalar(H).round(),K.copy(vt).multiplyScalar(H).round(),nt=Bt;if(st!==0&&(Q=N),bt.bindFramebuffer(X.FRAMEBUFFER,Q)&&bt.drawBuffers(R,Q),bt.viewport(J),bt.scissor(K),bt.setScissorTest(nt),tt){let At=te.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,At.__webglTexture,st)}else if(Tt){let At=W;for(let Ut=0;Ut<R.textures.length;Ut++){let Kt=te.get(R.textures[Ut]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,st,At)}}else if(R!==null&&st!==0){let At=te.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,At.__webglTexture,st)}z=-1};function Dd(R){let W=te.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=He.textureFormatReadable(R.format),W.__typeReadable=He.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,st,Q,tt,Tt,Ht,At=0){if(!(R&&R.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=bt.getBoundFramebuffer(X.READ_FRAMEBUFFER);bt.bindFramebuffer(X.READ_FRAMEBUFFER,Ut);try{let re=R.textures[At],Se=re.format,qt=re.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+At);let _e=Dd(re);if(_e.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-Q&&st>=0&&st<=R.height-tt&&X.readPixels(W,st,Q,tt,_t.convert(Se),_t.convert(qt),Tt)}finally{bt.bindFramebuffer(X.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,W,st,Q,tt,Tt,Ht,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(W>=0&&W<=R.width-Q&&st>=0&&st<=R.height-tt){let Kt=bt.getBoundFramebuffer(X.READ_FRAMEBUFFER);bt.bindFramebuffer(X.READ_FRAMEBUFFER,Ut);let re=R.textures[At],Se=re.format,qt=re.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+At);let _e=Dd(re);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,on),X.bufferData(X.PIXEL_PACK_BUFFER,Tt.byteLength,X.STREAM_READ),X.readPixels(W,st,Q,tt,_t.convert(Se),_t.convert(qt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(X.READ_FRAMEBUFFER,Kt);let Xe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Ju(X,Xe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,on),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Tt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(on),X.deleteSync(Xe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,st=0){let Q=Math.pow(2,-st),tt=Math.floor(R.image.width*Q),Tt=Math.floor(R.image.height*Q),Ht=W!==null?W.x:0,At=W!==null?W.y:0;ae.setTexture2D(R,0),bt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,st,0,0,Ht,At,tt,Tt),bt.unbindTexture()},this.copyTextureToTexture=function(R,W,st=null,Q=null,tt=0,Tt=0){let Ht,At,Ut,Kt,re,Se,qt,_e,on,Xe=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(st!==null)Ht=st.max.x-st.min.x,At=st.max.y-st.min.y,Ut=st.isBox3?st.max.z-st.min.z:1,Kt=st.min.x,re=st.min.y,Se=st.isBox3?st.min.z:0;else{let Ce=Math.pow(2,-tt);Ht=Math.floor(R.width*Ce),At=Math.floor(R.height*Ce),R.isDataArrayTexture?Ut=Xe.depth:R.isData3DTexture?Ut=Math.floor(Xe.depth*Ce):Ut=1,Kt=0,re=0,Se=0}Q!==null?(qt=Q.x,_e=Q.y,on=Q.z):(qt=0,_e=0,on=0);let Ge=_t.convert(W.format),Nn=_t.convert(W.type),Gt;W.isData3DTexture?(ae.setTexture3D(W,0),Gt=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ae.setTexture2DArray(W,0),Gt=X.TEXTURE_2D_ARRAY):(ae.setTexture2D(W,0),Gt=X.TEXTURE_2D),bt.activeTexture(X.TEXTURE0),bt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),bt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),bt.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Gn=bt.getParameter(X.UNPACK_ROW_LENGTH),De=bt.getParameter(X.UNPACK_IMAGE_HEIGHT),Fs=bt.getParameter(X.UNPACK_SKIP_PIXELS),Un=bt.getParameter(X.UNPACK_SKIP_ROWS),_o=bt.getParameter(X.UNPACK_SKIP_IMAGES);bt.pixelStorei(X.UNPACK_ROW_LENGTH,Xe.width),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Xe.height),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,Kt),bt.pixelStorei(X.UNPACK_SKIP_ROWS,re),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,Se);let ms=R.isDataArrayTexture||R.isData3DTexture,Os=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Ce=te.get(R),wn=te.get(W),xi=te.get(Ce.__renderTarget),Ye=te.get(wn.__renderTarget);bt.bindFramebuffer(X.READ_FRAMEBUFFER,xi.__webglFramebuffer),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let xn=0;xn<Ut;xn++)ms&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,te.get(R).__webglTexture,tt,Se+xn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,te.get(W).__webglTexture,Tt,on+xn)),X.blitFramebuffer(Kt,re,Kt+Ht,re+At,qt,_e,qt+Ht,_e+At,X.DEPTH_BUFFER_BIT,X.NEAREST);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||te.has(R)){let Ce=te.get(R),wn=te.get(W);bt.bindFramebuffer(X.READ_FRAMEBUFFER,q),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,C);for(let xi=0;xi<Ut;xi++)ms?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ce.__webglTexture,tt,Se+xi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ce.__webglTexture,tt),Os?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wn.__webglTexture,Tt,on+xi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wn.__webglTexture,Tt),tt!==0?X.blitFramebuffer(Kt,re,Kt+Ht,re+At,qt,_e,qt+Ht,_e+At,X.COLOR_BUFFER_BIT,X.NEAREST):Os?X.copyTexSubImage3D(Gt,Tt,qt,_e,on+xi,Kt,re,Ht,At):X.copyTexSubImage2D(Gt,Tt,qt,_e,Kt,re,Ht,At);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Os?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Gt,Tt,qt,_e,on,Ht,At,Ut,Ge,Nn,Xe.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Gt,Tt,qt,_e,on,Xe.width,Xe.height,Ut,Ge,Xe.data):X.texSubImage3D(Gt,Tt,qt,_e,on,Ht,At,Ut,Ge,Nn,Xe):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Tt,qt,_e,Ht,At,Ge,Nn,Xe.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Tt,qt,_e,Xe.width,Xe.height,Ge,Xe.data):X.texSubImage2D(X.TEXTURE_2D,Tt,qt,_e,Ht,At,Ge,Nn,Xe);bt.pixelStorei(X.UNPACK_ROW_LENGTH,Gn),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,De),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,Fs),bt.pixelStorei(X.UNPACK_SKIP_ROWS,Un),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,_o),Tt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Gt),bt.unbindTexture()},this.initRenderTarget=function(R){te.get(R).__webglFramebuffer===void 0&&ae.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ae.setTextureCube(R,0):R.isData3DTexture?ae.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ae.setTexture2DArray(R,0):ae.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){U=0,L=0,V=null,bt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};function zp(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new me;l.morphTargetsRelative=o;let f=0;for(let u=0;u<n.length;++u){let p=n[u],c=0,h=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(p.attributes[d]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(p.morphAttributes[d]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,d,u),f+=d}}if(e){let u=0,p=[];for(let c=0;c<n.length;++c){let h=n[c].index;for(let d=0;d<h.count;++d)p.push(h.getX(d)+u);u+=n[c].attributes.position.count}l.setIndex(p)}for(let u in r){let p=Bp(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(let u in a){let p=a[u][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let c=0;c<p;++c){let h=[];for(let x=0;x<a[u].length;++x)h.push(a[u][x][c]);let d=Bp(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function Bp(n){let t,e,i,s=-1,r=0;for(let f=0;f<n.length;++f){let u=n[f];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=u.isInterleavedBufferAttribute?qn:u.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new $e(a,e,i),l=0;for(let f=0;f<n.length;++f){let u=n[f];if(u.isInterleavedBufferAttribute){let p=l/e;for(let c=0,h=u.count;c<h;c++)for(let d=0;d<e;d++){let x=u.getComponent(c,d);o.setComponent(c+p,d,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var ey=new Float64Array(1),aS=new Int32Array(ey.buffer);var eo=new D;function di(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;eo.copy(t),eo[i]=0,eo.normalize();let f=.5*a/(a+o),u=1-eo.angleTo(n)/l;return Math.sign(eo[e])===1?u*f:o/(a+o)+f+f*(1-u)}var Rc=class n extends Yn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,f=new D,u=new D(t,e,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,c=this.attributes.normal.array,h=this.attributes.uv.array,d=p.length/6,x=new D,m=.5/a;for(let g=0,_=0;g<p.length;g+=3,_+=2)switch(l.fromArray(p,g),f.copy(l),f.x-=Math.sign(f.x)*m,f.y-=Math.sign(f.y)*m,f.z-=Math.sign(f.z)*m,f.normalize(),p[g+0]=u.x*Math.sign(l.x)+f.x*r,p[g+1]=u.y*Math.sign(l.y)+f.y*r,p[g+2]=u.z*Math.sign(l.z)+f.z*r,c[g+0]=f.x,c[g+1]=f.y,c[g+2]=f.z,Math.floor(g/d)){case 0:x.set(1,0,0),h[_+0]=di(x,f,"z","y",r,i),h[_+1]=1-di(x,f,"y","z",r,e);break;case 1:x.set(-1,0,0),h[_+0]=1-di(x,f,"z","y",r,i),h[_+1]=1-di(x,f,"y","z",r,e);break;case 2:x.set(0,1,0),h[_+0]=1-di(x,f,"x","z",r,t),h[_+1]=di(x,f,"z","x",r,i);break;case 3:x.set(0,-1,0),h[_+0]=1-di(x,f,"x","z",r,t),h[_+1]=1-di(x,f,"z","x",r,i);break;case 4:x.set(0,0,1),h[_+0]=1-di(x,f,"x","y",r,t),h[_+1]=1-di(x,f,"y","x",r,e);break;case 5:x.set(0,0,-1),h[_+0]=di(x,f,"x","y",r,t),h[_+1]=1-di(x,f,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Me=(n,t,e)=>n<t?t:n>e?e:n,Jt=(n,t,e)=>n+(t-n)*e,ge=(n,t,e)=>{let i=Me((e-n)/(t-n),0,1);return i*i*(3-2*i)},Tn=(n,t,e,i)=>Jt(n,t,1-Math.exp(-e*i)),yt=Math.PI*2;function Ve(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var io=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Cs(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return Jt(Jt(io(e,i),io(e+1,i),a),Jt(io(e,i+1),io(e+1,i+1),a),o)}var Je=(n,t,e=4)=>{let i=.5,s=0;for(let r=0;r<e;r++)s+=i*Cs(n,t),n=n*2.03+17,t=t*2.03+9,i*=.5;return s},Ie={value:0};function Ic(n,t=.12,e=!1){return n.onBeforeCompile=i=>{i.uniforms.uT=Ie,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float ph=ip.x*.13+ip.z*.17;
#else
 float ph=0.;
#endif
 float sw=${e?"smoothstep(1.,7.,position.y)":"position.y"};
 transformed.x+=sw*${t.toFixed(3)}*(sin(uT*1.7+ph+position.y*.3)+.4*sin(uT*4.1+ph*3.+position.x*2.));
 transformed.z+=sw*${(t*.7).toFixed(3)}*cos(uT*1.3+ph*1.4+position.x);`)},n.customProgramCacheKey=()=>"sway"+t+e,n}var ln={paint:new Zn({vertexColors:!0,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),matte:new Ee({vertexColors:!0,roughness:.78}),flat:new Ee({vertexColors:!0,roughness:.85,flatShading:!0}),metal:new Ee({vertexColors:!0,roughness:.2,metalness:1}),glow:new zi({vertexColors:!0}),two:new Ee({vertexColors:!0,roughness:.7,side:Te})},no=new zt,Ct=class{constructor(){this.b={}}add(t,e,i="paint",s=[0,0,0],r=[0,0,0],a=[1,1,1],o=null){t.index?t=t.toNonIndexed():t=t.clone(),typeof a=="number"&&(a=[a,a,a]),this.skin&&this.skin[e]&&(e=this.skin[e],i="skin");let l=this.sub&&this.sub[e],f=new se().compose(new D(...s),r.isQuaternion?r:new Ae().setFromEuler(new mn(...r)),new D(...a));this.xf&&f.premultiply(this.xf),t.applyMatrix4(f);let u=t.attributes.position.count,p=new Float32Array(u*3);no.set(e);let c=i==="glow"?2.2:1;for(let h=0;h<u;h++){let d=c;o&&(d*=o(t.attributes.position.getX(h),t.attributes.position.getY(h),t.attributes.position.getZ(h),t.attributes.normal.getY(h))),l&&l(t.attributes.position.getX(h),t.attributes.position.getY(h),t.attributes.position.getZ(h),no),p[h*3]=no.r*d,p[h*3+1]=no.g*d,p[h*3+2]=no.b*d}t.setAttribute("color",new $e(p,3));for(let h of Object.keys(t.attributes))["position","normal","color"].includes(h)||t.deleteAttribute(h);return(this.b[i]=this.b[i]||[]).push(t),this}geos(){let t={};for(let e in this.b)t[e]=zp(this.b[e]);return t}mesh(t=!0){let e=new je,i=this.geos();for(let s in i){let r=new Qt(i[s],ln[s]||this.sm);r.castShadow=t&&s!=="glow",r.receiveShadow=s!=="glow",e.add(r)}return e}},kp={},k=(n=18)=>kp[n]||(kp[n]=new In(1,n,Math.round(n*.7))),$t=(n,t,e,i=.08,s=3)=>new Rc(n,t,e,s,Math.min(i,n/2.01,t/2.01,e/2.01)),dt=(n,t,e,i=18,s=!1)=>new Nr(n,t,e,i,1,s),Re=(n,t,e=16)=>new rs(n,t,e),Wt=(n,t,e=20,i=yt)=>new Zs(n,t,10,e,i),Ln=(n,t,e=12)=>new ni(n,t,5,e),Jn=(n,t=24)=>new Oa(n.map(e=>new pt(e[0],e[1])),t),Zt=(n,t,e=14,i=8)=>new za(new ki(n.map(s=>new D(...s))),e,t,i);function cs(n,t=2){let e=new Fa(1,t),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=.72+.55*Je(r*1.3+n*7+5,o*1.3+a*1.7+n*3+5,3);i.setXYZ(s,r*l,a*l*.8,o*l)}return e.computeVertexNormals(),e}function Dn(n,t,e,i={}){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new wa(s);return r.wrapS=r.wrapT=Ws,r.anisotropy=8,i.data||(r.colorSpace=An),r}function ny(n=256,t=8,e=5){let i=new Uint8Array(n*n*4),s=(r,a,o)=>{let l=Math.floor(r),f=Math.floor(a),u=r-l,p=a-f,c=u*u*(3-2*u),h=p*p*(3-2*p),d=(x,m)=>io((x%o+o)%o,(m%o+o)%o+o*3);return Jt(Jt(d(l,f),d(l+1,f),c),Jt(d(l,f+1),d(l+1,f+1),c),h)};for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=.5,l=0,f=t;for(let c=0;c<e;c++)l+=o*s(a/n*f,r/n*f,f),f*=2,o*=.55;let u=Me(l/1.05*255,0,255),p=(r*n+a)*4;i[p]=i[p+1]=i[p+2]=u,i[p+3]=255}return i}function Cc(n,t){let e=new ns(n,t,t);return e.wrapS=e.wrapT=Ws,e.magFilter=vn,e.minFilter=hi,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function iy(n,t,e){let i=new Uint8Array(t*t*4),s=(r,a)=>n[((a+t)%t*t+(r+t)%t)*4]/255;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=(s(a-1,r)-s(a+1,r))*e,l=(s(a,r-1)-s(a,r+1))*e,f=Math.hypot(o,l,1),u=(r*t+a)*4;i[u]=(o/f*.5+.5)*255,i[u+1]=(l/f*.5+.5)*255,i[u+2]=(1/f*.5+.5)*255,i[u+3]=255}return i}var Bh,so=()=>{if(!Bh){let n=ny(256,8,5);Bh={noise:Cc(n,256),normal:Cc(iy(n,256,5),256)}}return Bh},fs=(n,t,e)=>new Ae().setFromUnitVectors(new D(0,1,0),new D(n,t,e).normalize());var Pc=class{constructor(t){this.def=t,this.hw=t.hw;let e=new ki(t.pts.map(u=>new D(u[0],u[2],u[1])),!0,"centripetal"),i=6e3,s=[];for(let u=0;u<=i;u++)s.push(e.getPoint(u/i));let r=[0];for(let u=1;u<=i;u++)r.push(r[u-1]+Math.hypot(s[u].x-s[u-1].x,s[u].z-s[u-1].z));this.L=r[i];let a=this.n=Math.round(this.L/2);this.ds=this.L/a;let o=()=>new Float32Array(a);Object.assign(this,{px:o(),py:o(),pz:o(),tx:o(),tz:o(),k:o(),ks:o(),bridge:new Uint8Array(a)});let l=0;for(let u=0;u<a;u++){let p=u*this.ds;for(;r[l+1]<p;)l++;let c=(p-r[l])/(r[l+1]-r[l]);this.px[u]=Jt(s[l].x,s[l+1].x,c),this.py[u]=Jt(s[l].y,s[l+1].y,c),this.pz[u]=Jt(s[l].z,s[l+1].z,c)}let f=(u,p)=>{let c=u.slice();for(let h=0;h<a;h++){let d=0;for(let x=-p;x<=p;x++)d+=c[(h+x+a)%a];u[h]=d/(2*p+1)}};f(this.px,3),f(this.pz,3),f(this.py,5);for(let u=0;u<a;u++){let p=(u+1)%a,c=(u-1+a)%a,h=this.px[p]-this.px[c],d=this.pz[p]-this.pz[c],x=Math.hypot(h,d);this.tx[u]=h/x,this.tz[u]=d/x}for(let u=0;u<a;u++){let p=(u+1)%a,c=(u-1+a)%a;this.k[u]=((this.tx[p]-this.tx[c])*-this.tz[u]+(this.tz[p]-this.tz[c])*this.tx[u])/(2*this.ds)}f(this.k,3),this.ks.set(this.k),f(this.ks,8);for(let u=0;u<a;u++)this.bridge[u]=t.water&&t.water(this.px[u],this.pz[u])>.25?1:0;this.ramps=t.ramps.map(([u,p])=>({s:u*this.L,d:p,w:3.4,len:9,h:1.7})),this.terrain()}wrap(t){return(t%this.L+this.L)%this.L}at(t,e){let i=this.wrap(e)/this.ds,s=Math.floor(i)%this.n,r=i-Math.floor(i);return Jt(t[s],t[(s+1)%this.n],r)}pos(t,e,i={}){let s=this.at(this.tx,t),r=this.at(this.tz,t);return i.x=this.at(this.px,t)-r*e,i.z=this.at(this.pz,t)+s*e,i.tx=s,i.tz=r,i}lim(t){let e=this.wrap(t)/this.L;return this.def.narrow&&e>this.def.log[0]&&e<this.def.log[1]?this.hw+1.8:this.bridge[Math.floor(this.wrap(t)/this.ds)%this.n]?this.hw-.4:this.hw+5.5}ramp(t,e){for(let i of this.ramps){let s=this.wrap(t-i.s);if(s<i.len&&Math.abs(e-i.d)<i.w)return Math.pow(s/i.len,1.35)*i.h}return 0}ground(t,e){let i=this.at(this.py,t),s=Math.abs(e)-this.hw;if(s<.9)return i+(s>0?.08:0)+this.ramp(t,e);let r=this.pos(t,e);return Math.min(i+.05,Jt(i,this.height(r.x,r.z),Me((s-.9)/.8,0,1)))}near(t,e){let i=1e9,s=0;for(let r=0;r<this.n;r+=3){let a=(this.px[r]-t)**2+(this.pz[r]-e)**2;a<i&&(i=a,s=r)}return[Math.sqrt(i),s]}inside(t,e){let i=!1;for(let s=0,r=this.n-4;s<this.n;r=s,s+=4){let a=this.pz[s],o=this.pz[r];a>e!=o>e&&t<(this.px[r]-this.px[s])*(e-a)/(o-a)+this.px[s]&&(i=!i)}return i}terrain(){let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let h=0;h<this.n;h++)t=Math.min(t,this.px[h]),e=Math.max(e,this.px[h]),i=Math.min(i,this.pz[h]),s=Math.max(s,this.pz[h]);this.cx=(t+e)/2,this.cz=(i+s)/2;let r=this.size=Math.max(e-t,s-i)+320,a=this.G=Math.round(r/3.1);this.cell=r/a,this.ox=this.cx-r/2,this.oz=this.cz-r/2;let o=a+1;this.h=new Float32Array(o*o),this.dist=new Float32Array(o*o);let l=this.hw,f=this.n,{px:u,py:p,pz:c}=this;for(let h=0;h<o;h++)for(let d=0;d<o;d++){let x=this.ox+d*this.cell,m=this.oz+h*this.cell,g=1e9,_=0,b=0;for(let S=0;S<f;S+=3){let A=(u[S]-x)**2+(c[S]-m)**2;A<g&&(g=A);let E=1/((A+4)*(A+4)*(A+4));_+=E,b+=E*p[S]}let y=Math.sqrt(g),w=y<170&&this.inside(x,m),M=this.def.base(x,m,y,w),v=Jt(b/_-.42,M,ge(l+7,l+34,y));if(this.def.water){let S=this.def.water(x,m);S>0&&(v=Jt(v,Math.min(v,this.def.deep??-3.2),ge(0,1,S)))}this.h[h*o+d]=v,this.dist[h*o+d]=w?-y:y}}height(t,e){let i=Me((t-this.ox)/this.cell,0,this.G-.001),s=Me((e-this.oz)/this.cell,0,this.G-.001),r=i|0,a=s|0,o=i-r,l=s-a,f=this.G+1,u=this.h[a*f+r],p=this.h[a*f+r+1],c=this.h[a*f+f+r],h=this.h[a*f+f+r+1];return o+l<1?u+(p-u)*o+(c-u)*l:h+(c-h)*(1-o)+(p-h)*(1-l)}dst(t,e){let i=Me(Math.round((t-this.ox)/this.cell),0,this.G),s=Me(Math.round((e-this.oz)/this.cell),0,this.G);return this.dist[s*(this.G+1)+i]}check(){let t=1e9,e=1e9;for(let i=0;i<this.n;i++){t=Math.min(t,1/Math.abs(this.k[i]));for(let s=i+40;s<this.n;s+=2)this.n-(s-i)>40&&(e=Math.min(e,Math.hypot(this.px[i]-this.px[s],this.pz[i]-this.pz[s])))}return{L:this.L|0,minR:t|0,near:e|0,bridge:this.bridge.reduce((i,s)=>i+s,0)*this.ds|0}}},Xr=(n,t,e,i,s,r,a=.35)=>{let o=Math.hypot((n-e)/s,(t-i)/r);return Me((1-o)/a,0,1)},zh=[48,64],kh={id:"jungle",name:"Junglebaan",hw:6.8,temple:zh,fall:[142,239,13,35],pts:[[0,70,5],[0,-10,5],[12,-90,7],[60,-138,12],[128,-134,18],[168,-84,20],[142,-28,14],[98,8,10],[114,62,7],[176,84,5.4],[198,142,4],[148,184,3.6],[76,172,4],[22,142,5]],base:(n,t,e,i)=>{let s=i?4.5+Je(n*.02+3,t*.02+8)*7:5+Je(n*.016+13,t*.016+2)*12+ge(46,150,e)*(10+Je(n*.02+5,t*.02)*44),r=Math.hypot(n-zh[0],t-zh[1]);s=Jt(5.5,s,ge(26,38,r));let a=ge(0,1,Me((n-58)/26,0,1))*ge(0,1,Me((262-n)/40,0,1));return Jt(s,35+Je(n*.05,t*.05)*7,ge(233,243,t+Je(n*.07,3)*9-4)*a)},water:(n,t)=>Math.max(Xr(n,t,132,208,76,48)*(t<241?1:0),Xr(n,t,44,9,23,17)),ramps:[[.262,0],[.415,1.5]],pads:[[.055,-2.2],[.345,2.5],[.6,0],[.905,2]],boxes:[.15,.385,.64,.93],log:[.105,.14],arches:[.215,.235,.452,.472]},sy=[[46,20,20],[-62,-62,24],[-112,62,17],[62,110,26],[-40,112,18],[-215,-120,24],[-100,-205,26],[95,-60,30],[-230,70,28],[-120,148,15],[-20,-190,22],[-235,230,26],[40,215,30],[-112,2,9]],ry=(n,t)=>{let e=0;for(let[i,s,r]of sy){let a=Math.hypot(n-i,t-s)/r;a<1.7&&(e+=a<1?(a*a-1)*r*.24+r*.085:r*.085*Math.pow(1-(a-1)/.7,2))}return e},Hp={id:"ruimte",hw:7,grav:13.5,deep:-30,narrow:!0,pts:[[0,70,9],[0,-20,9],[-14,-95,11],[-64,-148,16],[-138,-146,23],[-176,-88,22],[-150,-28,15],[-84,8,10],[-76,62,8],[-128,98,11],[-190,122,16],[-206,178,18],[-152,226,16],[-76,216,12],[-16,164,9]],base:(n,t,e)=>6+Je(n*.018+4,t*.018+9)*7+ry(n,t)+ge(40,90,e)*Je(n*.03,t*.03+3)*18-ge(95,165,e)*70,water:(n,t)=>Xr(n,t,-112,224,46,46,.28),ramps:[[.085,0],[.455,-1.5],[.9,0]],pads:[[.14,2.2],[.4,-2],[.66,0],[.965,-2]],boxes:[.115,.345,.6,.86],log:[.225,.295]},Gp={id:"snoep",hw:6.8,narrow:!0,pts:[[0,60,5],[0,-25,5],[24,-92,9],[84,-122,16],[142,-92,20],[138,-34,15],[104,14,9],[138,58,7],[204,62,6],[250,104,5],[236,162,4.6],[170,190,4.6],[112,172,6],[80,134,9],[44,146,8],[12,118,6]],base:(n,t,e)=>{let i=5+3.2*Math.sin(n*.045+1)*Math.cos(t*.04)+Je(n*.02,t*.02)*5,s=ge(34,100,e);return i+s*(9+11*Math.sin(n*.05)*Math.sin(t*.045+2)+Je(n*.02+7,t*.02)*20)},water:(n,t)=>Math.max(Xr(n,t,207,182,50,34),Xr(n,t,52,-22,26,30)),ramps:[[.49,0],[.77,1.2]],pads:[[.06,2.2],[.4,-2.2],[.7,0],[.93,-1.5]],boxes:[.14,.375,.55,.84],log:[.175,.235]},Vp={id:"zee",hw:7,grav:16,deep:-24,narrow:!0,pts:[[0,66,6],[0,-24,6],[-26,-88,5],[-86,-112,8],[-134,-76,13],[-176,-42,18],[-224,-10,18],[-228,52,13],[-178,88,9],[-122,66,7],[-82,88,5],[-92,148,6],[-84,206,8],[-28,228,9],[18,186,8],[14,126,6]],base:(n,t,e)=>4+Je(n*.022+2,t*.022)*6+Math.sin(n*.09+Je(n*.03,t*.03)*6)*.5+ge(34,110,e)*(3+Math.pow(Je(n*.032+9,t*.032),1.6)*58),water:(n,t)=>Xr(n,t,-56,232,42,36,.3),ramps:[[.33,0],[.55,1.5]],pads:[[.07,-2.2],[.44,2],[.68,-1],[.94,1.5]],boxes:[.15,.4,.6,.9],log:[.235,.31]};var We=n=>new zt(n),Hh={dag:{name:"Ochtend",top:"#1f86d8",mid:"#6cc4ee",hor:"#d3eddb",sun:"#fff1cc",sunI:3.9,dir:[-.78,.6,-.2],hemiS:"#bfe6ff",hemiG:"#5f7a35",hemiI:.75,env:.75,fog:"#bfe3d4",fogD:.0031,cloud:"#ffffff",cloudD:"#a9c9dc",cov:.5,water:"#0f8f8c",deep:"#05484f",exp:1,bloom:.35,rays:.5,sat:1.14},avond:{name:"Zonsondergang",top:"#37407f",mid:"#e07a5f",hor:"#ffcf8f",sun:"#ffdcb0",sunI:4,dir:[-.72,.34,-.6],hemiS:"#ffe0cc",hemiG:"#6a6a3a",hemiI:1,env:.95,fog:"#f2bf92",fogD:.0034,cloud:"#ffd0a0",cloudD:"#a8567a",cov:.56,water:"#3a7f86",deep:"#16303f",exp:1.1,bloom:.55,rays:.6,sat:1},nacht:{name:"Vuurvliegnacht",top:"#050d2c",mid:"#12315f",hor:"#2b6a7c",sun:"#9cc4ff",sunI:3,dir:[-.5,.55,-.66],hemiS:"#4f7fc0",hemiG:"#16303a",hemiI:1.5,env:1.3,fog:"#1b4a5c",fogD:.0042,cloud:"#3f6790",cloudD:"#0d1f40",cov:.42,water:"#0b4a5e",deep:"#041a2c",exp:1.45,bloom:.9,rays:0,sat:1.12,night:1},ruimte:{name:"Ruimte",space:1,planet:[.34,.3,-.86],top:"#7a3bd0",mid:"#d03a8a",hor:"#060818",sun:"#fff3e0",sunI:3.6,dir:[.62,.55,.56],hemiS:"#8fa0ff",hemiG:"#6a4a90",hemiI:1.15,env:1,fog:"#1a1440",fogD:.0011,cov:0,exp:1.15,bloom:.75,rays:0,sat:1.12},snoep:{name:"Snoepwereld",top:"#5aa8f0",mid:"#a9dcff",hor:"#ffe3ee",sun:"#fff0d8",sunI:3.5,dir:[-.6,.66,.44],hemiS:"#dff0ff",hemiG:"#f0a8b8",hemiI:.75,env:.7,fog:"#ffdcea",fogD:.003,cloud:"#ffffff",cloudD:"#ffb6d6",cov:.55,exp:.88,bloom:.28,rays:0,sat:1.12},zee:{name:"Onderwater",sea:1,top:"#8ff0ea",mid:"#1f9fc4",hor:"#0f6fa0",sun:"#fff6e6",sunI:3.3,dir:[-.34,.9,.28],hemiS:"#d4e8f0",hemiG:"#8a7a80",hemiI:1.25,env:.5,fog:"#1380ae",fogD:.0095,cov:0,exp:1.1,bloom:.5,rays:.5,sat:1.14}},ay=`float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.07+3.1;a*=.5;}return s;}`;function Gh(n,t,e){let i=new D(...t.dir).normalize(),s=new Qt(new In(50,48,32),new Ne({side:Pn,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:We(t.top)},b:{value:We(t.mid)},c:{value:We(t.hor)},s:{value:We(t.sun)},d:{value:i},w:{value:We(t.cloud)},e:{value:We(t.cloudD)},cov:{value:t.cov},nt:{value:t.night?1:0},gr:{value:We(t.hemiG).multiplyScalar(.5)},disc:{value:e?1:.25},md:{value:t.space?1:t.sea?2:0},pd:{value:new D(...t.planet||[0,1,0]).normalize()}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b,c,s,d,w,e,gr;uniform float cov,nt,disc,md;uniform vec3 pd;${ay}
  vec3 star(vec3 v,float k,float th){vec3 q=v*k,g=floor(q);float r=h(g);if(r<th)return vec3(0.);vec3 o=vec3(h(g+1.7),h(g+5.1),h(g+9.3))*.6+.2;float d=length(fract(q)-o);return mix(vec3(.6,.8,1.5),vec3(1.5,1.1,.7),h(g+2.9))*smoothstep(.34,.0,d)*(.4+2.2*h(g+4.4));}
  vec3 space(vec3 v){float n=fb(v*2.1+4.),k=fb(v*4.3+n*2.);float bd=exp(-pow((v.y-.34-v.x*.35+(n-.5)*.9)*2.1,2.));vec3 c=mix(vec3(.004,.006,.028),vec3(.02,.012,.07),n);c+=bd*(a*pow(k,3.)*1.7+b*pow(n,5.)*2.6)+vec3(.10,.45,.50)*pow(fb(v*3.+11.),5.)*1.6;c+=star(v,70.,.982)+star(v,130.,.975)*.7*(1.+bd)+star(v,26.,.99)*1.4;
   float R=.25,tc=dot(v,pd),dd=sqrt(max(0.,1.-tc*tc));vec3 sn=normalize(vec3(.42,.86,.28));if(tc>0.){float tr=dot(pd,sn)/dot(v,sn);vec3 rp=v*tr-pd;float rl=length(rp)/R;float ts=dd<R?tc-sqrt(R*R-dd*dd):9.;float ring=(tr>0.&&rl>1.35&&rl<2.25)?(.35+.65*smoothstep(.3,.7,h(vec3(floor(rl*26.),1.,2.))))*smoothstep(1.35,1.42,rl)*smoothstep(2.25,2.15,rl):0.;
    if(ts<9.){vec3 N=(v*ts-pd)/R;float la=dot(N,sn);float w=fb(vec3(la*5.,atan(N.x,N.z)*1.3,2.)+N*.8);vec3 pc=mix(vec3(1.,.42,.28),vec3(1.,.80,.52),smoothstep(.3,.7,fract(la*3.2+w*.9)));pc=mix(pc,vec3(.95,.25,.42),smoothstep(.55,.75,w)*.6);float li=max(dot(N,normalize(d*.9-pd)),0.);vec3 cc=pc*(li*1.15+.03)+vec3(1.,.5,.5)*pow(1.-max(dot(N,-v),0.),3.)*(.08+li*.8);c=mix(c,cc,smoothstep(R,R-.004,dd));}
    if(ring>0.&&tr<ts)c=mix(c,mix(vec3(.95,.78,.62),vec3(.6,.5,.8),fract(rl*3.1))*.9,ring*.82);}
   vec3 md2=normalize(vec3(-.62,.42,.66));float m2=dot(v,md2);if(m2>.9965){vec3 N=(v-md2)/.083;N-=md2*sqrt(max(0.,1.-dot(N,N)));c=mix(vec3(.35,.75,.85),vec3(.1,.3,.45),fb(v*40.))*(max(dot(N,d),0.)*1.3+.04);}return c;}
  void main(){vec3 v=normalize(p);if(md>.5&&md<1.5){float q=max(dot(v,d),0.);gl_FragColor=vec4(space(v)+s*(pow(q,300.)*1.2+pow(q,40.)*.10)+s*smoothstep(.9990,.9994,q)*14.*disc,1.);return;}float y=v.y;vec3 col=mix(c,b,smoothstep(0.,.28,y));col=mix(col,a,smoothstep(.16,.8,y));float q=max(dot(v,d),0.);
  col+=s*(pow(q,6.)*.16+pow(q,60.)*.35)*(1.-nt*.6);
  if(nt>.5){vec3 g=floor(v*190.);float st=step(.9972,h(g))*smoothstep(.05,.35,y);col+=st*vec3(.8,.9,1.)*(.4+h(g+3.)*1.6);}
  if(y>.005){vec2 u=v.xz/(y+.16);float f=fb(vec3(u*1.15,1.7)),f2=fb(vec3(u*1.15+d.xz*.16,1.7));float k=smoothstep(1.-cov-.06,1.-cov+.2,f+.04);float lit=clamp(.55+(f-f2)*3.2,0.,1.);
   vec3 cc=mix(e,w,lit)+s*pow(q,10.)*.5*(1.-k*.6)*(1.-nt);col=mix(col,cc,k*.92*smoothstep(.0,.16,y));}
  if(md>1.5){float w=fb(vec3(v.xz/(y+.25)*2.2,3.));col=mix(c,b,smoothstep(0.,.4,y));col=mix(col,a,smoothstep(.3,1.,y));col+=s*pow(max(0.,1.-abs(w-.5)*3.4),5.)*smoothstep(.25,.9,y)*.75+s*pow(q,5.)*.5;gl_FragColor=vec4(mix(col,gr,smoothstep(.02,-.2,v.y)),1.);return;}
  float r=nt>.5?.9986:.9993;col+=s*smoothstep(r,r+.0004,q)*(nt>.5?1.6:14.)*disc;
  col=mix(col,gr,smoothstep(0.,-.12,y));gl_FragColor=vec4(col,1.);}`})),r=new Oi;r.add(s);let a=new nr(e?1024:128,{type:Bn,generateMipmaps:!0,minFilter:hi});return new Es(.1,100,a).update(n,r),s.geometry.dispose(),s.material.dispose(),a}function oy(){let t=document.createElement("canvas");t.width=512*4,t.height=512*2;let e=t.getContext("2d"),i=Ve(5),s=(u,p,c,h,d,x,m,g=1)=>{e.save(),e.translate(u,p),e.rotate(d);let _=e.createLinearGradient(0,-h,0,h);if(_.addColorStop(0,x),_.addColorStop(.5,m),_.addColorStop(.52,x),_.addColorStop(1,m),e.fillStyle=_,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(c*.25,-h*1.25,c*.75,-h,c,0),e.bezierCurveTo(c*.75,h,c*.25,h*1.25,0,0),e.fill(),g){e.strokeStyle="rgba(255,255,235,.35)",e.lineWidth=Math.max(1,h*.07),e.beginPath(),e.moveTo(0,0),e.lineTo(c*.95,0);for(let b=1;b<7;b++){let y=b/7.5*c,w=h*.62*Math.sin(b/7.5*Math.PI);e.moveTo(y,0),e.lineTo(y+c*.1,-w),e.moveTo(y,0),e.lineTo(y+c*.1,w)}e.stroke()}e.restore()},r=u=>`hsl(0,0%,${u}%)`,a=(u,p)=>{e.save(),e.translate(u%4*512,(u>>2)*512),e.beginPath(),e.rect(2,2,508,508),e.clip(),p(),e.restore()};a(0,()=>{for(let u=0;u<64;u++){let p=1-u/64,c=i()*yt,h=p*512*.34,d=60+34*(1-p)+i()*8-8;s(512/2+Math.cos(c)*h*.9,512/2+Math.sin(c)*h*.9,512*(.15+i()*.05),512*.042,c+(i()-.5)*1.1,r(d),r(d-15),0)}}),a(1,()=>{e.strokeStyle=r(55),e.lineWidth=9,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.95,512/2),e.stroke();for(let u=0;u<27;u++){let p=u/27,c=512*(.05+p*.9),h=512*.45*Math.pow(Math.sin(Math.PI*(.12+p*.86)),.7)*(1-p*.25);for(let d of[-1,1])s(c,512/2,h,512*.02,d*(1.2-p*.5),r(92-i()*12),r(74),0)}}),a(2,()=>{s(0,512/2,512*.99,512*.36,0,r(93),r(76))}),a(3,()=>{for(let u=0;u<34;u++){let p=512*(.2+i()*.6),c=p+(p-512/2)*(.5+i()*.6),h=512*(.45+i()*.5),d=e.createLinearGradient(0,512,0,512-h);d.addColorStop(0,r(42)),d.addColorStop(1,r(96)),e.fillStyle=d,e.beginPath(),e.moveTo(p-9,512),e.quadraticCurveTo(p-3,512-h*.6,c,512-h),e.quadraticCurveTo(p+9,512-h*.5,p+10,512),e.fill()}}),a(4,()=>{e.fillStyle=r(86),e.beginPath(),e.moveTo(6,512/2),e.bezierCurveTo(512*.02,512*.02,512*.55,-512*.02,512*.97,512/2),e.bezierCurveTo(512*.55,512*1.02,512*.02,512*.98,6,512/2),e.fill(),e.globalCompositeOperation="destination-out";for(let u of[-1,1])for(let p=0;p<6;p++){let c=512*(.16+p*.125);e.beginPath(),e.moveTo(c+512*.03,512/2+u*512*.1),e.quadraticCurveTo(c+512*.11,512/2+u*512*.3,c+512*.2,512/2+u*512*.55),e.lineTo(c+512*.25,512/2+u*512*.55),e.quadraticCurveTo(c+512*.13,512/2+u*512*.28,c+512*.03,512/2+u*512*.1),e.fill()}e.globalCompositeOperation="source-over",e.strokeStyle="rgba(255,255,240,.5)",e.lineWidth=8,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.9,512/2),e.stroke(),e.lineWidth=3,e.beginPath();for(let u of[-1,1])for(let p=0;p<6;p++){let c=512*(.1+p*.125);e.moveTo(c,512/2),e.quadraticCurveTo(c+512*.06,512/2+u*512*.2,c+512*.13,512/2+u*512*.34)}e.stroke()}),a(5,()=>{for(let u=0;u<2;u++)for(let p=0;p<5;p++)s(512/2,512/2,512*(.46-u*.14),512*(.15-u*.04),p/5*yt+u*.6-.3,r(97),r(80+u*8));e.fillStyle="#ffd23c",e.beginPath(),e.arc(512/2,512/2,512*.075,0,yt),e.fill()}),a(6,()=>{e.strokeStyle=r(45),e.lineWidth=10,e.beginPath(),e.moveTo(0,512/2);for(let u=0;u<=20;u++)e.lineTo(u*512/20,512/2+Math.sin(u*1.1)*10);e.stroke();for(let u=0;u<26;u++)s(u/26*512,512/2,512*.14,512*.045,(u%2?1:-1)*(.8+i()*.6),r(90-i()*14),r(68),0)}),a(7,()=>{e.strokeStyle=r(80),e.lineWidth=12,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.97,512/2),e.stroke();for(let u=0;u<46;u++){let p=u/46,c=512*(.03+p*.94),h=512*.5*Math.pow(Math.sin(Math.PI*(.16+p*.8)),.6);for(let d of[-1,1])s(c,512/2,h,512*.013,d*(1.15-p*.6)+(i()-.5)*.08,r(95-i()*14),r(72),0)}});let o=e.getImageData(0,0,t.width,t.height),l=o.data;for(let u=0;u<l.length;u+=4)l[u+3]<8&&(l[u]=l[u+1]=l[u+2]=190,l[u+3]=0);let f=new ns(new Uint8Array(l.buffer),t.width,t.height);return f.colorSpace=An,f.magFilter=vn,f.minFilter=hi,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var Ei=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}strip(t,e,i,s,r={}){let a=this.p.length/3,o=i%4/4,l=(i>>2)/2,f=We(s),u=t.length,p=.004;return t.forEach((c,h)=>{let d=h/(u-1),x=r.side,m=r.nor?r.nor(c,d):[0,1,0];for(let g of[-1,1]){let _=e*(r.wf?r.wf(d):1)/2,b=(r.fold||0)*_,y=c[0]+x[0]*g*_,w=c[1]+x[1]*g*_-b,M=c[2]+x[2]*g*_;this.p.push(y,w,M),this.n.push(...m),this.u.push(o+p+d*(.25-2*p),l+2*p+(g*.5+.5)*(.5-4*p));let v=r.sh?r.sh(d,w):1;this.c.push(f.r*v,f.g*v,f.b*v)}h&&this.i.push(a+h*2-2,a+h*2-1,a+h*2,a+h*2-1,a+h*2+1,a+h*2)}),this}geo(){let t=new me,e=(i,s,r)=>t.setAttribute(i,new Vt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("color",this.c,3),t.setIndex(this.i),t}};function ro(n,t,e,i,s,r,a,o,l,f){let u=We(l);for(let p=0;p<a;p++){let c=1-2*(p+.5)/a*.86,h=p*2.39996+o(),d=Math.sqrt(Math.max(0,1-c*c)),x=[Math.cos(h)*d,c,Math.sin(h)*d],m=.74+o()*.26,g=[t+x[0]*s*m,e+x[1]*r*m,i+x[2]*s*m],_=new D(...x).addScaledVector(new D(o()-.5,o()-.5,o()-.5),1.1).normalize(),b=new D(o()-.5,o()-.5,o()-.5).cross(_).normalize(),y=_.clone().cross(b),w=f*(.8+o()*.5),M=.42+.58*ge(-1,.9,c)+(o()-.5)*.16,v=u.clone().offsetHSL((o()-.5)*.035,0,(o()-.5)*.03),S=new D(x[0],x[1]+.45,x[2]).normalize().toArray();n.strip([[g[0]-b.x*w/2,g[1]-b.y*w/2,g[2]-b.z*w/2],[g[0]+b.x*w/2,g[1]+b.y*w/2,g[2]+b.z*w/2]],w,0,v,{side:y.toArray(),nor:()=>S,sh:()=>M})}}var Lc=(n,t,e,i,s=0,r=5,a=0)=>{let o=[];for(let l=0;l<=r;l++){let f=l/r;o.push([Math.cos(n)*(a+t*f*(1-.18*f)),s+e*Math.sin(f*1.7)-i*f*f,Math.sin(n)*(a+t*f*(1-.18*f))])}return o},Dc=n=>(t,e)=>{let i=[Math.cos(n)*(.2+e*.5),1,Math.sin(n)*(.2+e*.5)],s=Math.hypot(...i);return i.map(r=>r/s)};function ly(){let n=Ve(11),t={},e=(s,r,a,o=0)=>{let l=new Ct,f=Ve(a);l.add(Zt([[0,-1,0],[o*.1,s*.35,.2],[o*.5,s*.7,-.2],[o,s,0]],r,10,9),"#8a7156","bark",[0,0,0],[0,0,0],1,(u,p)=>.55+.5*ge(0,s,p));for(let u=0;u<6;u++){let p=u/6*yt+f();l.add(Zt([[Math.cos(p)*r*.5,2.7,Math.sin(p)*r*.5],[Math.cos(p)*r*1.5,.9,Math.sin(p)*r*1.5],[Math.cos(p)*r*3.1,-.5,Math.sin(p)*r*3.1]],r*.42,6,6),"#7c654c","bark",[0,0,0],[0,0,0],1,(c,h)=>.5+.3*ge(0,3,h))}for(let u=0;u<4;u++){let p=u/4*yt+f()*1.5,c=s*(.66+f()*.2);l.add(Zt([[o*.5,c,0],[o*.6+Math.cos(p)*1.9,c+1.7,Math.sin(p)*1.9],[o+Math.cos(p)*3.4,c+2.5,Math.sin(p)*3.4]],r*.34,5,6),"#7c654c","bark")}return l.geos().bark};for(let s=0;s<3;s++){let r=[12,15.5,10][s],a=[1,-1.2,.6][s],o=new Ei,l=["#4f9a34","#3b8a3f","#6fae37"][s];ro(o,a,r+1,0,4.1,2.7,44,n,l,3);for(let f=0;f<5;f++){let u=f/5*yt+s;ro(o,a+Math.cos(u)*3.6,r-.7+n()*1.6,Math.sin(u)*3.6,2.7,1.9,19,n,l,2.6)}for(let f=0;f<7;f++){let u=n()*yt,p=2+n()*3.6,c=a+Math.cos(u)*p,h=Math.sin(u)*p,d=3+n()*5;o.strip([0,1,2,3].map(x=>[c+Math.sin(x)*.15,r-.5-d*x/3,h]),.75,6,"#5f9b3c",{side:[Math.cos(u+1.5),0,Math.sin(u+1.5)],nor:()=>[Math.cos(u)*.8,.6,Math.sin(u)*.8],sh:()=>.75})}t["boom"+s]=[["bark",e(r,[.62,.8,.5][s],s+3,a)],["leaf",o.geo()]]}for(let s=0;s<2;s++){let r=[8.5,11][s],a=new Ct,o=new Ei,l=[1.6,-1.9][s];a.add(Zt([[0,-.6,0],[l*.15,r*.4,0],[l*.55,r*.75,0],[l,r,0]],.27,12,8),"#a58a66","bark",[0,0,0],[0,0,0],1,(f,u)=>(.7+.3*ge(0,r,u))*(Math.sin(u*9)>.5?.72:1));for(let f=0;f<4;f++)a.add(k(8),"#8a5a2c","bark",[l+Math.cos(f*1.6)*.36,r-.35,Math.sin(f*1.6)*.36],[0,0,0],.26);for(let f=0;f<13;f++){let u=f/13*yt+f%2*.1,p=f%2;o.strip(Lc(u,4.6+n(),p?2.3:1.1,p?3.1:4.1,r,6).map(c=>[c[0]+l,c[1],c[2]]),2.5,7,f%3?"#63a83a":"#83bd46",{side:[-Math.sin(u),0,Math.cos(u)],nor:Dc(u),fold:.25,sh:c=>.62+c*.45})}t["palm"+s]=[["bark",a.geos().bark],["leaf",o.geo()]]}let i=new Ei;for(let s=0;s<11;s++){let r=s/11*yt+n()*.3;i.strip(Lc(r,1.9+n()*.6,1.5,.9,0,5),.95,1,s%2?"#5aa83c":"#3f9138",{side:[-Math.sin(r),0,Math.cos(r)],nor:Dc(r),fold:.18,sh:a=>.4+a*.7})}t.varen=[["leaf",i.geo()]],i=new Ei;for(let s=0;s<9;s++){let r=s/9*yt+n()*.4;i.strip(Lc(r,2.2+n()*.9,2.7+n()*.6,1.1,0,6),1.05,2,s%3?"#55ad3f":"#8cc63f",{side:[-Math.sin(r),0,Math.cos(r)],nor:Dc(r),fold:.3,sh:a=>.38+a*.7})}t.blad=[["leaf",i.geo()]],i=new Ei;for(let s=0;s<8;s++){let r=s/8*yt+n()*.5,a=.7+n()*1.1,o=Lc(r,1.5,a,.35,0,3,.3);i.strip([o[1],o[2],o[3]].map((l,f)=>[l[0]*(1+f*.25),l[1],l[2]*(1+f*.25)]),1.5,4,s%2?"#2f9a55":"#46ab4c",{side:[-Math.sin(r),0,Math.cos(r)],nor:Dc(r),fold:.12,sh:l=>.55+l*.5})}t.gaten=[["leaf",i.geo()]],i=new Ei,ro(i,0,.8,0,1.5,1.1,26,n,"#4c9a3a",1.5),t.struik=[["leaf",i.geo()]],i=new Ei,ro(i,0,.7,0,1.3,1,20,n,"#3f8f3a",1.35);for(let s=0;s<11;s++){let r=s*2.4,a=.35+.65*(s*.37%1),o=Math.sqrt(1-a*a*.7),l=Math.cos(r)*1.5*o,f=Math.sin(r)*1.5*o,u=.7+a*1.15,p=.34;i.strip([[l-Math.sin(r)*p,u,f+Math.cos(r)*p],[l+Math.sin(r)*p,u,f-Math.cos(r)*p]],p*2,5,"#ffffff",{side:[-Math.cos(r)*.6,.8,-Math.sin(r)*.6],nor:()=>[Math.cos(r)*.6,.7,Math.sin(r)*.6],sh:()=>1.15})}t.bloem=[["leaf",i.geo()]],i=new Ei;for(let s=0;s<3;s++){let r=s/3*Math.PI,a=.55,o=i.p.length/3;for(let[l,f]of[[-a,0],[a,0],[-a,.72],[a,.72]]){i.p.push(Math.cos(r)*l,f-.04,Math.sin(r)*l),i.n.push(0,1,0);let u=We("#6bb040"),p=f?1.1:.45;i.c.push(u.r*p,u.g*p,u.b*p),i.u.push(.75+.004+(l/a*.5+.5)*.242,f?.01:.49)}i.i.push(o,o+1,o+2,o+1,o+3,o+2)}return t.gras=[["leaf",i.geo()]],i=new Ei,ro(i,0,0,0,6.5,4.6,40,n,"#3f8a37",6.2),t.ver=[["leaf",i.geo()]],t}function Xp(n,t,e){let i=new je,s=t,r=Ve(77),a=so(),o=[],l=[],f=new D(...s.dir).normalize(),u=C=>{C.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+C.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),C.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;
`+C.fragmentShader,C.uniforms.uN={value:a.noise}},p=oy(),c=Ic(new Ee({map:p,vertexColors:!0,side:Te,alphaTest:.42,roughness:.62,envMapIntensity:.8}),.035,!1);c.alphaToCoverage=!0;let h=c.onBeforeCompile;c.onBeforeCompile=C=>{h(C),C.uniforms.uSun={value:f},C.uniforms.uSC={value:We(s.sun).multiplyScalar(s.sunI*.075)},C.fragmentShader=`uniform vec3 uSun,uSC;
`+C.fragmentShader.replace("#include <normal_fragment_begin>",fe.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - 1\.0/,"1.0")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {vec3 vs=normalize((viewMatrix*vec4(uSun,0.)).xyz);float bk=pow(max(dot(normalize(vViewPosition),-vs),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSC*(.35+bk*3.2);}`)},c.customProgramCacheKey=()=>"leaf";let d=new Ee({vertexColors:!0,roughness:.95});d.onBeforeCompile=C=>{u(C),C.fragmentShader=C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float bn=texture2D(uN,vec2((vW.x+vW.z)*.42,vW.y*.07)).r;float ms=smoothstep(.42,.62,texture2D(uN,vW.xz*.05+vW.y*.06).r+max(vWN.y,0.)*.35);diffuseColor.rgb*=.5+bn*.95;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.19,.035)*(.5+bn),ms*.75);`)},d.customProgramCacheKey=()=>"bark";let x=new Ee({vertexColors:!0,roughness:.9});x.onBeforeCompile=C=>{u(C),C.fragmentShader=C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 an=abs(vWN);vec2 su=an.y>.7?vW.xz:(an.x>an.z?vW.zy:vW.xy);vec2 gq=su/vec2(2.3,1.15);gq.x+=step(1.,mod(gq.y,2.))*.5;vec2 gf=abs(fract(gq)-.5);float jt=smoothstep(.5,.455,gf.x)*smoothstep(.5,.42,gf.y);
  float n1=texture2D(uN,su*.11).r,n2=texture2D(uN,su*.5).r,id=fract(sin(dot(floor(gq),vec2(12.9,78.2)))*437.5);diffuseColor.rgb*=(.62+.5*n2)*(.84+id*.3)*mix(.42,1.,jt);
  float ms=smoothstep(.40,.66,n1*.9+max(vWN.y,0.)*.34+(1.-jt)*.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.20,.035)*(.55+n2*.9),ms*.85);`)},x.customProgramCacheKey=()=>"stone";let m={leaf:c,bark:d,stone:x,matte:ln.matte,glow:ln.glow,paint:ln.paint,metal:ln.metal,flat:ln.flat},g={},_=(C,U,L,V,z=1,$=0,J=null,K=1)=>(g[C]=g[C]||[]).push([U,L,V,z,$,J,K]),b=(C,U,L={})=>{let V={},z=L.cell||95;for(let G of g[C]||[]){let Z=Math.floor(G[0]/z)+"_"+Math.floor(G[2]/z);(V[Z]=V[Z]||[]).push(G)}let $=new se,J=new Ae,K=new D(0,1,0),nt=new zt;for(let G of Object.values(V))for(let[Z,Y]of U){let F=new _n(Y,m[Z],G.length);G.forEach((H,it)=>{$.compose(new D(H[0],H[1],H[2]),J.setFromAxisAngle(K,H[4]),new D(H[3],H[3]*H[6],H[3])),F.setMatrixAt(it,$),(Z!=="bark"||L.tint)&&F.setColorAt(it,nt.set(H[5]||"#fff"))}),F.castShadow=L.cast!==!1,F.receiveShadow=L.recv!==!1,F.computeBoundingSphere(),i.add(F)}},y=(C,U)=>{let L=n.pos(C,U);return L.y=n.height(L.x,L.z),L};{let C=n.G+1,U=new Float32Array(C*C*3),L=new Float32Array(C*C*3),V=[],z=We("#4f8a2c"),$=We("#7fae3c"),J=We("#8b5f38"),K=We("#2f6128"),nt=We("#8f8a78"),G=We("#d8bf86"),Z=new zt,Y=(ot,rt)=>n.h[Me(rt,0,C-1)*C+Me(ot,0,C-1)];for(let ot=0;ot<C;ot++)for(let rt=0;rt<C;rt++){let vt=ot*C+rt,Bt=n.ox+rt*n.cell,et=n.oz+ot*n.cell,ut=n.h[vt];U[vt*3]=Bt,U[vt*3+1]=ut,U[vt*3+2]=et;let ht=Math.abs(n.dist[vt]),It=Math.hypot(Y(rt+1,ot)-Y(rt-1,ot),Y(rt,ot+1)-Y(rt,ot-1))/(2*n.cell);Z.copy(z).lerp($,Je(Bt*.05,et*.05,3)*1.1),Z.lerp(K,ge(20,60,ht)*.55),Z.lerp(J,.85*(1-ge(n.hw+.5,n.hw+3.6+Cs(Bt*.2,et*.2)*3,ht))),Z.lerp(nt,ge(.75,1.35,It)),Z.lerp(G,1-ge(.5,1.9,ut)),ut<0&&Z.multiplyScalar(Jt(1,.35,ge(0,-3,ut))),L[vt*3]=Z.r,L[vt*3+1]=Z.g,L[vt*3+2]=Z.b,rt<C-1&&ot<C-1&&V.push(vt,vt+C,vt+1,vt+1,vt+C,vt+C+1)}let F=new me;F.setAttribute("position",new $e(U,3)),F.setAttribute("color",new $e(L,3)),F.setIndex(V),F.computeVertexNormals();let H=new Ee({vertexColors:!0,roughness:.97,envMapIntensity:.7});H.onBeforeCompile=ot=>{u(ot),ot.fragmentShader=ot.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float st=smoothstep(.75,.5,vWN.y);float la=texture2D(uN,vec2((vW.x+vW.z)*.004,vW.y*.075)).r;float vi=smoothstep(.5,.62,texture2D(uN,vec2((vW.x+vW.z)*.05,vW.y*.012)).r)*st;vec2 cu=vec2(vW.x*.7+vW.z*.7,vW.y);float na=texture2D(uN,vW.xz*.021).r,nb=mix(texture2D(uN,vW.xz*.17).r,texture2D(uN,cu*vec2(.05,.11)).r,st),nc=mix(texture2D(uN,vW.xz*.9).r,texture2D(uN,cu*.35).r,st);
   diffuseColor.rgb*=(.55+nb*.8)*(.62+nc*.72)*(.8+na*.42);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.08,.6),smoothstep(.5,.75,na)*(1.-st)*.6);diffuseColor.rgb*=mix(1.,.45+la*1.05,st);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.17,.03)*(.5+nc),vi*.9);`)};let it=new Qt(F,H);it.receiveShadow=!0,i.add(it)}{let C=Dn(1024,1024,(F,H,it)=>{let ot=Ve(3);F.fillStyle="#b67a4c",F.fillRect(0,0,H,it);for(let Bt=0;Bt<5200;Bt++){let et=ot()*H,ut=ot()*it,ht=1+ot()*ot()*16;F.fillStyle=`rgba(${ot()>.5?"90,48,24":"226,172,118"},${.05+ot()*.1})`;for(let It of[-it,0,it])F.beginPath(),F.ellipse(et,ut+It,ht*.8,ht*1.6,0,0,yt),F.fill()}for(let Bt of[.31,.43,.57,.69]){let et=F.createLinearGradient((Bt-.045)*H,0,(Bt+.045)*H,0);et.addColorStop(0,"rgba(84,44,24,0)"),et.addColorStop(.5,"rgba(84,44,24,.34)"),et.addColorStop(1,"rgba(84,44,24,0)"),F.fillStyle=et,F.fillRect((Bt-.045)*H,0,.09*H,it)}for(let Bt=0;Bt<420;Bt++){let et=ot()*H,ut=ot()*it,ht=1.5+ot()*3.5;F.fillStyle=`rgba(${ot()>.4?"235,205,165":"110,74,48"},.55)`,F.beginPath(),F.arc(et,ut,ht,0,yt),F.fill(),F.fillStyle="rgba(50,24,12,.25)",F.beginPath(),F.arc(et+1.5,ut+2,ht,0,yt),F.fill(),F.fillStyle="rgba(236,208,170,.6)",F.beginPath(),F.arc(et,ut,ht*.8,0,yt),F.fill()}let rt=H*.068,vt=16;for(let Bt of[0,1])for(let et=0;et<vt;et++){let ut=et*it/vt,ht=Bt?H-rt:0;F.fillStyle="#5a3a22",F.fillRect(ht,ut,rt,it/vt),F.fillStyle=et%2?"#f6ead0":"#12a391",F.beginPath(),F.roundRect(ht+4,ut+4,rt-8,it/vt-8,12),F.fill(),F.fillStyle="rgba(255,255,255,.28)",F.beginPath(),F.roundRect(ht+8,ut+7,rt-20,9,5),F.fill(),F.fillStyle="rgba(0,0,0,.16)",F.beginPath(),F.roundRect(ht+6,ut+it/vt-15,rt-12,9,5),F.fill()}for(let Bt of[0,1]){let et=F.createLinearGradient(Bt?H-rt:rt,0,Bt?H-rt*1.9:rt*1.9,0);et.addColorStop(0,"rgba(50,26,12,.5)"),et.addColorStop(1,"rgba(50,26,12,0)"),F.fillStyle=et,F.fillRect(Bt?H-rt*1.9:rt,0,rt*.9,it)}}),U=[[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],L=[];for(let[F,H,it]of U)L.push(F===null?[0,H,.5]:[-n.hw+F,H,it]);for(let F=U.length-2;F>=0;F--)L.push([-L[F][0],L[F][1],1-L[F][2]]);let V=[],z=[],$=[],J=n.n,K=L.length,nt=Math.round(n.L/15);for(let F=0;F<=J;F++){let H=n.pos(F*n.ds,0),it=n.py[F%J];for(let[ot,rt,vt]of L)V.push(H.x-H.tz*ot,it+rt,H.z+H.tx*ot),z.push(vt,F/J*nt);if(F<J&&!n.bridge[F])for(let ot=0;ot<K-1;ot++){let rt=F*K+ot;$.push(rt,rt+1,rt+K,rt+1,rt+K+1,rt+K)}}let G=new me;G.setAttribute("position",new Vt(V,3)),G.setAttribute("uv",new Vt(z,2)),G.setIndex($),G.computeVertexNormals();let Z=a.normal.clone();Z.repeat.set(4,nt*4),Z.needsUpdate=!0;let Y=new Qt(G,new Ee({map:C,normalMap:Z,normalScale:new pt(.7,.7),roughness:.86,side:Te}));Y.receiveShadow=!0,i.add(Y)}{let C=new Ct,U=new Ct,L=[],V=Ve(9),z=["#a8774a","#96683f","#b58553","#8b5f3a"];for(let J=0;J<n.n;J++)if(n.bridge[J]){L.push(J);for(let K=0;K<2;K++){let nt=(J+K*.5)*n.ds,G=n.pos(nt,0),Z=n.at(n.py,nt),Y=Math.atan2(G.tx,G.tz);U.add($t(n.hw*2+1.3,.2,.92,.04,1),z[V()*4|0],"matte",[G.x,Z-.06+V()*.03,G.z],[0,Y+(V()-.5)*.025,0],1,(F,H,it,ot)=>.75+ot*.25)}}let $=[];for(let J of L){if(J%3)continue;let K=J*n.ds,nt=n.py[J],G=n.pos(K,0),Z=Math.atan2(G.tx,G.tz);C.add(dt(.2,.24,n.hw*2+1.4,8),"#6e4a2c","matte",[G.x,nt-.32,G.z],[0,Z,Math.PI/2]);for(let Y of[-1,1]){let F=n.pos(K,Y*(n.hw+.45)),H=Math.min(n.height(F.x,F.z),nt)-1,it=nt+1.25-H;C.add(dt(.17,.22,it,8),"#7b5433","matte",[F.x,H+it/2,F.z]),C.add(Re(.3,.28,8),"#12a391","matte",[F.x,nt+1.38,F.z]),$.push([Y,J,F.x,nt,F.z]),J%9===0&&(C.add($t(.36,.44,.36,.06,1),s.night?"#ffb648":"#ffd98a",s.night?"glow":"paint",[F.x,nt+1.75,F.z]),C.add(Re(.36,.26,6),"#5a3a22","matte",[F.x,nt+2.1,F.z]))}}for(let J of[-1,1]){let K=$.filter(nt=>nt[0]===J);for(let nt=0;nt<K.length-1;nt++){if(K[nt+1][1]-K[nt][1]>4)continue;let G=K[nt],Z=K[nt+1];for(let Y of[1.05,.55])C.add(Zt([0,.25,.5,.75,1].map(F=>[Jt(G[2],Z[2],F),Jt(G[3],Z[3],F)+Y-Math.sin(F*Math.PI)*.22,Jt(G[4],Z[4],F)]),.055,6,5),"#e0c184","matte")}}i.add(C.mesh(),U.mesh())}{let C=n.G+1,U=new Uint8Array(C*C*4);for(let J=0;J<C*C;J++)U[J*4]=Me(-n.h[J]/5*255,0,255),U[J*4+3]=255;let L=Cc(U,C);L.wrapS=L.wrapT=Vn;let V=new Ee({color:"#fff",roughness:.07,metalness:0,transparent:!0,envMapIntensity:1.5,normalMap:a.normal,normalScale:new pt(.35,.35)}),z=n.def.fall;V.onBeforeCompile=J=>{J.uniforms.uT=Ie,J.uniforms.uD={value:L},J.uniforms.uO={value:new Be(n.ox,n.oz,n.size,0)},J.uniforms.uA={value:We(s.water)},J.uniforms.uB={value:We(s.deep)},J.uniforms.uF={value:new D(...z.slice(0,3))},J.uniforms.uN={value:a.noise},J.vertexShader=`varying vec3 vW;
`+J.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),J.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uD,uN;uniform vec4 uO;uniform vec3 uA,uB,uF;
`+J.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.045+uT*vec2(.012,.018)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.11+uT*vec2(-.02,.013)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.2,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>",`float dp=texture2D(uD,(vW.xz-uO.xy)/uO.z).r*5.;vec2 wb=(texture2D(uN,vW.xz*.05+uT*.015).rg-.5);float fn=texture2D(uN,vW.xz*.16+wb*.5+uT*vec2(.02,-.015)).r;
    float cau=pow(1.-abs(texture2D(uN,vW.xz*.09+wb+uT*.02).r-.5)*2.,9.);diffuseColor.rgb=mix(uA*1.5+vec3(.05,.07,.04),uB,smoothstep(.2,3.4,dp));diffuseColor.rgb+=cau*.16*(1.-smoothstep(.3,3.,dp));
    float sh=smoothstep(.55+.25*sin(uT*.9+vW.x*.2),.0,dp-fn*.35);float fd=length((vW.xz-uF.xy)*vec2(.62,1.));float ff=smoothstep(17.,2.,fd+fn*13.-3.)+smoothstep(.55,.9,sin(fd*.9-uT*3.2)*.5+.5)*smoothstep(30.,8.,fd)*smoothstep(.35,.6,fn)*.6;
    float fo=clamp(sh*.85+ff,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),fo);diffuseColor.a=mix(smoothstep(-.02,.9,dp)*.5+.44,1.,max(fo,smoothstep(.8,2.6,dp)));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.8,fo);")};let $=new Qt(new ke(n.size*.98,n.size*.98).rotateX(-Math.PI/2),V);$.position.set(n.cx,0,n.cz),$.receiveShadow=!0,$.renderOrder=1,i.add($)}{let[C,U,L,V]=n.def.fall,z=new ke(L*2,1,24,30),$=z.attributes.position,J=z.attributes.uv;for(let H=0;H<$.count;H++){let it=1-J.getY(H),ot=$.getX(H),rt=Math.sqrt(it);$.setXYZ(H,ot*(1+it*.12)+Math.sin(ot*.9)*.3,Jt(V+2.2,-.4,Math.max(0,it*1.1-.1)),it<.1?Jt(9,1,it/.1):-rt*6-Math.cos(ot*.55)*1.1+1.5)}z.computeVertexNormals();let K=new Ne({transparent:!0,side:Te,depthWrite:!1,fog:!1,uniforms:{uT:Ie,uN:{value:a.noise},a:{value:We(s.water).lerp(We("#dff6f5"),s.night?.25:.45)},l:{value:s.night?.42:1},su:{value:We(s.sun)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT,l;uniform sampler2D uN;uniform vec3 a,su;void main(){float t=1.-v.y;float y=sqrt(t+.02)*2.2-uT*.62;float n=texture2D(uN,vec2(v.x*2.6,y*.34)).r,k=texture2D(uN,vec2(v.x*6.,y*.55+.3)).r,q=texture2D(uN,vec2(v.x*1.1,y*.12)).r;
   float f=smoothstep(.34,.72,n*.55+k*.5+t*.16);vec3 c=mix(a*.62,mix(vec3(1.),su,.18),f);float e=smoothstep(0.,.09,v.x+n*.07-.04)*smoothstep(0.,.09,1.-v.x+k*.07-.04);gl_FragColor=vec4(c*l,e*(.72+.28*f)*smoothstep(0.,.05,t+.02)*(.82+.3*q));}`}),nt=new Qt(z,K);nt.position.set(C,0,U-1.5),nt.renderOrder=2,i.add(nt);let G=26,Z=new ke(1,1),Y=new _n(Z,new Ne({transparent:!0,depthWrite:!1,uniforms:{uT:Ie,l:{value:s.night?.3:.95}},vertexShader:"uniform float uT;varying vec2 v;varying float al;void main(){v=uv-.5;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float ph=fract(uT*.16+o.x*.37+o.z*.71);al=sin(ph*3.1416);o.y+=ph*9.;o.z-=ph*5.;vec4 q=modelViewMatrix*o;q.xy+=position.xy*(7.+ph*13.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float al;uniform float l;void main(){float d=smoothstep(.5,.0,length(v));gl_FragColor=vec4(vec3(l),d*d*al*.3);}"}),G),F=new se;for(let H=0;H<G;H++)Y.setMatrixAt(H,F.makeTranslation(C+(H/G-.5)*L*2.3,0,U-8-r()*4));Y.frustumCulled=!1,Y.renderOrder=3,i.add(Y);for(let H=0;H<58;H++){let it=H<30,ot=it?C+(r()<.5?-1:1)*(L+1+r()*9):Jt(70,232,r()),rt=it?U-6+r()*6:U-3+r()*4,vt=it?-1+r()*V*.9:n.height(ot,rt)-2;_("rots"+H%3,ot,vt,rt,2.3+r()*3.6,r()*6,Is(r,["#9a927e","#857f70","#aaa08a"]),1.2)}for(let H=0;H<12;H++)_("rots"+H%3,C+(r()-.5)*L*2.4,-.6,U-9-r()*9,1.1+r()*1.9,r()*6,"#7f7a6c")}let w=(C,U,L)=>n.dst(C,U)>=0?!0:Math.hypot(C-n.def.temple[0],U-n.def.temple[1])>L,M=(C,U,L)=>n.height(C,U)>.9&&Math.hypot(C-n.def.temple[0],U-n.def.temple[1])>L&&!(Math.abs(C-n.def.fall[0])<20&&U>225)&&Math.hypot(C-15,U-36)>0,v=C=>{let U=n.wrap(C)/n.L;return U>n.def.log[0]-.006&&U<n.def.log[1]+.006},S=C=>n.wrap(C+45)<75,A=["#ffffff","#e6ffd0","#d2f0c8","#fff3c4","#c8e8d8"],E=["#ff4f86","#ff8a2b","#ffd23c","#c65bff","#ff5d4a"];{let C=ly(),U=0,L=0,V=[];for(;L<330&&U++<9e3;){let z=r()*n.L,$=r()<.5?-1:1,J=$*(n.hw+9+Math.pow(r(),1.5)*48),K=y(z,J),nt=Math.abs(n.dst(K.x,K.z));if(nt<n.hw+8||!M(K.x,K.z,37)||S(z)&&nt<n.hw+15||V.some(Z=>(Z[0]-K.x)**2+(Z[1]-K.z)**2<30))continue;V.push([K.x,K.z]);let G=r()<.25;_(G?"palm"+(r()*2|0):"boom"+(r()*3|0),K.x,K.y-.3,K.z,.8+r()*.55,r()*6.3,Is(r,A),.9+r()*.3),L++}for(let z=0;z<1500;z++){let $=r()*yt,J=60+r()*260,K=n.cx+Math.cos($)*J,nt=n.cz+Math.sin($)*J;n.dst(K,nt)<44||!M(K,nt,20)||Math.abs(K-n.cx)>n.size/2-8||Math.abs(nt-n.cz)>n.size/2-8||_("ver",K,n.height(K,nt)+3.6+r()*2.5,nt,.8+r()*.65,r()*6,Is(r,A))}for(let z=0;z<2300;z++){let $=r()*n.L,J=r()<.5?-1:1,K=r()<.62,nt=J*(n.hw+(K?6.3+r()*3:7+r()*26)),G=y($,nt),Z=Math.abs(n.dst(G.x,G.z));if(Z<n.hw+5.9||!M(G.x,G.z,25)||v($)&&Z<16||S($)&&Z<n.hw+12)continue;let Y=r(),F=Y<.34?"varen":Y<.56?"blad":Y<.72?"gaten":Y<.86?"struik":"bloem";_(F,G.x,G.y-.12,G.z,.75+r()*.7,r()*6.3,F==="bloem"?Is(r,E):Is(r,A))}for(let z=0;z<5200;z++){let $=r()*n.L,J=r()<.5?-1:1,K=J*(n.hw+1.5+Math.pow(r(),1.4)*13),nt=y($,K);Math.abs(n.dst(nt.x,nt.z))<n.hw+.9||!M(nt.x,nt.z,23)||_("gras",nt.x,nt.y-.05,nt.z,.6+r()*.8,r()*3,Is(r,A))}for(let z in C)b(z,C[z],{cast:z!=="gras"&&z!=="ver",cell:z==="ver"?160:95});for(let z=0;z<90;z++){let $=r()*n.L,J=r()<.5?-1:1,K=y($,J*(n.hw+6.5+r()*9));!M(K.x,K.z,26)||Math.abs(n.dst(K.x,K.z))<n.hw+6||S($)||_("rots"+z%3,K.x,K.y,K.z,.6+r()*1.3,r()*6,Is(r,["#9a927e","#857f70","#aaa08a"]))}}for(let C=0;C<3;C++){let U=new Ct;U.add(cs(C+1,2),"#fff","bark",[0,0,0],[0,0,0],1,(L,V)=>.7+.3*ge(-.6,.7,V)),b("rots"+C,[["bark",U.geos().bark]],{tint:!0})}let P=(C,...U)=>C.add(U[0],U[1],"stone",U[2],U[3],U[4]),B=C=>{let U=C.geos(),L=new je;for(let V in U){let z=new Qt(U[V],m[V]);z.castShadow=V!=="glow",z.receiveShadow=V!=="glow",L.add(z)}return L};{let C=new Ct,[U,L]=n.def.temple,V=5,z="#cdbb96";for(let J=0;J<7;J++){let K=42-J*5;P(C,$t(K,3.3,K,.18,1),z,[U,V+J*3.15+.4,L]),P(C,$t(K+.9,.55,K+.9,.12,1),"#dccaa4",[U,V+J*3.15+2,L])}for(let J=0;J<4;J++){let K=J*Math.PI/2,nt=Math.cos(K),G=Math.sin(K);for(let Z=0;Z<30;Z++){let Y=Z/29,F=Jt(23.2,6.4,Y);P(C,$t(nt?1.1:6.4,.95,nt?6.4:1.1,.05,1),"#d8c69f",[U+nt*F,V-.7+Y*22.3,L+G*F])}for(let Z of[-1,1])P(C,$t(18.6*Math.SQRT2*1,1.2,1.1,.1,1),"#e2d0a8",[U+nt*14.6-G*Z*3.8,V+11.2,L+G*14.6+nt*Z*3.8],[0,-K,-.925],1)}let $=V+22.1;for(let[J,K]of[[-4,-4],[4,-4],[-4,4],[4,4]])P(C,$t(2.6,5,2.6,.1,1),"#d8c69f",[U+J,$+2.4,L+K]);P(C,$t(12,1.6,12,.15,1),"#dccaa4",[U,$+5.6,L]),P(C,$t(8.5,1.6,8.5,.15,1),"#cdbb96",[U,$+7.1,L]),C.add(k(20),s.night?"#39ffd0":"#ffcf3c",s.night?"glow":"paint",[U,$+3.1,L],[0,0,0],1.9),qp(C,U,$+7.9,L,2.1,-Math.PI/2,s),i.add(B(C))}{let C=new Ct;for(let K of n.def.arches){let nt=K*n.L,G=n.pos(nt,0),Z=n.at(n.py,nt),Y=Math.atan2(G.tx,G.tz),F=(H,it,ot=0)=>{let rt=n.pos(nt+ot,H);return[rt.x,Z+it,rt.z]};for(let H of[-1,1]){let it=H*(n.hw+2.4);for(let ot=0;ot<5;ot++)P(C,$t(3.2-ot%2*.25,2.1,3-ot%2*.25,.14,1),ot%2?"#c9b78f":"#d8c69f",F(it,-.9+ot*2.05),[0,Y+(ot%2?.03:-.02),0])}P(C,$t(n.hw*2+10.5,1.9,3.4,.18,1),"#dccaa4",F(0,10.3),[0,Y,0]),P(C,$t(n.hw*2+6,1.3,2.8,.15,1),"#cdbb96",F(0,11.8),[0,Y,0]),P(C,$t(5.2,3.4,3.9,.2,1),"#dccaa4",F(0,10.9),[0,Y,0]);for(let H of[-1,1]){let it=n.pos(nt-2.05,H*1.15);C.add(k(14),"#12a391","paint",[it.x,Z+11.5,it.z],[0,0,0],.62);let ot=n.pos(nt-2.55,H*1.15);C.add(k(10),s.night?"#eaffff":"#fff3c4",s.night?"glow":"paint",[ot.x,Z+11.5,ot.z],[0,0,0],.3)}}for(let[K,nt]of[[.2,1],[.25,-1],[.44,-1],[.488,1],[.985,-1],[.985,1]]){let G=K*n.L,Z=y(G,nt*(n.hw+8.6)),Y=n.pos(G,0);P(C,$t(5,2,5,.15,1),"#cdbb96",[Z.x,Z.y+.5,Z.z],[0,.2,0]),qp(C,Z.x,Z.y+1.5,Z.z,1.75,Math.atan2(Y.x-Z.x,Y.z-Z.z),s)}i.add(B(C));let[U,L]=n.def.log.map(K=>K*n.L),V=26,z=Math.round((L-U)/2),$=(K,nt)=>{let G=[],Z=[],Y=[];for(let H=0;H<=z;H++){let it=Jt(U,L,H/z),ot=n.at(n.py,it);for(let rt=0;rt<=V;rt++){let vt=Jt(-.42,Math.PI+.42,rt/V),Bt=H===0||H===z?Je(rt*.9+H,3)*2.6-1.3:0,et=K*(1+.1*(Je(rt*.55,H*.12+(nt?9:0))-.5)+(nt?0:.05*Math.sin(rt*2.1))),ut=n.pos(it+Bt,Math.cos(vt)*et);G.push(ut.x,ot+Math.sin(vt)*et*.94,ut.z);let ht=We(nt?"#6b4426":"#8a6a48"),It=nt?.5+.25*Cs(rt,H*.3):.95;if(Z.push(ht.r*It,ht.g*It,ht.b*It),H<z&&rt<V){let Mt=H*(V+1)+rt;Y.push(Mt,Mt+V+1,Mt+1,Mt+1,Mt+V+1,Mt+V+2)}}}let F=new me;return F.setAttribute("position",new Vt(G,3)),F.setAttribute("color",new Vt(Z,3)),F.setIndex(Y),F.computeVertexNormals(),F},J=d.clone();J.side=Te,J.onBeforeCompile=d.onBeforeCompile,J.customProgramCacheKey=()=>"bark2";for(let[K,nt]of[[10.2,1],[11.7,0]]){let G=new Qt($(K,nt),J);G.castShadow=G.receiveShadow=!0,i.add(G)}{let K=new Ct;for(let G of[U,L])for(let Z=0;Z<22;Z++){let Y=Jt(-.3,Math.PI+.3,Z/21),F=n.pos(G,Math.cos(Y)*10.95);K.add(k(8),"#a98258","bark",[F.x,n.at(n.py,G)+Math.sin(Y)*10.95*.94,F.z],[0,0,0],[1.1,1.1,1.1])}let nt=Ve(4);for(let G=0;G<34;G++){let Z=Jt(U+2,L-2,nt()),Y=nt()<.5?-1:1,F=.05+nt()*.75,H=9.5,it=Y*Math.cos(F)*H,ot=n.pos(Z,it),rt=n.at(n.py,Z)+Math.sin(F)*H*.94,vt=.35+nt()*.5,Bt=Is(nt,["#36f0d0","#ff7ad0","#ffd34a"]);K.add(new In(1,14,8,0,yt,0,1.5),Bt,"glow",[ot.x,rt,ot.z],[0,0,0],[vt,vt*.7,vt],(et,ut,ht,It)=>.5+.5*It),K.add(dt(vt*.22,vt*.3,vt*1.1,8),"#fff0d8","bark",[ot.x,rt-vt*.4,ot.z])}i.add(B(K))}}{let C=new Ct,U=n.py[0],L=n.pos(0,0),V=Math.atan2(L.tx,L.tz);for(let Y of[-1,1]){let F=n.pos(0,Y*(n.hw+2.1));for(let it=0;it<4;it++){let ot=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]][it];C.add(dt(.26,.28,11.5,10),it%2?"#d9b75a":"#c8a347","paint",[F.x+ot[0],U+4.9,F.z+ot[1]],[0,0,0],1,(rt,vt)=>Math.abs(((vt-U)%1.5+1.5)%1.5)<.1?.55:1)}for(let it of[1.5,5,8.4])C.add(Wt(.95,.13,16),"#e9d6a0","matte",[F.x,U+it,F.z],[Math.PI/2,0,0]);let H=n.pos(0,Y*(n.hw+2.1));C.add(Re(2.1,2,9),"#4f9a34","matte",[H.x,U+11.5,H.z]),C.add(Re(1.5,1.6,9),"#7fbf45","matte",[H.x,U+12.6,H.z])}for(let Y of[7.1,9.7])C.add(dt(.22,.22,n.hw*2+5,10),"#d9b75a","paint",[L.x,U+Y,L.z],[0,V,Math.PI/2]);let z=[];for(let Y of[-1,1])for(let F=0;F<2;F++){for(let H=0;H<3;H++){let it=-24+F*-0+(F?44:0),ot=n.pos(it,Y*(n.hw+8+H*1.9)),rt=n.at(n.py,it)-.4,vt=Math.atan2(n.at(n.tx,it),n.at(n.tz,it));C.add($t(1.9,1+H*.9,17,.08,1),H%2?"#a8774a":"#bb8855","matte",[ot.x,rt+(1+H*.9)/2,ot.z],[0,vt,0]);for(let Bt=0;Bt<9;Bt++){if(r()<.14)continue;let et=n.pos(it-7.4+Bt*1.85,Y*(n.hw+8+H*1.9));z.push([et.x,rt+1+H*.9,et.z,Math.atan2(-Y*-et.tz*-1,-Y*et.tx),r()])}}for(let H of[-8.3,8.3]){let it=-24+(F?44:0),ot=n.pos(it+H,Y*(n.hw+12.9));C.add(dt(.2,.2,8,8),"#d9b75a","paint",[ot.x,U+3.8,ot.z]);let rt=n.pos(it+H,Y*(n.hw+7));C.add(dt(.2,.2,6.4,8),"#d9b75a","paint",[rt.x,U+3,rt.z])}{let H=-24+(F?44:0);for(let it=0;it<9;it++){let ot=n.pos(H-8+it*2,Y*(n.hw+10)),rt=Math.atan2(n.at(n.tx,H),n.at(n.tz,H));C.add($t(7.4,.16,2.02,.05,1),it%2?"#fff3da":["#ff6a4d","#12a391"][F],"matte",[ot.x,U+7,ot.z],[0,rt,Y*-.24])}}}i.add(C.mesh());let $=Dn(2048,360,(Y,F,H)=>{let it=Y.createLinearGradient(0,0,0,H);it.addColorStop(0,"#ff7d4d"),it.addColorStop(1,"#e8432f"),Y.fillStyle=it,Y.fillRect(0,0,F,H),Y.fillStyle="#fff3da";for(let ot=0;ot<32;ot++)for(let rt=0;rt<2;rt++)(ot+rt)%2&&(Y.fillRect(ot*F/32,rt*22,F/32,22),Y.fillRect(ot*F/32,H-44+rt*22,F/32,22));Y.font="700 232px Fredoka,sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.lineJoin="round",Y.lineWidth=34,Y.strokeStyle="#5a1f2a",Y.strokeText("TOETERTOER",F/2,H/2+8),Y.fillStyle="#ffe15a",Y.fillText("TOETERTOER",F/2,H/2+8)});$.wrapS=$.wrapT=Vn;for(let Y of[0,1]){let F=new Qt(new ke(n.hw*2+3,2.6,20,1),new Ee({map:$,roughness:.8})),H=F.geometry.attributes.position;for(let ot=0;ot<H.count;ot++)H.setZ(ot,Math.cos(H.getX(ot)*1.3)*.1);let it=n.pos(Y?.32:-.32,0);F.position.set(it.x,U+8.4,it.z),F.rotation.y=V+(Y?0:Math.PI),F.castShadow=!Y,i.add(F)}{let Y=Dn(512,64,(H,it,ot)=>{for(let rt=0;rt<16;rt++)for(let vt=0;vt<2;vt++)H.fillStyle=(rt+vt)%2?"#2a1c18":"#fff6e4",H.fillRect(rt*32,vt*32,32,32)}),F=new Qt(new ke(n.hw*2,1.9).rotateX(-Math.PI/2),new Ee({map:Y,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));F.position.set(L.x,U+.085,L.z),F.rotation.y=V,F.receiveShadow=!0,i.add(F)}let J=new Ct;J.add(new ni(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),J.add(k(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]);for(let Y of[-1,1])J.add(k(7),"#ffffff","matte",[Y*.17,1.16,.3],[0,0,0],.14),J.add(k(6),"#1c1420","matte",[Y*.17,1.17,.41],[0,0,0],.075),J.add(k(6),"#ffffff","matte",[Y*.33,1.45,0],[0,0,0],.16),J.add(new ni(.1,.4,2,5),"#ffffff","matte",[Y*.5,1,0],[0,0,Y*-.7]);J.add(k(6),"#1c1420","matte",[0,1,.42],[0,0,0],[.09,.05,.05]);let K=new Ee({vertexColors:!0,roughness:.7});K.onBeforeCompile=Y=>{Y.uniforms.uT=Ie,Y.vertexShader=`uniform float uT;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)};let nt=new _n(J.geos().matte,K,z.length),G=new se,Z=["#ff8f4d","#ffcb3d","#57c26a","#4fb5e8","#b27be0","#ff7ba6","#a87950"];z.forEach((Y,F)=>{G.makeRotationY(Math.atan2(L.x-Y[0],0)+0).setPosition(Y[0],Y[1],Y[2]),nt.setMatrixAt(F,G),nt.setColorAt(F,We(Z[Y[4]*99%7|0]))}),nt.castShadow=!0,nt.computeBoundingSphere(),i.add(nt)}{let C=[],U=[],L=new Ct,V=["#ff6a4d","#ffd23c","#12a391","#fff3da","#4fa3e8"].map(We),z=(Z,Y)=>{let F=n.pos(Z,-(n.hw+2.4)),H=n.pos(Z,n.hw+2.4),it=n.at(n.py,Z)+Y,ot=[];for(let rt=0;rt<=14;rt++){let vt=rt/14;ot.push([Jt(F.x,H.x,vt),it-Math.sin(vt*Math.PI)*1.5,Jt(F.z,H.z,vt)])}L.add(Zt(ot,.035,20,4),"#f2e2bd","matte");for(let rt=0;rt<14;rt++){let vt=ot[rt],Bt=ot[rt+1],et=V[rt%5];C.push(...vt,...Bt,(vt[0]+Bt[0])/2,(vt[1]+Bt[1])/2-.95,(vt[2]+Bt[2])/2);for(let ut=0;ut<3;ut++)U.push(et.r,et.g,et.b)}for(let rt of[F,H])L.add(dt(.14,.18,Y+1.5,8),"#d9b75a","paint",[rt.x,it-Y/2-.5,rt.z])};for(let Z of[-50,-36,14,34,48])z(Z,7.6);let $=new me;$.setAttribute("position",new Vt(C,3)),$.setAttribute("color",new Vt(U,3)),$.computeVertexNormals(),i.add(new Qt($,ln.two));let J=Dn(256,256,(Z,Y)=>{Z.fillStyle="#fff3da",Z.fillRect(0,0,Y,Y),Z.fillStyle="#e8432f";for(let F=0;F<2;F++){Z.beginPath();let H=30+F*100;Z.moveTo(H,24),Z.lineTo(H+50,24),Z.lineTo(H+110,128),Z.lineTo(H+50,232),Z.lineTo(H,232),Z.lineTo(H+60,128),Z.fill()}}),K=new Ee({map:J,roughness:.7}),nt=-99;for(let Z=0;Z<n.n;Z++){let Y=Z*n.ds;if(Math.abs(n.ks[Z])<.021||n.bridge[Z]||Y-nt<9||v(Y)||n.def.arches.some(rt=>Math.abs(rt*n.L-Y)<7))continue;nt=Y;let F=-Math.sign(n.ks[Z]),H=y(Y,F*(n.hw+6.1)),it=n.pos(Y-16,0),ot=new Qt(cy(),K);ot.position.set(H.x,H.y+1.75,H.z),ot.lookAt(it.x,H.y+1.75,it.z),F>0&&(ot.scale.x=-1),ot.castShadow=!0,i.add(ot),L.add(dt(.13,.15,2.6,8),"#6e4a2c","matte",[H.x,H.y+.6,H.z]),L.add(dt(.13,.15,2.6,8),"#6e4a2c","matte",[H.x,H.y+.6,H.z])}let G=[];for(let Z=20;Z<n.L-10;Z+=s.night?21:34){if(n.bridge[Math.floor(Z/n.ds)]||v(Z))continue;let Y=(Z/21|0)%2?1:-1,F=y(Z,Y*(n.hw+5.9));L.add(dt(.1,.14,3.2,8),"#6e4a2c","matte",[F.x,F.y+1.3,F.z]),L.add(dt(.42,.2,.5,9),"#3c2a20","matte",[F.x,F.y+3,F.z]),(s.night||s.name==="Zonsondergang")&&G.push([F.x,F.y+3.25,F.z])}if(G.length){let Z=new ke(1,1),Y=new _n(Z,new Ne({transparent:!0,depthWrite:!1,blending:gn,uniforms:{uT:Ie,uN:{value:a.noise}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);ph=o.x;vec4 q=modelViewMatrix*o;q.xy+=vec2(position.x*2.6,(position.y+.32)*3.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT;uniform sampler2D uN;void main(){vec2 p=v-vec2(.5,.18);float n=texture2D(uN,vec2(v.x*.35+ph,v.y*.3-uT*.75)).r-.5;p.x+=n*p.y*.7;float w=.17*(1.-smoothstep(0.,.62,p.y));float f=smoothstep(w,w*.2,abs(p.x))*smoothstep(-.1,.05,p.y)*smoothstep(.62,.1,p.y);float g=exp(-length(p-vec2(0.,.08))*6.5)*.42*smoothstep(.5,.3,length(v-.5));vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.82,.35),f);gl_FragColor=vec4(c*(f*3.+g),1.);}"}),G.length),F=new se;G.forEach((H,it)=>Y.setMatrixAt(it,F.makeTranslation(...H))),Y.computeBoundingSphere(),Y.boundingSphere.radius+=4,Y.renderOrder=4,i.add(Y)}if(G.length){let Z=new ke(1,1).rotateX(-Math.PI/2),Y=new Ne({transparent:!0,depthWrite:!1,blending:gn,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:Ie,k:{value:s.night?.5:.16}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv-.5;ph=instanceMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT,k;void main(){float d=smoothstep(.5,0.,length(v));gl_FragColor=vec4(vec3(1.,.5,.16)*d*d*k*(.85+.15*sin(uT*9.+ph)),1.);}"}),F=new _n(Z,Y,G.length),H=new se;G.forEach((it,ot)=>{F.setMatrixAt(ot,H.makeScale(17,1,17).setPosition(it[0],it[1]-2.75,it[2]))}),F.computeBoundingSphere(),F.renderOrder=2,i.add(F)}i.add(L.mesh())}if(s.rays){let C=new ke(1,1),U=new Ne({transparent:!0,depthWrite:!1,side:Te,blending:gn,uniforms:{uT:Ie,c:{value:We(s.sun).multiplyScalar(s.rays*.3)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),L=[];for(let nt=0;nt<34;nt++){let G=Jt(.05,.98,nt/34)*n.L+r()*8,Z=y(G,(r()<.5?-1:1)*(r()*n.hw*1.6+1));n.bridge[Math.floor(n.wrap(G)/n.ds)]||v(G)||L.push(Z)}let V=new _n(C,U,L.length),z=new se,$=f.clone(),J=new D(1,0,0).cross($).normalize(),K=$.clone().cross(J).negate();L.forEach((nt,G)=>{let Z=2.5+r()*3.5,Y=r()*Math.PI,F=J.clone().applyAxisAngle($,Y),H=F.clone().cross($);z.makeBasis(F.multiplyScalar(Z),$.clone().multiplyScalar(26),H).setPosition(nt.x+$.x*10,nt.y+$.y*10,nt.z+$.z*10),V.setMatrixAt(G,z)}),V.frustumCulled=!1,V.renderOrder=5,i.add(V)}{let C=s.night?420:200,U=new me,L=new Float32Array(C*3);for(let $=0;$<C*3;$++)L[$]=r();U.setAttribute("position",new $e(L,3));let V=new Ne({transparent:!0,depthWrite:!1,blending:gn,uniforms:{uT:Ie,cam:{value:new D},px:{value:1},c:{value:s.night?new zt(1.5,2.6,.5):We(s.sun).multiplyScalar(.5)},nt:{value:s.night?1:0}},vertexShader:"uniform float uT,px,nt;uniform vec3 cam;varying float al;void main(){vec3 b=vec3(70.,nt>.5?15.:24.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*2.,sin(uT*.7+position.x*50.)*1.2,cos(uT*.4+position.z*45.)*2.);p=mod(p-cam,b)-b*.5+cam;p.y=mod(position.y*b.y+sin(uT+position.x*30.),b.y)+cam.y-4.;vec4 q=viewMatrix*vec4(p,1.);al=(nt>.5?pow(sin(uT*1.6+position.x*80.)*.5+.5,2.):.5)*smoothstep(35.,20.,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=px*(nt>.5?.34:.11)/-q.z;}",fragmentShader:"varying float al;uniform vec3 c;void main(){float d=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(c*(d*d)*al,1.);}"}),z=new is(U,V);z.frustumCulled=!1,z.renderOrder=6,i.add(z),o.push(($,J,K)=>{V.uniforms.cam.value.copy(J.position),V.uniforms.px.value=K/(2*Math.tan(J.fov*Math.PI/360))})}{let C=[];for(let L=0;L<3;L++)for(let V=0;V<5;V++){let z=["#ff4b3a","#2f9df0","#ffc62e"][(L+V)%3],$=["#2f7de0","#ffcf3c","#22a86b"][(L+V)%3],J=new Ct;J.add(k(10),z,"matte",[0,0,0],[0,0,0],[.28,.26,.62]),J.add(k(10),z,"matte",[0,.14,.6],[0,0,0],.25),J.add(Re(.12,.3,8),"#2a2024","matte",[0,.1,.9],[1.9,0,0]),J.add($t(.22,.05,1,.02,1),$,"matte",[0,0,-.95]);let K=J.mesh(!1),nt=[-1,1].map(G=>{let Z=new Ct;Z.add($t(1,.05,.5,.02,1),$,"matte",[G*.5,0,0]),Z.add($t(.55,.05,.36,.02,1),z,"matte",[G*1.1,0,-.08]);let Y=Z.mesh(!1);return K.add(Y),[Y,G]});i.add(K),C.push([K,nt,L,V])}let U=[[10,20,-40,34],[120,26,170,44],[120,34,-80,38]];o.push((L,V)=>{let z=Ie.value;for(let[$,J,K,nt]of C){let[G,Z,Y,F]=U[K],H=-z*.28+nt*.17+K*2,it=F+nt%2*3;$.position.set(G+Math.cos(H)*it,Z+Math.sin(z*.8+nt)*1.2+nt*.5,Y+Math.sin(H)*it),$.rotation.set(0,-H+Math.PI,0),$.rotateZ(-.3);for(let[ot,rt]of J)ot.rotation.z=rt*Math.sin(z*9+nt*1.3)*.75}})}let N=new as(s.sun,s.sunI);N.castShadow=!0,N.shadow.mapSize.set(2048,2048),Object.assign(N.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),N.shadow.bias=-6e-4,N.shadow.normalBias=.07,N.shadow.radius=1.6,i.add(N,N.target,new $s(s.hemiS,s.hemiG,s.hemiI));let q=new D;return o.push((C,U,L,V)=>{V&&(q.set(Math.round(V.x/2)*2,V.y,Math.round(V.z/2)*2),N.target.position.copy(q),N.position.copy(q).addScaledVector(f,130))}),{group:i,update:(C,U,L,V)=>{for(let z of o)z(C,U,L,V)},sun:N,mats:m}}var Is=(n,t)=>t[n()*t.length|0],Wp,cy=()=>Wp||(Wp=new Yn(2.1,2.1,.16));function qp(n,t,e,i,s,r,a){let o=Math.cos(r),l=Math.sin(r),f=(c,h,d)=>[t+(c*o+d*l)*s,e+h*s,i+(-c*l+d*o)*s],u="#c8b88f",p=(c,h,d,x=u,m="stone",g=[0,r,0])=>n.add(c,x,m,f(...h),g,(Array.isArray(d)?d:[d,d,d]).map(_=>_*s));p(k(18),[0,.95,-.1],[1.15,1,1]),p(k(18),[0,1.85,.35],[1.05,.62,.85]);for(let c of[-1,1])p(k(14),[c*.6,2.4,.35],.38),p(k(12),[c*.66,2.45,.62],.2,a.night?"#39ffd0":"#ffcf3c",a.night?"glow":"paint"),p(k(12),[c*1.05,.5,.25],[.5,.55,.75]),p(Ln(.2,.7,8),[c*.72,.75,.85],1),p(k(10),[c*.78,.15,1.15],[.36,.16,.42]);n.add(Re(.5,1.1,16),"#e0a93a","metal",f(0,1.62,1.75),fs(-l,-.25,-o),[s,s,s]),n.add(Wt(.5,.07,20),"#f0c050","metal",f(0,1.76,2.28),fs(l,.25,o).multiply(new Ae().setFromAxisAngle(new D(1,0,0),Math.PI/2)),[s,s,s])}var Qe=n=>new zt(n),tn=(n,t)=>t[n()*t.length|0];function fy(n){n.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+n.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),n.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;uniform float uT;
`+n.fragmentShader,n.uniforms.uN={value:so().noise},n.uniforms.uT=Ie}var hy=0;function ui(n,t="",e="",i=""){let s=new Ee(n),r="wm"+(i||hy++);return s.onBeforeCompile=a=>{fy(a),t&&(a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t)),e&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e))},s.customProgramCacheKey=()=>r,s}var ir="vec2 cq=vW.xz*.085+vW.y*.03;vec2 cw=(texture2D(uN,cq*.5+uT*.012).rg-.5)*.7;float c1=texture2D(uN,cq+cw+uT*vec2(.014,.01)).r,c2=texture2D(uN,cq*1.17-cw-uT*vec2(.011,.016)).r;float cau=pow(1.-abs(c1-c2)*2.2,11.)*clamp(vWN.y*1.2,0.,1.);",Yr=class{constructor(t,e,i){Object.assign(this,{T:t,m:e,W:new je,up:[],r:Ve(i),tx:so(),sunDir:new D(...e.dir).normalize(),inst:{},haz:[]}),this.mats={matte:ln.matte,glow:ln.glow,paint:ln.paint,metal:ln.metal,flat:ln.flat,two:ln.two}}add(...t){this.W.add(...t)}mesh(t,e=!0){let i=new je,s=t.geos();for(let r in s){let a=new Qt(s[r],this.mats[r]);a.castShadow=e&&r!=="glow",a.receiveShadow=r!=="glow",i.add(a)}return i}put(t,e,i,s,r=1,a=0,o=null,l=1){(this.inst[t]=this.inst[t]||[]).push([e,i,s,r,a,o,l])}flush(t,e,i={}){let s=e instanceof Ct?Object.entries(e.geos()):e,r={},a=i.cell||95;for(let p of this.inst[t]||[]){let c=Math.floor(p[0]/a)+"_"+Math.floor(p[2]/a);(r[c]=r[c]||[]).push(p)}let o=new se,l=new Ae,f=new D(0,1,0),u=new zt;for(let p of Object.values(r))for(let[c,h]of s){let d=new _n(h,this.mats[c],p.length),x=!i.tint||i.tint.includes(c);p.forEach((m,g)=>{o.compose(new D(m[0],m[1],m[2]),l.setFromAxisAngle(f,m[4]),new D(m[3],m[3]*m[6],m[3])),d.setMatrixAt(g,o),d.setColorAt(g,u.set(x&&m[5]||"#fff"))}),d.castShadow=i.cast!==!1&&c!=="glow",d.receiveShadow=i.recv!==!1&&c!=="glow",d.computeBoundingSphere(),this.W.add(d)}}place(t,e){let i=this.T.pos(t,e);return i.y=this.T.height(i.x,i.z),i}start(t,e=45,i=32){return this.T.wrap(t+e)<e+i}bridge(t){return this.T.bridge[Math.floor(this.T.wrap(t)/this.T.ds)%this.T.n]}inLog(t,e=.006){let i=this.T.wrap(t)/this.T.L;return i>this.T.def.log[0]-e&&i<this.T.def.log[1]+e}scatter(t,e,i,s,r,a={}){let{T:o,r:l}=this,f=[],u=0,p=0;for(;u<t&&p++<t*14;){let c=l()*o.L,h=l()<.5?-1:1,d=this.place(c,h*(o.hw+e+Math.pow(l(),s)*i)),x=Math.abs(o.dst(d.x,d.z));if(!(x<o.hw+e-.4||this.start(c)&&x<o.hw+(a.start||15)||a.low!=null&&d.y<a.low||this.blocked(d.x,d.z,a.size||1))){if(a.gap){if(f.some(m=>(m[0]-d.x)**2+(m[1]-d.z)**2<a.gap*a.gap))continue;f.push([d.x,d.z])}r(d.x,d.y,d.z,x,c,h),u++}}return u}block(t,e,i){(this.bl=this.bl||[]).push([t,e,i])}blocked(t,e,i){return(this.bl||[]).some(s=>(s[0]-t)**2+(s[1]-e)**2<(s[2]+i)**2)}spot(t,e,i){let s=this.place(t*this.T.L,e),r=Math.abs(this.T.dst(s.x,s.z));r<this.T.hw+i&&console.warn("decor te dicht bij de baan",t,e,r|0),this.block(s.x,s.z,i),s.a=Math.atan2(-s.tz*-Math.sign(e)*-1,s.tx*-Math.sign(e));let a=this.T.pos(t*this.T.L,0);return s.a=Math.atan2(a.x-s.x,a.z-s.z),s}terrain(t,e){let{T:i}=this,s=i.G+1,r=new Float32Array(s*s*3),a=new Float32Array(s*s*3),o=[],l=new zt,f=(c,h)=>i.h[Me(h,0,s-1)*s+Me(c,0,s-1)];for(let c=0;c<s;c++)for(let h=0;h<s;h++){let d=c*s+h,x=i.ox+h*i.cell,m=i.oz+c*i.cell,g=i.h[d];r[d*3]=x,r[d*3+1]=g,r[d*3+2]=m,t(l,x,m,g,Math.abs(i.dist[d]),Math.hypot(f(h+1,c)-f(h-1,c),f(h,c+1)-f(h,c-1))/(2*i.cell)),a[d*3]=l.r,a[d*3+1]=l.g,a[d*3+2]=l.b,h<s-1&&c<s-1&&o.push(d,d+s,d+1,d+1,d+s,d+s+1)}let u=new me;u.setAttribute("position",new $e(r,3)),u.setAttribute("color",new $e(a,3)),u.setIndex(o),u.computeVertexNormals();let p=new Qt(u,e);p.receiveShadow=!0,this.add(p)}ribbon(t,e,i,s={}){let{T:r}=this,a=[];for(let[d,x,m]of t)a.push(d===null?[0,x,m]:[-r.hw+d,x,m]);if(!s.open)for(let d=t.length-2;d>=0;d--)a.push([-a[d][0],a[d][1],1-a[d][2]]);let o=[],l=[],f=[],u=r.n,p=a.length;for(let d=0;d<=u;d++){let x=r.pos(d*r.ds,0),m=r.py[d%u];for(let[g,_,b]of a)o.push(x.x-x.tz*g,m+_,x.z+x.tx*g),l.push(b,d/u*i);if(d<u&&(s.all||!r.bridge[d]))for(let g=0;g<p-1;g++){let _=d*p+g;f.push(_,_+1,_+p,_+1,_+p+1,_+p)}}let c=new me;c.setAttribute("position",new Vt(o,3)),c.setAttribute("uv",new Vt(l,2)),c.setIndex(f),c.computeVertexNormals();let h=new Qt(c,e);return h.receiveShadow=!0,this.add(h),h}road(t,e={}){this.ribbon([[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],t,Math.round(this.T.L/(e.every||15)),e)}normal(t,e){let i=this.tx.normal.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}deck(t){let{T:e}=this,i=new Ct,s=new Ct,r=[],a=Ve(9);for(let l=0;l<e.n;l++)if(e.bridge[l]){r.push(l);for(let f=0;f<2;f++){let u=(l+f*.5)*e.ds,p=e.pos(u,0),c=e.at(e.py,u),h=Math.atan2(p.tx,p.tz);if(s.add($t(e.hw*2+1.3,.26,t.gap||.94,t.round||.05,t.round?2:1),t.deck[(l*2+f)%t.deck.length],t.mat||"matte",[p.x,c-.09+a()*.02,p.z],[0,h,0],1,(d,x,m,g)=>.75+g*.25),t.edge)for(let d of[-1,1]){let x=e.pos(u,d*(e.hw+.3));s.add($t(.3,.14,.8,.05,1),t.edge[(l*2+f)%t.edge.length],t.edgeMat||"paint",[x.x,c+.08,x.z],[0,h,0])}}}let o=[];for(let l of r){if(l%3)continue;let f=l*e.ds,u=e.py[l],p=e.pos(f,0),c=Math.atan2(p.tx,p.tz);i.add(dt(.22,.26,e.hw*2+1.4,8),t.beam,t.mat||"matte",[p.x,u-.4,p.z],[0,c,Math.PI/2]);for(let h of[-1,1]){let d=e.pos(f,h*(e.hw+.45)),x=1.5;if(i.add(dt(.15,.18,x,8),t.post,t.mat||"matte",[d.x,u+x/2-.3,d.z]),i.add(k(10),t.tip[(l/3|0)%t.tip.length],t.tipMat||"paint",[d.x,u+1.32,d.z],[0,0,0],.27),o.push([h,l,d.x,u,d.z]),l%12===0){let m=Math.max(1,u-e.height(d.x,d.z)+1);i.add(dt(.34,.5,m,10),t.post,t.mat||"matte",[d.x,u-.4-m/2,d.z])}}}for(let l of[-1,1]){let f=o.filter(u=>u[0]===l);for(let u=0;u<f.length-1;u++){if(f[u+1][1]-f[u][1]>4)continue;let p=f[u],c=f[u+1];for(let h of[1.05,.55])i.add(Zt([0,.25,.5,.75,1].map(d=>[Jt(p[2],c[2],d),Jt(p[3],c[3],d)+h-Math.sin(d*Math.PI)*(t.sag??.2),Jt(p[4],c[4],d)]),.07,6,5),t.rail,t.railMat||"matte")}}this.add(this.mesh(i),this.mesh(s))}gate(t){let{T:e,r:i}=this,s=new Ct,r=e.py[0],a=e.pos(0,0),o=Math.atan2(a.tx,a.tz);for(let d of[-1,1]){let x=e.pos(0,d*(e.hw+2.1));t.post(s,x.x,r,x.z,d)}for(let d of[7.1,9.7])s.add(dt(.22,.22,e.hw*2+5,10),t.bar,t.barMat||"paint",[a.x,r+d,a.z],[0,o,Math.PI/2]);let l=[];for(let d of[-1,1])for(let x=0;x<2;x++){let m=-24+x*44,g=Math.atan2(e.at(e.tx,m),e.at(e.tz,m));for(let _=0;_<3;_++){let b=e.pos(m,d*(e.hw+8+_*1.9)),y=e.at(e.py,m)-.4;s.add($t(1.9,1+_*.9,17,.12,2),t.seat[_%t.seat.length],t.seatMat||"matte",[b.x,y+(1+_*.9)/2,b.z],[0,g,0]),t.trim&&s.add($t(.2,.16,17.1,.05,1),t.trim,t.trimMat||"glow",[b.x-Math.cos(g)*d*0,y+1+_*.9,b.z],[0,g,0]);for(let w=0;w<9;w++){if(i()<.14)continue;let M=e.pos(m-7.4+w*1.85,d*(e.hw+8+_*1.9));l.push([M.x,y+1+_*.9,M.z,i()])}}for(let _ of[-8.3,8.3]){let b=e.pos(m+_,d*(e.hw+12.9));s.add(dt(.2,.2,8,8),t.bar,"paint",[b.x,r+3.8,b.z]);let y=e.pos(m+_,d*(e.hw+7));s.add(dt(.2,.2,6.4,8),t.bar,"paint",[y.x,r+3,y.z])}for(let _=0;_<9;_++){let b=e.pos(m-8+_*2,d*(e.hw+10));s.add($t(7.4,t.roofH||.2,2.02,t.roofH?.3:.06,t.roofH?3:1),t.roof[_%t.roof.length],t.roofMat||"matte",[b.x,r+7,b.z],[0,g,d*-.24])}}this.add(this.mesh(s));let f=Dn(1024,180,(d,x,m)=>{d.scale(.5,.5),x*=2,m*=2;let g=d.createLinearGradient(0,0,0,m);g.addColorStop(0,t.ban[0]),g.addColorStop(1,t.ban[1]),d.fillStyle=g,d.fillRect(0,0,x,m),t.deco&&t.deco(d,x,m),d.font="700 232px Fredoka,sans-serif",d.textAlign="center",d.textBaseline="middle",d.lineJoin="round",d.lineWidth=34,d.strokeStyle=t.ban[2],d.strokeText("TOETERTOER",x/2,m/2+8),d.fillStyle=t.ban[3],d.fillText("TOETERTOER",x/2,m/2+8)});f.wrapS=f.wrapT=Vn;for(let d of[0,1]){let x=new Qt(new ke(e.hw*2+3,2.6,20,1),new Ee({map:f,roughness:.8,emissive:"#ffffff",emissiveMap:f,emissiveIntensity:t.lit||0})),m=x.geometry.attributes.position;for(let _=0;_<m.count;_++)m.setZ(_,Math.cos(m.getX(_)*1.3)*.1);let g=e.pos(d?.32:-.32,0);x.position.set(g.x,r+8.4,g.z),x.rotation.y=o+(d?0:Math.PI),x.castShadow=!d,this.add(x)}{let d=Dn(512,64,(m,g,_)=>{for(let b=0;b<16;b++)for(let y=0;y<2;y++)m.fillStyle=(b+y)%2?t.line[0]:t.line[1],m.fillRect(b*32,y*32,32,32)}),x=new Qt(new ke(e.hw*2,1.9).rotateX(-Math.PI/2),new Ee({map:d,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));x.position.set(a.x,r+.085,a.z),x.rotation.y=o,x.receiveShadow=!0,this.add(x)}let u=new Ct;u.add(new ni(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),u.add(k(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]),t.fan(u);let p=new Ee({vertexColors:!0,roughness:.7});p.onBeforeCompile=d=>{d.uniforms.uT=Ie,d.vertexShader=`uniform float uT;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)},p.customProgramCacheKey=()=>"fans";let c=new _n(u.geos().matte,p,l.length),h=new se;l.forEach((d,x)=>{h.makeRotationY(Math.atan2(a.x-d[0],0)).setPosition(d[0],d[1],d[2]),c.setMatrixAt(x,h),c.setColorAt(x,Qe(t.fans[d[3]*99%t.fans.length|0]))}),c.castShadow=!0,c.computeBoundingSphere(),this.add(c)}flags(t,e,i,s="paint"){let{T:r}=this,a=[],o=[],l=new Ct,f=t.map(Qe);for(let p of i){let h=r.pos(p,-(r.hw+2.4)),d=r.pos(p,r.hw+2.4),x=r.at(r.py,p)+7.6,m=[];for(let g=0;g<=14;g++){let _=g/14;m.push([Jt(h.x,d.x,_),x-Math.sin(_*Math.PI)*1.5,Jt(h.z,d.z,_)])}l.add(Zt(m,.035,20,4),"#f2e2bd","matte");for(let g=0;g<14;g++){let _=m[g],b=m[g+1],y=f[g%f.length];a.push(..._,...b,(_[0]+b[0])/2,(_[1]+b[1])/2-.95,(_[2]+b[2])/2);for(let w=0;w<3;w++)o.push(y.r,y.g,y.b)}for(let g of[h,d])l.add(dt(.14,.18,7.6+1.5,8),e,s,[g.x,x-7.6/2-.5,g.z])}let u=new me;u.setAttribute("position",new Vt(a,3)),u.setAttribute("color",new Vt(o,3)),u.computeVertexNormals(),this.add(new Qt(u,ln.two),this.mesh(l))}signs(t,e,i,s=0){let{T:r}=this,a=new Ct,o=Dn(256,256,(p,c)=>{p.fillStyle=t,p.fillRect(0,0,c,c),p.fillStyle=e;for(let h=0;h<2;h++){p.beginPath();let d=30+h*100;p.moveTo(d,24),p.lineTo(d+50,24),p.lineTo(d+110,128),p.lineTo(d+50,232),p.lineTo(d,232),p.lineTo(d+60,128),p.fill()}}),l=new Ee({map:o,roughness:.6,emissive:"#fff",emissiveMap:o,emissiveIntensity:s}),f=new Yn(2.1,2.1,.16),u=-99;for(let p=0;p<r.n;p++){let c=p*r.ds;if(Math.abs(r.ks[p])<.021||r.bridge[p]||c-u<9||this.inLog(c))continue;u=c;let h=-Math.sign(r.ks[p]),d=this.place(c,h*(r.hw+6.1)),x=r.pos(c-16,0),m=new Qt(f,l);m.position.set(d.x,d.y+1.75,d.z),m.lookAt(x.x,d.y+1.75,x.z),h>0&&(m.scale.x=-1),m.castShadow=!0,this.add(m),a.add(dt(.13,.15,2.6,8),i,"paint",[d.x,d.y+.6,d.z])}this.add(this.mesh(a))}motes(t){let{r:e,up:i}=this,s=t.n,r=new me,a=new Float32Array(s*3);for(let f=0;f<s*3;f++)a[f]=e();r.setAttribute("position",new $e(a,3));let o=new Ne({transparent:!0,depthWrite:!1,blending:gn,uniforms:{uT:Ie,cam:{value:new D},px:{value:1},c:{value:Qe(t.col).multiplyScalar(t.k||1)},sz:{value:t.size},rs:{value:t.rise||0},ring:{value:t.ring?1:0}},vertexShader:"uniform float uT,px,sz,rs;uniform vec3 cam;varying float al;varying float id;void main(){vec3 b=vec3(70.,26.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*1.6,uT*rs*(.6+position.x*.8),cos(uT*.4+position.z*45.)*1.6);p=mod(p-cam+vec3(0.,6.,0.),b)-vec3(b.x*.5,0.,b.z*.5)+cam-vec3(0.,6.,0.);vec4 q=viewMatrix*vec4(p,1.);al=smoothstep(35.,20.,-q.z)*smoothstep(.5,2.5,-q.z);id=fract(position.x*91.);gl_Position=projectionMatrix*q;gl_PointSize=min(px*sz*(.5+id)/-q.z,60.);}",fragmentShader:"varying float al,id;uniform vec3 c;uniform float ring;void main(){vec2 q=gl_PointCoord-.5;float l=length(q);float d=smoothstep(.5,0.,l);d*=d;if(ring>.5)d=smoothstep(.5,.44,l)*(.1+.9*smoothstep(.3,.47,l))+smoothstep(.12,.04,length(q+vec2(.16,.16)))*.9;gl_FragColor=vec4(c*d*al,1.);}"}),l=new is(r,o);l.frustumCulled=!1,l.renderOrder=6,this.add(l),i.push((f,u,p)=>{o.uniforms.cam.value.copy(u.position),o.uniforms.px.value=p/(2*Math.tan(u.fov*Math.PI/360))})}rays(t,e){let{T:i,r:s,sunDir:r}=this,a=new ke(1,1),o=new Ne({transparent:!0,depthWrite:!1,side:Te,blending:gn,uniforms:{uT:Ie,c:{value:Qe(this.m.sun).multiplyScalar(t)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),l=[];for(let h=0;h<e;h++)l.push(this.place(h/e*i.L+s()*8,(s()<.5?-1:1)*(s()*i.hw*2.6+1)));let f=new _n(a,o,l.length),u=new se,p=r.clone(),c=new D(1,0,0).cross(p).normalize();l.forEach((h,d)=>{let x=2.5+s()*4.5,m=c.clone().applyAxisAngle(p,s()*Math.PI),g=m.clone().cross(p);u.makeBasis(m.multiplyScalar(x),p.clone().multiplyScalar(34),g).setPosition(h.x+p.x*13,h.y+p.y*13,h.z+p.z*13),f.setMatrixAt(d,u)}),f.frustumCulled=!1,f.renderOrder=5,this.add(f)}hazard(t,e,i={}){let s=this.mesh(e);this.add(s),this.haz.push({s:t*this.T.L,g:s,amp:this.T.hw-1.5,w:i.w||.8,ph:t*40,hop:i.hop||0,spin:i.spin||0,say:i.say||"Oei!",face:i.face})}done(){let{m:t,W:e,up:i,sunDir:s}=this,r=new as(t.sun,t.sunI);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),r.shadow.bias=-6e-4,r.shadow.normalBias=.07,r.shadow.radius=1.6,e.add(r,r.target,new $s(t.hemiS,t.hemiG,t.hemiI));let a=new D;return i.push((o,l,f,u)=>{u&&(a.set(Math.round(u.x/2)*2,u.y,Math.round(u.z/2)*2),r.target.position.copy(a),r.position.copy(a).addScaledVector(s,130))}),{group:e,update:(o,l,f,u)=>{for(let p of i)p(o,l,f,u)},sun:r,mats:this.mats,haz:this.haz}}};var hs=(n=20,t=1.571)=>new In(1,n,Math.round(n*.5),0,yt,0,t),Ps=(n,t,e)=>new Ae().setFromEuler(new mn(n,t,e));function Nc(n,t,e,i,s,r,a="paint",o=1){let l=new ki(t.map(f=>new D(...f)));for(let f=0;f<i;f++){let u=[0,.5,1].map(p=>l.getPoint((f+p)/i).toArray());n.add(Zt(u,e,2,9),f%2?s:r,a)}for(let f of[0,1])n.add(k(9),f&&(i-1)%2?s:r,a,l.getPoint(f).toArray(),[0,0,0],e)}function Yp(n,t){let e=new Yr(n,t,101),{r:i,up:s,mats:r}=e,a=r.cry=new Ee({vertexColors:!0,roughness:.12,flatShading:!0,envMapIntensity:1.6});a.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*1.15;`)},a.customProgramCacheKey=()=>"cry",r.moon=ui({vertexColors:!0,roughness:.95,flatShading:!0},"float n1=texture2D(uN,vW.xz*.09+vW.y*.07).r;diffuseColor.rgb*=.6+n1*.8;","","moonrock"),r.glass=new Zn({color:"#bfe9ff",roughness:.03,transparent:!0,opacity:.24,envMapIntensity:3,clearcoat:1,depthWrite:!1,emissive:"#3fc8ff",emissiveIntensity:.16});{let p=Qe("#7d74ad"),c=Qe("#a79bd0"),h=Qe("#4f4680"),d=Qe("#d7cdf0"),x=Qe("#2a2258");e.terrain((m,g,_,b,y,w)=>{m.copy(p).lerp(c,Je(g*.03,_*.03,3)*1.3-.1),m.lerp(h,ge(.35,.9,w)*.8),m.lerp(d,ge(.55,.75,Je(g*.07+3,_*.07,3))*.5),m.lerp(h,ge(60,120,y)*.4),m.lerp(x,ge(-3,-14,b))},ui({vertexColors:!0,roughness:.96,envMapIntensity:.5},`float na=texture2D(uN,vW.xz*.03).r,nb=texture2D(uN,vW.xz*.14).r,nc=texture2D(uN,vW.xz*.7).r;diffuseColor.rgb*=(.55+nb*.75)*(.62+nc*.72);
   vec2 g=vW.xz*.16;vec2 ci=floor(g),cf=fract(g);float hh=fract(sin(dot(ci,vec2(12.9,78.2)))*4375.5);vec2 cc=vec2(.5)+(vec2(fract(hh*7.3),fract(hh*13.7))-.5)*.4;float cr=.10+.18*fract(hh*3.1),cd=length(cf-cc)/cr;float on=step(.45,hh)*smoothstep(.5,.9,vWN.y);diffuseColor.rgb*=mix(1.,cd<1.?.62+.25*dot(normalize(cf-cc+.001),vec2(-.7,-.7)):1.+.35*smoothstep(1.35,1.,cd),on);`,"float dp=smoothstep(-9.,-27.,vW.y);float vn=texture2D(uN,vW.xz*.045+uT*.004).r;totalEmissiveRadiance+=vec3(.02,.85,.95)*dp*pow(smoothstep(.35,.65,vn),2.)*1.6+vec3(.5,.05,.9)*dp*.35;","maan"))}{let p=c=>Dn(512,1024,(h,d,x)=>{let m=Ve(4);if(h.fillStyle=c?"#000":"#39405f",h.fillRect(0,0,d,x),!c){for(let g=0;g<8;g++)for(let _=0;_<4;_++){let b=d*.07+_*d*.215,y=g*x/8;h.fillStyle=["#3f4769","#454e72","#3a4262","#414a6c"][m()*4|0],h.fillRect(b+2,y+2,d*.215-4,x/8-4),h.fillStyle="rgba(190,210,255,.13)",h.fillRect(b+2,y+2,d*.215-4,3),h.fillStyle="rgba(0,0,10,.35)",h.fillRect(b+2,y+x/8-5,d*.215-4,3);for(let[w,M]of[[9,9],[d*.215-12,9],[9,x/8-13],[d*.215-12,x/8-13]])h.fillStyle="#232842",h.beginPath(),h.arc(b+w,y+M,3.4,0,yt),h.fill(),h.fillStyle="#8f9cc8",h.beginPath(),h.arc(b+w-1,y+M-1,1.6,0,yt),h.fill()}for(let g=0;g<260;g++){h.strokeStyle=`rgba(${m()>.5?"200,215,255":"10,12,30"},.10)`;let _=m()*d,b=m()*x;h.beginPath(),h.moveTo(_,b),h.lineTo(_+(m()-.5)*16,b+20+m()*70),h.stroke()}}for(let g of[0,1]){let _=g?d*.934:0,b=d*.066;c||(h.fillStyle="#e9edfb",h.fillRect(_,0,b,x));for(let y=0;y<16;y++){let w=y*x/16;h.fillStyle=c?y%2?"#ff3fa8":"#21d8ff":y%2?"#ff5db6":"#45dcff",h.beginPath(),h.roundRect(_+6,w+5,b-12,x/16-10,7),h.fill()}h.fillStyle=c?"#2bd9ff":"#7be9ff",h.fillRect(g?d*.915:d*.078,0,d*.007,x)}for(let g=0;g<4;g++){let _=g*x/4+30;h.fillStyle=c?"#31406a":"#9fb0e6",h.beginPath(),h.moveTo(d*.5-26,_+50),h.lineTo(d*.5,_+20),h.lineTo(d*.5+26,_+50),h.lineTo(d*.5+26,_+66),h.lineTo(d*.5,_+36),h.lineTo(d*.5-26,_+66),h.fill()}});e.road(new Ee({map:p(0),emissiveMap:p(1),emissive:"#ffffff",emissiveIntensity:1.15,normalMap:e.normal(4,140),normalScale:new pt(.16,.16),roughness:.66,metalness:.1,side:Te}))}e.deck({deck:["#4a5378","#3e4668"],gap:.9,round:.08,mat:"matte",edge:["#21d8ff","#ff3fa8"],edgeMat:"glow",beam:"#9aa6d0",post:"#c8d0ee",tip:["#21d8ff","#ff5db6"],tipMat:"glow",rail:"#d6def8",railMat:"metal",sag:0}),e.gate({post:(p,c,h,d,x)=>{p.add(dt(.55,.75,1.2,14),"#e9edfb","paint",[c,h+.2,d]),p.add(dt(.34,.34,11,14),"#dfe5fa","paint",[c,h+5.5,d]);for(let m=0;m<5;m++)p.add(Wt(.42,.1,18),m%2?"#ff3fa8":"#21d8ff","glow",[c,h+1.6+m*2.1,d],[Math.PI/2,0,0]);p.add(Jn([[0,0],[.8,.1],[1.1,.9],[.8,1.9],[0,3]],18),"#ff5a4a","paint",[c,h+10.8,d]),p.add(k(12),"#ffe15a","glow",[c,h+13.9,d],[0,0,0],.28),p.add(Wt(1.5,.07,26),"#ffe15a","metal",[c,h+11.9,d],[1.3,.3,0])},bar:"#c9d2f2",barMat:"metal",seat:["#5a63a0","#6d77b8"],seatMat:"paint",trim:"#21d8ff",roof:["#e9edfb","#7a5ad0"],roofMat:"paint",ban:["#3a2a8a","#1a1650","#0a0830","#7df0ff"],lit:.5,deco:(p,c,h)=>{let d=Ve(8);for(let x=0;x<120;x++)p.fillStyle=tn(d,["#fff","#ffe15a","#ff8fd0"]),p.beginPath(),p.arc(d()*c,d()*h,1+d()*4,0,yt),p.fill()},line:["#10142c","#f2f6ff"],fans:["#8df05a","#4fd8e8","#ff8fd0","#ffcb3d","#b98cff","#ff9a4d"],fan:p=>{p.add(k(8),"#ffffff","matte",[0,1.2,.3],[0,0,0],.24),p.add(k(7),"#1c1420","matte",[0,1.22,.47],[0,0,0],.13);for(let c of[-1,1])p.add(dt(.03,.03,.5,5),"#ffffff","matte",[c*.16,1.62,0],[0,0,c*-.3]),p.add(k(6),"#ffffff","matte",[c*.24,1.9,0],[0,0,0],.1),p.add(new ni(.09,.4,2,5),"#ffffff","matte",[c*.5,1,0],[0,0,c*-.7]);p.add($t(.3,.06,.06,.02,1),"#1c1420","matte",[0,.9,.42])}}),e.flags(["#21d8ff","#ff5db6","#ffe15a","#8df05a","#b98cff"],"#c9d2f2",[-50,-36,14,34,48],"metal"),e.signs("#16183a","#35e0ff","#9aa6d0",.9);{let p=new Ct,[c,h]=n.def.log.map(v=>v*n.L),d=Math.round((h-c)/5),x=n.hw+3.3;for(let v=0;v<=d;v++){let S=Jt(c,h,v/d),A=n.pos(S,0),E=n.at(n.py,S),P=Math.atan2(A.tx,A.tz);p.add(Wt(x,.34,40),"#dfe5fa","paint",[A.x,E+.6,A.z],[0,P,0]),p.add(Wt(x-.36,.09,40),v%2?"#ff3fa8":"#21d8ff","glow",[A.x,E+.6,A.z],[0,P,0]),p.add(Wt(x+.2,.12,30),"#7a5ad0","metal",[A.x,E+.6,A.z],[0,P,0])}for(let v=0;v<7;v++){let S=Jt(.02,Math.PI-.02,v/6),A=[];for(let E=0;E<=d*2;E++){let P=Jt(c,h,E/d/2),B=n.pos(P,Math.cos(S)*(x+.1));A.push([B.x,n.at(n.py,P)+.6+Math.sin(S)*(x+.1),B.z])}p.add(Zt(A,v%2?.1:.2,d*4,7),v%2?"#9aa6d0":"#e9edfb","metal")}e.add(e.mesh(p));let m=[],g=[],_=Math.round((h-c)/3),b=16;for(let v=0;v<=_;v++){let S=Jt(c,h,v/_),A=n.at(n.py,S);for(let E=0;E<=b;E++){let P=Jt(.35,Math.PI-.35,E/b),B=n.pos(S,Math.cos(P)*x);if(m.push(B.x,A+.6+Math.sin(P)*x,B.z),v<_&&E<b){let N=v*(b+1)+E;g.push(N,N+b+1,N+1,N+1,N+b+1,N+b+2)}}}let y=new me;y.setAttribute("position",new Vt(m,3)),y.setIndex(g),y.computeVertexNormals();let w=r.glass.clone();w.side=Te,w.opacity=.13;let M=new Qt(y,w);M.renderOrder=4,e.add(M)}let o=(p,c,h,d)=>{let x=new Qt(hs(32),r.glass);x.position.set(p,c,h),x.scale.setScalar(d),x.renderOrder=4,e.add(x)},l=(p,c,h,d)=>{let x=e.spot(p,c,10*h),m=new Ct,g=(b,y,w)=>{let M=Math.cos(x.a),v=Math.sin(x.a);return[x.x+(b*M+w*v)*h,x.y-.4+y*h,x.z+(-b*v+w*M)*h]},_=b=>[b*h,b*h,b*h];if(m.add(dt(6.2,6.6,1.6,32),"#dfe5fa","paint",g(0,.6,0),[0,0,0],_(1)),m.add(Wt(6.3,.18,40),"#21d8ff","glow",g(0,1.45,0),[Math.PI/2,0,0],_(1)),d===0){o(...g(0,1.3,0),5.9*h),m.add(dt(5.6,5.6,.3,28),"#3fae5a","matte",g(0,1.4,0),[0,0,0],_(1));for(let b=0;b<9;b++){let y=b*2.4,w=1+b*.45;m.add(dt(.14,.2,1.6,7),"#8a6a4a","matte",g(Math.cos(y)*w,2.2,Math.sin(y)*w),[0,0,0],_(1)),m.add(cs(b,1),tn(i,["#5fd13e","#8de05a","#ff9ad0"]),"flat",g(Math.cos(y)*w,3.5,Math.sin(y)*w),[0,b,0],_(.95))}}else{m.add(hs(28),"#f4f6ff","paint",g(0,1.3,0),[0,0,0],_(5.4));for(let b=0;b<7;b++){let y=b/7*yt;m.add(k(14),"#ffcf5a","glow",g(Math.cos(y)*4.72,3.6,Math.sin(y)*4.72),[0,0,0],[.75*h,.75*h,.75*h])}m.add(Wt(4.1,.28,34),"#ff5a4a","paint",g(0,4.8,0),[Math.PI/2,0,0],_(1)),m.add(dt(.09,.09,4,6),"#c9d2f2","metal",g(0,8.2,0),[0,0,0],_(1)),m.add(k(10),"#ff3fa8","glow",g(0,10.3,0),[0,0,0],_(.3))}for(let b of[-1,1]){m.add(dt(1.7,1.7,5.5,20),"#e9edfb","paint",g(b*8.2,1.2,0),[0,x.a,Math.PI/2],_(1));for(let y of[-1,1])m.add(Wt(1.75,.18,22),"#7a5ad0","metal",g(b*(8.2+y*1.5),1.2,0),[0,x.a+Math.PI/2,0],_(1));m.add(hs(20),"#f4f6ff","paint",g(b*11.6,.6,0),[0,0,0],_(2.9)),m.add(k(12),"#ffcf5a","glow",g(b*11.6,2,2.35),[0,0,0],_(.62))}m.add(dt(.25,.5,4,10),"#9aa6d0","metal",g(-6,1.8,-7),[0,0,0],_(1)),m.add(Jn([[0,0],[1.3,.25],[2.3,1],[2.4,1.05],[1.3,.4],[0,.15]],26),"#f4f6ff","paint",g(-6,4,-7),[.9,x.a,0],_(1)),m.add(dt(.05,.05,2,5),"#ff5a4a","paint",g(-6,4.8,-6),[.9,x.a,0],_(1));for(let b=0;b<3;b++)m.add(dt(.12,.12,2.4,6),"#9aa6d0","metal",g(6+b*3.4,.9,-7),[0,0,0],_(1)),m.add($t(3,.12,2.1,.04,1),"#2338a8","paint",g(6+b*3.4,2.3,-7),[.7,x.a,0],_(1)),m.add($t(3.15,.08,2.25,.04,1),"#dfe5fa","metal",g(6+b*3.4,2.25,-7),[.7,x.a,0],_(1));e.add(e.mesh(m))};l(.035,38,1,0),l(.165,-34,1.1,1),l(.52,-36,1,1),l(.575,36,1.15,0),l(.7,38,1,1),l(.93,36,.9,0);{let p=e.spot(.36,40,15),c=new Ct,h=p.y-.5;c.add(dt(8,9,1.6,8),"#9aa6d0","paint",[p.x,h+.6,p.z]),c.add(dt(5,5,.2,28),"#2a3052","matte",[p.x,h+1.5,p.z]),c.add(Wt(5.2,.16,36),"#ffe15a","glow",[p.x,h+1.5,p.z],[Math.PI/2,0,0]);for(let g=0;g<9;g++)for(let[_,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])c.add($t(.28,2.8,.28,.03,1),"#ff5a4a","paint",[p.x-7.4+_,h+2.6+g*2.7,p.z+b]),_===b&&c.add(dt(.09,.09,3.4,5),"#ffd0c8","metal",[p.x-7.4,h+2.6+g*2.7,p.z+b],[0,0,.63*(g%2?1:-1)]);for(let g of[9,19])c.add($t(3.6,.3,1,.05,1),"#ffe15a","paint",[p.x-4.9,h+g,p.z]);e.add(e.mesh(c));let d=new Ct;d.add(Jn([[1.1,0],[1.9,2],[2.4,6],[2.5,11],[2.1,16],[1.2,20],[0,23.5]],30),"#f6f8ff","paint",[0,2.6,0]),d.add(Jn([[2.14,0],[1.24,4.05],[0,7.6]],30),"#ff5a4a","paint",[0,18.6,0]);for(let g of[7,13.4])d.add(Wt(g>9?2.5:2.42,.16,34),"#21d8ff","glow",[0,g,0],[Math.PI/2,0,0]);for(let g=0;g<4;g++){let _=g/4*yt+.4,b=Math.cos(_),y=Math.sin(_);d.add($t(2.4,4.4,.35,.14,2),"#ff5a4a","paint",[b*3,3.6,y*3],Ps(0,-_,0).multiply(Ps(0,0,.42))),d.add(k(16),"#ffcf5a","glow",[b*2.25,15.2,y*2.25],[0,0,0],.55),d.add(Wt(.62,.13,18),"#c9d2f2","metal",[b*2.28,15.2,y*2.28],[0,-_+Math.PI/2,0])}d.add(dt(1.1,1.7,1.5,20,!0),"#5a6080","metal",[0,2.2,0]);let x=e.mesh(d);x.position.set(p.x,h+.2,p.z),e.add(x);let m=new Qt(new rs(1.5,9,16,5,!0).rotateX(Math.PI).translate(0,-4.5,0),new Ne({transparent:!0,depthWrite:!1,blending:gn,side:Te,uniforms:{uT:Ie},vertexShader:"varying float y;uniform float uT;void main(){y=-position.y/9.;vec3 p=position;p.xz*=1.+.2*sin(uT*40.+p.y*3.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){vec3 c=mix(vec3(1.5,2.,4.),vec3(4.,1.2,.2),smoothstep(0.,.4,y));gl_FragColor=vec4(c*(1.-y),1.);}"}));m.position.y=2,x.add(m),s.push(()=>{let g=(Ie.value+9)%34,_=Math.max(0,g-10);m.visible=g>8.2,x.position.y=h+.2+_*_*3.2,x.visible=_<13,x.position.x=p.x+(g>8.2&&g<11?Math.sin(g*70)*.08:0),_>=13&&g<33&&(m.visible=!1)})}for(let p=0;p<3;p++){let c=new Ct,h=Ve(p+40);for(let d=0;d<5+p;d++){let x=d*2.4+p,m=(d?1.1:2.6)+h()*1.5,g=d?.35+h()*.35:.06,_=.22+m*.12,b=fs(Math.cos(x)*g,1,Math.sin(x)*g),y=new D(0,m*.5,0).applyQuaternion(b);c.add(dt(_,_*.75,m,6),"#ffffff","cry",[Math.cos(x)*g*1.2+y.x,y.y-.2,Math.sin(x)*g*1.2+y.z],b);let w=new D(0,m+_*.6,0).applyQuaternion(b);c.add(Re(_,_*1.5,6),"#ffffff","cry",[Math.cos(x)*g*1.2+w.x,w.y-.2+_*.1,Math.sin(x)*g*1.2+w.z],b)}e["kr"+p]=c}let f=["#2fe0ff","#ff4fc0","#8f6bff","#5affb0","#ffb03a"];e.scatter(190,7.4,40,1.6,(p,c,h,d,x)=>e.put("kr"+(i()*3|0),p,c,h,.7+i()*1.1,i()*6,f[(x/n.L*9+i()*1.4|0)%5],.9+i()*.5),{gap:5,low:2});for(let p=0,c=0;p<900&&c<70;p++){let h=-112+(i()-.5)*92,d=224+(i()-.5)*92,x=n.height(h,d);x>-14||(c++,e.put("kr"+(i()*3|0),h,x-.3,d,2+i()*3.5,i()*6,tn(i,["#2fe0ff","#5affb0","#8f6bff"]),1+i()*.7))}for(let p=0;p<3;p++){e.flush("kr"+p,e["kr"+p],{cast:!1});let c=new Ct;c.add(cs(p+60,2),"#ffffff","moon"),e["ro"+p]=c}e.scatter(420,7,52,1.3,(p,c,h,d)=>e.put("ro"+(i()*3|0),p,c-.1,h,.35+i()*i()*(d>22?4.2:1.3),i()*6,tn(i,["#8d83bd","#a79ad2","#6f659f","#b9aede"]),.6+i()*.6),{gap:2.5});for(let p=0;p<70;p++){let c=i()*yt,h=90+i()*190;e.put("as"+p%3,n.cx+Math.cos(c)*h,34+i()*70,n.cz+Math.sin(c)*h,1.5+i()*i()*8,i()*6,tn(i,["#8d83bd","#c9a0a8","#6f659f"]),.8)}for(let p=0;p<3;p++)e.flush("ro"+p,e["ro"+p]),e.flush("as"+p,e["ro"+p],{cast:!1,cell:190});{let p=new Ct;p.add(dt(.11,.17,3,8),"#c9d2f2","metal",[0,1.4,0]),p.add(Wt(.5,.09,20),"#ffffff","glow",[0,3.4,0]),p.add(k(10),"#ffffff","glow",[0,3.4,0],[0,0,0],.2);for(let c=18,h=0;c<n.L-8;c+=22,h++){if(e.bridge(c)||e.inLog(c))continue;let d=h%2?1:-1,x=e.place(c,d*(n.hw+5.9));e.put("lamp",x.x,x.y,x.z,1,Math.atan2(x.tx,x.tz),f[h%5])}e.flush("lamp",p,{tint:["glow"]})}{let p=[];for(let h=0;h<4;h++){let d=new Ct;d.add(Jn([[0,-.5],[1.6,-.35],[3,.1],[1.7,.55],[0,.6]],32),tn(i,["#c9d2f2","#b98cff","#8df0c0"]),"paint"),d.add(hs(22),"#9ff3ff","paint",[0,.5,0],[0,0,0],[1.25,1.1,1.25]),d.add(Wt(2.55,.1,30),"#5a63a0","metal",[0,.12,0],[Math.PI/2,0,0]);for(let m=0;m<9;m++){let g=m/9*yt;d.add(k(8),f[m%5],"glow",[Math.cos(g)*2.45,-.12,Math.sin(g)*2.45],[0,0,0],.2)}let x=e.mesh(d,!1);e.add(x),p.push(x)}let c=[[40,26,-30,46],[-120,34,-60,50],[-130,30,170,48],[-20,38,210,52]];s.push(()=>{let h=Ie.value;p.forEach((d,x)=>{let[m,g,_,b]=c[x],y=h*.22+x*2;d.position.set(m+Math.cos(y)*b,g+Math.sin(h*.9+x)*3,_+Math.sin(y*1.3)*b),d.rotation.set(Math.sin(h+x)*.16,h*1.4,Math.cos(h*.8+x)*.16)})})}{let c=new ke(1,1),h=new Ne({transparent:!0,depthWrite:!1,side:Te,blending:gn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float a=pow(v.x,3.)*smoothstep(.5,0.,abs(v.y-.5));gl_FragColor=vec4(vec3(1.2,1.7,2.4)*a*2.,1.);}"}),d=[];for(let x=0;x<5;x++){let m=new Qt(c,h);m.scale.set(46,1.1,1),m.frustumCulled=!1,e.add(m),d.push(m)}s.push((x,m)=>{d.forEach((g,_)=>{let b=(Ie.value*.55+_*1.37)%5.5,y=Math.floor((Ie.value*.55+_*1.37)/5.5),w=y*2.4+_;g.visible=b<1,g.position.set(m.position.x+Math.cos(w)*220+b*120,130-b*60,m.position.z+Math.sin(w)*220),g.rotation.set(0,0,-.46)})})}let u=()=>{let p=new Ct;p.add(dt(1.15,1.25,.55,26),"#f4f6ff","paint",[0,.45,0]),p.add(Wt(1.2,.12,28),"#ff5a4a","paint",[0,.35,0],[Math.PI/2,0,0]),p.add(hs(18),"#2a3052","paint",[0,.7,0],[0,0,0],[.7,.5,.7]);for(let c of[-1,1]){p.add(k(10),"#35e0ff","glow",[c*.24,.98,.52],[0,0,0],.13),p.add(dt(.5,.5,.08,14),"#ffe15a","matte",[c*.9,.12,.8]);for(let h=0;h<6;h++)p.add($t(.9,.04,.07,.02,1),"#ffb03a","matte",[c*.9,.09,.8],[0,h*.52,0])}return p.add(dt(.03,.03,.7,5),"#c9d2f2","metal",[0,1.4,-.2]),p.add(k(8),"#ff3fa8","glow",[0,1.8,-.2],[0,0,0],.13),p};for(let[p,c]of[[.2,.75],[.505,-.9],[.685,.8]])e.hazard(p,u(),{w:c,spin:1,say:"Biep biep!"});return e.motes({n:160,col:"#9fc8ff",size:.1,k:.7}),e.done()}var dy="vec2 sq=vW.xz*SC;vec2 si=floor(sq),sf=fract(sq)-.5;float sh=fract(sin(dot(si,vec2(12.98,78.23)))*43758.5);float sa=sh*6.283;vec2 sd=vec2(cos(sa),sin(sa));sf+=(vec2(fract(sh*7.1),fract(sh*11.3))-.5)*.35;float sl=clamp(dot(sf,sd),-.2,.2);float sp=smoothstep(.085,.06,length(sf-sd*sl))*step(.42,fract(sh*5.7));vec3 sc2=.5+.5*cos(6.283*(fract(sh*9.3)+vec3(0.,.33,.67)));sc2=sc2*.75+.2;";function Zp(n,t){let e=new Yr(n,t,202),{r:i,up:s,mats:r}=e,a=["#ff5d8f","#ffcf3c","#57c9f0","#7fd858","#b98cff","#ff8f4d"];r.sugar=ui({vertexColors:!0,roughness:.55,envMapIntensity:1},"float g1=texture2D(uN,vW.xy*.9+vW.zz*.7).r,g2=fract(sin(dot(floor(vW*26.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb=mix(diffuseColor.rgb*(.86+g1*.28),vec3(1.),step(.86,g2)*.55);","","suiker"),r.cake=ui({vertexColors:!0,roughness:.92},"float g1=texture2D(uN,vec2(vW.x+vW.z,vW.y*1.3)*.22).r,g2=texture2D(uN,vW.xz*.9+vW.y).r;diffuseColor.rgb*=.55+g1*.45+g2*.45;","","cake");{let c=Qe("#ff9cc4"),h=Qe("#a6e8b4"),d=Qe("#ffeccb"),x=Qe("#d7b8ff"),m=Qe("#7a4528"),g=Qe("#ff8fb8");e.terrain((_,b,y,w,M,v)=>{let S=Je(b*.018+2,y*.018+6,3);_.copy(h).lerp(c,ge(.38,.56,S)),_.lerp(x,ge(.56,.72,Je(b*.022+20,y*.022,3))*.8),_.lerp(d,1-ge(n.hw+1,n.hw+4+Cs(b*.2,y*.2)*3,M)),_.lerp(m,ge(.75,1.2,v)*.85),w<1.2&&_.lerp(g,ge(1.2,.2,w))},ui({vertexColors:!0,roughness:.6,envMapIntensity:.9},`float na=texture2D(uN,vW.xz*.02).r,nb=texture2D(uN,vW.xz*.11).r;diffuseColor.rgb*=.80+nb*.36;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.1,1.02,.95),na);${dy.replace("SC","1.05")}float flt=smoothstep(.75,.92,vWN.y)*smoothstep(95.,45.,-vViewPosition.z*-1.);diffuseColor.rgb=mix(diffuseColor.rgb,sc2,sp*flt);`,"","snoepgrond"))}{let c=Dn(1024,1024,(h,d,x)=>{let m=Ve(6);h.fillStyle="#6f3f26",h.fillRect(0,0,d,x);let g=d*.075,_=d*.85,b=4,y=8;for(let M=0;M<y;M++)for(let v=0;v<b;v++){let S=g+v*_/b,A=M*x/y,E=_/b,P=x/y;h.fillStyle=["#74432a","#7a472c","#6f3f26","#7f4c30"][m()*4|0],h.fillRect(S,A,E,P),h.fillStyle="rgba(255,214,170,.20)",h.fillRect(S+6,A+6,E-12,7),h.fillRect(S+6,A+6,7,P-12),h.fillStyle="rgba(50,20,8,.38)",h.fillRect(S+6,A+P-13,E-12,7),h.fillRect(S+E-13,A+6,7,P-12),h.fillStyle="rgba(50,20,8,.5)",h.fillRect(S-2,A,4,P),h.fillRect(S,A-2,E,4)}for(let M=0;M<900;M++){let v=g+m()*_,S=m()*x;h.fillStyle=`rgba(255,240,220,${.1+m()*.25})`,h.beginPath(),h.arc(v,S,1+m()*2,0,yt),h.fill()}let w=d*.068;for(let M of[0,1]){let v=M?d-w:0;h.save(),h.beginPath(),h.rect(v,0,w,x),h.clip(),h.fillStyle="#fffaf2",h.fillRect(v,0,w,x),h.fillStyle="#f0395f";for(let A=-2;A<18;A++){let E=A*x/16;h.beginPath(),h.moveTo(v,E),h.lineTo(v+w,E-44*(M?-1:1)),h.lineTo(v+w,E-44*(M?-1:1)+32),h.lineTo(v,E+32),h.fill()}h.fillStyle="rgba(255,255,255,.45)",h.fillRect(v+w*.25,0,w*.14,x),h.fillStyle="rgba(120,20,40,.18)",h.fillRect(v+w*.8,0,w*.2,x),h.restore();let S=h.createLinearGradient(M?d-w:w,0,M?d-w*1.8:w*1.8,0);S.addColorStop(0,"rgba(50,20,8,.45)"),S.addColorStop(1,"rgba(50,20,8,0)"),h.fillStyle=S,h.fillRect(M?d-w*1.8:w,0,w*.8,x)}});e.road(new Ee({map:c,normalMap:e.normal(3,120),normalScale:new pt(.14,.14),roughness:.5,envMapIntensity:.55,side:Te}))}e.deck({deck:["#e9b06a","#dd9f57","#eeba78"],gap:.97,round:.12,edge:["#fff4e0","#ff8fb8"],beam:"#c98a48",post:"#fff4f0",tip:a,rail:"#f0395f",railMat:"paint",sag:.15});{let c=new Ee({color:"#ffb3cf",roughness:.16,envMapIntensity:1.1,normalMap:e.tx.normal,normalScale:new pt(.3,.3)});c.onBeforeCompile=d=>{d.uniforms.uT=Ie,d.uniforms.uN={value:e.tx.noise},d.vertexShader=`varying vec3 vW;
`+d.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),d.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uN;
`+d.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.03+uT*vec2(.01,.016)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.07+uT*vec2(-.016,.01)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.16,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>","vec2 wq=vW.xz*.035+(texture2D(uN,vW.xz*.012+uT*.006).rg-.5)*1.6;float sw=sin(wq.x*9.+sin(wq.y*7.+uT*.3)*1.6);diffuseColor.rgb=mix(vec3(1.,.38,.58),vec3(1.,.80,.88),smoothstep(-.2,.7,sw));")},c.customProgramCacheKey=()=>"melk";let h=new Qt(new ke(n.size*.98,n.size*.98).rotateX(-Math.PI/2),c);h.position.set(n.cx,0,n.cz),h.receiveShadow=!0,e.add(h)}e.gate({post:(c,h,d,x,m)=>{Nc(c,[[h,d-.6,x],[h,d+5.5,x],[h,d+11.6,x]],.5,15,"#f0395f","#fffaf2"),c.add(dt(1.5,1.05,1.5,18),"#57c9f0","paint",[h,d+12,x]);for(let g=0;g<3;g++)c.add(k(18),"#fff0f6","sugar",[h,d+13.1+g*.75,x],[0,0,0],[1.5-g*.42,.66,1.5-g*.42]);c.add(k(14),"#f0234a","paint",[h,d+15.2,x],[0,0,0],.5)},bar:"#fffaf2",seat:["#f6c489","#ffd9a8"],seatMat:"cake",trim:"#fff0f6",trimMat:"paint",roof:["#ff8fb8","#fffaf2","#8fd8f5","#fffaf2"],roofMat:"paint",roofH:.5,ban:["#ff8fc0","#f0498f","#7a1f4a","#fff6c8"],deco:(c,h,d)=>{let x=Ve(3);for(let m=0;m<160;m++)c.save(),c.translate(x()*h,x()*d),c.rotate(x()*6),c.fillStyle=tn(x,a),c.beginPath(),c.roundRect(-16,-5,32,10,5),c.fill(),c.restore()},line:["#5a2f1c","#fff6e4"],fans:["#ff6a5a","#ffcb3d","#6ad85a","#57b9f0","#b98cff","#ff8fc8"],fan:c=>{for(let h of[-1,1])c.add(k(7),"#ffffff","matte",[h*.2,1.4,0],[0,0,0],.17),c.add(k(6),"#1c1420","matte",[h*.16,1.08,.37],[0,0,0],.07),c.add(new ni(.12,.3,2,5),"#ffffff","matte",[h*.5,.9,0],[0,0,h*-.8]);c.add(k(6),"#1c1420","matte",[0,.95,.42],[0,0,0],[.1,.04,.05])}}),e.flags(["#ff5d8f","#fffaf2","#57c9f0","#ffcf3c","#7fd858"],"#fffaf2",[-50,-36,14,34,48]),e.signs("#fffaf2","#f0395f","#8a5232");{let[c,h]=n.def.log.map(m=>m*n.L),d=Math.round((h-c)/8.5),x=n.hw+5.6;for(let m=0;m<=d;m++){let g=new Ct,_=Jt(c,h,m/d),b=n.pos(_,0),y=n.at(n.py,_)+1.2,w=Math.atan2(b.tx,b.tz),M=["#ff7fb0","#7a4528","#fff0f6","#8fd8f5","#c8a0ff"][m%5],v=Ve(m+5);g.add(Wt(x,2.35,44),"#e0a056","cake",[0,0,0]),g.add(new Zs(x,2.42,12,60),M,"paint",[0,0,-.28],[0,0,0],[1,1,.94]);for(let A=0;A<90;A++){let E=v()*Math.PI*1.25-.4,P=Math.PI*(1+v()),B=x+Math.cos(P)*2.45,N=Math.sin(P)*2.32-.28;g.add(Ln(.1,.36,5),tn(v,M==="#fff0f6"?a:[...a,"#ffffff"]),"paint",[Math.cos(E)*B,Math.sin(E)*B,N],[v()*6,v()*6,v()*6])}let S=e.mesh(g);S.position.set(b.x,y,b.z),S.rotation.y=w,e.add(S)}}let o=(c,h,d,x,m)=>{let g=e.spot(c,h,6*d),_=new Ct;for(let M=0;M<22;M++){let v=M/22*yt;_.add(dt(.62,.44,5,6),M%2?"#fffaf2":x,"paint",[Math.cos(v)*4.1,2.3,Math.sin(v)*4.1],Ps(0,-v,0).multiply(Ps(0,0,-.16)))}_.add(dt(4.5,3.6,4.9,26),"#c98a48","cake",[0,2.3,0]);let b=["#ff9cc8","#fff3dc","#b4f0d0","#c8a8ff"][m%4];for(let M=0;M<5;M++)_.add(Wt(4.1-M*.95,1.15-M*.08,34),b,"sugar",[0,5.3+M*1.28,0],[Math.PI/2+.05*(M%2?1:-1),0,M]);_.add(k(16),b,"sugar",[0,10.3,0],[0,0,0],[1.5,1.5,1.5]),_.add(k(18),"#f0234a","paint",[0,12.3,0],[0,0,0],1.1),_.add(Zt([[0,13.2,0],[.3,14.4,0],[1.1,15.1,0]],.08,6,5),"#3f8a3a","matte");let y=Ve(m);for(let M=0;M<46;M++){let v=y()*yt,S=y()*.9,A=Jt(5.1,1.6,S);_.add(Ln(.13,.5,5),tn(y,a),"paint",[Math.cos(v)*A,5.5+S*5.2,Math.sin(v)*A],[y()*6,y()*6,y()*6])}let w=e.mesh(_);w.position.set(g.x,g.y-.5,g.z),w.scale.setScalar(d),e.add(w)},l=(c,h,d,x)=>{let m=e.spot(c,h,5*d),g=new Ct;g.add(Re(3.2,10,26),"#e8ab60","cake",[0,4.4,0],[Math.PI,0,0]);for(let y=0;y<12;y++)for(let w of[-1,1]){let M=[];for(let v=0;v<=6;v++){let S=v/6,A=y/12*yt+w*S*1.4,E=3.25*(1-S*.97);M.push([Math.cos(A)*E,9.3-S*9.6,Math.sin(A)*E])}g.add(Zt(M,.09,10,4),"#b8783a","matte")}x.forEach((y,w)=>{let M=10.6+w*3.6,v=3.5-w*.45;g.add(k(24),y,"sugar",[0,M,0],[0,0,0],[v,v*.95,v]);for(let S=0;S<12;S++){let A=S/12*yt+w;g.add(k(10),y,"sugar",[Math.cos(A)*v*.86,M-v*.5-S%3*.18,Math.sin(A)*v*.86],[0,0,0],.85)}});let _=10.6+(x.length-1)*3.6+3;g.add(dt(.45,.45,6,14),"#d89a54","cake",[1.5,_,.3],[0,0,-.35]),g.add(k(14),"#f0234a","paint",[-.4,_+.5,0],[0,0,0],.85);let b=e.mesh(g);b.position.set(m.x,m.y+.2,m.z),b.scale.setScalar(d),b.rotation.y=i()*6,e.add(b)},f=(c,h,d)=>{let x=e.spot(c,h,10*d),m=new Ct;[[9,5,"#ffb3d1"],[6.6,4.4,"#fff3dc"],[4.2,3.8,"#a8e8f5"]].reduce((_,[b,y,w],M)=>{m.add(dt(b,b,y,44),"#d99c5c","cake",[0,_+y/2,0]),m.add(dt(b+.12,b+.12,y*.34,44),"#fff6ea","paint",[0,_+y*.42,0]),m.add(dt(b+.22,b+.16,.9,44),w,"paint",[0,_+y-.2,0]);for(let v=0;v<Math.round(b*3.2);v++){let S=v/Math.round(b*3.2)*yt,A=.7+v*7%5*.34;m.add(Ln(.5,A,7),w,"paint",[Math.cos(S)*(b+.06),_+y-.4-A/2,Math.sin(S)*(b+.06)]),v%2&&m.add(k(10),"#fffaf2","sugar",[Math.cos(S)*(b-.5),_+y+.5,Math.sin(S)*(b-.5)],[0,0,0],.62)}return _+y},0);for(let _=0;_<6;_++){let b=_/6*yt;Nc(m,[[Math.cos(b)*2.4,13,Math.sin(b)*2.4],[Math.cos(b)*2.4,14.2,Math.sin(b)*2.4],[Math.cos(b)*2.4,15.6,Math.sin(b)*2.4]],.22,7,a[_],"#fffaf2"),m.add(k(10),"#ffb03a","glow",[Math.cos(b)*2.4,16.2,Math.sin(b)*2.4],[0,0,0],[.2,.42,.2])}let g=e.mesh(m);g.position.set(x.x,x.y-.8,x.z),g.scale.setScalar(d),e.add(g)};f(.325,44,1.05),f(.8,-38,.85),o(.06,30,1,"#57c9f0",0),o(.115,-27,.85,"#ff5d8f",1),o(.28,28,.9,"#7fd858",2),o(.6,27,1.1,"#b98cff",3),o(.93,-26,.9,"#ffcf3c",0),l(.145,26,1,["#ffb3d1","#fff3dc","#8a5232"]),l(.43,26,1.15,["#a8e8c8","#ffb3d1"]),l(.455,-25,.9,["#8fd8f5","#fff3dc","#ff9cc8"]),l(.635,26,1.1,["#ffcf3c","#ff8f6a","#ffb3d1"]),l(.875,-27,1,["#c8a8ff","#fff3dc"]);for(let c=0;c<3;c++){let h=new Ct,d=[["#ff5d8f","#fffaf2"],["#57c9f0","#ffe98a"],["#7fd858","#fffaf2"]][c],x=[5.2,6.6,4.4][c],m=[1.7,2,1.45][c];h.add(dt(.13,.13,x,8),"#fffdf6","paint",[0,x/2-.4,0]),h.add(dt(m,m,.42,34),d[0],"paint",[0,x+m*.7,0],[Math.PI/2,0,0]);for(let g of[-1,1]){let _=[];for(let b=0;b<=34;b++){let y=b/34,w=y*yt*2.6;_.push([Math.cos(w)*m*(.06+.84*y),x+m*.7+Math.sin(w)*m*(.06+.84*y),g*.2])}h.add(Zt(_,m*.1,44,5),d[1],"paint")}h.add(Wt(m,.2,36),d[0],"paint",[0,x+m*.7,0]);for(let g of[-1,1])h.add(Re(.34,.7,8),"#ff5d8f","paint",[g*.36,x-.75,.12],[0,0,g*1.57]);e["lo"+c]=h}for(let c=0;c<2;c++){let h=new Ct,d=[6,4.6][c];Nc(h,[[0,-.5,0],[0,d*.5,0],[0,d,0],[.5,d+1.1,0],[1.5,d+1.3,0],[2.1,d+.5,0],[2.1,d-.2,0]],.34,22,["#f0395f","#37b86a"][c],"#fffaf2"),e["zk"+c]=h}for(let c=0;c<3;c++){let h=new Ct,d=Ve(c+30),x=[4,5.4,3.2][c];Nc(h,[[0,-.5,0],[.15,x*.5,0],[0,x+1,0]],.34,10,["#57c9f0","#ffcf3c","#b98cff"][c],"#fffaf2");let m=[[0,x+1.9,0,2.2]];for(let g=0;g<11;g++){let _=g*2.4,b=(g/10-.45)*2.6;m.push([Math.cos(_)*1.7*(1-Math.abs(b)*.18),x+2+b,Math.sin(_)*1.7*(1-Math.abs(b)*.18),1.05+d()*.5])}for(let[g,_,b,y]of m)h.add(k(10),"#ffffff","matte",[g,_,b],[0,0,0],y,(w,M)=>.74+.3*ge(x,x+4,M));e["sp"+c]=h}{let c=new Ct;c.add(Jn([[0,0],[1,0],[1.02,.2],[.82,1],[.5,1.35],[0,1.45]],20),"#ffffff","sugar"),e.wg=c;let h=new Ct;h.add(dt(1.5,1.5,.36,26),"#d99c5c","cake",[0,1.3,0],[1.35,0,0]);let d=Ve(2);for(let m=0;m<11;m++){let g=m*2.4,_=Math.sqrt(m/11)*1.3;h.add(k(8),m%3?"#5a2f1c":a[m%6],"paint",[Math.cos(g)*_,1.3+Math.sin(g)*_*.97,.2+Math.sin(g)*_*.2],[0,0,0],[.2,.2,.14])}e.ko=h;let x=new Ct;for(let m of[0,1])x.add(hs(22),"#ffffff","matte",[0,.5+m*.55,0],[m?0:Math.PI,0,0],[1.3,.5,1.3]);x.add(dt(1.2,1.2,.5,22),"#fff6ea","sugar",[0,.78,0]),e.ma=x}let u=["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2","sp0","sp1","sp2"];e.scatter(300,7.2,50,1.5,(c,h,d,x,m,g)=>{let _=tn(i,u);e.put(_,c,h-.1,d,(.8+i()*.6)*(x>30?1.35:1),_[0]==="s"?i()*6:Math.atan2(n.at(n.tx,m),n.at(n.tz,m))+(i()-.5)*.8,_[0]==="s"?tn(i,["#ffb0d4","#ffd0e6","#b8e0ff","#ffe9a8","#d8c0ff"]):"#fff")},{gap:5.2,low:1.4}),e.scatter(620,6.3,30,1.5,(c,h,d)=>{let x=i();e.put(x<.72?"wg":x<.86?"ko":"ma",c,h-.05,d,.5+i()*i()*1.1,i()*6,tn(i,a))},{gap:1.8,low:1.2,start:12});for(let c of["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2"])e.flush(c,e[c],{tint:["matte"]});e.flush("wg",e.wg,{cast:!1}),e.flush("ko",e.ko,{tint:[],cast:!1}),e.flush("ma",e.ma,{tint:["matte"],cast:!1});{let c=new Ct;c.add(k(16),"#ffffff","sugar",[0,0,0],[0,0,0],[10,9,10]);for(let h=0;h<13;h++){let d=h/13*yt;c.add(k(7),"#ffffff","sugar",[Math.cos(d)*9.2,-3.4-h%3*.5,Math.sin(d)*9.2],[0,0,0],2.6)}for(let h=0;h<220;h++){let d=i()*yt,x=70+i()*230,m=n.cx+Math.cos(d)*x,g=n.cz+Math.sin(d)*x;n.dst(m,g)<70||Math.abs(m-n.cx)>n.size/2-10||Math.abs(g-n.cz)>n.size/2-10||e.put("berg",m,n.height(m,g)+3,g,.8+i()*1.1,i()*6,tn(i,["#ffb3d1","#fff3dc","#b4f0d0","#c8b0ff","#a8dcf5","#9a6040"]),.9+i()*.5)}e.flush("berg",c,{cast:!1})}{let c=[];for(let d=0;d<6;d++){let x=new Ct,m=a[d],g=a[(d+2)%6];for(let b=0;b<12;b++)x.add(new In(1,4,14,b/12*yt,yt/12),b%2?m:"#fffaf2","paint",[0,0,0],[0,0,0],[4,4.6,4]);x.add(Re(2,2.2,16),m,"paint",[0,-4.6,0],[Math.PI,0,0]),x.add($t(1.7,1.3,1.7,.25,2),"#d99c5c","cake",[0,-7.8,0]);for(let[b,y]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])x.add(dt(.04,.04,2.4,4),"#fffaf2","matte",[b,-6.2,y]);let _=e.mesh(x,!1);e.add(_),c.push(_)}let h=[[40,40,-150],[70,46,60],[180,42,-60],[-60,44,20],[170,50,120],[10,42,200]];s.push(()=>c.forEach((d,x)=>{let m=Ie.value*.05+x*2;d.position.set(h[x][0]+Math.cos(m)*22,h[x][1]+Math.sin(m*5)*2,h[x][2]+Math.sin(m)*22),d.rotation.y=m*2}))}let p=c=>{let h=new Ct;h.add(dt(1.35,1.45,.14,24),"#fffaf2","paint",[0,.1,0]),h.add(Jn([[0,0],[1.2,0],[1.15,.35],[.95,1.1],[.75,1.5],[.3,1.62],[0,1.62]],26),c,"paint",[0,.16,0]);for(let d=0;d<8;d++){let x=d/8*yt;h.add(k(8),c,"paint",[Math.cos(x)*1.1,.42,Math.sin(x)*1.1],[0,0,0],[.28,.3,.28])}for(let d of[-1,1])h.add(k(12),"#ffffff","paint",[d*.34,1.05,.86],[0,0,0],.24),h.add(k(10),"#1b1320","paint",[d*.34,1.05,1.03],[0,0,0],.13);return h.add(Zt([[-.22,.72,1.03],[0,.62,1.1],[.22,.72,1.03]],.04,6,5),"#7a1f4a","matte"),h.add(k(12),"#fffaf2","sugar",[0,1.85,0],[0,0,0],[.5,.3,.5]),h.add(k(10),"#f0234a","paint",[0,2.15,0],[0,0,0],.24),h};for(let[c,h,d]of[[.085,.75,"#ff8a3c"],[.355,-.85,"#7fd858"],[.63,.8,"#ff5d8f"]])e.hazard(c,p(d),{w:h,hop:.9,say:"Blubber!"});return e.motes({n:170,col:"#fff0f8",size:.16,k:.5,rise:-1.1}),e.done()}function $p(n,t){let e=new Yr(n,t,303),{r:i,up:s,mats:r}=e,a=["#ff6a7a","#ff9a3c","#ffd23c","#c86bff","#ff7ac8","#39d8b8"];r.sway=Ic(new Ee({vertexColors:!0,roughness:.7,side:Te}),.07),r.coral=ui({vertexColors:!0,roughness:.75},"float g1=fract(sin(dot(floor(vW*7.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb*=.82+.3*g1;"+ir,"totalEmissiveRadiance+=diffuseColor.rgb*(cau*.8+.05);","koraal"),r.reef=ui({vertexColors:!0,roughness:.92,flatShading:!1},"float g1=texture2D(uN,vW.xz*.16+vW.y*.11).r,g2=texture2D(uN,vW.xz*.6+vW.y*.5).r;diffuseColor.rgb*=.5+g1*.6+g2*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.18,.42)*(.5+g2),smoothstep(.52,.68,g1)*.6);"+ir,"totalEmissiveRadiance+=diffuseColor.rgb*cau*1.1;","rif"),r.bone=ui({vertexColors:!0,roughness:.7},"float g1=texture2D(uN,vW.xz*.2+vW.y*.16).r;diffuseColor.rgb*=.78+g1*.4;"+ir,"totalEmissiveRadiance+=diffuseColor.rgb*(cau*.7+.16);","bot"),r.wood=ui({vertexColors:!0,roughness:.9,side:Te},"float g1=texture2D(uN,vec2((vW.x+vW.z)*.3,vW.y*.06)).r,g2=texture2D(uN,vW.xz*.1+vW.y*.1).r;diffuseColor.rgb*=.5+g1*.9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.30,.20),smoothstep(.48,.66,g2)*.7);"+ir,"totalEmissiveRadiance+=diffuseColor.rgb*cau*.8;","wrak");{let c=Qe("#f2dcb4"),h=Qe("#e0b890"),d=Qe("#6a6f8a"),x=Qe("#3f6a88"),m=Qe("#123a5a"),g=Qe("#a85a90");e.terrain((_,b,y,w,M,v)=>{_.copy(c).lerp(h,Je(b*.04,y*.04,3)*1.2-.1),_.lerp(x,ge(30,90,M)*.55),_.lerp(d,ge(.5,1,v)),_.lerp(g,ge(.55,.7,Je(b*.05+9,y*.05,3))*ge(14,26,M)*.5),_.lerp(m,ge(0,-10,w))},ui({vertexColors:!0,roughness:.95,envMapIntensity:.6},"float nb=texture2D(uN,vW.xz*.12).r,nc=texture2D(uN,vW.xz*.8).r;float rp=sin(vW.x*1.5+vW.z*.9+texture2D(uN,vW.xz*.035).r*16.)*.5+.5;float fl=smoothstep(.8,.95,vWN.y);diffuseColor.rgb*=(.66+nb*.5)*(.72+nc*.5)*mix(1.,.80+rp*.3,fl);"+ir,"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.8,.95,1.)*cau*1.15;float dp=smoothstep(-6.,-22.,vW.y);totalEmissiveRadiance+=vec3(.05,.5,.9)*dp*.25;","zeebodem"))}{let c=Dn(1024,1024,(d,x,m)=>{let g=Ve(7);d.fillStyle="#c9805a",d.fillRect(0,0,x,m);for(let y=0;y<4200;y++){let w=g()*x,M=g()*m,v=1+g()*g()*12;d.fillStyle=`rgba(${g()>.5?"140,96,52":"255,236,196"},${.05+g()*.1})`;for(let S of[-m,0,m])d.beginPath(),d.ellipse(w,M+S,v*1.5,v*.7,0,0,yt),d.fill()}for(let y of[.32,.44,.56,.68]){let w=d.createLinearGradient((y-.04)*x,0,(y+.04)*x,0);w.addColorStop(0,"rgba(130,86,46,0)"),w.addColorStop(.5,"rgba(130,86,46,.30)"),w.addColorStop(1,"rgba(130,86,46,0)"),d.fillStyle=w,d.fillRect((y-.04)*x,0,.08*x,m)}for(let y=0;y<46;y++){let w=x*(.12+g()*.76),M=40+g()*(m-80),v=9+g()*9;if(d.save(),d.translate(w,M),d.rotate(g()*6),d.fillStyle=tn(g,["#fff4e0","#ffc8b0","#f6a8a0","#c8e8e0"]),d.strokeStyle="rgba(110,60,40,.45)",d.lineWidth=2,y%3){d.beginPath();for(let S=0;S<=10;S++){let A=Math.PI*(1+S/10);d.lineTo(Math.cos(A)*v,Math.sin(A)*v*(S%2?1:.9))}d.lineTo(0,v*.5),d.closePath(),d.fill(),d.stroke();for(let S=1;S<5;S++){let A=Math.PI*(1+S/5);d.beginPath(),d.moveTo(0,v*.4),d.lineTo(Math.cos(A)*v*.9,Math.sin(A)*v*.85),d.stroke()}}else{d.fillStyle="#ff8a5a",d.beginPath();for(let S=0;S<10;S++){let A=S/10*yt,E=S%2?v*.45:v*1.15;d.lineTo(Math.cos(A)*E,Math.sin(A)*E)}d.closePath(),d.fill(),d.stroke()}d.restore()}let _=x*.068,b=14;for(let y of[0,1])for(let w=0;w<b;w++){let M=w*m/b,v=y?x-_:0,S=m/b;d.fillStyle="#8a6a58",d.fillRect(v,M,_,S),d.fillStyle=w%2?"#fff4e6":"#ff7a6a",d.beginPath(),d.ellipse(v+_/2,M+S/2,_*.46,S*.45,0,0,yt),d.fill(),d.strokeStyle="rgba(120,60,50,.35)",d.lineWidth=3;for(let A=-2;A<=2;A++)d.beginPath(),d.moveTo(v+_/2,M+S*.9),d.lineTo(v+_/2+A*_*.17,M+S*.12),d.stroke();d.fillStyle="rgba(255,255,255,.35)",d.beginPath(),d.ellipse(v+_*.38,M+S*.3,_*.13,S*.1,0,0,yt),d.fill()}}),h=ui({map:c,normalMap:e.normal(4,260),normalScale:new pt(.6,.6),roughness:.9,side:Te},ir,"totalEmissiveRadiance+=diffuseColor.rgb*cau*.9;","zeeweg");e.road(h)}e.deck({deck:["#9a7450","#8a6644","#a98058"],gap:.86,mat:"wood",beam:"#6a4a30",post:"#8a6644",tip:["#fff6ee","#ffd0d8"],rail:"#e0c890",sag:.25}),e.gate({post:(c,h,d,x,m)=>{for(let g=0;g<7;g++){let _=1.25-g*.1;c.add(dt(_*.62,_*.78,1.7,12),g%2?"#ff8a7a":"#fff0e0","coral",[h,d+g*1.62+.4,x])}c.add(k(20),"#fff6f8","paint",[h,d+12.4,x],[0,0,0],1);for(let g of[-1,1])for(let _=-3;_<=3;_++)c.add(k(10),"#ff9ab0","coral",[h+_*.44,d+12.1+Math.cos(_*.42)*.9,x+g*.95],Ps(g*.5,0,-_*.22),[.26,1.25,.14])},bar:"#e0b060",seat:["#c88a70","#e0a080"],seatMat:"coral",roof:["#ff8a7a","#fff0e0"],roofMat:"coral",ban:["#19c0c0","#0a7f9a","#083a50","#fff0b0"],lit:.12,deco:(c,h,d)=>{for(let x=0;x<70;x++)c.strokeStyle="rgba(255,255,255,.35)",c.lineWidth=4,c.beginPath(),c.arc(x*137%h,x*71%d,6+x%5*5,0,yt),c.stroke()},line:["#123a4a","#f4fff8"],fans:["#ff8f4d","#ffcb3d","#57d89a","#4fc5f8","#c27be8","#ff7ba6"],fan:c=>{for(let h of[-1,1])c.add(k(7),"#ffffff","matte",[h*.2,1.34,.18],[0,0,0],.16),c.add(k(6),"#1c1420","matte",[h*.2,1.36,.31],[0,0,0],.085),c.add(Re(.2,.5,6),"#ffffff","matte",[h*.52,.8,0],[0,0,h*1.9]);c.add(Re(.16,.55,6),"#ffffff","matte",[0,1.62,-.1],[-.3,0,0]),c.add(k(6),"#ff8fa0","matte",[0,1.02,.44],[0,0,0],[.14,.08,.07])}}),e.flags(["#ff8a7a","#ffe08a","#39d8b8","#fff6ee","#c86bff"],"#d8a878",[-50,-36,14,34,48]),e.signs("#fff4e0","#ff6a5a","#8a6644");{let[c,h]=n.def.log.map(g=>g*n.L),d=new Ct,x=Math.round((h-c)/5.4),m=[];for(let g=0;g<=x;g++){let _=Jt(c,h,g/x),b=n.at(n.py,_),y=.82+.26*Math.sin(g/x*Math.PI),w=n.hw+3.6,M=11.5*y;for(let S of[-1,1]){let A=[];for(let E=0;E<=8;E++){let P=E/8,B=-.12+P*1.69,N=n.pos(_+Math.sin(P*3)*1.1,S*Math.cos(B)*w*(1+.16*Math.sin(P*3.1)));A.push([N.x,b-.9+Math.sin(B)*M,N.z])}for(let E=0;E<4;E++)d.add(Zt(A.slice(E*2,E*2+3),.62-E*.07,5,9),"#f6ecd4","bone");d.add(k(10),"#f6ecd4","bone",A[0],[0,0,0],.8)}let v=n.pos(_,0);m.push([v.x,b-.7+M,v.z]),d.add(k(14),"#fff6e2","bone",[v.x,b-.5+M,v.z],[0,Math.atan2(v.tx,v.tz),0],[1.5,.8,1.25]),d.add(Re(.5,1.7,8),"#fff6e2","bone",[v.x,b+.8+M,v.z])}d.add(Zt(m,.6,x*3,9),"#efe2c4","bone"),e.add(e.mesh(d))}let o=(c,h,d,x)=>{let m=e.spot(c,h,13*d),g=new je,_=new Ct,b=E=>{let P=3.9*Math.pow(Math.sin(Math.PI*Me(.1+E*.86,0,1)),.55),B=Math.pow(Math.abs(E-.45)*2,2.4);return[P,B*2.6]},y=18;for(let E=0;E<y;E++){let P=E/y,B=(P-.5)*25;for(let N of[-1,1])for(let q=0;q<7;q++){if(N>0&&E>6&&E<10&&q>1&&q<6||(E*7+q*5+(N>0?3:0))%19===0)continue;let C=q/7*1.5,U=(q+1)/7*1.5,[L,V]=b(P),[z,$]=b((E+1)/y),J=(C+U)/2,K=(L+z)/2*Math.sin(J)*N,nt=(V+$)/2+5.2*(1-Math.cos(J)),G=Math.cos(J)*N,Z=Math.sin(J);_.add($t(1.28,.2,1.5,.04,1),["#8a6040","#7a5236","#96694a"][(E+q)%3],"wood",[K,nt,B],Ps(0,-(z-L)/1.4*N*.9,0).multiply(Ps(0,0,N*J)))}if(E%3===0)for(let N of[-1,1]){let[q,C]=b(P);_.add(Zt([0,.35,.7,1.05,1.4,1.55].map(U=>[q*.97*Math.sin(U)*N,C+5.2*(1-Math.cos(U))+(U>1.5?1:0),B]),.2,10,6),"#5d3e28","wood")}}for(let E=0;E<7;E++)_.add($t(6.6,.16,1.3,.03,1),"#9a7450","wood",[0,4.3,-9+E*1.45]);_.add(dt(.34,.46,13,10),"#6a4a30","wood",[0,9.6,-2],[.16,0,.1]),_.add(dt(.16,.2,8.5,8),"#6a4a30","wood",[.6,12,-1.2],[0,.3,1.45]),_.add(Wt(.9,.14,20),"#d8a848","metal",[2.9,3.6,11],[0,.7,0]),_.add($t(5.6,3,4,.2,2),"#8a6040","wood",[0,6.2,-10.4]);for(let E of[-1,1])_.add(k(12),"#ffd060","glow",[E*1.4,6.6,-12.42],[0,0,0],[.6,.6,.12]),_.add(Wt(.7,.12,18),"#d8a848","metal",[E*1.4,6.6,-12.45]);g.add(e.mesh(_));let w=new ke(7.6,5.6,12,10),M=w.attributes.position;for(let E=0;E<M.count;E++){let P=M.getX(E),B=M.getY(E);M.setZ(E,Math.cos(P*.4)*1.1*Math.cos(B*.3)+Cs(P,B)*.4),Cs(P*1.3+5,B*1.3)>.78&&B<1&&M.setXYZ(E,P*.9,B+.5,M.getZ(E))}w.computeVertexNormals();let v=new Qt(w,new Ee({color:"#f0e2c4",side:Te,roughness:.9}));v.position.set(.5,9,-1),v.rotation.set(0,.2,-.1),v.castShadow=!0,g.add(v),g.position.set(m.x,m.y-1,m.z),g.rotation.set(-.1,x??m.a+1.2,.26),g.scale.setScalar(d),e.add(g);let S=new Ct,A=e.place(c*n.L,h-Math.sign(h)*12);S.add($t(1.9,.95,1.2,.1,2),"#8a5232","paint",[A.x,A.y+.45,A.z],[0,.5,0]),S.add(dt(.6,.6,1.9,18),"#96603c","paint",[A.x-.2,A.y+1.35,A.z-.55],[0,.5,Math.PI/2]);for(let E=0;E<16;E++)S.add(k(8),E%4?"#ffd23c":l(E),E%4?"metal":"glow",[A.x+(i()-.5)*1.5,A.y+1+i()*.3,A.z+(i()-.5)*.8+.1],[0,0,0],.2);e.add(e.mesh(S))},l=c=>["#ff4f80","#39e8c8","#57a8ff"][c%3];o(.185,32,1.15),o(.66,-31,1,2.2);let f=(c,h,d,x,m,g,_,b,y,w,M,v)=>{let S=[h+m*b,d+g*b,x+_*b];if(c.add(dt(y*.72,y,b*1.06,5,!0),"#ffffff",v,[(h+S[0])/2,(d+S[1])/2,(x+S[2])/2],fs(m,g,_)),!w){c.add(k(6),"#fff6f0",v,S,[0,0,0],y*1.05);return}for(let A=0;A<(w>1?3:2);A++){let E=M()*yt,P=.55+M()*.35,B=new D(m+Math.cos(E)*P,g*.9+.25,_+Math.sin(E)*P).normalize();f(c,...S,B.x,B.y,B.z,b*(.68+M()*.2),y*.74,w-1,M,v)}};for(let c=0;c<2;c++){let h=new Ct,d=Ve(c+70);for(let x=0;x<3+c;x++){let m=x/(3+c)*yt;f(h,Math.cos(m)*.15,-.2,Math.sin(m)*.15,Math.cos(m)*.45,1,Math.sin(m)*.45,.95,.2,2,d,"coral")}e["ta"+c]=h}{let c=new Ct;for(let x=0;x<7;x++){let m=x*2.4,g=x?.55+x%2*.3:0,_=1.1+x*5%4*.45;c.add(Jn([[.22,0],[.3,_*.6],[.42,_],[.34,_],[.2,_*.55],[0,_*.5]],12),"#ffffff","coral",[Math.cos(m)*g,-.1,Math.sin(m)*g],[Math.sin(m)*.22,0,-Math.cos(m)*.22])}e.buis=c,c=new Ct;let h=cs(9,2),d=h.attributes.position;for(let x=0;x<d.count;x++){let m=d.getX(x),g=d.getY(x),_=d.getZ(x),b=1+.07*Math.sin(m*13+Math.sin(_*9)*2)*Math.sin(g*12+Math.cos(m*8)*2);d.setXYZ(x,m*b*1.2,g*b,_*b*1.2)}h.computeVertexNormals(),c.add(h,"#ffffff","coral",[0,.3,0]),e.brein=c,c=new Ct;for(let x=0;x<3;x++){let m=new Aa(1.5,22,.25,Math.PI-.5),g=m.attributes.position;for(let _=0;_<g.count;_++){let b=Math.atan2(g.getY(_),g.getX(_)),y=Math.hypot(g.getX(_),g.getY(_))*(1+.09*Math.sin(b*16));g.setXYZ(_,Math.cos(b)*y,Math.sin(b)*y,Math.sin(b*5)*.14*y)}m.computeVertexNormals(),c.add(m,"#ffffff","sway",[0,0,x*.25-.25],[0,x*.9,0],[1-.16*x,1-.16*x,1]);for(let _=0;_<7;_++){let b=.45+_*.38;c.add(dt(.025,.06,1.4,4),"#fff0f0","sway",[Math.cos(b)*.7*(1-.16*x),Math.sin(b)*.7*(1-.16*x),x*.25-.22],[0,0,b-Math.PI/2])}}e.waaier=c,c=new Ct,c.add(dt(.7,.85,.7,16),"#ffe8e0","coral",[0,.2,0]);for(let x=0;x<17;x++){let m=Math.sqrt(x/17)*.72,g=x*2.4,_=.9+x%3*.12;c.add(Zt([[Math.cos(g)*m,.5,Math.sin(g)*m],[Math.cos(g)*m*1.25,.5+_*.5,Math.sin(g)*m*1.25],[Math.cos(g)*m*1.7,.5+_,Math.sin(g)*m*1.7]],.075,4,5),"#ffffff","sway"),c.add(k(6),"#fff8d0","sway",[Math.cos(g)*m*1.7,.5+_,Math.sin(g)*m*1.7],[0,0,0],.12)}e.anem=c;for(let x=0;x<2;x++){let m=[],g=[],_=[],b=Ve(x+3);for(let w=0;w<7;w++){let M=b()*yt,v=b()*.9,S=(x?8:4)*(.6+b()*.6),A=.24+b()*.12,E=Math.cos(M)*v,P=Math.sin(M)*v,B=b()*3,N=9,q=(C,U)=>{let L=C/N,V=A*(1-L*.75)*(1+.3*Math.sin(C*1.9));return[E+Math.cos(B+L*2)*V*U+Math.sin(L*5+B)*.25,L*S-.3,P+Math.sin(B+L*2)*V*U]};for(let C=0;C<N;C++){let U=q(C,-1),L=q(C,1),V=q(C+1,-1),z=q(C+1,1);m.push(...U,...L,...V,...L,...z,...V);for(let $ of[C,C,C+1,C,C+1,C+1]){let J=.4+.75*$/N;_.push(J,J,J),g.push(Math.cos(B)*.3,.9,Math.sin(B)*.3)}}}let y=new me;y.setAttribute("position",new Vt(m,3)),y.setAttribute("normal",new Vt(g,3)),y.setAttribute("color",new Vt(_,3)),e["wier"+x]=[["sway",y]]}c=new Ct,c.add(cs(21,2),"#ffffff","reef"),e.st0=c,c=new Ct,c.add(cs(23,2),"#ffffff","reef"),c.add(cs(24,2),"#ffffff","reef",[.9,.3,.3],[0,1,0],.7),e.st1=c}let u=["ta0","ta1","buis","brein","waaier","anem"];e.scatter(620,6.4,34,1.5,(c,h,d)=>{let x=tn(i,u);e.put(x,c,h-.05,d,.7+i()*.85,i()*6,tn(i,a),.85+i()*.4)},{gap:1.9,low:-.5,start:12}),e.scatter(70,11,26,1.2,(c,h,d)=>{let x=tn(i,["ta0","ta1","waaier","buis"]);e.put(x,c,h-.2,d,2.4+i()*2.2,i()*6,tn(i,a))},{gap:9,low:0,size:3}),e.scatter(420,6.8,44,1.4,(c,h,d,x)=>e.put(x>18&&i()<.7?"wier1":"wier0",c,h,d,.8+i()*.7,i()*6,tn(i,["#3fae5a","#2f9a6a","#7fc04a","#a8c84a"])),{gap:2.2,low:-1}),e.scatter(230,8.5,50,1.1,(c,h,d,x)=>e.put("st"+(i()*2|0),c,h-.2,d,.5+i()*i()*(x>24?6.5:1.6),i()*6,tn(i,["#8a90a8","#a89a90","#7a88a0"]),.7+i()*.9),{gap:3});for(let c=0,h=0;c<700&&h<46;c++){let d=-56+(i()-.5)*80,x=232+(i()-.5)*70,m=n.height(d,x);m>-12||(h++,e.put(tn(i,["ta0","ta1","anem"]),d,m,x,2.5+i()*3,i()*6,tn(i,["#39e8c8","#57a8ff","#c86bff"])))}for(let c of u)e.flush(c,e[c],{cast:c[0]==="t"||c==="buis"});for(let c of["wier0","wier1"])e.flush(c,e[c],{cast:!1});for(let c of["st0","st1"])e.flush(c,e[c]);{let c=new Ct;c.add(hs(18),"#ffb0b8","coral",[0,.45,0],[Math.PI,0,0],[.75,.5,.75]),c.add(k(14),"#fff6e0","glow",[0,.6,0],[0,0,0],.26);for(let h=-3;h<=3;h++)c.add(k(8),"#ffc8cc","coral",[h*.2,1,-.5],Ps(-.35,0,-h*.2),[.15,.62,.08]);for(let h=16,d=0;h<n.L-8;h+=24,d++){if(e.bridge(h)||e.inLog(h))continue;let x=e.place(h,(d%2?1:-1)*(n.hw+5.8));e.put("parel",x.x,x.y,x.z,1.25,Math.atan2(-x.tx,-x.tz))}e.flush("parel",c)}{let c=new Ct;c.add(k(9),"#ffffff","matte",[0,0,0],[0,0,0],[.16,.3,.5]),c.add(Re(.26,.42,4),"#ffffff","matte",[0,0,-.62],[Math.PI/2,0,0],[.3,1,1]),c.add(Re(.16,.3,4),"#ffffff","matte",[0,.3,-.05],[-.5,0,0],[.3,1,1]);for(let y of[-1,1])c.add(k(5),"#1b1320","matte",[y*.14,.06,.3],[0,0,0],.06);let h=c.geos().matte,d=[];[[-10,12,-60,26,"#ffb03a"],[-130,24,-60,30,"#ff6a7a"],[-215,24,30,28,"#ffe15a"],[-110,14,90,24,"#57e0ff"],[-60,16,215,34,"#ff8fd0"],[10,15,150,24,"#8dff9a"],[8,13,40,22,"#ffb03a"]].forEach(([y,w,M,v,S],A)=>{let P=new _n(h,ln.matte,26),B=[];for(let N=0;N<26;N++)B.push([i()*.9,(i()-.5)*4,(i()-.5)*7,.9+i()*.7]),P.setColorAt(N,Qe(S).offsetHSL((i()-.5)*.06,0,(i()-.5)*.1));P.frustumCulled=!1,e.add(P),d.push([P,y,w,M,v,B,A])});let x=new se,m=new Ae,g=new D(0,1,0),_=new D,b=new D;s.push((y,w)=>{let M=Ie.value;for(let[v,S,A,E,P,B,N]of d){let q=Math.hypot(w.position.x-S,w.position.z-E)<P+110;v.visible=q,q&&(B.forEach((C,U)=>{let L=M*.33*(N%2?1:-1)+C[0]+N,V=P+C[2];_.set(S+Math.cos(L)*V,A+C[1]+Math.sin(M*.8+U)*.4,E+Math.sin(L)*V),m.setFromAxisAngle(g,(N%2?-L:-L+Math.PI)+Math.sin(M*9+U*2)*.16),v.setMatrixAt(U,x.compose(_,m,b.setScalar(C[3])))}),v.instanceMatrix.needsUpdate=!0)}})}{let c=new Ee({vertexColors:!0,roughness:.25,transparent:!0,opacity:.72,side:Te,depthWrite:!1,envMapIntensity:1.4});c.onBeforeCompile=b=>{b.uniforms.uT=Ie,b.vertexShader=`uniform float uT;varying float vy;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float jp=instanceMatrix[3].x;float pu=sin(uT*2.2+jp);transformed.xz*=position.y>-.1?1.+.14*pu*(1.-position.y):1.+.25*sin(uT*2.+position.y*1.4+jp);transformed.x+=position.y<0.?sin(uT*1.5+position.y*1.3+jp)*.28:0.;vy=position.y;`),b.fragmentShader=`varying float vy;
`+b.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.55+.5*smoothstep(-.2,.1,vy)*smoothstep(.5,0.,vy));`)},c.customProgramCacheKey=()=>"kwal",r.kwal=c;let h=new Ct;h.add(hs(22,1.75),"#ffffff","kwal",[0,0,0],[0,0,0],[1,.85,1]),h.add(k(12),"#ffffff","kwal",[0,.2,0],[0,0,0],[.45,.35,.45]);for(let b=0;b<9;b++){let y=b/9*yt,w=b%2?.72:.4;h.add(Zt([0,1,2,3].map(M=>[Math.cos(y)*w*(1-M*.1),-.1-M*(b%2?.55:.85),Math.sin(y)*w*(1-M*.1)]),b%2?.03:.075,8,4),"#ffffff","kwal")}let d=h.geos().kwal,x=30,m=new _n(d,c,x),g=[],_=new se;for(let b=0;b<x;b++){let y=e.place(b/x*n.L+i()*20,(i()<.5?-1:1)*(i()*26+3));g.push([y.x,Math.max(y.y,n.py[0]*0)+9+i()*9,y.z,.9+i()*1.5]),m.setColorAt(b,Qe(tn(i,["#ff8fe0","#8fd0ff","#c8a0ff","#8ff5d8","#ffb89a"])))}m.frustumCulled=!1,m.renderOrder=4,e.add(m),s.push(()=>{let b=Ie.value;g.forEach((y,w)=>{_.makeScale(y[3],y[3],y[3]).setPosition(y[0],y[1]+Math.sin(b*.6+w)*1.3,y[2]),m.setMatrixAt(w,_)}),m.instanceMatrix.needsUpdate=!0})}{let c=new Ct,h="#3f78b0",d="#e6f2f8";c.add(k(36),h,"paint",[0,0,0],[0,0,0],[3.4,3,8.4]),c.add(k(30),d,"matte",[0,-.9,1.4],[0,0,0],[3.05,2.5,7]);for(let y of[-1,1])c.add(k(14),"#ffffff","paint",[y*2.85,.1,5],[0,0,0],.42),c.add(k(12),"#1b1320","paint",[y*3.12,.12,5.16],[0,0,0],.27),c.add(k(16),h,"paint",[y*4.1,-1.3,2],[0,y*.5,y*-.45],[2.4,.28,1]);c.add(Zt([[-2.6,-.5,6],[0,-1.1,8.35],[2.6,-.5,6]],.09,12,5),"#2a4a70","matte");let x=e.mesh(c,!1),m=new Ct;m.add(Re(2.1,7,16),h,"paint",[0,0,-2.2],[-Math.PI/2,0,0],[1,1,.85]);for(let y of[-1,1])m.add(k(16),h,"paint",[y*1.9,0,-5.7],[0,y*-.5,0],[2.2,.24,1.1]);let g=e.mesh(m,!1);g.position.z=-5.6,x.add(g),e.add(x);let _=[];for(let y=0;y<4;y++){let w=new Ct;w.add(hs(20),"#5a9a4a","paint",[0,0,0],[0,0,0],[1.2,.75,1.45]);for(let S=0;S<7;S++){let A=S/6*yt;w.add(dt(.34,.4,.1,6),"#8ac85a","paint",S?[Math.cos(A)*.7,.55,Math.sin(A)*.85]:[0,.76,0],S?[Math.sin(A)*.5,0,-Math.cos(A)*.5]:[0,0,0])}w.add(k(16),"#f0dca0","matte",[0,-.05,0],[0,0,0],[1.1,.25,1.35]),w.add(k(14),"#a8d878","matte",[0,.12,1.75],[0,0,0],[.42,.38,.5]);for(let S of[-1,1])w.add(k(8),"#1b1320","paint",[S*.3,.22,2],[0,0,0],.1),w.add(k(10),"#a8d878","matte",[S*.85,-.1,-1.2],[0,S*.6,0],[.5,.1,.3]);let M=e.mesh(w,!1),v=[-1,1].map(S=>{let A=new Ct;A.add(k(12),"#a8d878","matte",[S*.9,0,0],[0,S*-.45,0],[1,.1,.38]);let E=A.mesh(!1);return E.position.set(S*.85,0,.8),M.add(E),[E,S]});e.add(M),_.push([M,v])}let b=[[0,17,-20,32],[-150,27,-10,46],[-95,19,140,38],[-10,20,190,34]];s.push(()=>{let y=Ie.value,w=y*.07;x.position.set(-105+Math.cos(w)*105,40+Math.sin(y*.3)*3,60+Math.sin(w)*120),x.rotation.set(Math.sin(y*.3)*.06,-w+0,0),x.rotation.y=Math.atan2(-Math.sin(w)*105,Math.cos(w)*120),g.rotation.x=Math.sin(y*1.1)*.3,_.forEach(([M,v],S)=>{let[A,E,P,B]=b[S],N=y*.16+S*2;M.position.set(A+Math.cos(N)*B,E+Math.sin(y*.5+S)*1.5,P+Math.sin(N)*B),M.rotation.set(0,-N,0),M.rotateZ(-.2);for(let[q,C]of v)q.rotation.z=C*Math.sin(y*2.4+S)*.5})})}let p=()=>{let c=new Ct,h="#ff5a3c";c.add(k(22),h,"paint",[0,.75,0],[0,0,0],[1.15,.6,.85]),c.add(k(18),"#ffb89a","matte",[0,.6,.15],[0,0,0],[.95,.45,.76]);for(let d of[-1,1]){c.add(dt(.06,.06,.5,6),h,"paint",[d*.32,1.45,.4]),c.add(k(12),"#ffffff","paint",[d*.32,1.75,.42],[0,0,0],.22),c.add(k(10),"#1b1320","paint",[d*.32,1.77,.58],[0,0,0],.12),c.add(Zt([[d*1,.8,.4],[d*1.6,1.1,.7],[d*1.6,1.6,.9]],.13,8,6),h,"paint"),c.add(k(14),h,"paint",[d*1.55,1.95,.95],[0,0,d*.3],[.36,.48,.26]),c.add(Re(.16,.5,8),"#ffd0c0","paint",[d*1.35,2.4,.98],[0,0,d*.3]);for(let x=0;x<3;x++)c.add(Zt([[d*.9,.65,-.3+x*.25],[d*1.5,.7,-.5+x*.35],[d*1.7,.05,-.6+x*.4]],.08,8,5),h,"paint")}return c.add(Zt([[-.2,.68,.9],[0,.6,.95],[.2,.68,.9]],.035,6,5),"#7a2018","matte"),c};for(let[c,h]of[[.1,.9],[.455,-.8],[.715,.95]])e.hazard(c,p(),{w:h,hop:.12,face:1,say:"Knip knap!"});return e.rays(t.rays*.34,46),e.motes({n:210,col:"#cff6ff",size:.34,k:.9,rise:2.1,ring:1}),e.done()}var Uc=(n,t)=>new Ne({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+n}),Fc=class{constructor(t){let e=this.r=new Ec({canvas:t,antialias:!1,alpha:!!globalThis.ALPHA,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=Ks,e.toneMapping=fi,e.info.autoReset=!1,this.q=new Qt(new ke(2,2)),this.q.frustumCulled=!1,this.qs=new Oi,this.qs.add(this.q),this.qc=new Js,this.scale=1,this.boost=0;let i=()=>({t:{value:null},p:{value:new pt}});this.pre=Uc("uniform sampler2D t;uniform vec2 p;vec3 g(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(12.));return c/(1.+max(c.r,max(c.g,c.b))*.25);}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.5,l),1.);}",i()),this.dn=Uc("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+vec2(-1.,-1.)*p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb;gl_FragColor=vec4(c/8.,1.);}",i()),this.upm=Uc("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v+vec2(-2.,0.)*p).rgb+texture2D(t,v+vec2(2.,0.)*p).rgb+texture2D(t,v+vec2(0.,2.)*p).rgb+texture2D(t,v+vec2(0.,-2.)*p).rgb+2.*(texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v-p).rgb);gl_FragColor=vec4(c/12.,1.);}",i()),this.upm.blending=gn,this.upm.transparent=!0,this.fin=Uc(`uniform sampler2D t,b;uniform float ex,bl,bo,sat,asp,fade;
  vec3 aces(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 d=v-vec2(.5,.45);vec3 c=texture2D(t,v).rgb;float r=dot(d,d);if(bo>.01){float w=smoothstep(.03,.3,r)*bo;vec3 s=c;for(int i=1;i<7;i++)s+=texture2D(t,v-d*w*.012*float(i)).rgb;c=s/7.;}
  c+=texture2D(b,v).rgb*bl;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sat),0.);c*=1.-smoothstep(.16,.62,r)*.34;c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:.4},bo:{value:0},sat:{value:1.1},asp:{value:1},fade:{value:1}})}size(t,e,i){this.w=t,this.h=e,this.dpr=i,this.r.setPixelRatio(1),this.r.setSize(Math.round(t*i),Math.round(e*i),!1),this.alloc()}alloc(){let t=Math.max(2,Math.round(this.w*this.dpr*this.scale)),e=Math.max(2,Math.round(this.h*this.dpr*this.scale));this.rt&&this.rt.dispose(),(this.mips||[]).forEach(r=>r.dispose()),this.rt=new En(t,e,{type:Bn,samples:this.scale<.6?2:4}),this.mips=[];let i=t,s=e;for(let r=0;r<5;r++)i=Math.max(2,i>>1),s=Math.max(2,s>>1),this.mips.push(new En(i,s,{type:Bn,depthBuffer:!1}))}setScale(t){this.scale=t,this.alloc()}pass(t,e,i,s=!0){t.uniforms.p&&(t.uniforms.t.value=e.texture,t.uniforms.p.value.set(1/e.width,1/e.height)),this.q.material=t,this.r.setRenderTarget(i);let r=this.r.autoClear;this.r.autoClear=s,this.r.render(this.qs,this.qc),this.r.autoClear=r}render(t,e){let i=this.r,s=this.mips;i.info.reset(),i.setRenderTarget(this.rt),i.render(t,e),this.stats={calls:i.info.render.calls,tris:i.info.render.triangles},this.pass(this.pre,this.rt,s[0]);for(let a=1;a<5;a++)this.pass(this.dn,s[a-1],s[a]);for(let a=4;a>0;a--)this.pass(this.upm,s[a],s[a-1],!1);let r=this.fin.uniforms;r.t.value=this.rt.texture,r.b.value=s[0].texture,r.bo.value=this.boost,this.q.material=this.fin,i.setRenderTarget(null),i.render(this.qs,this.qc)}mood(t){let e=this.fin.uniforms;e.ex.value=t.exp,e.bl.value=t.bloom*.5,e.sat.value=t.sat}};var Ti=[{k:"f",n:"Vacht",o:[["","Gewoon",0],["honing","Honing",0,"#f2b23c"],["hemel","Hemels\xADblauw",0,"#4fb4ee"],["roze","Roze",0,"#ff8fbd"],["mint","Mint",2,"#6fdcb0"],["paars","Paars",4,"#a06be8"],["vuur","Vuurrood",7,"#f2553a"],["sneeuw","Sneeuw\xADwit",10,"#f3f5fb"],["nacht","Nacht\xADblauw",14,"#3a4a94"],["rb","Regenboog",24,"rb"]]},{k:"h",n:"Hoed",o:[["","Niets",0],["feest","Feestmuts",0],["strik","Strik",0],["pompom","Pompom\xADmuts",1],["krans","Bloemen\xADkrans",3],["antenne","Sterren\xADantennes",5],["kok","Koksmuts",6],["ijs","IJs\xADhoorntje",8],["prop","Propeller\xADpet",11],["tover","Tovenaars\xADhoed",15],["kroon","Kroon",18],["ananas","Ananas",22]]},{k:"b",n:"Bril",o:[["","Niets",0],["zon","Zonnebril",0],["rond","Ronde bril",2],["hart","Hartjes\xADbril",6],["ster","Sterren\xADbril",9],["duik","Duikbril",13]]},{k:"n",n:"Hals",o:[["","Gewoon",0],["strikje","Strikje",0],["slinger","Bloemen\xADslinger",3],["cape","Cape",7],["medaille","Medaille",12],["parels","Parel\xADketting",17]]},{k:"c",n:"Kleur",o:[["","Gewoon",0],["rood","Rood",0,"#ec3f38"],["blauw","Blauw",0,"#2f74ea"],["groen","Groen",0,"#45b944"],["geel","Geel",0,"#ffcc2e"],["roze","Roze",2,"#ff7fb4"],["paars","Paars",4,"#8d55dc"],["wit","Wit",8,"#f7f8fc"],["zwart","Zwart",10,"#2c2936"],["goud","Goud",16,"#ffb92e"],["zilver","Zilver",20,"#dfe4ee"],["rb","Regenboog",28,"rb"]]},{k:"p",n:"Patroon",o:[["","Effen",0],["streep","Strepen",0],["stip","Stippen",0],["golf","Golven",3],["ruit","Ruitjes",5],["flits","Bliksem",8],["hart","Hartjes",10],["ster","Sterren",13],["vlam","Vlammen",17]]}],uy=Ti[5].o.map(n=>n[0]),qi=(n,t)=>{let e=Ti.find(i=>i.k===n).o;return e.find(i=>i[0]===t)||e[0]},Zr=n=>n?Ti.map(t=>n[t.k]||"").join("|").replace(/^\|+$/,""):"",py=new zt,my=(n,t,e,i)=>i.copy(py.setHSL(((e*.35+t*.55)%1+1)%1,.85,.6));function gy(n,t,e,i){let s=n.c||"",r=s==="goud"||s==="zilver",a=new Zn({vertexColors:!0,roughness:r?.24:.32,metalness:s==="zilver"?.7:r?1:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),o=new zt(i),l=o.r*.3+o.g*.6+o.b*.1,f=new zt(n.p==="vlam"&&s!=="geel"&&s!=="goud"?"#ffc22e":s==="rb"?"#ffffff":l>.5?s==="geel"||s==="goud"?"#d8332e":"#3f6fe0":s==="zwart"?"#ffc22e":"#fff6df");return a.onBeforeCompile=u=>{Object.assign(u.uniforms,{uPt:{value:Math.max(0,uy.indexOf(n.p||""))},uAx:{value:t},uCy:{value:e},uRb:{value:s==="rb"?1:0},uC2:{value:f}}),u.vertexShader=`varying vec3 oP;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),u.fragmentShader=`varying vec3 oP;uniform float uPt,uAx,uCy,uRb;uniform vec3 uC2;
float aa(float d){float w=min(fwidth(d),.1)+1e-4;return smoothstep(-w,w,d);}
vec2 cel(vec2 q){q.x+=.5*mod(floor(q.y),2.);return fract(q)-.5;}
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 {float lie=step(uAx,.5);vec2 q=lie>.5?vec2(oP.z,atan(oP.x,oP.y-uCy)*.72):vec2(atan(oP.x/.9,oP.z/1.35)*.95,oP.y);float m=0.;if(lie>.5&&uPt>5.5&&uPt<7.5)q.y=-abs(q.y);
 if(uRb>.5){float h=fract(oP.z*.34+oP.y*.3);diffuseColor.rgb=pow(clamp(abs(fract(h+vec3(1.,.667,.333))*6.-3.)-1.,.0,1.)*.82+.14,vec3(1.7));}
 if(uPt<.5)m=0.;
 else if(uPt<1.5)m=aa(abs(fract((q.x+q.y*.55)*2.1)-.5)-.25);
 else if(uPt<2.5)m=aa(.29-length(cel(q*3.4)));
 else if(uPt<3.5)m=aa(sin(q.y*13.+sin(q.x*7.)*1.3));
 else if(uPt<4.5){vec2 f=sin(q*11.);m=aa(f.x*f.y);}
 else if(uPt<5.5){float w=lie>.5?abs(q.y)-.95:q.y-.74,t=abs(fract(q.x*1.5)-.5)*2.;m=aa(.085-abs(w-(t-.5)*.34));}
 else if(uPt<6.5){vec2 p=cel(q*2.9)*3.1;p.y+=.12;float a=dot(p,p)-1.;m=aa((p.x*p.x*p.y*p.y*p.y-a*a*a)*.25);}
 else if(uPt<7.5){vec2 p=cel(q*2.7);float a=atan(p.x,p.y),k=abs(mod(a+3.14159,1.25664)-.62832)/.62832;m=aa(mix(.17,.42,k)-length(p));}
 else{float l=lie>.5?q.y*4.2:oP.y*8.;m=aa(oP.z+.62*abs(sin(l))-.28*abs(sin(l*2.3+1.))-mix(.62,1.05,lie));}
 diffuseColor.rgb=mix(diffuseColor.rgb,uC2,m);}`)},a.customProgramCacheKey=()=>"skin1",a}var rn="paint",ze="matte",Jp={feest(n){n.add(Re(.27,.6,24),"#2fb5e0",rn,[0,.28,0]);for(let t=0;t<14;t++){let e=.06+t%4*.115,i=t*2.4,s=.27*(1-e/.6)+.012;n.add(k(8),["#ffd23c","#ff5d8f","#ffffff"][t%3],rn,[Math.cos(i)*s,e,Math.sin(i)*s],[0,0,0],.036)}n.add(Wt(.265,.045,26),"#ffd23c",ze,[0,0,0],[Math.PI/2,0,0]);for(let t=0;t<9;t++)n.add(k(8),"#ff5d8f",ze,[Math.cos(t*2.4)*.06,.6+Math.sin(t*1.7)*.05,Math.sin(t*2.4)*.06],[0,0,0],.062)},strik(n){for(let t of[-1,1])n.add(k(18),"#ff4f8b",rn,[t*.23,.12,0],[0,0,t*.35],[.23,.17,.1]),n.add(k(12),"#d92f6c",rn,[t*.17,.11,.05],[0,0,t*.35],[.1,.05,.07]);n.add(k(14),"#ffd23c",rn,[0,.11,.03],[0,0,0],[.09,.11,.1])},pompom(n){n.add(new In(1,22,12,0,yt,0,1.6),"#12a391",ze,[0,.02,0],[0,0,0],[.35,.4,.35]);for(let t of[.14,.26])n.add(Wt(Math.sqrt(1-Math.pow((t-.02)/.4,2))*.35,.026,26),"#fff3da",ze,[0,t,0],[Math.PI/2,0,0]);n.add(Wt(.33,.075,26),"#0d7f72",ze,[0,.02,0],[Math.PI/2,0,0]);for(let t=0;t<14;t++){let e=t*2.4,i=1-t/6.5,s=Math.sqrt(Math.max(0,1-i*i));n.add(k(8),"#fff3da",ze,[Math.cos(e)*s*.085,.5+i*.085,Math.sin(e)*s*.085],[0,0,0],.06)}},krans(n){n.add(Wt(.33,.035,28),"#4f9a34",ze,[0,.03,0],[Math.PI/2,0,0]);for(let t=0;t<9;t++){let e=t/9*yt,i=Math.cos(e)*.34,s=Math.sin(e)*.34,r=["#ff5d8f","#fff6df","#ffb02e"][t%3];for(let a=0;a<5;a++){let o=a/5*yt;n.add(k(8),r,ze,[i+Math.cos(o)*.055,.07,s+Math.sin(o)*.055],[0,0,0],[.045,.03,.045])}n.add(k(8),t%3===2?"#8a3d12":"#ffd23c",ze,[i,.09,s],[0,0,0],.033),n.add(k(8),"#6dbb45",ze,[Math.cos(e+.35)*.35,.03,Math.sin(e+.35)*.35],[0,-e,.4],[.07,.02,.04])}},antenne(n){n.add(Wt(.3,.035,24,Math.PI),"#8d55dc",rn,[0,-.12,0],[0,0,0]);for(let t of[-1,1]){let e=[];for(let s=0;s<=30;s++){let r=s*1.25;e.push([t*(.14+s*.006)+Math.cos(r)*.03,.13+s*.0125,Math.sin(r)*.03])}n.add(Zt(e,.014,60,6),"#e9ecf2","metal");let i=new Ms;for(let s=0;s<10;s++){let r=s/10*yt,a=s%2?.065:.14;i[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}n.add(new Ys(i,{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),"#ffcb2e",rn,[t*.33,.62,-.025],[0,0,-t*.2])}},kok(n){n.add(dt(.27,.25,.26,24),"#ffffff",ze,[0,.12,0],[0,0,0],1,(t,e,i)=>.9+.1*Math.abs(Math.sin(Math.atan2(i,t)*9)));for(let t=0;t<7;t++){let e=t/7*yt;n.add(k(14),"#ffffff",ze,[Math.cos(e)*.2,.36,Math.sin(e)*.2],[0,0,0],[.19,.16,.19])}n.add(k(16),"#ffffff",ze,[0,.45,0],[0,0,0],[.25,.17,.25]),n.add(Wt(.262,.022,26),"#ff6a3a",rn,[0,.05,0],[Math.PI/2,0,0])},ijs(n){for(let[t,e,i,s,r]of[[0,.13,0,.29,"#ffb3cf"],[0,.12,0,.27,"#ff9ac0"]])n.add(k(20),r,ze,[t,e,i],[0,0,0],[s,s*.8,s]);for(let t=0;t<9;t++){let e=t/9*yt;n.add(k(10),"#ffb3cf",ze,[Math.cos(e)*.25,.02+t%3*.02,Math.sin(e)*.25],[0,0,0],[.09,.07+t%2*.04,.09])}n.add(Re(.23,.56,20),"#e0a04e",ze,[0,.56,0],[0,0,0],1,(t,e,i)=>{let s=Math.atan2(i,t)*3;return .8+.3*Math.abs(Math.sin(s+e*12))});for(let t=0;t<10;t++)n.add(Ln(.014,.05,6),["#2fb5e0","#ffd23c","#ffffff","#5fd13e"][t%4],rn,[Math.cos(t*2.4)*.26,.16+t%3*.03,Math.sin(t*2.4)*.26],[t,t*2,0])},prop(n){let t=["#ffcc2e","#2f74ea","#45b944","#ff7fb4"];for(let e=0;e<8;e++)n.add(new In(1,5,12,e/8*yt,yt/8,0,1.58),t[e%4],rn,[0,0,0],[0,0,0],[.34,.34,.34]);n.add(k(16),"#2f74ea",rn,[0,.02,.3],[.12,0,0],[.25,.025,.2]),n.add(dt(.02,.02,.16,8),"#c9ccd6","metal",[0,.4,0]);for(let e of[-1,1])n.add(k(12),e>0?"#ffcc2e":"#ec3f38",rn,[e*.17,.48,0],[e*.5,0,0],[.18,.02,.065]);n.add(k(10),"#ffffff",rn,[0,.48,0],[0,0,0],.045)},tover(n){n.add(dt(.5,.5,.035,30),"#4a35a8",ze,[0,0,0]),n.add(Wt(.5,.022,30),"#ffcf3c","metal",[0,0,0],[Math.PI/2,0,0]);for(let[t,e,i,s,r,a]of[[.14,.27,.21,0,0,0],[.36,.215,.13,.01,-.02,-.08],[.55,.135,.06,.03,-.05,-.22]])n.add(dt(i,e,.25,20),"#5a42c8",ze,[s,t,r],[a,0,0]);n.add(Re(.062,.24,12),"#5a42c8",ze,[.05,.74,-.12],[-.75,0,0]),n.add(Wt(.275,.035,26),"#ffcf3c","metal",[0,.06,0],[Math.PI/2,0,0]);for(let[t,e,i]of[[1.2,.2,.255],[2.4,.3,.215],[.2,.34,.2],[4,.22,.25],[5.2,.36,.19],[1.7,.48,.155]])n.add(k(8),"#ffe15a","glow",[Math.cos(t)*i,e,Math.sin(t)*i],[0,0,0],.022)},kroon(n){n.add(dt(.29,.27,.16,26,!0),"#ffc02e","metal",[0,.06,0]),n.add(dt(.27,.25,.16,26,!0).scale(-1,1,1),"#e09a1c",rn,[0,.06,0]);for(let t=0;t<8;t++){let e=t/8*yt;n.add(Re(.085,.24,4),"#ffc02e","metal",[Math.cos(e)*.28,.23,Math.sin(e)*.28],[0,-e+Math.PI/4,0],[1,1,1]),n.add(k(10),"#ffe9b0","metal",[Math.cos(e)*.28,.37,Math.sin(e)*.28],[0,0,0],.036),n.add(k(10),["#ec2f5a","#2f8bea","#3cc06a"][t%3],rn,[Math.cos(e+.39)*.292,.06,Math.sin(e+.39)*.292],[0,0,0],.045)}n.add(Wt(.285,.03,28),"#ffd86a","metal",[0,-.02,0],[Math.PI/2,0,0]),n.add(k(16),"#b02a5c",ze,[0,.06,0],[0,0,0],[.25,.16,.25])},ananas(n){n.add(k(22),"#ffb52e",ze,[0,.27,0],[0,0,0],[.27,.34,.27]);for(let t=0;t<5;t++)for(let e=0;e<9;e++){let i=-.7+t*.34,s=Math.sqrt(1-i*i),r=(e+t%2*.5)/9*yt;n.add(k(6),"#d9831c",ze,[Math.cos(r)*s*.272,.27+i*.342,Math.sin(r)*s*.272],[0,0,0],.034)}for(let t=0;t<13;t++){let e=t*2.4,i=.34-t*.012,s=.95-t*.07;n.add(Re(.05,i,6),t%2?"#4fa83a":"#3b8a34",ze,[Math.cos(e)*Math.sin(s)*i*.5,.58+Math.cos(s)*i*.5,Math.sin(e)*Math.sin(s)*i*.5],new Ae().setFromUnitVectors(new D(0,1,0),new D(Math.cos(e)*Math.sin(s),Math.cos(s),Math.sin(e)*Math.sin(s))),[1,1,1])}}},xy={plons:[.77,-.04,1],sloom:[.79,-.06,1.02],kwebbel:[.78,-.06,.98],klieder:[.69,-.08,.86],boing:[.72,-.1,.82],vlek:[.77,-.05,.9]},Kp=(n,t,e)=>new se().compose(new D(...n),new Ae().setFromEuler(new mn(...t)),new D(e,e,e));function vy(n,t,e,i){if(!Jp[e])return;let s=xy[t];n.xf=i?Kp([0,1.12,t==="kwebbel"?.22:.03],[-.03,0,-.07],.95):Kp([0,s[0],s[1]],[-.08,0,-.09],s[2]),Jp[e](n),n.xf=null}var jp={plons:[.2,.47,.35,.125,0],sloom:[.18,.39,.43,.115,0],kwebbel:[.29,.48,.3,.125,.42],klieder:[.37,.53,.27,.165,.36],boing:[.335,.61,.175,.185,.2],vlek:[.2,.46,.37,.125,0]},_y=(n,t)=>{let e=new Ms;if(t==="hart"){let s=n*1.28;e.moveTo(0,-s*1.15),e.bezierCurveTo(-s*1.6,-s*.1,-s*1.05,s*1.25,0,s*.55),e.bezierCurveTo(s*1.05,s*1.25,s*1.6,-s*.1,0,-s*1.15)}else if(t==="ster")for(let s=0;s<10;s++){let r=s/10*yt,a=s%2?n*1.16:n*1.3+Math.min(n*.75,.1);e[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}else e.absarc(0,0,n*1.25,0,yt);let i=new qs;return i.absarc(0,0,n*.88,0,yt,!0),e.holes.push(i),new Ys(e,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14})};function yy(n,t,e){let i=jp[t]||jp.plons;if(!e)return;let[s,r,a,o,l]=i,f={zon:"#1b1320",rond:"#e8b53a",hart:"#ff3f7f",ster:"#ffc02e",duik:"#ff8a2e"}[e],u=o*1.12,p=o+.045,c=e==="rond"?"metal":rn;for(let x of[-1,1]){let m=[x*s+Math.sin(x*l)*p,r+.01,a+Math.cos(l)*p],g=[0,x*l,0];if(e==="zon"){let b=(y,w)=>{let M=new Ms,v=u*y*1.25,S=u*y;return M.moveTo(-v,S*.75),M.quadraticCurveTo(-v,S*.95,-v*.7,S*.95),M.lineTo(v*.7,S*.95),M.quadraticCurveTo(v,S*.95,v,S*.75),M.quadraticCurveTo(v*.95,-S,0,-S),M.quadraticCurveTo(-v*.95,-S,-v,S*.75),new Ys(M,{depth:w,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:2})};n.add(b(1.02,.03),f,rn,[m[0],m[1],m[2]-.02],g),n.add(b(.8,.01),"#3c4f86",rn,[m[0]+Math.sin(x*l)*.015,m[1],m[2]+.015],g)}else e==="rond"?n.add(Wt(u*1.15,.028,30),f,c,m,g):e==="duik"?(n.add(Wt(u*1.2,.065,26),f,ze,m,g),n.add(Wt(u*1.05,.03,26),"#3fd0e8",rn,[m[0],m[1],m[2]+.04],g)):n.add(_y(u,e),f,rn,[m[0],m[1]-(e==="hart"?.01:0),m[2]-.02],g);let _=x*(Math.abs(m[0])+u*1.15*Math.cos(l));n.add(Zt([[_,r+.01,m[2]-Math.sin(l)*u],[x*Math.max(.47,Math.abs(_)*.98),r+.03,a*.45],[x*.46,r+.02,-.1]],e==="duik"?.03:.018,10,6),e==="duik"?"#26222a":f,c)}let h=s+Math.sin(l)*p-u*1.1,d=a+Math.cos(l)*p;n.add(Zt([[-h,r+.02,d+Math.sin(l)*u],[0,r+.05,d+Math.sin(l)*u*1.4+.01],[h,r+.02,d+Math.sin(l)*u]],e==="duik"?.035:.02,8,6),f,c)}function My(n,t){if(t==="strikje"){n.add(Wt(.3,.035,24),"#8c1f33",ze,[0,.63,0],[Math.PI/2,0,0]);for(let e of[-1,1])n.add(Re(.15,.24,14),"#e8324f",rn,[e*.13,.6,.35],[0,0,e*Math.PI/2],[1,1,.5]);n.add(k(12),"#ffd23c",rn,[0,.6,.37],[0,0,0],.065)}else if(t==="slinger")for(let e=0;e<13;e++){let i=e/13*yt,s=Math.sin(i)*.37,r=Math.cos(i)*.35+.03,a=.55-Math.cos(i)*.1,o=["#ff5d8f","#ffd23c","#8d55dc","#fff6df"][e%4];for(let l=0;l<5;l++)n.add(k(7),o,ze,[s+Math.cos(l*1.257)*.06,a+Math.sin(l*1.257)*.06,r],[0,0,0],[.05,.05,.035]);n.add(k(7),e%4===1?"#ff8a2e":"#ffd23c",ze,[s*1.1,a,r*1.1],[0,0,0],.035)}else if(t==="cape"){let e=new ke(1,1,14,12),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s)*2,a=.5-i.getY(s);i.setXYZ(s,r*(.24+.42*a),.67+.3*Math.sin(a*2.1)-.12*a*a+Math.cos(r*8)*.045*a,-.16-1.15*a+Math.abs(r)*.16*(1-a))}e.computeVertexNormals(),n.add(e,"#e02f4c","two"),n.add(Wt(.29,.055,24),"#e02f4c",ze,[0,.64,0],[Math.PI/2,0,0]),n.add(k(12),"#ffc02e","metal",[0,.61,.33],[0,0,0],.075)}else if(t==="medaille"){for(let e of[-1,1])n.add(Zt([[e*.24,.66,-.1],[e*.25,.58,.2],[e*.12,.42,.37],[0,.3,.41]],.035,12,6),e>0?"#2f74ea":"#ec3f38",ze);n.add(dt(.14,.14,.05,26),"#ffc02e","metal",[0,.2,.43],[Math.PI/2-.1,0,0]),n.add(Wt(.14,.025,26),"#ffe08a","metal",[0,.2,.44],[-.1,0,0]),n.add(k(10),"#fff2b8","metal",[0,.2,.455],[0,0,0],[.06,.06,.03])}else if(t==="parels")for(let e=0;e<20;e++){let i=e/20*yt,s=e===0;n.add(k(12),s?"#ff9ac0":"#fdf6ee",rn,[Math.sin(i)*.34,.56-Math.cos(i)*.1-(s?.03:0),Math.cos(i)*.33+.04],[0,0,0],s?.085:.056)}}var Qp={plons:{"#8a5a3a":1,"#6e4429":.74,"#5d3822":.62},sloom:{"#a98f6c":1,"#5b4331":.55},kwebbel:{"#26222e":1},klieder:{"#4cc76a":1,"#35a653":.78,"#62d67c":1.12,"#2a7a40":.5,"#23663a":.45},boing:{"#5fd13e":1,"#2c7a2a":.5,"#23662a":.45},vlek:{"#f5a63a":1}};function tm(n,t,e,i,s){let r=t&&qi("f",t.f),a=r&&r[3];if(a){let o={};for(let l in Qp[n]){let f=Qp[n][l];if(a==="rb")o[l]=(u,p,c,h)=>my(u,p,c,h).multiplyScalar(f);else{let u=new zt(a).multiplyScalar(f);o[l]=(p,c,h,d)=>d.copy(u)}}e.sub=i.sub=o}e.neck=t&&qi("n",t.n)[0],i.hat=t&&qi("h",t.h)[0]}function em(n,t,e,i,s){e.sub=i.sub=null,t&&(My(e,qi("n",t.n)[0]),yy(i,n,qi("b",t.b)[0]),vy(i,n,qi("h",t.h)[0],s))}var by={plons:["#fdfdff"],sloom:["#8a5f3a"],kwebbel:["#d79a4a","#b97a34"],klieder:["#b45be0"],boing:["#ff5d8f","#ff85ab"],vlek:["#d8432f"]};function nm(n,t,e,i,s){let r=e&&qi("c",e.c)[3],a=e&&qi("p",e.p)[0];if(!r&&!a)return t;let o=s?[t]:by[n],l=r==="rb"?"#ffffff":r||o[0];i.skin={},o.forEach((u,p)=>{let c=new zt(r?l:u);r&&p&&c.multiplyScalar(.82),i.skin[u]="#"+c.getHexString()});let f=s||n==="sloom";return i.sm=gy({c:r?e.c:"",p:a},f?0:1,s==="duik"?.78:s?.72:.66,l),r&&r!=="rb"?l:t}var cn=[{id:"plons",name:"Plons",what:"de rivierotter",kart:"de Badkuip",col:"#2fb5e0"},{id:"sloom",name:"Sloom",what:"de luiaard met haast",kart:"de Boomstam",col:"#8ac63f"},{id:"kwebbel",name:"Kwebbel",what:"de toekan",kart:"de Fruitmand",col:"#ffb02e"},{id:"klieder",name:"Klieder",what:"de kameleon",kart:"de Verfpot",col:"#b45be0"},{id:"boing",name:"Boing",what:"de boomkikker",kart:"de Bloemkelk",col:"#ff5d8f"},{id:"vlek",name:"Vlek",what:"de jaguar",kart:"de Trommel",col:"#ff6a3a"}],Xh="#1b1320";function $r(n,t,e,i,s,r,a=[0,0,1]){n.add(k(16),"#ffffff","paint",[t,e,i],[0,0,0],s);let o=Math.hypot(...a),l=a.map(u=>u/o),f=(u,p,c,h=[0,0])=>n.add(k(14),c,"paint",[t+l[0]*s*u+h[0]*s,e+l[1]*s*u+h[1]*s,i+l[2]*s*u],[0,0,0],s*p);f(.42,.68,r),f(.66,.47,Xh),n.add(k(8),"#ffffff","glow",[t+l[0]*s*1.05+s*.2,e+l[1]*s*1.02+s*.28,i+l[2]*s*1.02],[0,0,0],s*.15)}var Oc=(n,t,e,i=.3)=>{n.neck||n.add(Wt(i,.085,20),e,"matte",[0,t,0],[Math.PI/2,0,0])},Bc=(n,t,e,i=.38,s=.34)=>{for(let r of[-1,1])n.add(Zt([[r*s,i,0],[r*(s+.13),i-.16,.28],[r*.2,i-.1,.55]],.095,8,8),t,"matte"),n.add(k(12),e,"matte",[r*.2,i-.09,.57],[0,0,0],.125)},Sy=(n,t,e,i,s=.5,r=.2)=>{n.add(Wt(s,.05,28),"#3a2a24","matte",[0,t,0],[Math.PI/2-.12,0,0]);for(let a of[-1,1])n.add(dt(.16,.17,.12,18),i,"metal",[a*r,t+.06,e],[Math.PI/2-.3,0,0]),n.add(k(14),"#8fe6ff","paint",[a*r,t+.08,e+.05],[-.3,0,0],[.13,.13,.05])},wy={plons(n,t){let e="#8a5a3a",i="#e9cfa6";n.add(Ln(.33,.4,16),e,"matte",[0,.28,0]),n.add(k(16),i,"matte",[0,.28,.12],[0,0,0],[.26,.36,.25]),Bc(n,e,"#6e4429"),Oc(n,.64,"#ffcf3c"),n.add(Zt([[0,.1,-.25],[.08,.35,-.48],[.25,.8,-.55]],.1,8,8),e,"matte"),t.add(k(24),e,"matte",[0,.36,0],[0,0,0],[.5,.44,.46]),t.add(k(18),i,"matte",[0,.24,.22],[0,0,0],[.36,.27,.3]);for(let s of[-1,1]){t.add(k(14),i,"matte",[s*.13,.25,.44],[0,0,0],[.17,.13,.13]),t.add(k(12),e,"matte",[s*.42,.68,-.05],[0,0,0],.13),t.add(k(10),"#5d3822","matte",[s*.43,.69,.04],[0,0,0],.08),$r(t,s*.2,.47,.35,.125,"#5b3a1e");for(let r of[-1,0,1])t.add(dt(.008,.004,.34,4),"#fff6e6","matte",[s*.4,.24+r*.05,.45],[0,0,Math.PI/2+s*r*.2])}t.add(k(12),Xh,"paint",[0,.33,.55],[0,0,0],[.09,.065,.06]),t.add(Zt([[-.1,.17,.5],[0,.13,.53],[.1,.17,.5]],.014,6,5),"#5d2b20","matte"),t.hat||Sy(t,.7,.42,"#ffb52e",.415,.17)},sloom(n,t){let e="#a98f6c",i="#f3e2bf",s="#5b4331";n.add(Ln(.35,.36,16),e,"matte",[0,.28,0]),n.add(k(16),i,"matte",[0,.28,.13],[0,0,0],[.26,.34,.26]),Bc(n,e,s,.4,.36);for(let r of[-1,1])for(let a of[-1,0,1])n.add(Re(.03,.16,6),"#fff3da","paint",[r*.2+a*.05,.3,.7],[Math.PI/2+.5,0,0]);Oc(n,.63,"#ff6a4d"),t.add(k(24),e,"matte",[0,.36,-.02],[0,0,0],[.52,.47,.46]),t.add(k(20),i,"matte",[0,.33,.16],[0,0,0],[.42,.36,.34]);for(let r of[-1,1])t.add(k(14),s,"matte",[r*.23,.35,.38],[0,0,r*.55],[.19,.115,.12]),$r(t,r*.18,.39,.43,.105,"#4a2f1c"),t.add(Zt([[r*.28,.52,.44],[r*.18,.55,.47],[r*.09,.53,.47]],.02,6,5),s,"matte");if(t.add(k(12),Xh,"paint",[0,.27,.5],[0,0,0],[.1,.07,.06]),t.add(Zt([[-.17,.17,.45],[0,.09,.49],[.17,.17,.45]],.018,8,5),"#5d2b20","matte"),!t.hat)for(let r=0;r<7;r++)t.add(Re(.07,.3,6),r%2?"#8fbf4a":e,"matte",[(r-3)*.07,.82,-.05-Math.abs(r-3)*.02],[-.3,0,-(r-3)*.22]);t.add(Wt(.5,.06,28),"#e8432f","matte",[0,.6,-.02],[Math.PI/2-.18,0,0]),t.add(k(8),"#e8432f","matte",[-.5,.55,-.12],[0,0,0],.1)},kwebbel(n,t){let e="#26222e",i="#fff7e6";n.add(Ln(.34,.36,16),e,"paint",[0,.28,0]),n.add(k(16),i,"matte",[0,.4,.13],[0,0,0],[.25,.3,.25]);for(let r of[-1,1])n.add(k(14),e,"matte",[r*.36,.3,.18],[-.7,0,r*.25],[.1,.34,.18]),n.add(k(10),"#2f7de0","matte",[r*.33,.24,.45],[0,0,0],.12);for(let r of[-1,0,1])n.add($t(.12,.04,.55,.02,1),r?e:"#e8432f","matte",[r*.12,.1,-.5],[.45,r*.2,0]);t.add(k(24),e,"paint",[0,.38,-.02],[0,0,0],[.44,.44,.43]),t.add(k(18),i,"matte",[0,.26,.13],[0,0,0],[.34,.28,.32]);let s=(r,a,o)=>t.add(k(20),a,"paint",r,[o[3]||0,0,0],o.slice(0,3));s([0,.4,.62],"#ffb02e",[.17,.2,.42,.12]),s([0,.44,.86],"#ff7a2e",[.13,.155,.24,.35]),s([0,.37,1.02],"#26222e",[.075,.09,.12,.6]),s([0,.29,.58],"#ff8f3a",[.13,.08,.33,.16]),s([0,.55,.6],"#8fd44a",[.05,.06,.3,.16]);for(let r of[-1,1])t.add(k(16),"#39c2e8","matte",[r*.25,.46,.24],[0,0,0],[.17,.19,.16]),$r(t,r*.29,.48,.3,.125,"#2b6b30",[r*.5,.05,1]);if(!t.hat)for(let r of[-1,0,1])t.add(k(8),r?"#e8432f":"#ffcf3c","matte",[r*.05,.85,-.1-Math.abs(r)*.04],[-.5,0,-r*.45],[.05,.2,.06])},klieder(n,t){let e="#4cc76a",i="#d9f2a0",s="#ffd23c";n.add(Ln(.32,.38,16),e,"paint",[0,.28,0]),n.add(k(16),i,"matte",[0,.28,.11],[0,0,0],[.24,.35,.25]),Bc(n,e,"#35a653");let r=[];for(let a=0;a<26;a++){let o=a/26*yt*1.7,l=.36*(1-a/30);r.push([0,.45+Math.sin(o-1.2)*l,-.62-Math.cos(o-1.2)*l+0])}if(n.add(Zt([[0,.05,-.2],[0,.02,-.45],...r],.07,50,8),e,"paint"),Oc(n,.62,"#b45be0"),t.add(k(24),e,"paint",[0,.34,0],[0,0,0],[.44,.38,.5]),t.add(k(18),e,"paint",[0,.25,.34],[0,0,0],[.31,.22,.3]),t.add(k(16),i,"matte",[0,.14,.26],[0,0,0],[.28,.14,.33]),t.hat||t.add(new In(1,18,10),"#ff8a3c","paint",[0,.6,-.2],[-.55,0,0],[.07,.3,.34]),!t.hat)for(let a=0;a<4;a++)t.add(k(8),s,"paint",[0,.98-a*.17,-.38-a*.09+(a===0?.06:0)],[0,0,0],.07);for(let a of[-1,1])t.add(k(18),"#62d67c","paint",[a*.31,.5,.17],[0,0,0],.215),t.add(Wt(.15,.05,18),s,"paint",[a*.4,.53,.3],[0,a*.4,0],1),$r(t,a*.37,.53,.27,.155,"#8a3fd0",[a*.45,.1,1]),t.add(k(8),s,"paint",[a*.38,.25,.2],[0,0,0],[.05,.08,.1]),t.add(k(6),"#2a7a40","matte",[a*.08,.33,.62],[0,0,0],.022);t.add(Zt([[-.27,.2,.45],[0,.13,.64],[.27,.2,.45]],.017,10,5),"#23663a","matte")},boing(n,t){let e="#5fd13e",i="#fff3c9",s="#2c7fe0",r="#ff7a2e";n.add(k(18),e,"paint",[0,.3,0],[0,0,0],[.37,.42,.33]),n.add(k(16),i,"paint",[0,.28,.1],[0,0,0],[.28,.34,.27]);for(let a of[-1,1]){n.add(k(12),s,"paint",[a*.34,.2,.02],[0,0,0],[.08,.26,.2]),n.add(Zt([[a*.3,.42,.05],[a*.46,.25,.3],[a*.2,.28,.55]],.07,8,8),e,"paint");for(let o of[-1,0,1])n.add(k(8),r,"paint",[a*.2+o*.08,.3,.62],[0,0,0],.055)}t.add(k(24),e,"paint",[0,.3,.02],[0,0,0],[.54,.37,.44]),t.add(k(20),i,"paint",[0,.2,.1],[0,0,0],[.48,.24,.39]);for(let a of[-1,1])t.add(k(18),e,"paint",[a*.32,.58,.1],[0,0,0],.225),$r(t,a*.335,.61,.175,.185,"#ff3b2e",[a*.25,.05,1]),t.add(k(10),"#ff9db5","matte",[a*.41,.27,.33],[0,0,0],[.07,.05,.04]),t.add(k(6),"#2c7a2a","matte",[a*.06,.4,.46],[0,0,0],.02);if(t.add(Zt([[-.37,.3,.3],[-.2,.2,.45],[0,.17,.5],[.2,.2,.45],[.37,.3,.3]],.018,14,5),"#23662a","matte"),t.hat||t.add(k(16),"#ff5d8f","matte",[0,.72,-.12],[0,0,0],[.2,.11,.2]),!t.hat)for(let a=0;a<5;a++)t.add(k(10),"#ff7fa8","matte",[Math.cos(a*1.257)*.17,.74,-.12+Math.sin(a*1.257)*.17],[0,0,0],[.11,.05,.11]);t.hat||t.add(k(10),"#ffd23c","matte",[0,.82,-.12],[0,0,0],.07)},vlek(n,t){let e="#f5a63a",i="#fff3dc",s="#4a2a1c";n.add(Ln(.34,.38,16),e,"matte",[0,.28,0]),n.add(k(16),i,"matte",[0,.28,.12],[0,0,0],[.25,.35,.26]),Bc(n,e,i),Oc(n,.63,"#2fb5a0"),n.add(Zt([[0,.1,-.25],[.1,.1,-.6],[.3,.4,-.8],[.25,.75,-.75]],.08,12,8),e,"matte"),n.add(k(10),s,"matte",[.25,.78,-.75],[0,0,0],.11),t.add(k(24),e,"matte",[0,.36,0],[0,0,0],[.52,.45,.46]),t.add(k(14),i,"matte",[0,.15,.3],[0,0,0],[.24,.14,.2]);let r=(a,o,l,f)=>{let u=new D(a/.52,(o-.36)/.45,l/.46).normalize();t.add(k(8),s,"matte",[u.x*.52,.36+u.y*.45,u.z*.46],fs(u.x,u.y,u.z),[f,.014,f])};for(let a of[-1,1]){t.add(k(14),i,"matte",[a*.12,.23,.42],[0,0,0],[.16,.13,.12]),t.add(k(14),e,"matte",[a*.38,.72,-.04],[0,0,0],[.17,.19,.1]),t.add(k(12),"#ff9db5","matte",[a*.38,.71,.03],[0,0,0],[.1,.12,.06]),t.add(k(12),i,"matte",[a*.2,.5,.34],[0,0,0],[.16,.17,.1]),$r(t,a*.2,.46,.37,.125,"#2f9a3c"),r(a*.45,.5,.15,.075),r(a*.48,.3,.1,.06),r(a*.3,.78,.15,.06),r(a*.42,.4,-.2,.09),r(a*.25,.65,-.35,.09);for(let o of[-1,0,1])t.add(dt(.008,.004,.32,4),"#ffffff","matte",[a*.4,.22+o*.05,.43],[0,0,Math.PI/2+a*o*.2])}r(0,.9,.12,.06),r(0,.7,-.45,.09),t.add(k(12),"#e8577a","paint",[0,.31,.53],[0,0,0],[.085,.06,.055]),t.add(Zt([[-.14,.16,.47],[-.06,.13,.51],[0,.18,.53],[.06,.13,.51],[.14,.16,.47]],.015,12,5),"#5d2b20","matte")}},Ey=(n,t)=>{n.add($t(1,.16,2.1,.07),"#3a3440","metal",[0,.3,0]);for(let e of[.82,-.78])n.add(dt(.06,.06,1.5,10),"#c9ccd6","metal",[0,.36,e],[0,0,Math.PI/2]);n.add(Zt([[-.62,.34,1.1],[-.35,.34,1.36],[.35,.34,1.36],[.62,.34,1.1]],.075,14,8),"#e9ecf2","metal"),n.add(Zt([[-.6,.36,-1.08],[-.35,.36,-1.22],[.35,.36,-1.22],[.6,.36,-1.08]],.065,14,8),"#e9ecf2","metal");for(let e of[-1,1])n.add(Zt([[e*.34,.5,-.75],[e*.42,.62,-1.05],[e*.42,.72,-1.36]],.085,10,10),"#d7dae3","metal"),n.add(dt(.12,.1,.12,12),"#8f93a0","metal",[e*.42,.735,-1.4],[-1.25,0,0]),n.add($t(.2,.1,.75,.05),t,"paint",[e*.72,.34,0]);n.add(Zt([[.72,.45,.1],[.86,.62,.15],[.86,.72,.3],[.86,.74,.5]],.035,10,8),"#e8b53a","metal"),n.add(Re(.16,.34,18),"#e8b53a","metal",[.86,.75,.62],[-Math.PI/2,0,0]),n.add(Wt(.16,.022,20),"#f6cf66","metal",[.86,.75,.79]),n.add(k(14),"#2a2230","paint",[.86,.72,.16],[0,0,0],[.1,.1,.14]),n.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,.72,.55],[-.95,0,0])},Ty={plons(n){n.add(Jn([[0,0],[.5,.02],[.66,.2],[.72,.48],[.8,.55],[.78,.6],[.68,.56],[.6,.3],[.4,.14],[0,.12]],30),"#fdfdff","paint",[0,.38,0],[0,0,0],[.92,1,1.48]),n.add(Wt(.75,.055,34),"#2fb5e0","paint",[0,.955,0],[Math.PI/2,0,0],[.92,1.48,1]);for(let[e,i]of[[.5,.75],[-.5,.75],[.5,-.75],[-.5,-.75]])n.add(k(12),"#e8b53a","metal",[e,.34,i],[0,0,0],[.11,.16,.13]);n.add(Zt([[0,.9,1],[0,1.3,1],[0,1.36,.84],[0,1.24,.74]],.055,14,10),"#e8b53a","metal");for(let e of[-1,1])n.add(dt(.03,.03,.24,8),"#e8b53a","metal",[e*.16,1.05,1],[0,0,Math.PI/2]),n.add(k(10),e>0?"#ff5040":"#3a8fff","paint",[e*.28,1.05,1],[0,0,0],.07);for(let[e,i,s,r]of[[.45,1.02,-.7,.17],[.2,1.08,-.85,.2],[-.1,1.06,-.9,.22],[-.38,1.03,-.78,.18],[.55,.98,-.45,.12],[-.56,.98,-.5,.13],[.05,1.22,-.88,.14]])n.add(k(14),"#ffffff","paint",[e,i,s],[0,0,0],r);n.add(k(14),"#ffd23c","paint",[.5,1.03,.72],[0,0,0],[.15,.11,.19]),n.add(k(12),"#ffd23c","paint",[.5,1.18,.83],[0,0,0],.1),n.add(Re(.05,.1,8),"#ff7a2e","paint",[.5,1.17,.95],[1.57,0,0])},sloom(n){n.add(dt(.6,.64,2,22),"#8a5f3a","matte",[0,.66,0],[Math.PI/2,0,0],1,(t,e,i)=>.75+.35*Math.abs(Math.sin(Math.atan2(e-.66,t)*9)));for(let t of[1.005,-1.005])for(let e=0;e<4;e++)n.add(dt(.56-e*.14,.56-e*.14,.02+e*.012,22),e%2?"#c99559":"#eac88f","matte",[0,.66,t],[Math.PI/2,0,0]);n.add($t(.86,.3,.95,.14),"#5a3d26","matte",[0,1.16,-.15]),n.add($t(.9,.5,.16,.07),"#8ac63f","paint",[0,1.36,-.62],[-.15,0,0]);for(let[t,e,i]of[[.5,1.05,.6],[-.48,1.1,.3],[.55,.9,-.6],[-.5,1,-.75]])n.add(k(12),"#7fbf45","matte",[t,e,i],[0,0,0],[.2,.09,.24]);for(let[t,e,i]of[[.36,.75,.14],[.2,.88,.1],[-.4,-.85,.13]])n.add(dt(.04*i*8,.05*i*8,.2,8),"#fff3da","matte",[t,1.2,e]),n.add(new In(1,16,8,0,yt,0,1.6),"#ff5040","paint",[t,1.28,e],[0,0,0],[i,i*.8,i]),n.add(k(6),"#fff","paint",[t+i*.4,1.28+i*.6,e+i*.3],[0,0,0],i*.18);n.add(Zt([[-.5,.95,.75],[-.75,1.2,.85],[-.72,1.45,.95]],.06,8,7),"#7b5433","matte"),n.add(k(10),"#8ac63f","matte",[-.72,1.55,.97],[.4,0,.3],[.14,.05,.24])},kwebbel(n){let t="#d79a4a";for(let i=0;i<5;i++)for(let s=0;s<22;s++){let r=s/22*yt,a=(s+i)%2*.05;n.add($t(.235,.13,.1,.04,1),(s+i)%2?t:"#b97a34","matte",[Math.cos(r)*(.66+i*.03+a),.46+i*.115,Math.sin(r)*(.98+i*.035+a)],[0,-r+Math.PI/2,0])}n.add(Wt(.83,.07,30),"#e6b15f","matte",[0,1,0],[Math.PI/2,0,0],[.97,1.4,1]),n.add(dt(.6,.55,.1,20),"#8a5a2c","matte",[0,.45,0],[0,0,0],[1,1,1.5]);let e=[["#ff4b3a",.3,1.06,.95,.2],["#ffb02e",-.05,1.1,1,.22],["#8fd44a",-.38,1.05,.88,.19],["#8a3fd0",.5,1.02,.7,.13],["#8a3fd0",.56,1.1,.6,.12],["#ff4b3a",-.3,1.08,-.95,.2],["#ffb02e",.08,1.12,-1.02,.22],["#8fd44a",.42,1.06,-.9,.19]];for(let[i,s,r,a,o]of e)n.add(k(16),i,"paint",[s,r,a],[0,0,0],o),n.add(dt(.012,.016,.1,5),"#5a3a22","matte",[s,r+o,a]),n.add(k(8),"#4f9a34","matte",[s+.06,r+o+.03,a],[0,0,.4],[.07,.015,.035]);n.add(Zt([[-.8,1,-.3],[-.78,1.5,-.5],[0,1.95,-.62],[.78,1.5,-.5],[.8,1,-.3]],.05,24,8),"#e6b15f","matte")},klieder(n){n.add(dt(.68,.68,.78,30),"#e9ecf4","metal",[0,.74,-.05],[0,0,0],[1,1,1.25]),n.add(dt(.69,.69,.46,30),"#b45be0","paint",[0,.72,-.05],[0,0,0],[1,1,1.25]);for(let e of[.38,1.13])n.add(Wt(.69,.045,30),"#cfd3de","metal",[0,e,-.05],[Math.PI/2,0,0],[1,1.25,1]);let t=["#ff4b3a","#ffd23c","#2fb5e0","#5fd13e","#ff7ab8"];for(let e=0;e<15;e++){let i=e/15*yt+.2,s=.14+e*7%5*.08,r=Math.cos(i)*.7,a=Math.sin(i)*.875-.05;n.add(Ln(.065,s,8),t[e%5],"paint",[r,1.1-s/2,a]),n.add(k(10),t[e%5],"paint",[r,1.13,a],[0,0,0],[.1,.07,.1])}n.add(dt(.5,.5,.07,30),"#e9ecf4","metal",[0,.66,.93],[.42,0,0]),n.add(Wt(.5,.04,30),"#cfd3de","metal",[0,.67,.93],[Math.PI/2+.42,0,0]),n.add(k(20),"#ffd23c","paint",[0,.69,.94],[.42,0,0],[.4,.07,.4]);for(let[e,i]of[[-.2,.2],[.02,.3],[.22,.16]])n.add(Ln(.06,i,8),"#ffd23c","paint",[e,.5-i/2,1.36]);for(let e of[-1,1])n.add(dt(.035,.045,.8,8),"#e0a45a","paint",[e*.42,1.35,-.95],[-.5,0,-e*.15]),n.add(dt(.08,.07,.16,10),"#d7dae3","metal",[e*.48,1.72,-1.15],[-.5,0,-e*.15]),n.add(Re(.09,.28,10),e>0?"#ff4b3a":"#2fb5e0","matte",[e*.51,1.92,-1.26],[-.5,0,-e*.15])},boing(n){let t="#ff5d8f";n.add(Jn([[0,0],[.45,.03],[.62,.22],[.66,.5],[.6,.5],[.5,.25],[0,.15]],26),"#58b947","paint",[0,.36,0],[0,0,0],[1,1,1.4]);for(let e=0;e<9;e++){let i=e/9*yt+.35;if(Math.abs(Math.sin(i)-.95)<.02)continue;let s=Math.cos(i),r=Math.sin(i);n.add(k(16),e%2?t:"#ff85ab","paint",[s*.7,.88,r*1],new Ae().setFromEuler(new mn(0,-i,0)).multiply(new Ae().setFromEuler(new mn(0,0,-.5))),[.07,.42,.36],(a,o)=>.72+.35*Me((o-.5)/.7,0,1))}for(let e of[-1,1])n.add(k(14),"#7fd05a","paint",[e*.78,.5,-.35],[0,e*.3,e*.5],[.3,.05,.55]),n.add(Zt([[e*.15,.8,1.05],[e*.25,1.25,1.3],[e*.3,1.35,1.5]],.028,10,6),"#ffd23c","paint"),n.add(k(10),"#ffb02e","paint",[e*.3,1.37,1.53],[0,0,0],.085);for(let e=0;e<6;e++)n.add(k(10),"#bff2ff","paint",[Math.cos(e*2.1)*.72,.72+e%3*.13,Math.sin(e*2.1)*1.12],[0,0,0],.05)},vlek(n){n.add(dt(.66,.56,.62,28),"#d8432f","paint",[0,.7,0],[0,0,0],[1,1,1.42]);for(let t of[.42,.99])n.add(Wt(t>.6?.67:.58,.06,30),"#ffcf3c","metal",[0,t,0],[Math.PI/2,0,0],[1,1.42,1]);for(let t=0;t<14;t++){let e=t/14*yt,i=(t+.5)/14*yt;for(let[s,r]of[[e,i],[i,e+yt/14]])n.add(Zt([[Math.cos(s)*.685,s===e?.97:.45,Math.sin(s)*.97],[Math.cos(r)*.66,s===e?.45:.97,Math.sin(r)*.94]].map((a,o)=>{let l=a[1]<.6;return[a[0]*(l?.9:1),a[1],a[2]*(l?.9:1)]}),.022,2,5),"#fff3da","matte")}n.add(k(20),"#2fb5a0","paint",[0,.6,1.02],[.3,0,0],[.5,.14,.34]);for(let t of[-1,0,1])n.add(k(12),t?"#fff3da":"#ffcf3c","paint",[t*.24,.72,1.06+(t?0:.06)],[.3,0,0],[.09,.04,.09]);for(let t of[-1,1])n.add(dt(.2,.17,.3,18),"#2fb5a0","paint",[t*.58,1.12,-.72]),n.add(dt(.205,.205,.04,18),"#fff3da","matte",[t*.58,1.28,-.72]),n.add(dt(.035,.035,.75,8),"#e0a45a","paint",[t*.3,1.35,-1],[-.5,0,t*.5]),n.add(k(10),"#fff3da","paint",[t*.13,1.65,-1.18],[0,0,0],.1)}},Ay={plons:.5,sloom:1.02,kwebbel:.62,klieder:.85,boing:.62,vlek:.82},im={plons:"#fdfdff",sloom:"#f3e2bf",kwebbel:"#26222e",klieder:"#ffd23c",boing:"#5fd13e",vlek:"#ffcf3c"};function sm(n,t,e,i){let s=(a,o,l,f,u=k(10),p="paint")=>{let c=i(o);n.add(u,f,p,[Math.cos(a)*c,e+Math.sin(a)*c*.9,o],fs(Math.cos(a),Math.sin(a),0),[l,l*.35,l])},r=[-.5,-.05,.4,.85];for(let a of[0,Math.PI])r.forEach((o,l)=>{let f=a?Math.PI-.1-l%2*.35:.1+l%2*.35;if(t==="plons")s(f,o,.13,"#bdf0ff");else if(t==="sloom")s(f,o,.17,"#7fbf45"),s(f+.2,o+.14,.09,"#5f9b3c");else if(t==="kwebbel")s(f,o,.15,["#ff4b3a","#ffb02e","#8fd44a","#8a3fd0"][l]);else if(t==="klieder")s(f,o,.16,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][l]),s(f-.25,o+.1,.07,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][l]);else if(t==="boing"){for(let u=0;u<5;u++){let p=u*yt/5;s(f+Math.sin(p)*.17,o+Math.cos(p)*.11,.07,"#fff3da")}s(f,o,.07,"#ffd23c")}else s(f,o,.15,"#4a2a1c"),s(f,o+.01,.08,"#f5a63a")})}var Ry={raket(n,t,e){let i=im[t],s=a=>a<-.5?.56+.16*(a+1.3)/.8:a<.2?.72:.72-.5*Math.pow((a-.2)/1.7,1.6),r=[];for(let a=0;a<=16;a++){let o=-1.3+a/16*3.2;r.push([Math.max(.001,s(o)),o])}n.add(Jn(r,30),e,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.9]),n.add(Jn([[.5,1.12],[.43,1.36],[.3,1.64],[.14,1.86],[0,1.98]].map(([a,o])=>[a*1.02,o]),26),i,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.92]),n.add(k(12),"#ffcf3c","metal",[0,.72,2],[0,0,0],.1);for(let a of[-.95,1.08])n.add(Wt(s(a)+.015,.05,30),"#e9ecf2","metal",[0,.72,a],[0,0,0],[1,.92,1]);n.add(Wt(.5,.1,28),"#e9ecf2","metal",[0,1.3,-.2],[Math.PI/2,0,0],[1,1.15,1]),n.add(dt(.5,.42,.3,22),"#3a2a44","matte",[0,1.22,-.2],[0,0,0],[1,1,1.15]),n.add($t(.72,.62,.14,.07),i,"matte",[0,1.55,-.74],[-.22,0,0]);for(let a of[-1,1])n.add($t(.9,.1,.95,.05),i,"paint",[a*1,.6,-.72],[0,a*.5,a*-.18]),n.add(Ln(.2,.75,12),"#f4f6ff","paint",[a*1.36,.58,-.78],[Math.PI/2,0,0]),n.add(k(12),e,"paint",[a*1.36,.58,-.34],[0,0,0],[.2,.2,.34]),n.add(dt(.15,.22,.22,14,!0),"#8f93a0","metal",[a*1.36,.58,-1.36],[-Math.PI/2,0,0]),n.add(Zt([[a*.5,.34,.75],[a*.62,.12,.5],[a*.62,.12,-.6],[a*.5,.34,-.85]],.05,12,7),"#c9ccd6","metal"),n.add(k(10),"#8ff0ff","glow",[a*.36,.86,1.3],[0,0,0],[.11,.09,.1]);n.add($t(.1,1,.8,.05),i,"paint",[0,1.5,-1.12],[-.5,0,0]),n.add(dt(.36,.52,.34,20,!0),"#8f93a0","metal",[0,.72,-1.42],[Math.PI/2*-1,0,0]),n.add(dt(.3,.3,.04,18),"#ffb648","glow",[0,.72,-1.34],[Math.PI/2,0,0]),n.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,1.3,.42],[-.95,0,0]),sm(n,t,.72,s)},duik(n,t,e){let i=im[t],s=r=>.86*Math.sqrt(Math.max(0,1-Math.pow((r-.1)/1.65,2)));n.add(k(34),e,"paint",[0,.78,.1],[0,0,0],[.86,.74,1.65]),n.add(Wt(.865,.055,36),i,"paint",[0,.78,.1],[Math.PI/2,0,0],[1,1.91,1]),n.add(k(22),"#9fe9ff","paint",[0,.82,1.28],[0,0,0],[.5,.4,.46]),n.add(Wt(.5,.075,28),"#e8b53a","metal",[0,.82,1.42],[0,0,0],[1,.82,1]);for(let r=0;r<10;r++){let a=r/10*yt;n.add(k(7),"#f6cf66","metal",[Math.cos(a)*.5,.82+Math.sin(a)*.41,1.49],[0,0,0],.045)}n.add(Wt(.52,.11,28),"#e8b53a","metal",[0,1.42,-.2],[Math.PI/2,0,0],[1,1.15,1]),n.add(dt(.52,.44,.34,22),"#3a2a44","matte",[0,1.3,-.2],[0,0,0],[1,1,1.15]),n.add($t(.72,.62,.14,.07),i,"matte",[0,1.62,-.74],[-.22,0,0]);for(let r of[-1,1])n.add(k(16),i,"paint",[r*.98,.62,-.15],[0,r*.4,r*-.25],[.42,.07,.38]),n.add(k(16),i,"paint",[r*.55,.82,-1.38],[0,r*-.35,0],[.42,.06,.24]),n.add(dt(.13,.16,.2,14),"#e9ecf2","metal",[r*.62,1.16,.82],[Math.PI/2-.1,0,0]),n.add(k(10),"#fff2b0","glow",[r*.62,1.17,.92],[0,0,0],[.11,.11,.05]),n.add(Wt(.24,.05,20),"#e8b53a","metal",[r*.83,.84,.3],[0,Math.PI/2,0]),n.add(k(14),"#9fe9ff","paint",[r*.8,.84,.3],[0,0,0],[.07,.22,.22]),n.add(Zt([[r*.45,.2,.7],[r*.5,.06,.5],[r*.5,.06,-.5],[r*.45,.2,-.7]],.05,12,7),"#c9ccd6","metal");n.add(k(14),i,"paint",[0,1.28,-1.3],[-.35,0,0],[.06,.42,.3]),n.add(Zt([[.62,1.1,-.5],[.66,1.9,-.5],[.66,2.02,-.4],[.66,2.04,-.2]],.06,12,8),"#e9ecf2","metal"),n.add(k(10),"#8ff0ff","glow",[.66,2.04,-.16],[0,0,0],[.07,.07,.03]),n.add(Wt(.4,.05,26),"#e9ecf2","metal",[0,.78,-1.72]),n.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,1.42,.42],[-.95,0,0]),sm(n,t,.76,r=>s(r)*.98)}},Vh=null,Wh=null,qh=null,zc=null;function Cy(){if(Wh)return Wh;let n=new Ct;n.add(Wt(.27,.125,26),"#26222a","matte",[0,0,0],[0,Math.PI/2,0],[1,1,1.25]);for(let t=0;t<14;t++){let e=t/14*yt;n.add(new Yn(.26,.07,.07),"#1b181f","matte",[0,Math.sin(e)*.385,Math.cos(e)*.385],[-e,0,0])}n.add(dt(.2,.2,.2,20),"#f6ead0","paint",[0,0,0],[0,0,Math.PI/2]);for(let t of[-1,1]){n.add(Wt(.19,.03,20),"#ffcf3c","metal",[t*.1,0,0],[0,Math.PI/2,0]),n.add(k(12),"#ffcf3c","metal",[t*.1,0,0],[0,0,0],[.06,.07,.07]);for(let e=0;e<5;e++){let i=e/5*yt;n.add(k(8),"#12a391","paint",[t*.1,Math.sin(i)*.125,Math.cos(i)*.125],[0,0,0],[.02,.035,.035])}}return Wh=n}function kc(n,t,e){let i=cn[n],s=new je,r=new je,a=new Ct,o=t?.9+(t==="duik"?.1:0):Ay[i.id],l=nm(i.id,i.col,e,a,t);if(t)Ry[t](a,i.id,i.col);else{let M=a.skin;a.skin=null,Ey(a,l),a.skin=M,Ty[i.id](a)}r.add(a.mesh());let f=new je,u=new Ct,p=new Ct;tm(i.id,e,u,p,t),wy[i.id](u,p),em(i.id,e,u,p,t);let c=p.mesh();c.position.set(0,.62,.02);let h=u.mesh();f.add(h,c),f.position.set(0,o,-.2),r.add(f);let d=new Ct;d.add(Wt(.19,.035,20),"#3a2a24","matte"),d.add(k(10),i.col,"paint",[0,0,0],[0,0,0],[.06,.06,.03]);for(let M=0;M<3;M++)d.add(dt(.015,.015,.19,6),"#c9ccd6","metal",[Math.sin(M*2.09)*.09,Math.cos(M*2.09)*.09,0],[0,0,-M*2.09]);let x=d.mesh(!1);x.position.set(0,o+(t?.5:.27),.42),x.rotation.x=-.55,r.add(x);let m=[];if(t){Vh||(Vh=new Zn({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.2,envMapIntensity:3,clearcoat:1,depthWrite:!1}));let M=new Qt(k(28),Vh),v=i.id==="kwebbel";M.scale.set(.74,.74,v?.98:.74),M.position.set(0,.42,v?.3:.06),M.renderOrder=5,c.add(M);let S=new Qt(new Ct().add(Wt(.44,.06,24),"#e9ecf2","metal",[0,0,0],[Math.PI/2,0,0]).geos().metal,ln.metal);S.position.y=-.14,c.add(S)}let g=null;if(t==="duik"){let M=new Ct;for(let v=0;v<4;v++)M.add(k(10),"#f6cf66","metal",[Math.cos(v*1.571)*.19,Math.sin(v*1.571)*.19,0],new Ae().setFromEuler(new mn(0,0,v*1.571)).multiply(new Ae().setFromEuler(new mn(.6,0,0))),[.19,.09,.03]);M.add(k(10),"#e8b53a","metal",[0,0,0],[0,0,0],.09),g=M.mesh(!1),g.position.set(0,.78,-1.72),r.add(g)}if(!t)for(let[M,v]of[[-.78,.82],[.78,.82],[-.8,-.78],[.8,-.78]]){let S=new je,A=Cy().mesh(),E=v<0?1.06:.92;A.scale.setScalar(E),S.position.set(M,.385*E+.03,v),S.add(A),s.add(S),m.push([S,A])}zc||(zc=new Ne({transparent:!0,depthWrite:!1,blending:gn,uniforms:{uT:{value:0}},vertexShader:"varying float y;uniform float uT;void main(){y=position.y;vec3 p=position;p.xz*=1.+.18*sin(uT*50.+p.y*9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){float t=clamp(y,0.,1.);vec3 c=mix(vec3(1.2,1.5,3.),vec3(3.2,1.1,.18),smoothstep(0.,.45,t));gl_FragColor=vec4(c*(1.-t)*1.3,1.);}"}));let _=(t==="raket"?[-1,1,0]:[-1,1]).map(M=>{let v=new Qt(new rs(.17,1,12,4,!0).translate(0,.5,0),zc);return t==="raket"?(v.position.set(M*1.36,M?.58:.72,-1.42),v.rotation.x=-1.571,v.scale.x=v.scale.z=M?.9:1.9,v.userData.main=!M):(v.position.set(M*.42,.75,-1.42),v.rotation.x=-1.38),v.visible=!1,r.add(v),v});qh||(qh=Dn(64,64,M=>{let v=M.createRadialGradient(32,32,4,32,32,32);v.addColorStop(0,"rgba(0,0,0,.62)"),v.addColorStop(.55,"rgba(0,0,0,.4)"),v.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=v,M.fillRect(0,0,64,64)}));let b=new Qt(new ke(2.5,3.6).rotateX(-Math.PI/2),new zi({map:qh,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));b.renderOrder=1;let y=new Qt(k(32),new Zn({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.15,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:150,iridescenceThicknessMaximum:600,envMapIntensity:2.6,clearcoat:1,depthWrite:!1,emissive:"#4fc4ff",emissiveIntensity:.12}));y.scale.setScalar(1.9),y.position.y=1.05,y.visible=!1,y.renderOrder=7,s.add(y),s.add(r);let w={roll:0,pitch:0,spin:0,hr:0};return t&&b.scale.setScalar(1),{root:s,blob:b,seat:o,skin:a.sm,drop(){let M=new Set([y.material,b.material,a.sm].filter(Boolean));for(let v of[s,b])v.traverse(S=>{S.isMesh&&S.geometry!==k(32)&&S.geometry!==k(28)&&S.geometry.dispose(),M.has(S.material)&&S.material.dispose()})},ch:i,i:n,bub:y,veh:t,anim(M,v){w.roll=Tn(w.roll,v.steer*.1+v.slip*.16,9,M),w.pitch=Tn(w.pitch,v.boost?-.11:v.air?-.09:0,8,M),r.rotation.set(w.pitch,0,w.roll),r.position.y=t?.2+Math.sin(v.t*2.6+n*1.7)*.07:(v.air?0:Math.sin(v.t*38+n)*.011*Me(v.v/15,0,1))+(v.v<.5?Math.sin(v.t*26)*.008:0),t&&(r.rotation.z+=v.steer*.14+v.slip*.1),g&&(g.rotation.z+=(4+v.v*1.2+(v.boost?20:0))*M);for(let S=0;S<m.length;S++){let[A,E]=m[S];E.rotation.x+=v.v*M/.4,S<2&&(A.rotation.y=Tn(A.rotation.y,-v.steer*.45+v.slip*.35,12,M))}x.rotation.z=Tn(x.rotation.z,v.steer*.9,12,M),w.hr=Tn(w.hr,-v.steer*.42-v.slip*.25,8,M),c.rotation.set(v.spin?0:Math.sin(v.t*9+n)*.02,w.hr+(v.look||0),v.steer*.13+(v.spin?Math.sin(v.t*22)*.35:0)),f.rotation.z=Tn(f.rotation.z,-v.steer*.12,8,M),f.position.y=o+(v.happy?Math.abs(Math.sin(v.t*7+n))*.22:0),c.scale.y=1+Math.sin(v.t*17+n*2)*.012,zc.uniforms.uT.value=v.t;for(let S of _)if(t==="raket"){let A=S.userData.main,E=(A?1.9:.9)*(v.boost?1.25:1);S.visible=!0,S.scale.set(E,(v.boost?2.3:A?.4+v.v*.02:.2+v.v*.012)+Math.random()*.22,E)}else S.visible=!!v.boost,S.scale.set(1,1.1+Math.random()*.5,1);y.visible=!!v.shield,v.shield&&y.scale.setScalar(1.86+Math.sin(v.t*6)*.05)}}}var Hc=class{constructor(t=700){this.n=t,this.i=0,this.d=[];for(let s=0;s<t;s++)this.d.push({l:0});let e=this.g=new me;this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let i=(s,r,a)=>{let o=new $e(r,a);o.setUsage(uh),e.setAttribute(s,o)};i("position",this.p,3),i("c",this.c,4),i("s",this.s,1),this.m=new Ne({transparent:!0,depthWrite:!1,blending:Dl,blendSrc:Nl,blendDst:Wa,uniforms:{px:{value:500}},vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 q;void main(){q=c;vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(s*px/-e.z,300.);}",fragmentShader:"varying vec4 q;void main(){float d=smoothstep(.5,.12,length(gl_PointCoord-.5));gl_FragColor=q*d;}"}),this.o=new is(e,this.m),this.o.frustumCulled=!1,this.o.renderOrder=8}add(t,e,i,s,r,a,o,l,f,u,p=1,c=!1,h=0,d=0){let x=this.d[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:i,vx:s,vy:r,vz:a,l:o,L:o,s0:l,s1:f,r:u[0],gg:u[1],b:u[2],a:p,add:c,gr:h,drag:d})}burst(t,e,i,s,r,a,o={}){for(let l=0;l<s;l++){let f=Math.random()*yt,u=Math.random()*1.4-.2,p=r*(.4+Math.random()*.8);this.add(t,e,i,Math.cos(f)*p*Math.cos(u),Math.sin(u)*p+(o.up||2),Math.sin(f)*p*Math.cos(u),(o.life||.9)*(.6+Math.random()*.7),o.s||.2,o.s1??.08,a[l%a.length],o.a??1,o.add,o.gr??-9,o.drag||0)}}step(t,e){this.m.uniforms.px.value=e;for(let i=0;i<this.n;i++){let s=this.d[i];if(s.l<=0){this.s[i]=0;continue}s.l-=t,s.vy+=s.gr*t;let r=1-s.drag*t;s.vx*=r,s.vz*=r,s.vy*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let a=Math.max(0,s.l/s.L),o=s.a*Math.min(1,a*2);this.p[i*3]=s.x,this.p[i*3+1]=s.y,this.p[i*3+2]=s.z,this.c[i*4]=s.r*o,this.c[i*4+1]=s.gg*o,this.c[i*4+2]=s.b*o,this.c[i*4+3]=s.add?0:o,this.s[i]=s.s1+(s.s0-s.s1)*a}for(let i of["position","c","s"])this.g.attributes[i].needsUpdate=!0}},Ai=n=>{let t=new zt(n);return[t.r,t.g,t.b]},Iy={jungle:[["#b98450","#a87340","#c59160","#9c6a3b"],"#ffd23c","#12a391","#7b5433"],ruimte:[["#4a5378","#444d72","#515b84","#3e4668"],"#2fe0ff","#ff5db6","#c9d2f2"],snoep:[["#e9b06a","#dd9f57","#eeba78","#d99850"],"#ff5d8f","#57c9f0","#fffaf2"],zee:[["#9a7450","#8a6644","#a98058","#7f5c3c"],"#39d8b8","#ff8a7a","#8a6644"]};function rm(n,t){let e=Iy[n.def.id],i=new je,s=Ve(21),r=[],a=[],o=["#ff5d8f","#ffb02e","#2fb5e0","#8a5be0"];for(let M of n.def.boxes)[-4.6,-1.55,1.55,4.6].forEach((v,S)=>{let A=M*n.L,E=n.pos(A,v),P=new Ct,B=o[S];P.add($t(1.25,1.15,1.25,.16,3),B,"paint"),P.add($t(1.32,.3,.34,.06,2),"#fff3da","paint",[0,.5,0]),P.add($t(.34,.3,1.32,.06,2),"#fff3da","paint",[0,.5,0]);for(let q of[[.33,0],[0,.33]])P.add($t(q[0]?.34:1.31,1.18,q[0]?1.31:.34,.05,2),"#fff3da","paint");for(let q of[-1,1])P.add(Wt(.22,.075,16),"#ffe15a","paint",[q*.24,.82,0],[.2,0,q*.5]);P.add(k(10),"#ffe15a","paint",[0,.72,0],[0,0,0],.12);let N=P.mesh();N.position.set(E.x,n.at(n.py,A)+1.15,E.z),i.add(N),a.push({s:A,d:v,g:N,t:0,y:N.position.y})});let l=[],f=["#39d0ff","#ff6ab0","#8fe85a","#ffb13a"];for(let[M,v,S]of[[.045,0,2],[.17,-3,0],[.2,3,0],[.31,0,3],[.375,-3.5,0],[.43,2,0],[.5,0,-3],[.56,3,0],[.675,-3,0],[.72,0,3],[.78,2,0],[.86,-2,3],[.965,0,-2]])for(let A=0;A<6;A++){let E=M*n.L+A*3.1,P=v+Math.sin(A/5*Math.PI)*S;l.push({s:E,d:P,t:0,c:A%4})}let u=new Ct;u.add(k(20),"#ffffff","paint",[0,0,0],[0,0,0],.42);let p=new Zn({vertexColors:!0,roughness:.04,clearcoat:1,envMapIntensity:1.9,emissiveIntensity:t?.9:.35,emissive:"#ffffff"});p.onBeforeCompile=M=>{M.uniforms.uT=Ie,M.vertexShader=`varying vec3 oP;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),M.fragmentShader=`varying vec3 oP;uniform float uT;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sw=sin(atan(oP.z,oP.x)*2.+oP.y*13.);float sm=smoothstep(.25,.5,sw);vec3 bc=diffuseColor.rgb;diffuseColor.rgb=mix(bc,vec3(1.),sm*.85);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=mix(bc,vec3(1.),sm*.5)*.6;")};let c=new _n(u.geos().paint,p,l.length),h=new se,d=new Ae,x=new D(.2,1,.1).normalize(),m=new D,g=new D;l.forEach((M,v)=>{let S=n.pos(M.s,M.d);M.x=S.x,M.z=S.z,M.y=n.ground(M.s,M.d)+.75,c.setColorAt(v,new zt(f[M.c]))}),c.castShadow=!0,c.frustumCulled=!1,i.add(c),r.push((M,v)=>{for(let S of a)S.t>0?(S.t-=M,S.g.visible=S.t<=0,S.pop=0):(S.pop=Math.min(1,(S.pop??1)+M*3),S.g.scale.setScalar(.25+.75*S.pop),S.g.rotation.set(Math.sin(v*1.3+S.d)*.14,v*1.1+S.d,0),S.g.position.y=S.y+Math.sin(v*2.4+S.d)*.15);l.forEach((S,A)=>{S.t>0&&(S.t-=M);let E=S.t>0?1e-4:1;c.setMatrixAt(A,h.compose(m.set(S.x,S.y+Math.sin(v*3+A)*.09,S.z),d.setFromAxisAngle(x,v*2.2+A*.5),g.set(E,E,E)))}),c.instanceMatrix.needsUpdate=!0});let _=new Ne({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:Ie},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT;void main(){vec2 p=v;float y=fract(p.y*3.-abs(p.x-.5)*1.5-uT*1.9);float a=smoothstep(.02,.1,y)*smoothstep(.62,.5,y);float e=smoothstep(0.,.05,p.x)*smoothstep(1.,.95,p.x)*smoothstep(0.,.04,p.y)*smoothstep(1.,.96,p.y);float br=1.-smoothstep(.0,.045,min(p.x,1.-p.x))*1.;vec3 c=mix(vec3(.02,.20,.17),vec3(1.9,1.35,.12),a);c=mix(c,vec3(.15,1.5,1.2),br);gl_FragColor=vec4(c,(.82+.18*a)*max(e,br));}"}),b=n.def.pads.map(([M,v])=>({s:M*n.L,d:v,w:1.9,len:7})),y=(M,v,S,A,E,P=8)=>{let B=[],N=[],q=[];for(let U=0;U<=P;U++){let L=M+v*U/P;for(let V of[-1,0,1]){let z=n.pos(L,S+V*A);B.push(z.x,E(L,S+V*A),z.z),N.push((V+1)/2,U/P)}if(U<P)for(let V=0;V<2;V++){let z=U*3+V;q.push(z,z+1,z+3,z+1,z+4,z+3)}}let C=new me;return C.setAttribute("position",new Vt(B,3)),C.setAttribute("uv",new Vt(N,2)),C.setIndex(q),C.computeVertexNormals(),C};_.side=Te;for(let M of b){let v=new Qt(y(M.s,M.len,M.d,M.w,(S,A)=>n.at(n.py,S)+.1),_);v.renderOrder=1,i.add(v)}let w=Dn(512,512,(M,v)=>{for(let S=0;S<8;S++){M.fillStyle=e[0][S%4],M.fillRect(0,S*64,v,64),M.fillStyle="rgba(40,20,8,.5)",M.fillRect(0,S*64,v,4),M.fillStyle="rgba(255,255,255,.1)",M.fillRect(0,S*64+5,v,5);for(let A=0;A<14;A++)M.fillStyle="rgba(60,32,14,.18)",M.fillRect(s()*v,S*64+10+s()*48,40+s()*160,2)}M.strokeStyle=e[1],M.lineWidth=44,M.lineJoin="miter";for(let S=0;S<2;S++)M.beginPath(),M.moveTo(90,300+S*170),M.lineTo(256,150+S*170),M.lineTo(422,300+S*170),M.stroke()});for(let M of n.ramps){let v=(P,B)=>n.at(n.py,P)+Math.pow(Math.max(0,n.wrap(P-M.s)>M.len+1?0:n.wrap(P-M.s))/M.len,1.35)*M.h+.06,S=new Qt(y(M.s,M.len,M.d,M.w,v,10),new Ee({map:w,roughness:.7,side:Te}));S.castShadow=S.receiveShadow=!0,i.add(S);let A=new Ct,E=P=>n.at(n.py,P);for(let P of[-1,1]){let B=[];for(let N=0;N<=8;N++){let q=M.s+M.len*N/8,C=n.pos(q,M.d+P*M.w);B.push([C.x,v(q)+.05,C.z]),N>1&&N%2===0&&A.add(dt(.1,.1,v(q)-E(q),8),e[3],"matte",[C.x,(v(q)+E(q))/2,C.z])}A.add(Zt(B,.11,12,8),e[2],"paint")}for(let P=0;P<5;P++){let B=n.pos(M.s+M.len-.05,M.d+(P-2)*M.w*.42);A.add($t(.18,M.h,.18,.03,1),e[3],"matte",[B.x,E(M.s+M.len)+M.h/2,B.z])}i.add(A.mesh())}return{group:i,boxes:a,mar:l,pads:b,step:(M,v)=>r.forEach(S=>S(M,v))}}function am(){let n=new Ct,t=Ve(3);n.add(k(22),"#d3123f","paint",[0,0,0],[0,0,0],[1.15,.13,1.05]);for(let e=0;e<9;e++){let i=e/9*yt;n.add(k(12),"#d3123f","paint",[Math.cos(i)*1.05,0,Math.sin(i)*1],[0,0,0],[.28+t()*.25,.1,.26+t()*.22])}for(let e=0;e<7;e++)n.add(k(10),"#ff5470","paint",[(t()-.5)*1.3,.1,(t()-.5)*1.3],[0,0,0],[.13,.1,.13]);return n.mesh()}function om(n){let t=new Ct;return t.add(k(22),n,"paint",[0,0,0],[0,0,0],[.5,.5,.6]),t.add(Re(.12,.16,10),n,"paint",[0,0,-.64],[Math.PI/2,0,0]),t.add(k(10),"#ffffff","glow",[.18,.26,.3],[0,0,0],[.1,.06,.08]),t.mesh()}function lm(){let n=new Qt(new Ba(.72,1,48).rotateX(-Math.PI/2),new zi({color:new zt(3,2.1,.5),transparent:!0,depthWrite:!1,blending:gn,side:Te}));return n.renderOrder=6,n}var Py=["boost","toet","pak","bel","tol","coin","splash","pop","hit","jump","drop","win","lose"],Ly={boost:.7,toet:.6,pak:.6,bel:.7,tol:.6,coin:.38,splash:.8,pop:.5,hit:.5,drop:.5,jump:.3,win:.8,lose:.6},Yh=!0,Zh=null,$h=[1,1],ce,pi,Jr,Ls,ao=!0,Jh=null,Kn=null,sr=null,lo={},Kh={},cm={},jt={unlock(){if(!ce){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ce=new n,pi=ce.createGain(),pi.gain.value=ao?1:0;let t=ce.createDynamicsCompressor();pi.connect(t),t.connect(ce.destination),Jr=ce.createGain(),Jr.gain.value=.5,Jr.connect(pi),Py.forEach(oo),oo("sfeer").then(c=>{if(!c)return;sr=ce.createBufferSource(),sr.buffer=c,sr.loop=!0,sr.loopStart=.15,sr.loopEnd=c.duration-.15;let h=ce.createGain();h.gain.value=Yh?.16:0,Zh=h,sr.connect(h),h.connect(pi),sr.start()});let e=ce.createOscillator(),i=ce.createOscillator(),s=ce.createBiquadFilter(),r=ce.createGain();e.type="sawtooth",i.type="square",e.frequency.value=i.frequency.value=40,s.type="lowpass",s.frequency.value=300,r.gain.value=0;let a=ce.createGain();a.gain.value=.35,e.connect(s),i.connect(a),a.connect(s),s.connect(r),r.connect(pi),e.start(),i.start();let o=ce.createBuffer(1,ce.sampleRate,ce.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;let f=ce.createBufferSource();f.buffer=o,f.loop=!0;let u=ce.createBiquadFilter();u.type="bandpass",u.frequency.value=900,u.Q.value=.8;let p=ce.createGain();p.gain.value=0,f.connect(u),u.connect(p),p.connect(pi),f.start(),Ls={o1:e,o2:i,f:s,g:r,nf:u,ng:p}}ce.state!=="running"&&ce.resume().catch(()=>{})},set(n){ao=n,pi&&(pi.gain.value=n?1:0)},play(n,t=1,e=1){if(!ce||!ao)return;let i=ce.currentTime;if(i-(cm[n]||-1)<.05)return;if(cm[n]=i,!lo[n])return void oo(n);let s=ce.createBufferSource(),r=ce.createGain();return s.buffer=lo[n],s.playbackRate.value=e,r.gain.value=(Ly[n]||.8)*t,s.connect(r),r.connect(pi),s.start(),s},say(n){!ce||!ao||oo(n).then(t=>{if(!t)return;let e=ce.createBufferSource(),i=ce.createGain();e.buffer=t,i.gain.value=1.05,e.connect(i),i.connect(pi),Jr.gain.setTargetAtTime(.2,ce.currentTime,.05),Jr.gain.setTargetAtTime(.5,ce.currentTime+t.duration,.25),e.start()})},world(n,t){Yh=n==="jungle",Zh&&(Zh.gain.value=Yh?.16:0),$h=t==="raket"?[1.7,5]:t==="duik"?[.62,1.6]:[1,1]},beep(n,t=.16,e=.25){if(!ce||!ao)return;let i=ce.currentTime,s=ce.createOscillator(),r=ce.createGain();s.type="triangle",s.frequency.value=n,r.gain.setValueAtTime(e,i),r.gain.exponentialRampToValueAtTime(1e-4,i+t),s.connect(r),r.connect(pi),s.start(i),s.stop(i+t+.02)},music(n,t=1){if(Jh===n&&Kn){Kn.playbackRate.value=t;return}if(Kn){try{Kn.stop()}catch{}Kn=null}Jh=n,!(!n||!ce)&&oo("m_"+n).then(e=>{!e||Jh!==n||Kn||(Kn=ce.createBufferSource(),Kn.buffer=e,Kn.loop=!0,Kn.loopStart=.06,Kn.loopEnd=e.duration-.06,Kn.playbackRate.value=t,Kn.connect(Jr),Kn.start(0,.06))})},engine(n,t,e,i,s){if(!Ls)return;let r=ce.currentTime,a=(38+n*3.1+(t?26:0))*$h[0];Ls.o1.frequency.setTargetAtTime(a,r,.05),Ls.o2.frequency.setTargetAtTime(a*.503,r,.05),Ls.f.frequency.setTargetAtTime(220+n*26+(t?500:0),r,.08),Ls.g.gain.setTargetAtTime(s?.075+n*.0012:0,r,.08),Ls.nf.frequency.setTargetAtTime(i?420:1300,r,.05),Ls.ng.gain.setTargetAtTime(s?e?.09:i?.1:.012*$h[1]:0,r,.06)},pause(n){ce&&(n?ce.suspend():ce.resume()).catch(()=>{})},get ready(){return!!ce}};function oo(n){return lo[n]?Promise.resolve(lo[n]):ce?Kh[n]||(Kh[n]=(async()=>{try{let t,e=window.TT_ASSETS&&window.TT_ASSETS[n];if(e){let i=atob(e),s=new Uint8Array(i.length);for(let r=0;r<s.length;r++)s[r]=i.charCodeAt(r);t=s.buffer}else{let i=await fetch("audio/"+n+".mp3");if(!i.ok)throw 0;t=await i.arrayBuffer()}return lo[n]=await new Promise((i,s)=>ce.decodeAudioData(t,i,s))}catch{return delete Kh[n],null}})()):Promise.resolve(null)}var ea=n=>document.querySelector(n),Qn=ea("#ui"),Ot=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},en=(n,t="")=>`<svg viewBox="0 0 64 64" ${t}>${n}</svg>`,Ri='stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',Pe={pepper:en(`<path ${Ri} fill="#ff4b2e" d="M44 18c10 8 8 34-22 40-8 1-14-3-14-7 14 0 20-10 20-20 0-9 8-18 16-13z"/><path ${Ri} fill="#5fc13e" d="M34 20c2-7 12-9 15 1-5-3-9 2-15-1zM43 14c0-5 3-8 8-8"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M42 27c2 8-1 15-7 20"/>`),jam:en(`<path ${Ri} fill="#e0184a" d="M14 24h36l3 8v20a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7V32z"/><path ${Ri} fill="#ffb02e" d="M12 10h40v13H12z"/><path ${Ri} fill="#fff3da" d="M18 36h28v14H18z"/><circle cx="32" cy="43" r="4.500" fill="#e0184a"/>`),ballon:en(`<path ${Ri} fill="#2fb5e0" d="M32 50C10 40 12 7 32 7s22 33 0 43z"/><path ${Ri} fill="#2fb5e0" d="m27 57 5-7 5 7z"/><path fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" d="M23 27c0-6 3-10 7-11"/>`),bel:en(`<circle ${Ri} cx="32" cy="32" r="25" fill="#bdf0ff"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M17 30c1-7 6-12 12-13"/><circle cx="45" cy="44" r="3.500" fill="#ff9fd0"/><circle cx="38" cy="49" r="2" fill="#fff"/>`),toet:en(`<path ${Ri} fill="#ffc02e" d="M24 26 54 10v44L24 38z"/><path ${Ri} fill="#e8432f" d="M8 25h10a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H8a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z"/><path ${Ri} fill="#ffe07a" d="M54 10c6 6 6 38 0 44-4-8-4-36 0-44z"/>`),drift:en('<path fill="none" stroke="#fff3da" stroke-width="6" stroke-linecap="round" d="M12 54c0-26 12-36 34-36M26 56c0-18 8-24 22-24"/><path fill="#fff3da" d="m42 6 18 12-18 12z"/>'),l:en('<path fill="#fff3da" d="M44 10v44L12 32z"/>'),r:en('<path fill="#fff3da" d="M20 10v44l32-22z"/>'),back:en('<path fill="none" stroke="#fff3da" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M40 12 20 32l20 20"/>'),pause:en('<path stroke="#fff3da" stroke-width="10" stroke-linecap="round" d="M22 14v36M42 14v36"/>'),on:en('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path fill="none" stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="M43 24q5 8 0 16M51 17q10 15 0 30"/>'),off:en('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="m44 24 14 16M58 24 44 40"/>'),full:en('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M10 24V10h14M40 10h14v14M54 40v14H40M24 54H10V40"/>'),small:en('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M24 10v14H10M54 24H40V10M40 54V40h14M10 40h14v14"/>'),lock:en('<path fill="none" stroke="#0d2f28" stroke-width="7" d="M20 30V20a12 12 0 0 1 24 0v10"/><rect x="12" y="28" width="40" height="28" rx="8" fill="#0d2f28"/><circle cx="32" cy="41" r="5" fill="#fff3da"/>'),paw:en('<g fill="#fff3da"><ellipse cx="32" cy="43" rx="15" ry="12"/><ellipse cx="13" cy="29" rx="6" ry="8"/><ellipse cx="51" cy="29" rx="6" ry="8"/><ellipse cx="24" cy="17" rx="6" ry="9"/><ellipse cx="40" cy="17" rx="6" ry="9"/></g>'),kwast:en('<path fill="#ffc02e" stroke="#0d2f28" stroke-width="3" stroke-linejoin="round" d="M32 6c10 14 17 22 17 33a17 17 0 0 1-34 0C15 28 22 20 32 6z"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M23 40c0 5 3 8 7 9"/>'),dob:en('<rect x="8" y="8" width="48" height="48" rx="12" fill="#0d2f28"/><g fill="#fff3da"><circle cx="21" cy="21" r="5"/><circle cx="43" cy="43" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="43" cy="21" r="5"/><circle cx="21" cy="43" r="5"/></g>'),niet:en('<circle cx="32" cy="32" r="20" fill="none" stroke="#8a7a58" stroke-width="6"/><path stroke="#8a7a58" stroke-width="6" d="m18 46 28-28"/>'),home:en('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M32 10 8 32h7v20h12V38h10v14h12V32h7z"/>'),star:n=>en(`<path fill="${n?"#ffc02e":"#dcc79a"}" stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" d="m32 5 8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 24l19-2z"/>`),mar:en('<circle cx="32" cy="32" r="26" fill="#39d0ff"/><path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" d="M16 40c8 4 10-18 18-16s8 12 14 8"/>')},_m={pepper:"Turbopeper!",jam:"Plakjam!",ballon:"Waterballon!",bel:"Zeepbel!",toet:"Megatoeter!"},ym=[{id:"rustig",n:"Rustig",top:20,ai:.915,rub:.36},{id:"vlot",n:"Vlot",top:25,ai:.985,rub:.24},{id:"turbo",n:"Turbo",top:30,ai:1.005,rub:.15}],fd={dag:"jungle",avond:"woud",nacht:"pool",ruimte:"ruimte",snoep:"snoep",zee:"zee"},fo=3,Mm="toetertoer-v2",hd=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},bm=(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}},dd=()=>{let n=hd("speelkist-v1");return n&&Array.isArray(n.kids)&&n.kids.length?n:null},go=()=>dd()?.kids.map((n,t)=>String(n.name||"Speler "+(t+1)))||["Speler 1","Speler 2"],Dy=n=>Object.values(n||{}).reduce((t,e)=>t+(+e||0),0),fn=hd(Mm),Nt;if(!fn||!Array.isArray(fn.kids)){let n=hd("toetertoer-v1");if(fn={snd:n?.snd!==!1,cur:0,kids:[]},n){let{snd:t,...e}=n;e.tot=Math.max(Dy(e.st),+e.n||0),fn.kids=go().map(()=>JSON.parse(JSON.stringify(e)))}}var Ci=()=>bm(Mm,fn);function ud(n){fn.cur=n,Nt=fn.kids[n]={ch:0,mood:"dag",sp:0,help:!0,st:{},best:{},n:0,tot:0,look:{},...fn.kids[n]},Hh[Nt.mood]||(Nt.mood="dag"),cn[Nt.ch]||(Nt.ch=0),window.TT_TEST?.tot!=null&&(Nt.tot=window.TT_TEST.tot),xo(uo(Nt.mood))||(Nt.mood="dag")}var Qr={jungle:0,ruimte:5,snoep:12,zee:20},pd=["jungle","ruimte","snoep","zee"],xo=n=>Nt.tot>=Qr[n]||(Nt.st[n]||0)>0,mi=n=>Nt.look[cn[n].id]||(Nt.look[cn[n].id]={});jt.set(fn.snd);var Hn=new Fc(ea("#gl")),hn=new Rn(58,1,.25,900),Ft,Ke,kn,Yi,bn,lr=[],Sn="menu",us=1,ds=1,rr=!1,Ns=0,Oe=null,Kc=null,Ii=[],de=null,ps={jungle:{def:kh,mk:Xp,veh:"",n:"Jungle",load:"De jungle wordt geplant...",dust:["#b98a5e","#6f9a3a"],leaf:["#7fbf45","#d6b23c","#4f9a34"]},ruimte:{def:Hp,mk:Yp,veh:"raket",n:"Ruimte",load:"De raketten worden volgetankt...",dust:["#a9a0d8","#c9c0ea"],leaf:["#2fe0ff","#ff5db6","#d7cdf0"]},snoep:{def:Gp,mk:Zp,veh:"",n:"Snoepland",load:"De taarten komen uit de oven...",dust:["#c9986e","#ffe3ef"],leaf:["#ff5d8f","#ffcf3c","#57c9f0"]},zee:{def:Vp,mk:$p,veh:"duik",n:"Onderwater",load:"De duikboten gaan te water...",dust:["#e8c8a0","#f2e4c8"],leaf:["#ffd8b0","#fff0d8","#ff9a8a"]}},uo=n=>ps[n]?n:"jungle",fm={},sd={},jn=null,md,gd,xd,rd=Ai("#ffffff"),Sm=["#ff5d8f","#ffd23c","#2fb5e0","#5fd13e","#ff6a3a"].map(Ai),Ny=[[3,1.6,.3],[.5,1.7,3.2],[3.2,.6,2.6]];for(let n=go().length;n-- >0;)ud(n);ud(Math.min(dd()?.cur??fn.cur,go().length-1)||0);var jh=n=>{let t=new Set;Object.values(sd).flat().forEach(e=>{e.m.root.traverse(i=>{t.add(i.geometry),t.add(i.material)})}),n.traverse(e=>{e.geometry&&!t.has(e.geometry)&&e.geometry.dispose(),(e.isInstancedMesh||e.isLight)&&e.dispose?.();let i=e.material;if(i&&!t.has(i)&&!Object.values(wm).includes(i)){for(let s of["map","emissiveMap","normalMap"])i[s]?.dispose();for(let s of Object.values(i.uniforms||{}))s?.value?.isTexture&&s.value.dispose();i.dispose()}})},wm={},hm=[];function jc(n){if(Kc===n)return;let t=Hh[n],e=Hn.r;Ke&&(jh(kn.group),jh(Yi.group),jh(bn.o),hm.forEach(l=>l.dispose())),Ke=new Oi;let i=Gh(e,t,!0),s=Gh(e,t,!1),r=new Vr(e);Ke.background=i.texture;let a=r.fromCubemap(s.texture);Ke.environment=a.texture,hm=[i,a],r.dispose(),Ke.environmentIntensity=t.env,s.dispose(),Ke.fog=new ya(t.fog,t.fogD),Hn.mood(t);let o=uo(n);if(jn=ps[o],Ft=fm[o]=fm[o]||new Pc(jn.def),ho=null,[md,gd]=jn.dust.map(Ai),xd=jn.leaf.map(Ai),jt.world(o,jn.veh),kn=jn.mk(Ft,t,e),wm=ln,Yi=rm(Ft,t.night),Ke.add(kn.group,Yi.group),lr=sd[jn.veh]=sd[jn.veh]||cn.map((l,f)=>({m:kc(f,jn.veh,mi(f)),lk:Zr(mi(f))})),lr.forEach(l=>Ke.add(l.m.root,l.m.blob)),po(),bn=new Hc,Ke.add(bn.o),t.night){let l=new Ga("#ffe2b0",260,48,.52,.75,1.5);Ke.add(l,l.target),kn.lamp=l}Ii=[],Kc=n,hn.position.set(0,8,40),Uy(-10,hn),Hn.r.compile(Ke,hn)}function po(){lr.forEach((n,t)=>{let e=Zr(mi(t));if(e===n.lk)return;let i=n.m;n.m=kc(t,jn.veh,mi(t)),n.lk=e;for(let s of["root","blob"])n.m[s].position.copy(i[s].position),n.m[s].rotation.copy(i[s].rotation),n.m[s].visible=i[s].visible,Ke.remove(i[s]),Ke.add(n.m[s]);i.drop()})}var Uy=(n,t)=>{let e=Ft.pos(n,0);t.position.set(e.x,Ft.at(Ft.py,n)+3,e.z)};function Em(n,t){let e=ea("#load");e.querySelector("p").textContent=n,e.classList.remove("off"),setTimeout(()=>requestAnimationFrame(()=>{t(),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("off")))}),window.TT_TEST?0:480)}var ye=(n,t)=>n+Math.random()*(t-n);function Fy(n,t,e,i){return{...lr[n],i:n,me:i,D:t,d:e,phi:0,v:0,y:Ft.ground(t,e),vy:0,gvy:0,air:!1,steer:0,drift:0,ch:0,slip:0,boost:0,spin:0,inv:0,shield:0,item:null,roul:0,mar:0,ai:{lane:ye(-2.5,2.5),t:ye(1,3),use:0,sk:ye(-.025,.02)},rank:0,done:0,top:0,jmp:0}}function ad(n,t,e){let i=Ft.wrap(n.D),s=Ft.at(Ft.k,i),r=Ft.lim(i),a=n.top*(1+.011*n.mar),o=Math.abs(n.d)>Ft.hw+.4&&!n.air;n.boost>0?(n.boost-=e,a*=1.4):o&&(a*=.68),n.spin>0&&(n.spin-=e,a*=.22),n.inv>0&&(n.inv-=e),n.shield>0&&(n.shield-=e),n.v+=(a-n.v)*(1-Math.exp(-e*(n.v>a?n.spin>0?4:1.6:n.boost>0?4.5:.95))),n.steer=Tn(n.steer,n.spin>0?0:t.steer,t.ana?18:9,e);let l=n.steer;if(t.drift&&!n.drift&&!n.air&&n.spin<=0&&n.v>9&&Math.abs(l)>.28&&(n.drift=Math.sign(l),n.ch=0,n.vy=3.1*Math.sqrt((Ft.def.grav||23)/23),n.air=!0,n.me&&jt.play("jump")),n.drift)if(!t.drift||n.spin>0||n.v<7){let c=n.ch>2.1?1.45:n.ch>.85?.75:0;c&&n.spin<=0&&(n.boost=Math.max(n.boost,c),n.me&&(jt.play("boost",.8,c>1?1:1.2),fr(c>1?"Superdrift!":"Drift!"))),n.drift=0}else n.ch+=e*(.75+.5*Math.max(0,l*n.drift));n.slip=Tn(n.slip,n.drift*.42,8,e);let f=n.v*Math.cos(n.phi)/Math.max(.45,1-s*n.d)*e;if(t.help){let c=n.drift?n.drift*.26+l*.36:l*.5;n.phi+=(c-n.phi)*(1-Math.exp(-5*e))-s*f*.24;let h=Math.abs(n.d)-(Ft.hw-1);h>0&&Math.abs(l)<.9&&(n.phi-=Math.sign(n.d)*Math.min(h,2)*.5*e*(1-Math.abs(l)*.5))}else n.phi+=(n.drift?n.drift*.62+l*1.05:l*1.5)*Me(n.v/9,0,1)*e-s*f;if(n.phi=Me(n.phi,-.95,.95),n.d+=n.v*Math.sin(n.phi)*e,Math.abs(n.d)>r){let c=Math.sign(n.d);if(n.d=c*r,n.phi*c>.12&&n.v>8){n.me&&jt.play("hit",Me(n.phi*c,0,1)*1.5);let h=n.p;bn.burst(h.x,h.y+.5,h.z,6,4,xd,{s:.3,drag:1})}n.phi*c>0&&(n.phi=-c*.1),n.v*=1-1.1*e}n.D+=f;let u=Ft.ground(n.D,n.d);if(n.air)n.vy-=(Ft.def.grav||23)*e,n.y+=n.vy*e,n.jmp+=e,n.y<=u&&n.vy<=Math.max(0,n.gvy)+.01&&(n.y=u,n.air=!1,n.jmp>.42&&(Oy(n,9),n.me&&jt.play("drop",.6),n.boost=Math.max(n.boost,.5)),n.vy=0),n.gvy=0;else{let c=(u-n.y)/e;n.y-u>.55?(n.air=!0,n.jmp=0,n.vy=Me(n.gvy,0,7.5),n.me&&n.vy>3&&(fr("Hoppa!"),jt.play("jump"))):(n.gvy=Tn(n.gvy,c,20,e),n.y=c<0?Math.max(u,n.y-Math.max(9,-c)*e):u),n.air===!1&&(n.jmp=0)}let p=Ft.pos(n.D,n.d);n.p={x:p.x,y:n.y,z:p.z},n.yaw=Math.atan2(p.tx,p.tz)-n.phi}var Oy=(n,t)=>{let e=Math.abs(n.d)>Ft.hw?gd:md;for(let i=0;i<t;i++)bn.add(n.p.x+ye(-.9,.9),n.p.y+.15,n.p.z+ye(-.9,.9),ye(-2,2),ye(.6,2.4),ye(-2,2),ye(.4,.9),.35,1.5,e,.42,!1,-1,2)};function By(n,t){let e=Math.sin(n.yaw-n.slip*1),i=Math.cos(n.yaw-n.slip),s=Math.abs(n.d)>Ft.hw+.3;if(!(n.me||Math.abs(n.D-Oe.D)<45))return;let a=(o,l)=>[n.p.x-e*l-i*o*-1*-1,n.p.y+.14,n.p.z-i*l+e*o];if(!n.air&&n.v>6){let o=n.drift||s?.9:.28;if(Math.random()<o){let l=Math.random()<.5?-1:1,[f,u,p]=a(l*.8,1);bn.add(f,u,p,-e*2+ye(-.8,.8),ye(.5,1.7),-i*2+ye(-.8,.8),ye(.35,.75),.3,s||n.drift?1.5:1,s?gd:md,n.drift||s?.42:.26,!1,-.5,1.5)}if(s&&Math.random()<.3){let[l,f,u]=a(ye(-.8,.8),.9);bn.add(l,f,u,ye(-2,2),ye(2,5),ye(-2,2),.7,.16,.12,xd[Math.random()*3|0],1,!1,-9)}}if(n.drift&&!n.air){let o=Ny[n.ch>2.1?2:n.ch>.85?1:0];if(n.ch>.25)for(let l of[-1,1]){let[f,u,p]=a(l*.82,.95);bn.add(f,u,p,-e*3+ye(-2.5,2.5),ye(1,4.5),-i*3+ye(-2.5,2.5),ye(.15,.38),.2,.05,o,1,!0,-9)}}if(n.boost>0&&Math.random()<.8){let[o,l,f]=a(ye(-.4,.4),1.7);bn.add(o,l+.5,f,-e*4+ye(-1,1),ye(0,1.4),-i*4+ye(-1,1),.3,.42,.08,[2.6,.9,.2],.8,!0,0)}if(jn.veh==="duik"&&Math.random()<(n.boost>0?.9:.35)){let[o,l,f]=a(ye(-.5,.5),1.8);bn.add(o,l+.5,f,ye(-.6,.6),ye(1,2.6),ye(-.6,.6),ye(.5,1.1),.16,.26,[.8,1,1.1],.55,!0,2)}jn.def===kh&&Ft.bridge[Math.floor(Ft.wrap(n.D)/Ft.ds)%Ft.n]&&n.me&&Math.random()<.05&&bn.burst(n.p.x+i*6,1,n.p.z-e*6,4,2,[rd],{s:.2})}function zy(n){let t=n.rank/5,e={pepper:1+t*3,jam:1.6-t,ballon:n.rank?1.2+t*.6:0,bel:1.3-t*.6,toet:n.rank?.5+t*1.1:.35},i=Object.values(e).reduce((s,r)=>s+Math.max(0,r),0)*Math.random();for(let s in e)if(i-=Math.max(0,e[s]),i<=0)return s;return"pepper"}function mo(n,t){if(n.shield>0){n.shield=0,n.inv=.8,jt.play("pop",ar(n)),bn.burst(n.p.x,n.p.y+1,n.p.z,16,5,[Ai("#bdf0ff"),rd],{s:.22,gr:-3});return}if(n.inv>0||n.done)return;n.spin=t==="toet"?.7:1.05,n.inv=2.6,n.boost=0,n.drift=0;let e=Math.min(n.mar,2);n.mar-=e,jt.play(t==="ballon"?"splash":"tol",ar(n)),n.me&&(fr(t.say||(t==="ballon"?"Kletsnat!":t==="jam"?"Plak plak!":"Toet! Schrik!")),cr()),bn.burst(n.p.x,n.p.y+.8,n.p.z,t==="ballon"?34:14,t==="ballon"?6:4,t==="ballon"?[Ai("#7fdcff"),rd]:t==="jam"?[Ai("#e0184a")]:[Ai("#ffe15a")],{s:.3})}var ar=n=>n.me?1:Me(1-Math.abs(n.D-Oe.D)/55,0,1)*.7;function vd(n){if(!de||!de.go||n.spin>0||n.done)return;if(!n.item){n.me&&(jt.play("toet",.8,1.1),n.toot=.5);return}let t=n.item;if(n.item=null,n.me&&(fr(_m[t]),cr()),t==="pepper")n.boost=1.9,jt.play("boost",ar(n));else if(t==="bel")n.shield=7,jt.play("bel",ar(n));else if(t==="jam"){let e=n.D-3.2,i=n.d,s=Ft.pos(e,i),r=am();r.position.set(s.x,Ft.ground(e,i)+.06,s.z),Ke.add(r),Ii.push({k:"jam",D:e,d:i,m:r,own:n,t:45,age:0}),jt.play("drop",ar(n))}else if(t==="ballon"){let e=om(cn[n.i].col);Ke.add(e);let i=null,s=150;for(let r of de.ks){let a=r.D-n.D;r!==n&&!r.done&&a>1&&a<s&&(s=a,i=r)}Ii.push({k:"ballon",D:n.D+2.2,d:n.d,m:e,own:n,tg:i,t:5,age:0}),jt.play("jump",ar(n))}else{jt.play("toet",Math.max(ar(n),.25),.72);let e=lm();e.position.set(n.p.x,n.p.y+.7,n.p.z),Ke.add(e),Ii.push({k:"ring",m:e,t:.55,T:.55}),n.toot=.8;for(let i of de.ks)i!==n&&Math.abs(i.D-n.D)<24&&mo(i,"toet")}}function ky(n){Ii=Ii.filter(t=>{t.t-=n,t.age=(t.age||0)+n;let e=t.t<=0;if(t.k==="ring"){let i=1-t.t/t.T;t.m.scale.setScalar(2+i*24),t.m.material.opacity=1-i}else{if(t.k==="ballon"){t.D+=n*(Math.max(t.own.v,de.sp.top)+17),t.tg&&(t.d=Tn(t.d,t.tg.d,5,n));let i=Ft.pos(t.D,t.d);t.m.position.set(i.x,Ft.ground(t.D,t.d)+1+Math.sin(t.age*9)*.12,i.z),t.m.rotation.set(0,Math.atan2(i.tx,i.tz),t.age*6),Math.random()<.5&&bn.add(i.x,t.m.position.y,i.z,ye(-1,1),ye(0,1),ye(-1,1),.5,.16,.04,Ai("#9fe6ff"),.9,!1,-6),t.tg&&t.D>t.tg.D+4&&(e=!0)}else{let i=Math.min(1,t.age*4);t.m.scale.set(i,i,i)}for(let i of de.ks)!(i===t.own&&t.age<(t.k==="jam"?1.2:9))&&!e&&Math.abs(i.D-t.D-(t.k==="jam"?Math.round((i.D-t.D)/Ft.L)*Ft.L:0))<1.5&&Math.abs(i.d-t.d)<1.5&&i.y-Ft.at(Ft.py,i.D)<1.6&&(mo(i,t.k),e=!0);e&&t.k==="ballon"&&t.t>0&&bn.burst(t.m.position.x,t.m.position.y,t.m.position.z,12,4,[Ai("#9fe6ff")],{s:.2})}return e&&(Ke.remove(t.m),t.m.traverse(i=>i.geometry&&i.geometry.dispose())),!e})}var Tm=(n,t)=>Math.sin(t*n.w+n.ph)*n.amp;function Hy(){for(let n of kn.haz||[]){let t=n.d=Tm(n,Ns),e=Ft.pos(n.s,t),i=Math.abs(Math.sin(Ns*(n.hop>.5?3.4:9)+n.ph)),s=Ft.ground(n.s,t);if(n.y=s+n.hop*i,n.g.position.set(e.x,n.y,e.z),n.g.rotation.y=n.spin?Ns*2.5:Math.atan2(-e.tx,-e.tz),n.hop>.5&&n.g.scale.set(1.12-.2*i,.82+.3*i,1.12-.2*i),de&&de.go)for(let r of de.ks){let a=Ft.wrap(r.D)-n.s;Math.abs(a)<1.9&&Math.abs(r.d-t)<(de.sp.id==="rustig"&&r.me?1.15:1.6)&&r.y-s<1.5&&r.inv<=0&&!r.done&&(n.n=(n.n||0)+(r.me?1:0),mo(r,n),de.sp.id==="rustig"&&r.spin>0&&(r.spin=Math.min(r.spin,.6)))}}}function Gy(n){let t=Ft.wrap(n.D);if(n.y-Ft.at(Ft.py,t)>2.4)return;let e=i=>{let s=Math.abs(i-t);return Math.min(s,Ft.L-s)};for(let i of Yi.mar)if(i.t<=0&&Math.abs(i.d-n.d)<1.35&&e(i.s)<1.3){if(!n.me&&n.mar>5)continue;i.t=9,n.mar<10&&n.mar++,n.me&&(jt.play("coin",1,1+n.mar*.05),bn.burst(i.x,i.y,i.z,7,3,[[1.5,2.4,3]],{s:.16,add:!0,life:.5,up:1}),cr())}for(let i of Yi.boxes)if(i.t<=0&&Math.abs(i.d-n.d)<1.6&&e(i.s)<1.5){i.t=3.5;let s=i.g.position;Math.abs(n.D-Oe.D)<60&&bn.burst(s.x,s.y,s.z,22,5,Sm,{s:.22,gr:-7,drag:1}),!n.item&&n.roul<=0&&(n.roul=n.me?1:.5,n.me&&jt.play("pak"))}for(let i of Yi.pads)Ft.wrap(t-i.s)<i.len&&Math.abs(n.d-i.d)<i.w+.3&&!n.air&&(n.boost<.3&&n.me&&jt.play("boost"),n.boost=Math.max(n.boost,.95))}function Vy(n,t){let e=n.ai,i=Ft.wrap(n.D),s=Ft.at(Ft.ks,i+14);e.t-=t,e.t<0&&(e.t=ye(1.5,4),e.lane=ye(-3.2,3.2));let r=Me(s*95,-1,1)*(Ft.hw-2.6)*.75+e.lane*.6;if(!n.item){for(let l of Yi.boxes)if(Ft.wrap(l.s-i)<34&&l.t<=0&&Math.abs(l.d-n.d)<2.6){r=l.d;break}}for(let l of Ii)if(l.k==="jam"){let f=l.D-n.D;f>0&&f<20&&Math.abs(l.d-n.d)<2.2&&(n.i+(l.age*.2|0))%4&&(r=l.d+(n.d>=l.d?3:-3))}for(let l of de.ks)if(l!==n){let f=l.D-n.D;f>0&&f<7&&Math.abs(l.d-n.d)<1.7&&(r+=(n.d>=l.d?1:-1)*2.4)}for(let l of kn.haz||[]){let f=Ft.wrap(l.s-i);if(f<26&&f>.5){let u=Tm(l,Ns+f/Math.max(n.v,8));Math.abs(u-n.d)<2.9&&(n.i+Math.floor(n.D/Ft.L))%4&&(r=u+(n.d>=u?3.4:-3.4)),Math.abs(r)>Ft.hw-1.3&&(r=u-Math.sign(r)*3.6)}}r=Me(r,-(Ft.hw-1.3),Ft.hw-1.3);let a=de.sp,o=n.D-Oe.D;if(n.top=a.top*(a.ai+e.sk-Me(o/95,-.6,.75)*a.rub),n.done&&(n.top=a.top*.8),n.item&&de.go){e.use+=t;let l=-o;if(e.use>2.2+n.i*.5){let f=n.item==="ballon"&&l>0&&l<60;(!(a.id==="rustig"&&(f||n.item==="toet"&&Math.abs(o)<26))||e.use>9)&&(a.id==="rustig"&&f?n.item=null:vd(n),e.use=0)}}return{steer:Me((r-n.d)*.34-n.phi*.6,-1,1),drift:Math.abs(s)>.026&&n.v>14,help:!0}}function Wy(){let n=de.ks;for(let t=0;t<n.length;t++)for(let e=t+1;e<n.length;e++){let i=n[t],s=n[e],r=i.D-s.D,a=i.d-s.d;if(Math.abs(r)<2.5&&Math.abs(a)<1.65&&Math.abs(i.y-s.y)<1.3){let o=1.65-Math.abs(a),l=2.5-Math.abs(r);if(o<l){let f=(a>=0?1:-1)*o*.5;i.d+=f,s.d-=f,i.phi+=Math.sign(f)*.05,s.phi-=Math.sign(f)*.05}else{let f=r>=0?1:-1;i.D+=f*l*.5,s.D-=f*l*.5;let u=(i.v+s.v)/2;i.v=Jt(i.v,u+f*.8,.5),s.v=Jt(s.v,u-f*.8,.5)}(i.me||s.me)&&jt.play("hit",.45),i.shield>0&&s.shield<=0?mo(s,"bel"):s.shield>0&&i.shield<=0&&mo(i,"bel")}}}function Am(){ai=null,xo(uo(Nt.mood))||(Nt.mood="dag"),Qn.replaceChildren(),Em(ps[uo(Nt.mood)].load,()=>{jc(Nt.mood),jt.music(fd[Nt.mood]),tf()})}function tf(){Ii.forEach(s=>Ke.remove(s.m)),Ii=[],Yi.mar.forEach(s=>s.t=0),Yi.boxes.forEach(s=>{s.t=0,s.g.visible=!0});let n=ym[Nt.sp],t=cn.map((s,r)=>r).filter(s=>s!==Nt.ch).sort(()=>Math.random()-.5),i=[t[0],t[1],t[2],Nt.ch,t[3],t[4]].map((s,r)=>Fy(s,-5.5-r*3.5,r%2?2.6:-2.6,s===Nt.ch));de={ks:i,sp:n,t:-4.3,go:!1,n:4,time:0,res:null},Oe=i.find(s=>s.me),i.forEach(s=>{s.top=n.top,s.m.root.visible=s.m.blob.visible=!0,ad(s,{steer:0,help:!0},1e-4),s.v=0}),Sn="race",Xn=null,rM(),_d(!0)}var Xi={steer:0,drift:!1,ana:!1},jr={},qe={};function _d(n){[...de.ks].sort((e,i)=>e.done&&i.done?e.done-i.done:e.done?-1:i.done?1:i.D-e.D).forEach((e,i)=>e.rank=i),(n||de.pr!==Oe.rank)&&(de.pr=Oe.rank,cr(!0))}function Rm(n){if(Ns+=n,Ie.value+=n,Sn==="race"||Sn==="done"){let e=de;if(e.t+=n,e.go)e.clock=(e.clock||0)+n,Sn==="race"&&(e.time=e.clock);else{let a=Math.ceil(-e.t);a!==e.n&&a<=3&&(e.n=a,a>0&&(xm(a),jt.beep(523))),e.t>=0&&(e.go=!0,xm("Toet!","go"),jt.beep(1046,.45,.3),jt.play("toet",.6,1.15),e.early!=null&&e.early>-.45&&(Oe.boost=1.2,fr("Raketstart!"),jt.play("boost")),de.ks.forEach(o=>{!o.me&&Math.random()<.3&&(o.boost=.5)}))}let i=Math.max(1,Math.ceil(n/.0168)),s=n/i;for(let a=0;a<i;a++)for(let o of e.ks){if(!e.go){o.m.hold=1;continue}o.me&&!o.done?(o.top=e.sp.top,ad(o,{...Xi,help:Nt.help},s)):ad(o,Vy(o,s),s),Gy(o),o.roul>0&&(o.roul-=s,o.me&&(o.roul*12|0)!==o.rq&&(o.rq=o.roul*12|0,Om(Object.keys(_m)[Math.random()*5|0])),o.roul<=0&&(o.item=zy(o),o.me&&(cr(),jt.play("pop")))),!o.done&&o.D>=fo*Ft.L&&(o.done=e.clock+1e-4-Math.min(.016,(o.D-fo*Ft.L)/Math.max(o.v,1)*.5),o.me&&$y())}e.go&&(Wy(),ky(n),_d());let r=Me(Math.floor(Oe.D/Ft.L)+1,1,fo);r!==e.lap&&(r===fo&&e.lap&&(jt.say("v_laatste"),jt.music(fd[Nt.mood],1.07),fr("Laatste ronde!")),e.lap=r,cr());for(let a of e.ks)By(a,n),Xy(a,n);jt.engine(Oe.v,Oe.boost>0,Oe.drift&&!Oe.air,Math.abs(Oe.d)>Ft.hw+.4,Sn==="race"&&!e.res),aM(),Yy(n)}else Qy(n);Hy(),Yi.step(n,Ns),bn.step(n,Hn.rt.height/(2*Math.tan(hn.fov*Math.PI/360)));let t=Oe&&Sn!=="menu"?Oe.p:ri;if(kn.update(n,hn,Hn.rt.height,t),kn.lamp&&Oe&&Sn!=="menu"){let e=Oe,i=Math.sin(e.yaw),s=Math.cos(e.yaw);kn.lamp.intensity=130,kn.lamp.position.set(e.p.x+i*1.4,e.p.y+1.5,e.p.z+s*1.4),kn.lamp.target.position.set(e.p.x+i*14,e.p.y-.2,e.p.z+s*14)}else kn.lamp&&(kn.lamp.intensity=45,kn.lamp.position.set(ri.x,ri.y+6,ri.z+2),kn.lamp.target.position.copy(ri))}var od=new D,KS=new D,dm=new Ae,um=new Ae,qy=new D(0,1,0);function Xy(n,t){let e=n.m.root,i=Ft.at(Ft.py,n.D+1.3)+Ft.ramp(n.D+1.3,n.d),s=Ft.at(Ft.py,n.D-1.3)+Ft.ramp(n.D-1.3,n.d);e.position.set(n.p.x,n.y+.02,n.p.z);let r=n.spin>0?n.spin/1.05*yt*2:0;n.pt=Tn(n.pt||0,n.air?Me(-n.vy*.035,-.2,.25):-Math.atan2(i-s,2.6),10,t),dm.setFromAxisAngle(qy,n.yaw-n.slip+r),um.setFromAxisAngle(od.set(1,0,0),n.pt),e.quaternion.copy(dm).multiply(um);let a=Ft.ground(n.D,n.d);n.m.blob.position.set(n.p.x,a+.07,n.p.z),n.m.blob.rotation.set(0,n.yaw-n.slip+r,0),n.m.blob.scale.setScalar(Me(1-(n.y-a)*.13,.4,1)),n.m.anim(t,{steer:n.steer,v:de.go?n.v:.2,slip:n.slip,boost:n.boost>0,spin:n.spin>0,air:n.air,shield:n.shield>0,t:Ns,happy:n.done&&n.rank<3})}var Xn=null;function Yy(n){let t=Oe,e=de,i=t.yaw-t.slip*.35,s=6.3,r=3.45,a=58;t.done&&(e.orb=(e.orb||0)+n*.55,i+=Math.PI-.55+Math.sin(e.orb)*.5,s=5.2,r=1.7,a=44);let o=!e.go&&e.t<-3?Zy((-3-e.t)/1.3):0;Xn||(Xn={yaw:i,y:t.p.y,fov:a});let l=((i-Xn.yaw+Math.PI)%yt+yt)%yt-Math.PI;Xn.yaw+=l*(1-Math.exp(-n*(t.done?2.4:6.5))),Xn.y=Tn(Xn.y,t.p.y,t.air?4:11,n),Xn.fov=Tn(Xn.fov,a+(t.boost>0?13:0),t.boost>0?6:3,n),Hn.boost=Tn(Hn.boost,t.boost>0&&!t.done?1:0,7,n);let f=Xn.yaw+o*1.9,u=s+o*3,p=t.p.x-Math.sin(f)*u,c=t.p.z-Math.cos(f)*u;hn.position.set(p,Math.max(Xn.y+r-o*.8,Ft.height(p,c)+.7),c),hn.fov=Xn.fov;let h=t.done?0:7;od.set(t.p.x+Math.sin(Xn.yaw)*h*(1-o),Xn.y+(t.done?.9:1.25),t.p.z+Math.cos(Xn.yaw)*h*(1-o)),hn.lookAt(od),hn.rotateZ(-t.steer*.018),Cm(t.done&&e.res?[.2,0]:[0,0])}var Zy=n=>(n=Me(n,0,1),n*n*(3-2*n)),Gc=0,Vc=0;function Cm([n,t]){Gc=Jt(Gc,n,.08),Vc=Jt(Vc,t,.08),Math.abs(Gc)+Math.abs(Vc)>.002?hn.setViewOffset(us,ds,Gc*us,Vc*ds,us,ds):hn.clearViewOffset(),hn.updateProjectionMatrix()}function $y(){Sn="done";let n=Oe.rank;jt.engine(0,0,0,0,!1),jt.play("win"),setTimeout(()=>jt.say(n===0?"v_eerste":"v_klaar"),500),fr(n===0?"Eerste!":"Finish!");let t=Nt.mood+Nt.sp,e=[3,2,1][n]||1;de.stars=e;let i=Nt.tot;Nt.tot+=e,de.news=Lm(i,Nt.tot),Nt.st[Nt.mood]=Math.max(Nt.st[Nt.mood]||0,e),de.rec=!Nt.best[t]||de.time<Nt.best[t],de.rec&&(Nt.best[t]=de.time),Nt.n++,Ci(),qe.ctl?.forEach(a=>a.remove());let s=0,r=setInterval(()=>{if(!de||s++>9||Sn!=="done")return clearInterval(r);let a=Oe.p;bn.burst(a.x+ye(-3,3),a.y+4+ye(0,2),a.z+ye(-3,3),22,4,Sm,{s:.24,gr:-3,drag:1.2,life:2})},260);setTimeout(()=>Sn==="done"&&Bm(),window.TT_TEST?1e9:2700)}var Ue=(n,t,e,i)=>{let s=Ot("button",n,t);return i&&s.setAttribute("aria-label",i),s.onclick=()=>{jt.unlock(),jt.play("pop"),e(s)},s},ld=document.documentElement,Yc=()=>document.fullscreenElement||document.webkitFullscreenElement,Im=ld.requestFullscreen||ld.webkitRequestFullscreen,pm=!!Im&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),Jy=()=>navigator.standalone===!0||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches,Pm=/iPhone|iPod/.test(navigator.userAgent);function Ky(){return Jy()&&!Yc()||!pm&&!Pm?"":Ue("rnd fs",Yc()?Pe.small:Pe.full,async()=>{if(!pm)return mm();try{if(Yc())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await Im.call(ld,{navigationUI:"hide"});try{await screen.orientation.lock("landscape")}catch{}}}catch{mm()}},"Volledig scherm")}function mm(){let n=Ot("div","ov"),t=Ot("div","box");t.append(Ot("h2","","Volledig scherm"),Ot("p","",Pm?window.TT_PREVIEW?"Op een iPhone kan dit niet in de proefversie. Zet Speelkist op je beginscherm en open Toetertoer van daaruit.":"Tik in Safari op Deel en kies \u201CZet op beginscherm\u201D. Open Speelkist daarna vanaf het beginscherm: dan vult de race het hele scherm.":"Deze browser laat hier geen volledig scherm toe."),Ue("big","Ok\xE9",()=>n.remove())),n.append(t),Qn.append(n)}for(let n of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(n,()=>{document.querySelectorAll(".fs").forEach(t=>t.innerHTML=Yc()?Pe.small:Pe.full),na()});var yd=()=>Ue("rnd",fn.snd?Pe.on:Pe.off,n=>{fn.snd=!fn.snd,Ci(),jt.set(fn.snd),n.innerHTML=fn.snd?Pe.on:Pe.off},"Geluid aan of uit"),jy=n=>`${n/60|0}:${(n%60).toFixed(1).padStart(4,"0").replace(".",",")}`,ta=(n,t)=>window.TT_IMG&&window.TT_IMG[t]||`img/${t}.${n}`,ri=new D,Qh=0,Ds=1;function Pi(){Sn="menu",ai=null,po(),de=null,Oe=null,Hn.boost=0,jt.engine(0,0,0,0,!1),Ii.forEach(u=>Ke.remove(u.m)),Ii=[],gm(Nt.ch);let n=Ot("div","gar"),t=Ot("h1"),e=Ot("p"),i=Ot("div","por"),s=u=>{Nt.ch=u,Ci(),gm(u),t.textContent=cn[u].name,e.textContent=`${cn[u].what}, ${{raket:"in een raket",duik:"in een duikboot"}[jn.veh]||"met "+cn[u].kart}`,[...i.children].forEach((p,c)=>p.className=c===u?"on":"")};cn.forEach((u,p)=>{let c=Ue("",`<img alt="" data-p="${p}" src="${ef(p)}">`,()=>{s(p),jt.play("toet",.4,.9+p*.08)},u.name);c.style.setProperty("--c",u.col),i.append(c)});let r=Ot("div","row");r.append(Ue("sm","Aankleden",()=>bd()),Ue("big","Kies een race",Md)),n.append(t,e,i,r),setTimeout(Um,60);let a=Ot("div","top");!window.TT_PREVIEW&&a.append(Ue("rnd",Pe.home,()=>location.href="../index.html","Terug naar Speelkist"));let l=Ue("chip",`<span></span>${Pe.star(1)}<b>${Nt.tot}</b>`,Dm,"Wie speelt er?");l.firstChild.textContent=go()[fn.cur],a.append(Ot("div","logo","Toetertoer"),Ot("i"),l,Ky(),yd()),a.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",Qn.replaceChildren(a,n),s(Nt.ch);let f=fd[Kc]||"jungle";if(jt.ready)jt.music(f);else{let u=()=>{jt.unlock(),Sn==="menu"&&(jt.music(f),jt.say("v_welkom"))};addEventListener("pointerup",u,{once:!0})}}function gm(n){Ds=0;let t=-9,e=Ft.pos(t,0),i=Ft.ground(t,0);ri.set(e.x,i,e.z),lr.forEach((s,r)=>{let a=n===r;s.m.root.visible=s.m.blob.visible=a,a&&(s.m.root.position.copy(ri),s.m.root.rotation.set(0,Math.atan2(e.tx,e.tz),0),s.m.blob.position.set(e.x,i+.07,e.z),s.m.blob.rotation.set(0,s.m.root.rotation.y,0),s.m.blob.scale.setScalar(1))})}var ai=null,Wc=0,qc=1;function Qy(n){let t=jn.veh?1:0;Qh+=n,Ds=Math.min(1,Ds+n*2.4);let e=lr[Nt.ch].m,i=e.root.rotation.y+.55+Math.sin(Qh*.35)*.38,s=5.5+t*1.1,r=1+2.2*Math.pow(1-Ds,2)*Math.sin(Ds*9)*.12;hn.fov=38;let a=ai&&ai!=="c"&&ai!=="p",o=mi(Nt.ch).h?1:0;Wc=Tn(Wc,a?1:0,5,n),qc=Tn(qc,a?e.seat+.95+(ai==="h"?.3+t*.35:0):1+t*.3+o*(.12+t*.2),5,n);let l=Jt(s+o*(.3+t*.5),t?5:3.9,Wc);hn.position.set(ri.x+Math.sin(i)*l,ri.y+Jt(1.65,qc+.35,Wc),ri.z+Math.cos(i)*l),hn.lookAt(ri.x,ri.y+qc,ri.z),e.root.scale.set(1/Math.sqrt(r),r,1/Math.sqrt(r)),e.anim(n,{steer:Math.sin(Qh*.9)*.5,v:0,slip:0,t:Ns,happy:Ds<1,look:0}),Cm([.2,0])}var Kr={dag:["Ochtend",'<circle cx="32" cy="32" r="12" fill="#ffc02e"/><path stroke="#ffc02e" stroke-width="5" stroke-linecap="round" d="M32 6v7M32 51v7M6 32h7M51 32h7M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5"/>'],avond:["Zonsondergang",'<path fill="#ff8a3c" d="M14 42a18 18 0 0 1 36 0z"/><path stroke="#ff8a3c" stroke-width="5" stroke-linecap="round" d="M6 51h52M32 10v8M10 24l6 5M54 24l-6 5"/>'],nacht:["Vuurvliegnacht",'<path fill="#8fb4ff" d="M40 8a24 24 0 1 0 16 36A22 22 0 0 1 40 8z"/>']},tM=Object.keys(Kr);function Md(){let n=Ot("div","pick"),t=Ot("div","cards"),e=Ot("div","opt"),i=()=>Kr[Nt.mood]?Nt.mood:Kr[Nt.jm]?Nt.jm:"dag",s=Ot("div","seg jm"),r=()=>{t.replaceChildren();for(let f of pd){let u=f==="jungle"?i():f,p=Nt.st[u]||0;if(!xo(f)){let c=Ue("dicht",`<img alt="" src="${ta("jpg","m_"+u)}"><i>${Pe.lock}</i><b>${ps[f].n}</b><span>nog ${Qr[f]-Nt.tot} ${Pe.star(1)}</span>`,()=>{jt.play("drop",.6),c.classList.remove("nee"),c.offsetWidth,c.classList.add("nee")},`${ps[f].n}, nog ${Qr[f]-Nt.tot} sterren`);t.append(c);continue}t.append(Ue(u===Nt.mood?"on":"",`<img alt="" src="${ta("jpg","m_"+u)}"><b>${ps[f].n}</b><span>${[1,2,3].map(c=>Pe.star(c<=p)).join("")}</span>`,()=>{Nt.mood=u,Ci(),r()}))}s.style.display=Kr[Nt.mood]?"":"none",s.replaceChildren(...tM.map(f=>Ue(f===Nt.mood?"on":"",en(Kr[f][1]),()=>{Nt.mood=Nt.jm=f,Ci(),r()},Kr[f][0])))};r();let a=Ot("div","seg");ym.forEach((f,u)=>{let p=Ue(u===Nt.sp?"on":"",f.n,()=>{Nt.sp=u,Ci(),[...a.children].forEach((c,h)=>c.className=h===u?"on":"")});a.append(p)});let o=Ot("div","seg");[["Stuurhulp",!0],["Zelf sturen",!1]].forEach(([f,u])=>{let p=Ue(u===Nt.help?"on":"",f,()=>{Nt.help=u,Ci(),[...o.children].forEach(c=>c.className=c===p?"on":"")});o.append(p)}),e.append(s,a,o);let l=Ot("div","top");l.append(Ue("rnd",Pe.back,Pi,"Terug"),Ot("i"),yd()),n.append(t,e,Ue("big","Racen!",Am)),Qn.replaceChildren(n,l)}function Lm(n,t){let e=pd.filter(i=>n<Qr[i]&&t>=Qr[i]&&!(Nt.st[i]>0)).map(i=>({w:i,n:ps[i].n}));for(let i of Ti)for(let s of i.o)n<s[2]&&t>=s[2]&&e.push({c:i,x:s,n:s[1]});return e}function eM(){let n=pd.find(e=>!xo(e));if(n)return`Nog <b>${Qr[n]-Nt.tot}</b> ${Pe.star(1)} tot ${ps[n].n}`;let t=Ti.flatMap(e=>e.o).filter(e=>e[2]>Nt.tot).sort((e,i)=>e[2]-i[2])[0];return t?`Nog <b>${t[2]-Nt.tot}</b> ${Pe.star(1)} tot ${t[1]}`:`Je hebt <b>${Nt.tot}</b> ${Pe.star(1)}`}var nM={h:[0,0],b:[1,0],n:[1,6],p:[2,0]},iM=(n,t)=>{let e=cn[Nt.ch],i=t[3]||(t[0]?"":n.k==="f"?{plons:"#8a5a3a",sloom:"#a98f6c",kwebbel:"#26222e",klieder:"#4cc76a",boing:"#5fd13e",vlek:"#f5a63a"}[e.id]:e.col);return t[0]==="goud"?"linear-gradient(140deg,#fff0b0,#ffb92e 45%,#b8760c)":t[0]==="zilver"?"linear-gradient(140deg,#fff,#c3cad8 45%,#8a93a6)":i==="rb"?"conic-gradient(#ff5148,#ffc02e,#5fd13e,#2fb5e0,#8d55dc,#ff5db6,#ff5148)":i};function cd(n,t){let e=Ot("s");if(n.k==="f"||n.k==="c")return e.className="kl",e.style.background=iM(n,t),e;let i=n.o.indexOf(t),s=nM[n.k];return!i&&n.k!=="p"?Ot("s","",Pe.niet):(e.style.cssText=`background:url(${ta("webp","spul")}) ${(s[1]+i)/11*100}% ${s[0]/2*100}%/1200% 300%`,e)}function bd(n="h"){Sn="menu",ai=n;let t=cn[Nt.ch],e=mi(Nt.ch),i=Ot("div","gar drs"),s=Ot("h2"),r=Ot("div","tabs"),a=Ot("div","kast"),o=d=>d[2]<=Nt.tot,l=(d,x)=>{if(s.innerHTML="",s.append(d.n+": "+x[1]),!o(x)){let m=Ot("span","",`nog ${x[2]-Nt.tot} ${Pe.star(1)}`);s.append(m)}},f=(d,x)=>{x?e[d]=x:delete e[d],Ci(),po(),Ds=.35},u=()=>{let d=Ti.find(m=>m.k===ai),x=qi(ai,e[ai]);l(d,x),[...r.children].forEach((m,g)=>m.className=Ti[g].k===ai?"on":""),a.replaceChildren(...d.o.map(m=>{let g=Ue((m===x?"on":"")+(o(m)?"":" dicht"),"",()=>{if(!o(m)){l(d,m),jt.play("drop",.5);return}f(d.k,m[0]),u()},m[1]+(o(m)?"":`, nog ${m[2]-Nt.tot} sterren`));return g.append(cd(d,m)),o(m)||g.append(Ot("em","",m[2]+Pe.star(1))),g}))};for(let d of Ti){let x=Ue("","",()=>{ai=d.k,u()},d.n);d.k==="f"?x.innerHTML=Pe.paw:d.k==="c"?x.innerHTML=Pe.kwast:x.append(cd(d,d.o[{h:1,b:2,n:1,p:2}[d.k]])),r.append(x)}let p=Ot("div","row"),c=Ue("big","Klaar",()=>{jt.play("toet",.4,1.1),Pi()});p.append(Ue("sm dob",Pe.dob,()=>{for(let d of Ti){let x=d.o.filter(o),m=x[Math.random()*x.length|0];m[0]?e[d.k]=m[0]:delete e[d.k]}Ci(),po(),Ds=0,u()},"Verras me"),c),i.append(s,r,a,p);let h=Ot("div","top");h.append(Ue("rnd",Pe.back,Pi,"Terug"),Ot("div","logo",t.name),Ot("i"),yd()),h.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",Qn.replaceChildren(h,i),u()}function Dm(){let n=Ot("div","ov"),t=Ot("div","box wie");t.append(Ot("h2","","Wie speelt er?")),go().forEach((e,i)=>{let s=fn.kids[i]||{},r=Ue("sm"+(i===fn.cur?" on":""),`<span></span>${Pe.star(1)}<b>${i===fn.cur?Nt.tot:s.tot||0}</b>`,()=>{if(n.remove(),i===fn.cur)return;ud(i),Ci();let a=dd();a&&(a.cur=i,bm("speelkist-v1",a)),xo(uo(Kc))?Pi():Em(ps.jungle.load,()=>{jc("dag"),Pi()})});r.firstChild.textContent=e,t.append(r)}),n.onclick=e=>{e.target===n&&n.remove()},n.append(t),Qn.append(n)}function Nm(n){let t=Ot("div","ov nw"),e=Ot("div","box"),i=n.find(o=>o.w),s=n.filter(o=>o.x).slice(0,i?3:4),r=Ot("div","row"),a=Ot("div","buit");if(jt.play("bel"),setTimeout(()=>jt.play("win",.7),250),e.append(Ot("h2","",i?"Nieuwe wereld: "+i.n+"!":"Nieuw vrijgespeeld!")),i&&e.append(Ot("img")),i){let o=e.lastChild;o.alt="",o.src=ta("jpg","m_"+i.w)}for(let o of s){let l=Ot("div");l.append(cd(o.c,o.x),Ot("small","",o.n)),a.append(l)}s.length&&e.append(a),r.append(Ue("sm","Straks",()=>t.remove()),i?Ue("big","Meteen racen",()=>{Nt.mood=i.w,Ci(),Am()}):Ue("big","Aankleden",()=>{Pi(),bd(s[0].c.k)})),e.append(r),t.append(e),Qn.append(t)}var Zc={},$c=n=>cn[n].id+Zr(mi(n)),ef=n=>Zr(mi(n))&&Zc[$c(n)]||ta("png","p_"+cn[n].id);function Um(){if(Sn!=="menu"||ai)return;let n=cn.findIndex((t,e)=>Zr(mi(e))&&!Zc[$c(e)]);if(!(n<0)){try{Zc[$c(n)]=sM(n)}catch{Zc[$c(n)]=ta("png","p_"+cn[n].id)}document.querySelectorAll(`img[data-p="${n}"]`).forEach(t=>t.src=ef(n)),setTimeout(Um,90)}}function sM(n){let e=Hn.r,i=new Oi,s=kc(n,"",mi(n)),r=new En(160,160,{samples:4}),a=new as("#fff",2.4),o=new Rn(mi(n).h?31:26,1,.1,50),l=s.seat+1.06+(mi(n).h?.13:0);i.environment=Ke.environment,i.environmentIntensity=.8,i.add(s.root,a),s.anim(.016,{steer:0,slip:0,v:0,t:1}),o.position.set(Math.sin(.42)*3.3,l+.2,Math.cos(.42)*3.3),o.lookAt(0,l,.05),a.position.copy(o.position).add(new D(2,3,0));let f=e.getClearColor(new zt),u=e.getClearAlpha(),p=new Uint8Array(25600*4);e.setRenderTarget(r),e.setClearColor(0,0),e.clear(),e.render(i,o),e.readRenderTargetPixels(r,0,0,160,160,p),e.setRenderTarget(null),e.setClearColor(f,u),r.dispose(),s.drop(),a.dispose();let c=document.createElement("canvas");c.width=c.height=160;let h=c.getContext("2d"),d=h.createImageData(160,160);for(let x=0;x<160;x++)for(let m=0;m<160;m++){let g=(x*160+m)*4,_=((159-x)*160+m)*4,b=p[g+3]/255;for(let y=0;y<3;y++)d.data[_+y]=b?255*Math.pow(Math.min(1,p[g+y]/255/b*1.05),1/2.2):0;d.data[_+3]=p[g+3]}return h.putImageData(d,0,0),c.toDataURL()}function rM(){Qn.replaceChildren(),qe={};let n=qe.pos=Ot("div","pos"),t=qe.inf=Ot("div","info"),e=Ot("div","rt"),i=qe.map=Ot("canvas");i.id="map",i.width=i.height=208,e.append(i,Ue("rnd",Pe.pause,Sd,"Pauze"));let s=Ot("div","zone",`<i></i><i></i><b class="l">${Pe.l}</b><b class="r">${Pe.r}</b>`),r=Ot("div","act"),a=Ot("div","act lft"),o=()=>{let m=Ot("button","dr",Pe.drift+"<em>Drift</em>");return m.setAttribute("aria-label","Driften"),m},l=o(),f=o(),u=qe.it=Ot("button","it");u.setAttribute("aria-label","Voorwerp gebruiken of toeteren"),r.append(l,u),a.append(f),qe.ctl=[s,r,a];let p=new Map,c=m=>(rr?m.clientY:m.clientX)<us/2?-1:1,h=()=>{let m=0;for(let _ of p.values())m=_;Xi.steer=m||(jr.ArrowRight||jr.d?1:0)-(jr.ArrowLeft||jr.a?1:0);let g=s.children;for(let _ of[0,2])g[_].classList.toggle("on",Xi.steer<0);for(let _ of[1,3])g[_].classList.toggle("on",Xi.steer>0)};qe.upd=h,qe.rel=()=>{p.clear(),h()},s.addEventListener("pointerdown",m=>{m.preventDefault(),jt.unlock(),p.delete(m.pointerId),p.set(m.pointerId,c(m));try{s.setPointerCapture(m.pointerId)}catch{}h()}),s.addEventListener("pointermove",m=>{p.has(m.pointerId)&&p.get(m.pointerId)!==c(m)&&(p.set(m.pointerId,c(m)),h())});for(let m of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(m,g=>{p.delete(g.pointerId),h()});let d=(m,g,_)=>{m.addEventListener("pointerdown",b=>{b.preventDefault(),jt.unlock();try{m.setPointerCapture(b.pointerId)}catch{}m.classList.add("on"),g()});for(let b of["pointerup","pointercancel"])m.addEventListener(b,()=>{m.classList.remove("on"),_&&_()})},x=0;for(let m of[l,f])d(m,()=>{x++,Xi.drift=!0},()=>{x=Math.max(0,x-1),Xi.drift=x>0});if(d(u,Fm),Qn.append(s,n,t,e,a,r),Xi={steer:0,drift:!1},h(),cr(),Nt.n<3){let m=Ot("div","hint","<div>Tik hier<br>voor links</div><div>Tik hier<br>voor rechts</div>"),g=Ot("div","tip","<span>Gas geven gaat vanzelf. Houd vast om te blijven sturen.</span>");Qn.append(m,g),setTimeout(()=>{m.remove(),g.remove()},5600)}}function Fm(){if(de){if(!de.go){de.early=de.t,jt.play("toet",.8,1.1);return}vd(Oe)}}function cr(n){!qe.pos||!de||(qe.pos.innerHTML=`${Oe.rank+1}<small>e van 6</small>`,n&&(qe.pos.classList.remove("ch"),qe.pos.offsetWidth,qe.pos.classList.add("ch")),qe.inf.innerHTML=`<span>Ronde ${de.lap||1}/${fo}</span><span>${Pe.mar}${Oe.mar}</span>`,Oe.roul<=0&&Om(Oe.item))}function Om(n){qe.it.innerHTML=(n?Pe[n]:en(Pe.toet.replace(/<\/?svg[^>]*>/g,""),'style="opacity:.55"'))+`<em>${n?"Gebruik":"Toeter"}</em>`,qe.it.classList.toggle("has",!!n)}function xm(n,t=""){let e=Ot("div","cd",`<b class="${t}">${n}</b>`);Qn.append(e),setTimeout(()=>e.remove(),950)}var td=null;function fr(n){td&&td.remove();let t=td=Ot("div","say",n);Qn.append(t),setTimeout(()=>t.remove(),1500)}var ho=null;function aM(){let n=qe.map;if(!n||!n.isConnected)return;let t=n.getContext("2d");if(!ho){let e=1e9,i=-1e9,s=1e9,r=-1e9;for(let o=0;o<Ft.n;o++)e=Math.min(e,Ft.px[o]),i=Math.max(i,Ft.px[o]),s=Math.min(s,Ft.pz[o]),r=Math.max(r,Ft.pz[o]);let a=176/Math.max(i-e,r-s);ho=(o,l)=>[104+(o-(e+i)/2)*a,104+(l-(s+r)/2)*a]}t.clearRect(0,0,208,208),t.lineJoin="round";for(let[e,i]of[[20,"#0d2f28"],[11,"#fff3da"]]){t.beginPath();for(let s=0;s<Ft.n;s+=4)t.lineTo(...ho(Ft.px[s],Ft.pz[s]));t.closePath(),t.lineWidth=e,t.strokeStyle=i,t.stroke()}for(let e of[...de.ks.filter(i=>!i.me),Oe]){let[i,s]=ho(e.p.x,e.p.z);t.beginPath(),t.arc(i,s,e.me?14:9,0,yt),t.fillStyle=cn[e.i].col,t.fill(),t.lineWidth=e.me?6:3,t.strokeStyle=e.me?"#fff":"#0d2f28",t.stroke()}}var or=!1;function Sd(){if(Sn!=="race"||or)return;or=!0,jt.pause(!0);let n=Ot("div","ov"),t=Ot("div","box"),e=i=>()=>{or=!1,n.remove(),jt.pause(!1),i&&i()};t.append(Ot("h2","","Pauze"),Ue("big","Verder racen",e()),Ue("sm","Opnieuw beginnen",e(tf)),Ue("sm","Stoppen",e(Pi))),n.append(t),Qn.append(n)}function Bm(){let n=de;n.res=1,qe.pos.remove(),qe.inf.remove(),qe.map.parentNode.remove(),_d(!0);let t=Ot("div","ov res"),e=Ot("div","box"),i=[...n.ks].sort((r,a)=>r.rank-a.rank).map(r=>`<li class="${r.me?"me":""}">${r.rank+1}<img alt="" src="${ef(r.i)}">${cn[r.i].name}</li>`).join("");e.append(Ot("h2","",["Gewonnen!","Knap, tweede!","Goed, derde!"][Oe.rank]||"Goed gereden!"),Ot("div","sts",[1,2,3].map(r=>Pe.star(r<=n.stars)).join("")),Ot("div","",`Jouw tijd: <b>${jy(n.time)}</b>${n.rec?", een nieuw record!":""}<br>${eM()}`),Ot("ol","rank",i),Ue("big","Nog een keer",()=>{tf()}));let s=Ot("div","row");s.append(Ue("sm","Andere race",()=>{Pi(),Md()}),Ue("sm","Ander dier",Pi)),e.append(s),t.append(e),Qn.append(t),n.news?.length&&Nm(n.news)}addEventListener("keydown",n=>{jr[n.key]=1,Sn==="race"&&!or&&(n.key===" "&&!n.repeat&&(n.preventDefault(),Fm()),n.key==="Shift"&&(Xi.drift=!0),n.key==="Escape"&&Sd(),qe.upd&&qe.upd())});addEventListener("keyup",n=>{delete jr[n.key],n.key==="Shift"&&(Xi.drift=!1),Sn==="race"&&qe.upd&&qe.upd()});document.addEventListener("visibilitychange",()=>{document.hidden?(Sd(),jt.pause(!0)):(or||jt.pause(!1),na()),Jc=0});for(let n of["gesturestart","dblclick","contextmenu"])document.addEventListener(n,t=>t.preventDefault());ea("#gl").addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),300)});var Qc=document.body.appendChild(Ot("div"));Qc.style.cssText="position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1";var zm="";function km(){let n=Qc.clientWidth,t=Qc.clientHeight,e=innerWidth,i=innerHeight;(!e||!i||n&&t&&i>e!=t>n)&&(e=n,i=t);let s=screen.orientation?.type||(typeof window.orientation=="number"?Math.abs(window.orientation)===90?"landscape":"portrait":"");return[e,i,i>e&&!s.startsWith("landscape")]}function Hm(){let n=km(),[t,e,i]=n,s=ea("#stage"),r=i!==rr;!t||!e||(zm=n.join(),rr=i,us=rr?e:t,ds=rr?t:e,s.style.width=us+"px",s.style.height=ds+"px",s.style.transform=rr?`translateX(${t}px) rotate(90deg)`:"none",s.style.setProperty("--w",us+"px"),document.body.classList.toggle("rot",rr),document.body.classList.toggle("low",ds<=430),document.body.classList.toggle("tiny",ds<=345),Hn.size(us,ds,window.TT_TEST?1:Math.min(2,devicePixelRatio||1)),hn.aspect=us/ds,hn.updateProjectionMatrix(),r&&qe.rel&&qe.rel(),or&&Ke&&Hn.render(Ke,hn))}var na=()=>{km().join()!==zm&&Hm()};for(let n of["resize","orientationchange","pageshow"])addEventListener(n,na);screen.orientation?.addEventListener?.("change",na);window.ResizeObserver&&new ResizeObserver(na).observe(Qc);setInterval(na,250);var Jc=0,ed=0,nd=0,co=0,Xc=0,vm=!1,id=[1,.85,.72,.6,.5];function oM(n){if(vm||Sn!=="race"||!de.go||n>.2||(ed+=n,++nd<80))return;let t=ed/nd;if(ed=nd=0,Xc&&t>Xc*.93){co=Math.max(0,co-1),Hn.setScale(id[co]),vm=!0;return}t>1/50&&co<id.length-1?(Xc=t,Hn.setScale(id[++co])):Xc=0}function Gm(n){requestAnimationFrame(Gm);let t=Math.min(.05,(n-Jc)/1e3||.016),e=(n-Jc)/1e3;Jc=n,!(or||document.hidden)&&(Rm(t),Hn.render(Ke,hn),oM(e))}Hm();(document.fonts?document.fonts.load("700 40px Fredoka"):Promise.resolve()).catch(()=>{}).then(()=>setTimeout(()=>{jc(window.TT_TEST?.mood||Nt.mood),Pi(),window.TT_TEST||requestAnimationFrame(Gm),ea("#load").classList.add("off"),window.TT={tick:Rm,render:()=>Hn.render(Ke,hn),get mem(){return Nt},get inp(){return Xi},grid:tf,setMood:jc,menu:Pi,pickTrack:Md,results:Bm,use:vd,pipe:Hn,CHARS:cn,CAT:Ti,db:fn,dress:bd,whoBox:Dm,wear:po,news:Lm,por:ef,unlockBox:Nm,get race(){return de},get cur(){return Oe},get state(){return Sn},get haz(){return kn.haz},get cam(){return hn},get sc(){return Ke},get karts(){return lr},get T(){return Ft}}},60));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
