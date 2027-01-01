(()=>{var Xu=0,oh=1,Yu=2;var fr=1,$u=2,ta=3,Us=0,Fn=1,Ce=2,hr=0,ea=1,yn=2,lh=3,ch=4,Kl=5;var dr=100,Zu=101,Ju=102,Ku=103,ju=104,Qu=200,jl=201,tp=202,ep=203,fh=204,ao=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,lp=212,cp=213,fp=214,gl=0,xl=1,vl=2,Gr=3,_l=4,yl=5,Ml=6,bl=7,hh=0,hp=1,dp=2,yi=0,dh=1,uh=2,ph=3,mh=4,gh=5,xh=6,vh=7;var _h=300,vs=301,Fs=302,oo=303,lo=304,sr=1e3,Kn=1001,Sl=1002,fn=1003,Ql=1004;var yh=1005;var wn=1006,up=1007;var Mi=1008;var ri=1009,Mh=1010,bh=1011,na=1012,tc=1013,Li=1014,Qn=1015,Wn=1016,ec=1017,nc=1018,ur=1020,Sh=35902,wh=35899,Eh=1021,Th=1022,Di=1023,Gi=1026,Zi=1027,ic=1028,sc=1029,Os=1030,rc=1031;var ac=1033,co=33776,fo=33777,ho=33778,uo=33779,oc=35840,lc=35841,cc=35842,fc=35843,hc=36196,dc=37492,uc=37496,pc=37488,mc=37489,po=37490,gc=37491,xc=37808,vc=37809,_c=37810,yc=37811,Mc=37812,bc=37813,Sc=37814,wc=37815,Ec=37816,Tc=37817,Ac=37818,Rc=37819,Cc=37820,Pc=37821,Ic=36492,Lc=36494,Dc=36495,Nc=36283,Uc=36284,mo=36285,Fc=36286;var Ca=2300,wl=2301,pl=2302,Zf=2303,Jf=2400,Kf=2401,jf=2402;var pp=3200;var Oc=0,mp=1,_s="",Ln="srgb",Pa="srgb-linear",Ia="linear",Be="srgb";var ml=7680;var gp=519,xp=512,vp=513,_p=514,Ah=515,yp=516,Mp=517,Rh=518,Ch=519,bp=35044,Ph=35048;var Ih="300 es",vi=2e3,Vr=2001;function D0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var N0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N0.Float16Array=Float16Array);function U0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sp(){let n=La("canvas");return n.style.display="block",n}var fu={},Wr=null;function Lh(...n){let t="THREE."+n.shift();Wr?Wr("log",t,...n):console.log(t,...n)}function wp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function se(...n){n=wp(n);let t="THREE."+n.shift();if(Wr)Wr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=wp(n);let t="THREE."+n.shift();if(Wr)Wr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function _i(...n){let t=n.join(" ");t in fu||(fu[t]=!0,se(...n))}function Ep(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Tp={[gl]:gl,[vl]:Ml,[_l]:_l,[Gr]:yl,[xl]:xl,[Ml]:vl,[bl]:bl,[yl]:Gr},Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bf=Math.PI/180,Da=180/Math.PI;function ia(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function F0(n,t){return(n%t+t)%t}function Sf(n,t,e){return(1-e)*n+e*t}function Bc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Dh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function O0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function B0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var zh=class zh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zh.prototype.isVector2=!0;var mt=zh,Ie=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],h=i[s+1],u=i[s+2],p=i[s+3],c=r[a+0],f=r[a+1],d=r[a+2],x=r[a+3];if(p!==x||l!==c||h!==f||u!==d){let m=l*c+h*f+u*d+p*x;m<0&&(c=-c,f=-f,d=-d,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,l=l*g+c*o,h=h*g+f*o,u=u*g+d*o,p=p*g+x*o}else{l=l*g+c*o,h=h*g+f*o,u=u*g+d*o,p=p*g+x*o;let _=1/Math.sqrt(l*l+h*h+u*u+p*p);l*=_,h*=_,u*=_,p*=_}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],u=i[s+3],p=r[a],c=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+u*p+l*f-h*c,t[e+1]=l*d+u*c+h*p-o*f,t[e+2]=h*d+u*f+o*c-l*p,t[e+3]=u*d-o*p-l*c-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(s/2),p=o(r/2),c=l(i/2),f=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=c*u*p+h*f*d,this._y=h*f*p-c*u*d,this._z=h*u*d+c*f*p,this._w=h*u*p-c*f*d;break;case"YXZ":this._x=c*u*p+h*f*d,this._y=h*f*p-c*u*d,this._z=h*u*d-c*f*p,this._w=h*u*p+c*f*d;break;case"ZXY":this._x=c*u*p-h*f*d,this._y=h*f*p+c*u*d,this._z=h*u*d+c*f*p,this._w=h*u*p-c*f*d;break;case"ZYX":this._x=c*u*p-h*f*d,this._y=h*f*p+c*u*d,this._z=h*u*d-c*f*p,this._w=h*u*p+c*f*d;break;case"YZX":this._x=c*u*p+h*f*d,this._y=h*f*p+c*u*d,this._z=h*u*d-c*f*p,this._w=h*u*p-c*f*d;break;case"XZY":this._x=c*u*p-h*f*d,this._y=h*f*p-c*u*d,this._z=h*u*d+c*f*p,this._w=h*u*p+c*f*d;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],p=e[10],c=i+o+p;if(c>0){let f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-s*o,this._w=a*u-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kh=class kh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*i),u=2*(o*e-r*s),p=2*(r*i-a*e);return this.x=e+l*h+a*p-o*u,this.y=i+l*u+o*h-r*p,this.z=s+l*p+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wf.copy(this).projectOnVector(t),this.sub(wf)}reflect(t){return this.sub(wf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var D=kh,wf=new D,hu=new Ie,Hh=class Hh{constructor(t,e,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h)}set(t,e,i,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],p=i[7],c=i[2],f=i[5],d=i[8],x=s[0],m=s[3],g=s[6],_=s[1],y=s[4],M=s[7],w=s[2],b=s[5],v=s[8];return r[0]=a*x+o*_+l*w,r[3]=a*m+o*y+l*b,r[6]=a*g+o*M+l*v,r[1]=h*x+u*_+p*w,r[4]=h*m+u*y+p*b,r[7]=h*g+u*M+p*v,r[2]=c*x+f*_+d*w,r[5]=c*m+f*y+d*b,r[8]=c*g+f*M+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-i*r*u+i*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],p=u*a-o*h,c=o*l-u*r,f=h*r-a*l,d=e*p+i*c+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=p*x,t[1]=(s*h-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=c*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-h*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ef.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ef.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ef.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hh.prototype.isMatrix3=!0;var le=Hh,Ef=new le,du=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let n={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pa]:{primaries:t,whitePoint:i,transfer:Ia,toXYZ:du,fromXYZ:uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:du,fromXYZ:uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var Ae=z0();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ar,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ar===void 0&&(Ar=La("canvas")),Ar.width=t.width,Ar.height=t.height;let s=Ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cs(e[i]/255)*255):e[i]=cs(e[i]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},k0=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tf(s[a].image)):r.push(Tf(s[a]))}else r=Tf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Tf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var H0=0,Af=new D,jn=class n extends Vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Kn,s=Kn,r=wn,a=Mi,o=Di,l=ri,h=n.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ia(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Af).x}get height(){return this.source.getSize(Af).y}get depth(){return this.source.getSize(Af).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=_h;jn.DEFAULT_ANISOTROPY=1;var Gh=class Gh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],u=l[4],p=l[8],c=l[1],f=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-c)<.01&&Math.abs(p-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(p+x)<.1&&Math.abs(d+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,M=(f+1)/2,w=(g+1)/2,b=(u+c)/4,v=(p+x)/4,S=(d+m)/4;return y>M&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=v/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-d)*(m-d)+(p-x)*(p-x)+(c-u)*(c-u));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(p-x)/_,this.z=(c-u)/_,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gh.prototype.isVector4=!0;var ze=Gh,Tl=class extends Vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Na=class extends jn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends jn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jl=class Jl{constructor(t,e,i,s,r,a,o,l,h,u,p,c,f,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h,u,p,c,f,d,x,m)}set(t,e,i,s,r,a,o,l,h,u,p,c,f,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=u,g[10]=p,g[14]=c,g[3]=f,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),a=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let c=a*u,f=a*p,d=o*u,x=o*p;e[0]=l*u,e[4]=-l*p,e[8]=h,e[1]=f+d*h,e[5]=c-x*h,e[9]=-o*l,e[2]=x-c*h,e[6]=d+f*h,e[10]=a*l}else if(t.order==="YXZ"){let c=l*u,f=l*p,d=h*u,x=h*p;e[0]=c+x*o,e[4]=d*o-f,e[8]=a*h,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=f*o-d,e[6]=x+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*u,f=l*p,d=h*u,x=h*p;e[0]=c-x*o,e[4]=-a*p,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*u,e[9]=x-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*u,f=a*p,d=o*u,x=o*p;e[0]=l*u,e[4]=d*h-f,e[8]=c*h+x,e[1]=l*p,e[5]=x*h+c,e[9]=f*h-d,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,f=a*h,d=o*l,x=o*h;e[0]=l*u,e[4]=x-c*p,e[8]=d*p+f,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=f*p+d,e[10]=c-x*p}else if(t.order==="XZY"){let c=a*l,f=a*h,d=o*l,x=o*h;e[0]=l*u,e[4]=-p,e[8]=h*u,e[1]=c*p+x,e[5]=a*u,e[9]=f*p-d,e[2]=d*p-f,e[6]=o*u,e[10]=x*p+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G0,t,V0)}lookAt(t,e,i){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ts.crossVectors(i,oi),Ts.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ts.crossVectors(i,oi)),Ts.normalize(),Bo.crossVectors(oi,Ts),s[0]=Ts.x,s[4]=Bo.x,s[8]=oi.x,s[1]=Ts.y,s[5]=Bo.y,s[9]=oi.y,s[2]=Ts.z,s[6]=Bo.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],p=i[5],c=i[9],f=i[13],d=i[2],x=i[6],m=i[10],g=i[14],_=i[3],y=i[7],M=i[11],w=i[15],b=s[0],v=s[4],S=s[8],A=s[12],E=s[1],I=s[5],B=s[9],N=s[13],q=s[2],C=s[6],U=s[10],L=s[14],V=s[3],z=s[7],Z=s[11],J=s[15];return r[0]=a*b+o*E+l*q+h*V,r[4]=a*v+o*I+l*C+h*z,r[8]=a*S+o*B+l*U+h*Z,r[12]=a*A+o*N+l*L+h*J,r[1]=u*b+p*E+c*q+f*V,r[5]=u*v+p*I+c*C+f*z,r[9]=u*S+p*B+c*U+f*Z,r[13]=u*A+p*N+c*L+f*J,r[2]=d*b+x*E+m*q+g*V,r[6]=d*v+x*I+m*C+g*z,r[10]=d*S+x*B+m*U+g*Z,r[14]=d*A+x*N+m*L+g*J,r[3]=_*b+y*E+M*q+w*V,r[7]=_*v+y*I+M*C+w*z,r[11]=_*S+y*B+M*U+w*Z,r[15]=_*A+y*N+M*L+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],p=t[6],c=t[10],f=t[14],d=t[3],x=t[7],m=t[11],g=t[15],_=l*f-h*c,y=o*f-h*p,M=o*c-l*p,w=a*f-h*u,b=a*c-l*u,v=a*p-o*u;return e*(x*_-m*y+g*M)-i*(d*_-m*w+g*b)+s*(d*y-x*w+g*v)-r*(d*M-x*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-i*(r*u-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],p=t[9],c=t[10],f=t[11],d=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,y=e*l-s*a,M=e*h-r*a,w=i*l-s*o,b=i*h-r*o,v=s*h-r*l,S=u*x-p*d,A=u*m-c*d,E=u*g-f*d,I=p*m-c*x,B=p*g-f*x,N=c*g-f*m,q=_*N-y*B+M*I+w*E-b*A+v*S;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/q;return t[0]=(o*N-l*B+h*I)*C,t[1]=(s*B-i*N-r*I)*C,t[2]=(x*v-m*b+g*w)*C,t[3]=(c*b-p*v-f*w)*C,t[4]=(l*E-a*N-h*A)*C,t[5]=(e*N-s*E+r*A)*C,t[6]=(m*M-d*v-g*y)*C,t[7]=(u*v-c*M+f*y)*C,t[8]=(a*B-o*E+h*S)*C,t[9]=(i*E-e*B-r*S)*C,t[10]=(d*b-x*M+g*_)*C,t[11]=(p*M-u*b-f*_)*C,t[12]=(o*A-a*I-l*S)*C,t[13]=(e*I-i*A+s*S)*C,t[14]=(x*y-d*w-m*_)*C,t[15]=(u*w-p*y+c*_)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+i,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,p=o+o,c=r*h,f=r*u,d=r*p,x=a*u,m=a*p,g=o*p,_=l*h,y=l*u,M=l*p,w=i.x,b=i.y,v=i.z;return s[0]=(1-(x+g))*w,s[1]=(f+M)*w,s[2]=(d-y)*w,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(c+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(d+y)*v,s[9]=(m-_)*v,s[10]=(1-(c+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),l=Rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let h=1/a,u=1/o,p=1/l;return Ai.elements[0]*=h,Ai.elements[1]*=h,Ai.elements[2]*=h,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=p,Ai.elements[9]*=p,Ai.elements[10]*=p,e.setFromRotationMatrix(Ai),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=vi,l=!1){let h=this.elements,u=2*r/(e-t),p=2*r/(i-s),c=(e+t)/(e-t),f=(i+s)/(i-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===vi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vr)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=p,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=vi,l=!1){let h=this.elements,u=2/(e-t),p=2/(i-s),c=-(e+t)/(e-t),f=-(i+s)/(i-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===vi)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vr)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=p,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=d,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Jl.prototype.isMatrix4=!0;var re=Jl,Rr=new D,Ai=new re,G0=new D(0,0,0),V0=new D(1,1,1),Ts=new D,Bo=new D,oi=new D,pu=new re,mu=new Ie,_n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],p=s[2],c=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},W0=0,gu=new D,Cr=new Ie,ss=new re,zo=new D,ya=new D,q0=new D,X0=new Ie,xu=new D(1,0,0),vu=new D(0,1,0),_u=new D(0,0,1),yu={type:"added"},Y0={type:"removed"},Pr={type:"childadded",child:null},Rf={type:"childremoved",child:null},Cf=!0,Pf=!0,Nn=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new _n,i=new Ie,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new le}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Cf,this.matrixWorldAutoUpdate=Pf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zo.copy(t):zo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(ya,zo,this.up):ss.lookAt(zo,ya,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(ss),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Y0),Rf.child=t,this.dispatchEvent(Rf),Rf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,X0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),p=a(t.shapes),c=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),c.length>0&&(i.skeletons=c),f.length>0&&(i.animations=f),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pf=t}};Nn.DEFAULT_UP=new D(0,1,0);var je=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],c=u.position.distanceTo(p.position),f=.02,d=.005;h.inputState.pinching&&c>f+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=f-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},js={h:0,s:0,l:0};function If(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=F0(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=If(a,r,t+1/3),this.g=If(a,r,t),this.b=If(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let i=Ap[t.toLowerCase()];return i!==void 0?this.setHex(i,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return Ae.workingToColorSpace(Vn.copy(this),t),Math.round(xe(Vn.r*255,0,255))*65536+Math.round(xe(Vn.g*255,0,255))*256+Math.round(xe(Vn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Vn.copy(this),e);let i=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let p=a-o;switch(h=u<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Ln){Ae.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,i=Vn.g,s=Vn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(js),Ri.s===0&&(Ri.h=js.h),js.s===0&&(js.h=Ri.h);let i=Sf(Ri.h,js.h,e),s=Sf(Ri.s,js.s,e),r=Sf(Ri.l,js.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new kt;kt.NAMES=Ap;var Fa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wi=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new D,rs=new D,Lf=new D,as=new D,Ir=new D,Lr=new D,Mu=new D,Df=new D,Nf=new D,Uf=new D,Ff=new ze,Of=new ze,Bf=new ze,Oa=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),rs.subVectors(i,e),Lf.subVectors(t,e);let a=Ci.dot(Ci),o=Ci.dot(rs),l=Ci.dot(Lf),h=rs.dot(rs),u=rs.dot(Lf),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let c=1/p,f=(h*l-o*u)*c,d=(a*u-o*l)*c;return r.set(1-f-d,d,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(a,as.y),l.addScaledVector(o,as.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ff.setScalar(0),Of.setScalar(0),Bf.setScalar(0),Ff.fromBufferAttribute(t,e),Of.fromBufferAttribute(t,i),Bf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ff,r.x),a.addScaledVector(Of,r.y),a.addScaledVector(Bf,r.z),a}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),rs.subVectors(t,e),Ci.cross(rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ci.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ir.subVectors(s,i),Lr.subVectors(r,i),Df.subVectors(t,i);let l=Ir.dot(Df),h=Lr.dot(Df);if(l<=0&&h<=0)return e.copy(i);Nf.subVectors(t,s);let u=Ir.dot(Nf),p=Lr.dot(Nf);if(u>=0&&p<=u)return e.copy(s);let c=l*p-u*h;if(c<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Ir,a);Uf.subVectors(t,r);let f=Ir.dot(Uf),d=Lr.dot(Uf);if(d>=0&&f<=d)return e.copy(r);let x=f*h-l*d;if(x<=0&&h>=0&&d<=0)return o=h/(h-d),e.copy(i).addScaledVector(Lr,o);let m=u*d-f*p;if(m<=0&&p-u>=0&&f-d>=0)return Mu.subVectors(r,s),o=(p-u)/(p-u+(f-d)),e.copy(s).addScaledVector(Mu,o);let g=1/(m+x+c);return a=x*g,o=c*g,e.copy(i).addScaledVector(Ir,a).addScaledVector(Lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ko.copy(i.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ma),Ho.subVectors(this.max,Ma),Dr.subVectors(t.a,Ma),Nr.subVectors(t.b,Ma),Ur.subVectors(t.c,Ma),!zf(Z0,Dr,Nr,Ur,Ho)))return!1;As.subVectors(Nr,Dr),Rs.subVectors(Ur,Nr),Qs.subVectors(Dr,Ur);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-Qs.z,Qs.y,As.z,0,-As.x,Rs.z,0,-Rs.x,Qs.z,0,-Qs.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-Qs.y,Qs.x,0];return zf(e,Dr,Nr,Ur,Ho)?(Go.crossVectors(As,Rs),e=[Go.x,Go.y,Go.z],zf(e,Dr,Nr,Ur,Ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new D,new D,new D,new D,new D,new D,new D,new D],Pi=new D,ko=new qi,Dr=new D,Nr=new D,Ur=new D,As=new D,Rs=new D,Qs=new D,Ma=new D,Ho=new D,Go=new D,tr=new D,Z0=[1,0,0,0,1,0,0,0,1];function zf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){tr.fromArray(n,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),h=e.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var vn=new D,Vo=new mt,J0=0,en=class extends Vi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bp,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):O0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):B0(t,this.array)}};var Yr=class extends en{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends en{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends en{constructor(t,e,i){super(new Float32Array(t),e,i)}},K0=new qi,ba=new D,kf=new D,fs=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):K0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(kf)),this.expandByPoint(ba.copy(t.center).sub(kf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},j0=0,xi=new re,Hf=new Nn,Fr=new D,li=new qi,Sa=new qi,ki=new D,Wo=new D,qo=new D,ve=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(D0(t)?$r:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Hf.lookAt(t),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Wo.addVectors(this.boundingBox.min,li.min),qo.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Wo),this.boundingBox.expandByPoint(qo)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(Wo.addVectors(li.min,Sa.min),qo.addVectors(li.max,Sa.max),li.expandByPoint(Wo),li.expandByPoint(qo)):(li.expandByPoint(Sa.min),li.expandByPoint(Sa.max))}li.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ki.fromBufferAttribute(o,h),l&&(Fr.fromBufferAttribute(t,h),ki.add(Fr)),s=Math.max(s,i.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new D,l[A]=new D;let u=new D,p=new D,c=new D,f=new mt,d=new mt,x=new mt,m=new D,g=new D;function _(A,E,I){h[A]=h[E]=h[I]=1,u.fromBufferAttribute(i,A),p.fromBufferAttribute(i,E),c.fromBufferAttribute(i,I),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,E),x.fromBufferAttribute(r,I),p.sub(u),c.sub(u),d.sub(f),x.sub(f);let B=1/(d.x*x.y-x.x*d.y);isFinite(B)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(c,-d.y).multiplyScalar(B),g.copy(c).multiplyScalar(d.x).addScaledVector(p,-x.x).multiplyScalar(B),o[A].add(m),o[E].add(m),o[I].add(m),l[A].add(g),l[E].add(g),l[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,E=y.length;A<E;++A){let I=y[A],B=I.start,N=I.count;for(let q=B,C=Math.min(t.count,B+N);q<C;q+=3)_(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let M=new D,w=new D,b=new D,v=new D;function S(A){b.fromBufferAttribute(s,A),v.copy(b);let E=o[A];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,E);let B=w.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,B)}for(let A=0,E=i.count;A<E;++A)h[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,f=i.count;c<f;c++)i.setXYZ(c,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,h=new D,u=new D,p=new D;if(t)for(let c=0,f=t.count;c<f;c+=3){let d=t.getX(c+0),x=t.getX(c+1),m=t.getX(c+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(u),l.add(u),h.add(u),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,f=e.count;c<f;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(c+0,u.x,u.y,u.z),i.setXYZ(c+1,u.x,u.y,u.z),i.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,p=o.normalized,c=new h.constructor(l.length*u),f=0,d=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let g=0;g<u;g++)c[d++]=h[f++]}return new en(c,u,p)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,p=h.length;u<p;u++){let c=h[u],f=t(c,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let p=0,c=h.length;p<c;p++){let f=h[p];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],p=r[h];for(let c=0,f=p.length;c<f;c++)u.push(p[c].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gf=new D,Q0=new D,tg=new le,Ii=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Gf.subVectors(i,e).cross(Q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Gf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tg.getNormalMatrix(t),s=this.coplanarPoint(Gf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},eg=0,hs=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=ea,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ao,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ii().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ls=new D,Vf=new D,Xo=new D,Yo=new D,Ba=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vf.copy(t).add(e).multiplyScalar(.5),Xo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(Vf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xo),o=Yo.dot(this.direction),l=-Yo.dot(Xo),h=Yo.lengthSq(),u=Math.abs(1-a*a),p,c,f,d;if(u>0)if(p=a*l-o,c=a*o-l,d=r*u,p>=0)if(c>=-d)if(c<=d){let x=1/u;p*=x,c*=x,f=p*(p+a*c+2*o)+c*(a*p+c+2*l)+h}else c=r,p=Math.max(0,-(a*c+o)),f=-p*p+c*(c+2*l)+h;else c=-r,p=Math.max(0,-(a*c+o)),f=-p*p+c*(c+2*l)+h;else c<=-d?(p=Math.max(0,-(-a*r+o)),c=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+c*(c+2*l)+h):c<=d?(p=0,c=Math.min(Math.max(-r,-l),r),f=c*(c+2*l)+h):(p=Math.max(0,-(a*r+o)),c=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+c*(c+2*l)+h);else c=a>0?-r:r,p=Math.max(0,-(a*c+o)),f=-p*p+c*(c+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Vf).addScaledVector(Xo,c),f}intersectSphere(t,e){if(t.radius<0)return null;ls.subVectors(t.center,this.origin);let i=ls.dot(this.direction),s=ls.dot(ls)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,c=this.origin;return h>=0?(i=(t.min.x-c.x)*h,s=(t.max.x-c.x)*h):(i=(t.max.x-c.x)*h,s=(t.min.x-c.x)*h),u>=0?(r=(t.min.y-c.y)*u,a=(t.max.y-c.y)*u):(r=(t.max.y-c.y)*u,a=(t.min.y-c.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-c.z)*p,l=(t.max.z-c.z)*p):(o=(t.max.z-c.z)*p,l=(t.min.z-c.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,p=t.x-a.x,c=t.y-a.y,f=t.z-a.z,d=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,y=i.z-a.z,M=Math.abs(l),w=Math.abs(h),b=Math.abs(u),v,S,A,E,I,B,N,q,C,U,L,V;if(M>=w&&M>=b?(A=l,B=p,C=d,V=g,l>=0?(v=h,S=u,E=c,I=f,N=x,q=m,U=_,L=y):(v=u,S=h,E=f,I=c,N=m,q=x,U=y,L=_)):w>=b?(A=h,B=c,C=x,V=_,h>=0?(v=u,S=l,E=f,I=p,N=m,q=d,U=y,L=g):(v=l,S=u,E=p,I=f,N=d,q=m,U=g,L=y)):(A=u,B=f,C=m,V=y,u>=0?(v=l,S=h,E=p,I=c,N=d,q=x,U=g,L=_):(v=h,S=l,E=c,I=p,N=x,q=d,U=_,L=g)),A===0)return null;let z=v/A,Z=S/A,J=1/A,K=E-z*B,nt=I-Z*B,G=N-z*C,$=q-Z*C,Y=U-z*V,F=L-Z*V,H=Y*$-F*G,it=K*F-nt*Y,ot=G*nt-$*K;if(s){if(H<0||it<0||ot<0)return null}else if((H<0||it<0||ot<0)&&(H>0||it>0||ot>0))return null;let rt=H+it+ot;if(rt===0)return null;let yt=J*(H*B+it*C+ot*V);return(rt>0?yt<0:yt>0)?null:this.at(yt/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new re,er=new Ba,$o=new fs,Su=new D,Zo=new D,Jo=new D,Ko=new D,wu=new D,Eu=new D,Tu=new D,jo=new mt,Qo=new mt,tl=new mt,Wf=new ze,el=new ze,Au=new D,nl=new D,te=class extends Nn{constructor(t=new ve,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){el.setScalar(0);for(let h=0,u=a.length;h<u;h++){let p=l[h];p!==0&&(Wf.fromBufferAttribute(a[h],e),o?el.addScaledVector(Wf,p):el.addScaledVector(Wf.sub(i),p))}i.add(el)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(r),er.copy(t.ray).recast(t.near),!($o.containsPoint(er.origin)===!1&&(er.intersectSphere($o,Su)===null||er.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(bu.copy(r).invert(),er.copy(t.ray).applyMatrix4(bu),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,c=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=c.length;d<x;d++){let m=c[d],g=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,w=y;M<w;M+=3){let b=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=il(this,g,t,i,h,u,p,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=d,g=x;m<g;m+=3){let _=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=il(this,a,t,i,h,u,p,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=c.length;d<x;d++){let m=c[d],g=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,w=y;M<w;M+=3){let b=M,v=M+1,S=M+2;s=il(this,g,t,i,h,u,p,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=d,g=x;m<g;m+=3){let _=m,y=m+1,M=m+2;s=il(this,a,t,i,h,u,p,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ng(n,t,e,i,s,r,a,o){let l;if(t.side===Fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Us,o),l===null)return null;nl.copy(o),nl.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(nl);return h<e.near||h>e.far?null:{distance:h,point:nl.clone(),object:n}}function il(n,t,e,i,s,r,a,o,l,h){n.getVertexAttribute("position",o,Zo),n.getVertexAttribute("position",l,Jo),n.getVertexAttribute("position",h,Ko);let u=ng(n,t,e,i,Zo,Jo,Ko,Au);if(u){let p=new D;Oa.getBarycoord(Au,Zo,Jo,Ko,p),s&&(n.getVertexAttribute("uv",o,jo),n.getVertexAttribute("uv",l,Qo),n.getVertexAttribute("uv",h,tl),u.uv=new mt().addScaledVector(jo,p.x).addScaledVector(Qo,p.y).addScaledVector(tl,p.z)),r&&(n.getVertexAttribute("uv1",o,jo),n.getVertexAttribute("uv1",l,Qo),n.getVertexAttribute("uv1",h,tl),u.uv1=new mt().addScaledVector(jo,p.x).addScaledVector(Qo,p.y).addScaledVector(tl,p.z)),a&&(n.getVertexAttribute("normal",o,wu),n.getVertexAttribute("normal",l,Eu),n.getVertexAttribute("normal",h,Tu),u.normal=new D().addScaledVector(wu,p.x).addScaledVector(Eu,p.y).addScaledVector(Tu,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new D,materialIndex:0};Oa.getNormal(Zo,Jo,Ko,c.normal),u.face=c,u.barycoord=p}return u}var ds=class extends jn{constructor(t=null,e=1,i=1,s,r,a,o,l,h=fn,u=fn,p,c){super(null,a,o,l,h,u,s,r,p,c),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zr=class extends en{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new re,Ru=new re,sl=[],Cu=new qi,ig=new re,wa=new te,Ea=new fs,En=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),Cu.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),Ea.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),t.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),Ru.multiplyMatrices(i,Or),wa.matrixWorld=Ru,wa.raycast(t,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,ic,Qn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nr=new fs,sg=new mt(.5,.5),rl=new D,Ps=class{constructor(t=new Ii,e=new Ii,i=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],p=r[5],c=r[6],f=r[7],d=r[8],x=r[9],m=r[10],g=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(h-a,f-u,g-d,w-_).normalize(),s[1].setComponents(h+a,f+u,g+d,w+_).normalize(),s[2].setComponents(h+o,f+p,g+x,w+y).normalize(),s[3].setComponents(h-o,f-p,g-x,w-y).normalize(),i)s[4].setComponents(l,c,m,M).normalize(),s[5].setComponents(h-l,f-c,g-m,w-M).normalize();else if(s[4].setComponents(h-l,f-c,g-m,w-M).normalize(),e===vi)s[5].setComponents(h+l,f+c,g+m,w+M).normalize();else if(e===Vr)s[5].setComponents(l,c,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=sg.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(rl.x=s.normal.x>0?t.max.x:t.min.x,rl.y=s.normal.y>0?t.max.y:t.min.y,rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new re,Rl=class n{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Cl=class extends hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Iu=new re,Qf=new Ba,al=new fs,ol=new D,us=class extends Nn{constructor(t=new ve,e=new Cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;Iu.copy(s).invert(),Qf.copy(t.ray).applyMatrix4(Iu);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=i.index,p=i.attributes.position;if(h!==null){let c=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let d=c,x=f;d<x;d++){let m=h.getX(d);ol.fromBufferAttribute(p,m),Lu(ol,m,l,s,t,e,this)}}else{let c=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let d=c,x=f;d<x;d++)ol.fromBufferAttribute(p,d),Lu(ol,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lu(n,t,e,i,s,r,a){let o=Qf.distanceSqToPoint(n);if(o<e){let l=new D;Qf.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var za=class extends jn{constructor(t=[],e=vs,i,s,r,a,o,l,h,u){super(t,e,i,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ka=class extends jn{constructor(t,e,i,s,r,a,o,l,h){super(t,e,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends jn{constructor(t,e,i=Li,s,r,a,o=fn,l=fn,h,u=Gi,p=1){if(u!==Gi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:p};super(c,s,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ha=class extends ps{constructor(t,e=Li,i=vs,s,r,a=fn,o=fn,l,h=Gi){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ga=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ii=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],p=[],c=0,f=0;d("z","y","x",-1,-1,i,e,t,a,r,0),d("z","y","x",1,-1,i,e,-t,a,r,1),d("x","z","y",1,1,t,i,e,s,a,2),d("x","z","y",1,-1,t,i,-e,s,a,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(p,2));function d(x,m,g,_,y,M,w,b,v,S,A){let E=M/v,I=w/S,B=M/2,N=w/2,q=b/2,C=v+1,U=S+1,L=0,V=0,z=new D;for(let Z=0;Z<U;Z++){let J=Z*I-N;for(let K=0;K<C;K++){let nt=K*E-B;z[x]=nt*_,z[m]=J*y,z[g]=q,h.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[g]=b>0?1:-1,u.push(z.x,z.y,z.z),p.push(K/v),p.push(1-Z/S),L+=1}}for(let Z=0;Z<S;Z++)for(let J=0;J<v;J++){let K=c+J+C*Z,nt=c+J+C*(Z+1),G=c+(J+1)+C*(Z+1),$=c+(J+1)+C*Z;l.push(K,nt,$),l.push(nt,G,$),V+=6}o.addGroup(f,V,A),f+=V,c+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ci=class n extends ve{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],u=e/2,p=Math.PI/2*t,c=e,f=2*p+c,d=i*2+r,x=s+1,m=new D,g=new D;for(let _=0;_<=d;_++){let y=0,M=0,w=0,b=0;if(_<=i){let A=_/i,E=A*Math.PI/2;M=-u-t*Math.cos(E),w=t*Math.sin(E),b=-t*Math.cos(E),y=A*p}else if(_<=i+r){let A=(_-i)/r;M=-u+A*e,w=t,b=0,y=p+A*c}else{let A=(_-i-r)/i,E=A*Math.PI/2;M=u+t*Math.sin(E),w=t*Math.cos(E),b=t*Math.sin(E),y=p+c+A*p}let v=Math.max(0,Math.min(1,y/f)),S=0;_===0?S=-.5/s:_===d&&(S=.5/s);for(let A=0;A<=s;A++){let E=A/s,I=E*Math.PI*2,B=Math.sin(I),N=Math.cos(I);g.x=-w*N,g.y=M,g.z=w*B,o.push(g.x,g.y,g.z),m.set(-w*N,b,w*B),m.normalize(),l.push(m.x,m.y,m.z),h.push(E+S,v)}if(_>0){let A=(_-1)*x;for(let E=0;E<s;E++){let I=A+E,B=A+E+1,N=_*x+E,q=_*x+E+1;a.push(I,B,N),a.push(B,q,N)}}}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Va=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new D,u=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,c=3;p<=e;p++,c+=3){let f=i+p/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[c]/t+1)/2,u.y=(a[c+1]/t+1)/2,l.push(u.x,u.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jr=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],c=[],f=[],d=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(f,2));function _(){let M=new D,w=new D,b=0,v=(e-t)/i;for(let S=0;S<=r;S++){let A=[],E=S/r,I=E*(e-t)+t;for(let B=0;B<=s;B++){let N=B/s,q=N*l+o,C=Math.sin(q),U=Math.cos(q);w.x=I*C,w.y=-E*i+m,w.z=I*U,p.push(w.x,w.y,w.z),M.set(C,v,U).normalize(),c.push(M.x,M.y,M.z),f.push(N,1-E),A.push(d++)}x.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let E=x[A][S],I=x[A+1][S],B=x[A+1][S+1],N=x[A][S+1];(t>0||A!==0)&&(u.push(E,I,N),b+=3),(e>0||A!==r-1)&&(u.push(I,B,N),b+=3)}h.addGroup(g,b,0),g+=b}function y(M){let w=d,b=new mt,v=new D,S=0,A=M===!0?t:e,E=M===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,m*E,0),c.push(0,E,0),f.push(.5,.5),d++;let I=d;for(let B=0;B<=s;B++){let q=B/s*l+o,C=Math.cos(q),U=Math.sin(q);v.x=A*U,v.y=m*E,v.z=A*C,p.push(v.x,v.y,v.z),c.push(0,E,0),b.x=C*.5+.5,b.y=U*.5*E+.5,f.push(b.x,b.y),d++}for(let B=0;B<s;B++){let N=w+B,q=I+B;M===!0?u.push(q,q+1,N):u.push(q+1,q,N),S+=3}h.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class n extends Jr{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pl=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new D,M=new D,w=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],y),f(e[b+1],M),f(e[b+2],w),l(y,M,w,_)}function l(_,y,M,w){let b=w+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let A=_.clone().lerp(M,S/b),E=y.clone().lerp(M,S/b),I=b-S;for(let B=0;B<=I;B++)B===0&&S===b?v[S][B]=A:v[S][B]=A.clone().lerp(E,B/I)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){let E=Math.floor(A/2);A%2===0?(c(v[S][E+1]),c(v[S+1][E]),c(v[S][E])):(c(v[S][E+1]),c(v[S+1][E+1]),c(v[S+1][E]))}}function h(_){let y=new D;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let _=new D;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(M,1-w)}d(),p()}function p(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],w=a[_+4],b=Math.max(y,M,w),v=Math.min(y,M,w);b>.9&&v<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function c(_){r.push(_.x,_.y,_.z)}function f(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function d(){let _=new D,y=new D,M=new D,w=new D,b=new mt,v=new mt,S=new mt;for(let A=0,E=0;A<r.length;A+=9,E+=6){_.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),b.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),w.copy(_).add(y).add(M).divideScalar(3);let I=m(w);x(b,E+0,_,I),x(v,E+2,y,I),x(S,E+4,M,I)}}function x(_,y,M,w){w<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],c=i[s+1]-u,f=(a-u)/c;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new re;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new D)}r[0]=new D,a[0]=new D;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),c<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(xe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,d))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(xe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends fi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),c=l-this.aX,f=h-this.aY;l=c*u-f*p+this.aX,h=c*p+f*u+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Il=class extends Kr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,p){let c=(a-r)/h-(o-r)/(h+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+p)+(l-o)/p;c*=u,f*=u,s(a,o,c,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Du=new D,Nu=new D,qf=new Nh,Xf=new Nh,Yf=new Nh,Yi=class extends fi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Nu.subVectors(s[0],s[1]).add(s[0]),h=Nu);let p=s[o%r],c=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Du.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Du),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(h.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(c),f),m=Math.pow(c.distanceToSquared(u),f);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),qf.initNonuniformCatmullRom(h.x,p.x,c.x,u.x,d,x,m),Xf.initNonuniformCatmullRom(h.y,p.y,c.y,u.y,d,x,m),Yf.initNonuniformCatmullRom(h.z,p.z,c.z,u.z,d,x,m)}else this.curveType==="catmullrom"&&(qf.initCatmullRom(h.x,p.x,c.x,u.x,this.tension),Xf.initCatmullRom(h.y,p.y,c.y,u.y,this.tension),Yf.initCatmullRom(h.z,p.z,c.z,u.z,this.tension));return i.set(qf.calc(l),Xf.calc(l),Yf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function rg(n,t){let e=1-n;return e*e*t}function ag(n,t){return 2*(1-n)*n*t}function og(n,t){return n*n*t}function Aa(n,t,e,i){return rg(n,t)+ag(n,e)+og(n,i)}function lg(n,t){let e=1-n;return e*e*e*t}function cg(n,t){let e=1-n;return 3*e*e*n*t}function fg(n,t){return 3*(1-n)*n*n*t}function hg(n,t){return n*n*n*t}function Ra(n,t,e,i,s){return lg(n,t)+cg(n,e)+fg(n,i)+hg(n,s)}var Wa=class extends fi{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends fi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y),Ra(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends fi{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends fi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends fi{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Aa(t,s.x,r.x,a.x),Aa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends fi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Aa(t,s.x,r.x,a.x),Aa(t,s.y,r.y,a.y),Aa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Uu(o,l.x,h.x,u.x,p.x),Uu(o,l.y,h.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Yi,CubicBezierCurve:Wa,CubicBezierCurve3:Ll,EllipseCurve:Kr,LineCurve:qa,LineCurve3:Dl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Ya,SplineCurve:$a}),Ul=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rr=class extends Ul{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new qa(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Xa(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Wa(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new $a(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let h=new Kr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$i=class extends rr{constructor(t){super(t),this.uuid=ia(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new rr().fromJSON(s))}return this}};function dg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Rp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=xg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,p=l;for(let c=e;c<s;c+=e){let f=n[c],d=n[c+1];f<o&&(o=f),d<l&&(l=d),f>u&&(u=f),d>p&&(p=d)}h=Math.max(u-o,p-l),h=h!==0?32767/h:0}return Za(r,a,e,o,l,h,0),a}function Rp(n,t,e,i,s){let r;if(s===Rg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Fu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Fu(a/i|0,n[a],n[a+1],r);return r&&jr(r,r.next)&&(Ka(r),r=r.next),r}function ar(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jr(e,e.next)||cn(e.prev,e,e.next)===0)){if(Ka(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Za(n,t,e,i,s,r,a){if(!n)return;!a&&r&&bg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,h=n.next;if(r?pg(n,i,s,r):ug(n)){t.push(l.i,n.i,h.i),Ka(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=mg(ar(n),t),Za(n,t,e,i,s,r,2)):a===2&&gg(n,t,e,i,s,r):Za(ar(n),t,e,i,s,r,1);break}}}function ug(n){let t=n.prev,e=n,i=n.next;if(cn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,h=i.y,u=Math.min(s,r,a),p=Math.min(o,l,h),c=Math.max(s,r,a),f=Math.max(o,l,h),d=i.next;for(;d!==t;){if(d.x>=u&&d.x<=c&&d.y>=p&&d.y<=f&&Ta(s,o,r,l,a,h,d.x,d.y)&&cn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function pg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,u=s.y,p=r.y,c=a.y,f=Math.min(o,l,h),d=Math.min(u,p,c),x=Math.max(o,l,h),m=Math.max(u,p,c),g=th(f,d,t,e,i),_=th(x,m,t,e,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&Ta(o,u,l,p,h,c,y.x,y.y)&&cn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=x&&M.y>=d&&M.y<=m&&M!==s&&M!==a&&Ta(o,u,l,p,h,c,M.x,M.y)&&cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&Ta(o,u,l,p,h,c,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=d&&M.y<=m&&M!==s&&M!==a&&Ta(o,u,l,p,h,c,M.x,M.y)&&cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function mg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!jr(i,s)&&Pp(i,e,e.next,s)&&Ja(i,s)&&Ja(s,i)&&(t.push(i.i,e.i,s.i),Ka(e),Ka(e.next),e=n=s),e=e.next}while(e!==n);return ar(e)}function gg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Eg(a,o)){let l=Ip(a,o);a=ar(a,a.next),l=ar(l,l.next),Za(a,t,e,i,s,r,0),Za(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function xg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,h=Rp(n,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(wg(h))}s.sort(vg);for(let r=0;r<s.length;r++)e=_g(s[r],e);return e}function vg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function _g(n,t){let e=yg(n,t);if(!e)return t;let i=Ip(e,n);return ar(i,i.next),ar(e,e.next)}function yg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(jr(n,e))return e;do{if(jr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Cp(s<h?i:r,s,l,h,s<h?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);Ja(e,n)&&(p<u||p===u&&(e.x>a.x||e.x===a.x&&Mg(a,e)))&&(a=e,u=p)}e=e.next}while(e!==o);return a}function Mg(n,t){return cn(n.prev,n,t.prev)<0&&cn(t.next,n,n.next)<0}function bg(n,t,e,i){let s=n;do s.z===0&&(s.z=th(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sg(s)}function Sg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function th(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Cp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ta(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Cp(n,t,e,i,s,r,a,o)}function Eg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Tg(n,t)&&(Ja(n,t)&&Ja(t,n)&&Ag(n,t)&&(cn(n.prev,n,t.prev)||cn(n,t.prev,t))||jr(n,t)&&cn(n.prev,n,n.next)>0&&cn(t.prev,t,t.next)>0)}function cn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jr(n,t){return n.x===t.x&&n.y===t.y}function Pp(n,t,e,i){let s=cl(cn(n,t,e)),r=cl(cn(n,t,i)),a=cl(cn(e,i,n)),o=cl(cn(e,i,t));return!!(s!==r&&a!==o||s===0&&ll(n,e,t)||r===0&&ll(n,i,t)||a===0&&ll(e,n,i)||o===0&&ll(e,t,i))}function ll(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function cl(n){return n>0?1:n<0?-1:0}function Tg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Pp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ja(n,t){return cn(n.prev,n,n.next)<0?cn(n,t,n.next)>=0&&cn(n,n.prev,t)>=0:cn(n,t,n.prev)<0||cn(n,n.next,t)<0}function Ag(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ip(n,t){let e=eh(n.i,n.x,n.y),i=eh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Fu(n,t,e,i){let s=eh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var nh=class{static triangulate(t,e,i=2){return dg(t,e,i)}},ir=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ou(t),Bu(i,t);let a=t.length;e.forEach(Ou);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Bu(i,e[l]);let o=nh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ou(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Bu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var gs=class n extends ve{constructor(t=new $i([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Cg,y,M=!1,w,b,v,S;if(g){y=g.getSpacedPoints(u),M=!0,c=!1;let et=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,et),b=new D,v=new D,S=new D}c||(m=0,f=0,d=0,x=0);let A=o.extractPoints(h),E=A.shape,I=A.holes;!ir.isClockWise(E)&&(E=E.reverse());for(let et=0,pt=I.length;et<pt;et++){let ut=I[et];ir.isClockWise(ut)&&(I[et]=ut.reverse())}function N(et){let ut=10000000000000001e-36,Dt=et[0];for(let St=1;St<=et.length;St++){let he=St%et.length,Kt=et[he],ye=Kt.x-Dt.x,Ee=Kt.y-Dt.y,Ue=ye*ye+Ee*Ee,X=Math.max(Math.abs(Kt.x),Math.abs(Kt.y),Math.abs(Dt.x),Math.abs(Dt.y)),gn=ut*X*X;if(Ue<=gn){et.splice(he,1),St--;continue}Dt=Kt}}N(E),I.forEach(N);let q=I.length,C=E;for(let et=0;et<q;et++){let pt=I[et];E=E.concat(pt)}function U(et,pt,ut){return pt||ne("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(pt,ut)}let L=E.length;function V(et,pt,ut){let Dt,St,he,Kt=et.x-pt.x,ye=et.y-pt.y,Ee=ut.x-et.x,Ue=ut.y-et.y,X=Kt*Kt+ye*ye,gn=Kt*Ue-ye*Ee;if(Math.abs(gn)>Number.EPSILON){let Me=Math.sqrt(X),qe=Math.sqrt(Ee*Ee+Ue*Ue),wt=pt.x-ye/Me,un=pt.y+Kt/Me,ee=ut.x-Ue/qe,oe=ut.y+Ee/qe,P=((ee-wt)*Ue-(oe-un)*Ee)/(Kt*Ue-ye*Ee);Dt=wt+Kt*P-et.x,St=un+ye*P-et.y;let T=Dt*Dt+St*St;if(T<=2)return new mt(Dt,St);he=Math.sqrt(T/2)}else{let Me=!1;Kt>Number.EPSILON?Ee>Number.EPSILON&&(Me=!0):Kt<-Number.EPSILON?Ee<-Number.EPSILON&&(Me=!0):Math.sign(ye)===Math.sign(Ue)&&(Me=!0),Me?(Dt=-ye,St=Kt,he=Math.sqrt(X)):(Dt=Kt,St=ye,he=Math.sqrt(X/2))}return new mt(Dt/he,St/he)}let z=[];for(let et=0,pt=C.length,ut=pt-1,Dt=et+1;et<pt;et++,ut++,Dt++)ut===pt&&(ut=0),Dt===pt&&(Dt=0),z[et]=V(C[et],C[ut],C[Dt]);let Z=[],J,K=z.concat();for(let et=0,pt=q;et<pt;et++){let ut=I[et];J=[];for(let Dt=0,St=ut.length,he=St-1,Kt=Dt+1;Dt<St;Dt++,he++,Kt++)he===St&&(he=0),Kt===St&&(Kt=0),J[Dt]=V(ut[Dt],ut[he],ut[Kt]);Z.push(J),K=K.concat(J)}let nt;if(m===0)nt=ir.triangulateShape(C,I);else{let et=[],pt=[];for(let ut=0;ut<m;ut++){let Dt=ut/m,St=f*Math.cos(Dt*Math.PI/2),he=d*Math.sin(Dt*Math.PI/2)+x;for(let Kt=0,ye=C.length;Kt<ye;Kt++){let Ee=U(C[Kt],z[Kt],he);it(Ee.x,Ee.y,-St),Dt===0&&et.push(Ee)}for(let Kt=0,ye=q;Kt<ye;Kt++){let Ee=I[Kt];J=Z[Kt];let Ue=[];for(let X=0,gn=Ee.length;X<gn;X++){let Me=U(Ee[X],J[X],he);it(Me.x,Me.y,-St),Dt===0&&Ue.push(Me)}Dt===0&&pt.push(Ue)}}nt=ir.triangulateShape(et,pt)}let G=nt.length,$=d+x;for(let et=0;et<L;et++){let pt=c?U(E[et],K[et],$):E[et];M?(v.copy(w.normals[0]).multiplyScalar(pt.x),b.copy(w.binormals[0]).multiplyScalar(pt.y),S.copy(y[0]).add(v).add(b),it(S.x,S.y,S.z)):it(pt.x,pt.y,0)}for(let et=1;et<=u;et++)for(let pt=0;pt<L;pt++){let ut=c?U(E[pt],K[pt],$):E[pt];M?(v.copy(w.normals[et]).multiplyScalar(ut.x),b.copy(w.binormals[et]).multiplyScalar(ut.y),S.copy(y[et]).add(v).add(b),it(S.x,S.y,S.z)):it(ut.x,ut.y,p/u*et)}for(let et=m-1;et>=0;et--){let pt=et/m,ut=f*Math.cos(pt*Math.PI/2),Dt=d*Math.sin(pt*Math.PI/2)+x;for(let St=0,he=C.length;St<he;St++){let Kt=U(C[St],z[St],Dt);it(Kt.x,Kt.y,p+ut)}for(let St=0,he=I.length;St<he;St++){let Kt=I[St];J=Z[St];for(let ye=0,Ee=Kt.length;ye<Ee;ye++){let Ue=U(Kt[ye],J[ye],Dt);M?it(Ue.x,Ue.y+y[u-1].y,y[u-1].x+ut):it(Ue.x,Ue.y,p+ut)}}}Y(),F();function Y(){let et=s.length/3;if(c){let pt=0,ut=L*pt;for(let Dt=0;Dt<G;Dt++){let St=nt[Dt];ot(St[2]+ut,St[1]+ut,St[0]+ut)}pt=u+m*2,ut=L*pt;for(let Dt=0;Dt<G;Dt++){let St=nt[Dt];ot(St[0]+ut,St[1]+ut,St[2]+ut)}}else{for(let pt=0;pt<G;pt++){let ut=nt[pt];ot(ut[2],ut[1],ut[0])}for(let pt=0;pt<G;pt++){let ut=nt[pt];ot(ut[0]+L*u,ut[1]+L*u,ut[2]+L*u)}}i.addGroup(et,s.length/3-et,0)}function F(){let et=s.length/3,pt=0;H(C,pt),pt+=C.length;for(let ut=0,Dt=I.length;ut<Dt;ut++){let St=I[ut];H(St,pt),pt+=St.length}i.addGroup(et,s.length/3-et,1)}function H(et,pt){let ut=et.length;for(;--ut>=0;){let Dt=ut,St=ut-1;St<0&&(St=et.length-1);for(let he=0,Kt=u+m*2;he<Kt;he++){let ye=L*he,Ee=L*(he+1),Ue=pt+Dt+ye,X=pt+St+ye,gn=pt+St+Ee,Me=pt+Dt+Ee;rt(Ue,X,gn,Me)}}}function it(et,pt,ut){l.push(et),l.push(pt),l.push(ut)}function ot(et,pt,ut){yt(et),yt(pt),yt(ut);let Dt=s.length/3,St=_.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);zt(St[0]),zt(St[1]),zt(St[2])}function rt(et,pt,ut,Dt){yt(et),yt(pt),yt(Dt),yt(pt),yt(ut),yt(Dt);let St=s.length/3,he=_.generateSideWallUV(i,s,St-6,St-3,St-2,St-1);zt(he[0]),zt(he[1]),zt(he[3]),zt(he[1]),zt(he[2]),zt(he[3])}function yt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function zt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Pg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nl[s.type]().fromJSON(s)),new n(i,t.options)}},Cg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],h=t[s*3],u=t[s*3+1];return[new mt(r,a),new mt(o,l),new mt(h,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[i*3],u=t[i*3+1],p=t[i*3+2],c=t[s*3],f=t[s*3+1],d=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new mt(a,1-l),new mt(h,1-p),new mt(c,1-d),new mt(x,1-g)]:[new mt(o,1-l),new mt(u,1-p),new mt(f,1-d),new mt(m,1-g)]}};function Pg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ja=class n extends Pl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Qa=class n extends ve{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],u=1/e,p=new D,c=new mt,f=new D,d=new D,x=new D,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,d.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(d)}for(let _=0;_<=e;_++){let y=i+_*u*s,M=Math.sin(y),w=Math.cos(y);for(let b=0;b<=t.length-1;b++){p.x=t[b].x*M,p.y=t[b].y,p.z=t[b].x*w,a.push(p.x,p.y,p.z),c.x=_/e,c.y=b/(t.length-1),o.push(c.x,c.y);let v=l[3*b+0]*M,S=l[3*b+1],A=l[3*b+0]*w;h.push(v,S,A)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,w=M,b=M+t.length,v=M+t.length+1,S=M+1;r.push(w,b,S),r.push(v,S,b)}this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ve=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,u=l+1,p=t/o,c=e/l,f=[],d=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*c-a;for(let y=0;y<h;y++){let M=y*p-r;d.push(M,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+h*g,M=_+h*(g+1),w=_+1+h*(g+1),b=_+1+h*g;f.push(y,M,b),f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},to=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],h=[],u=[],p=t,c=(e-t)/s,f=new D,d=new mt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=p*Math.cos(g),f.y=p*Math.sin(g),l.push(f.x,f.y,f.z),h.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,u.push(d.x,d.y)}p+=c}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,y=_,M=_+i+1,w=_+i+2,b=_+1;o.push(y,M,b),o.push(M,w,b)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Un=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,u=[],p=new D,c=new D,f=[],d=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],y=g/i,M=a+y*o,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let A=S/e,E=s+A*r;p.x=-b*Math.cos(E),p.y=w,p.z=b*Math.sin(E),d.push(p.x,p.y,p.z),c.copy(p).normalize(),x.push(c.x,c.y,c.z),m.push(A+v,1-y),_.push(h++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let y=u[g][_+1],M=u[g][_],w=u[g+1][_],b=u[g+1][_+1];(g!==0||a>0)&&f.push(y,M,b),(g!==i-1||l<Math.PI)&&f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],h=[],u=[],p=[],c=new D,f=new D,d=new D;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),h.push(f.x,f.y,f.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(f,c).normalize(),u.push(d.x,d.y,d.z),p.push(g/s),p.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,y=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(g,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var eo=class n extends ve{constructor(t=new Ya(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,h=new mt,u=new D,p=[],c=[],f=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(f,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),g()}function m(y){u=t.getPointAt(y/e,u);let M=a.normals[y],w=a.binormals[y];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,S=Math.sin(v),A=-Math.cos(v);l.x=A*M.x+S*w.x,l.y=A*M.y+S*w.y,l.z=A*M.z+S*w.z,l.normalize(),c.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let w=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),v=(s+1)*y+M,S=(s+1)*(y-1)+M;d.push(w,b,S),d.push(b,v,S)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)h.x=y/e,h.y=M/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Nl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function pr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(zu(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qn(n){let t={};for(let e=0;e<n.length;e++){let i=pr(n[e]);for(let s in i)t[s]=i[s]}return t}function zu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ig(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Lp={clone:pr,merge:qn},Lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lg,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=Ig(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new le().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fl=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Se=class extends hs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},si=class extends Se{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ol=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends Is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jf,endingEnd:Jf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kf:r=t,o=2*e-i;break;case jf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kf:a=t,l=2*i-e;break;case jf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,p=this._offsetNext,c=this._weightPrev,f=this._weightNext,d=(i-e)/(s-e),x=d*d,m=x*d,g=-c*m+2*c*x-c*d,_=(1+c)*m+(-1.5-2*c)*x+(-.5+c)*d+1,y=(-1-f)*m+(1.5+f)*x+.5*d,M=f*m-f*x;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+_*a[h+w]+y*a[l+w]+M*a[p+w];return r}},kl=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(i-e)/(s-e),p=1-u;for(let c=0;c!==o;++c)r[c]=a[h+c]*p+a[l+c]*u;return r}},Hl=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gl=class extends Is{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let d=(i-e)/(s-e),x=1-d;for(let m=0;m!==o;++m)r[m]=a[h+m]*x+a[l+m]*d;return r}let c=o*2,f=t-1;for(let d=0;d!==o;++d){let x=a[h+d],m=a[l+d],g=f*c+d*2,_=p[g],y=p[g+1],M=t*c+d*2,w=u[M],b=u[M+1],v=Ug(i,e,_,w,s);r[d]=Dp(v,x,y,b,m)}return r}};function Dp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ng(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ug(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Dp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ng(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fl(t.settings)&&(i.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break;case Zf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return se("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Zf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;fl(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;fl(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&U0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){ne("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let p=o*i,c=p-i,f=p+i;for(let d=0;d!==i;++d){let x=e[p+d];if(x!==e[c+d]||x!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*i,c=a*i;for(let f=0;f!==i;++f)e[c+f]=e[p+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Hu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=wl;var Ls=class extends hi{constructor(t,e,i){super(t,e,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ca;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Vl.prototype.ValueTypeName="color";var Wl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Wl.prototype.ValueTypeName="number";var ql=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)Ie.slerpFlat(r,0,a,h-o,a,h,l);return r}},no=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends hi{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ca;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Xl.prototype.ValueTypeName="vector";var Yl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,c=h.length;p<c;p+=2){let f=h[p],d=h[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new Yl,$l=class{constructor(t){this.manager=t!==void 0?t:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lr=class extends Qr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$f=new re,Gu=new D,Vu=new D,io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){$f.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($f,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply($f)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hl=new D,dl=new Ie,Hi=new D,cr=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hl,dl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,dl,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(hl,dl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,dl,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new D,Wu=new mt,qu=new mt,Dn=class extends cr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(bf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,qu),e.subVectors(qu,Wu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ih=class extends io{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Da*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},so=class extends Qr{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ih}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ro=class extends cr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sh=class extends io{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zr=-90,kr=1,Ns=class extends Nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(zr,kr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(zr,kr,t,e);r.layers=this.layers,this.add(r);let a=new Dn(zr,kr,t,e);a.layers=this.layers,this.add(a);let o=new Dn(zr,kr,t,e);o.layers=this.layers,this.add(o);let l=new Dn(zr,kr,t,e);l.layers=this.layers,this.add(l);let h=new Dn(zr,kr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,p=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,c,f),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Zl=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",Fg=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",Og="[^"+Fh.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",Oh),zg=/(WCOD+)?/.source.replace("WCOD",Og),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Gg=new RegExp("^"+Bg+zg+kg+Hg+"$"),Vg=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"],rh=class{constructor(t,e,i){let s=i||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},tn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(t){let e=Gg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(i)||ul.includes(e.objectIndex)||ul.includes(s)||ul.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=rh;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i2=new Float32Array(1);var Vh=class Vh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Vh.prototype.isMatrix2=!0;var ah=Vh;function Bh(n,t,e,i){let s=Wg(i);switch(e){case Eh:return n*t;case ic:return n*t/s.components*s.byteLength;case sc:return n*t/s.components*s.byteLength;case Os:return n*t*2/s.components*s.byteLength;case rc:return n*t*2/s.components*s.byteLength;case Th:return n*t*3/s.components*s.byteLength;case Di:return n*t*4/s.components*s.byteLength;case ac:return n*t*4/s.components*s.byteLength;case co:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lc:case fc:return Math.max(n,16)*Math.max(t,8)/4;case oc:case cc:return Math.max(n,8)*Math.max(t,8)/2;case hc:case dc:case pc:case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uc:case po:case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case mo:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wg(n){switch(n){case ri:case Mh:return{byteLength:1,components:1};case na:case bh:case Wn:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case Li:case tc:case Qn:return{byteLength:4,components:1};case Sh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jg(n){let t=new WeakMap;function e(l,h){let u=l.array,p=l.usage,c=u.byteLength,f=n.createBuffer();n.bindBuffer(h,f),n.bufferData(h,u,p),l.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,h,u){let p=h.array,c=h.updateRanges;if(n.bindBuffer(u,l),c.length===0)n.bufferSubData(u,0,p);else{c.sort(s);let f=0;for(let d=1;d<c.length;d++){let x=c[f],m=c[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,c[f]=m)}c.length=f+1;for(let d=0,x=c.length;d<x;d++){let m=c[d];n.bufferSubData(u,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(n.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var Qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,e1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r1=`#ifdef USE_AOMAP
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
#endif`,a1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o1=`#ifdef USE_BATCHING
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
#endif`,l1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b1=`#define PI 3.141592653589793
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
} // validated`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R1="gl_FragColor = linearToOutputTexel( gl_FragColor );",C1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z1=`#ifdef USE_GRADIENTMAP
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
}`,k1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W1=`#ifdef USE_ANISOTROPY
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z1=`PhysicalMaterial material;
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
#endif`,J1=`uniform sampler2D dfgLUT;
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
}`,K1=`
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform float backgroundBlurriness;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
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
}`,rv=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,ov=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,Mv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Ev=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Pv=`uniform float rotation;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Qg,alphahash_pars_fragment:t1,alphamap_fragment:e1,alphamap_pars_fragment:n1,alphatest_fragment:i1,alphatest_pars_fragment:s1,aomap_fragment:r1,aomap_pars_fragment:a1,batching_pars_vertex:o1,batching_vertex:l1,begin_vertex:c1,beginnormal_vertex:f1,bsdfs:h1,iridescence_fragment:d1,bumpmap_pars_fragment:u1,clipping_planes_fragment:p1,clipping_planes_pars_fragment:m1,clipping_planes_pars_vertex:g1,clipping_planes_vertex:x1,color_fragment:v1,color_pars_fragment:_1,color_pars_vertex:y1,color_vertex:M1,common:b1,defaultnormal_vertex:S1,displacementmap_pars_vertex:w1,displacementmap_vertex:E1,emissivemap_fragment:T1,emissivemap_pars_fragment:A1,colorspace_fragment:R1,colorspace_pars_fragment:C1,envmap_fragment:P1,envmap_common_pars_fragment:I1,envmap_pars_fragment:L1,envmap_pars_vertex:D1,envmap_physical_pars_fragment:W1,envmap_vertex:N1,fog_vertex:U1,fog_pars_vertex:F1,fog_fragment:O1,fog_pars_fragment:B1,gradientmap_pars_fragment:z1,lightmap_pars_fragment:k1,lights_lambert_fragment:H1,lights_lambert_pars_fragment:G1,lights_pars_begin:V1,lights_toon_fragment:q1,lights_toon_pars_fragment:X1,lights_phong_fragment:Y1,lights_phong_pars_fragment:$1,lights_physical_fragment:Z1,lights_physical_pars_fragment:J1,lights_fragment_begin:K1,lights_fragment_maps:j1,lights_fragment_end:Q1,lightprobes_pars_fragment:tx,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:ox,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:fx,morphinstance_vertex:hx,morphcolor_vertex:dx,morphnormal_vertex:ux,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:_x,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Ex,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ox,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:kx,skinnormal_vertex:Hx,specularmap_fragment:Gx,specularmap_pars_fragment:Vx,tonemapping_fragment:Wx,tonemapping_pars_fragment:qx,transmission_fragment:Xx,transmission_pars_fragment:Yx,uv_pars_fragment:$x,uv_pars_vertex:Zx,uv_vertex:Jx,worldpos_vertex:Kx,background_vert:jx,background_frag:Qx,backgroundCube_vert:tv,backgroundCube_frag:ev,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distance_vert:av,distance_frag:ov,equirect_vert:lv,equirect_frag:cv,linedashed_vert:fv,linedashed_frag:hv,meshbasic_vert:dv,meshbasic_frag:uv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:xv,meshnormal_vert:vv,meshnormal_frag:_v,meshphong_vert:yv,meshphong_frag:Mv,meshphysical_vert:bv,meshphysical_frag:Sv,meshtoon_vert:wv,meshtoon_frag:Ev,points_vert:Tv,points_frag:Av,shadow_vert:Rv,shadow_frag:Cv,sprite_vert:Pv,sprite_frag:Iv},mr=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:hr});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=wn),new Ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new te(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===vs||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Up(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gc(n,t,e){return new mr(n,{minFilter:Mi,generateMipmaps:t,type:Wn,colorSpace:Pa,depthBuffer:e})}function aa(n,t,e){return new Oe({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Fn,blending:hr,depthTest:!1,depthWrite:!1})}function Up(n){return aa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fp(n){return aa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lv=256,Op=256,Dv=512,Xh=class{constructor(t){this._cubeMapGenerator=new Hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bc(6/r),16),Lv),o=Math.min(2*a,Op),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Gc(a,!1,!1),i.texture.minFilter=wn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Nv());let c=this._blurMaterial.uniforms;return c.envMap.value=p.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(p.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vs||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bc(s),Op),Dv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Nv(){return aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ki={basic:{uniforms:qn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:qn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:qn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:qn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:qn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:qn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:qn([Ft.points,Ft.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:qn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:qn([Ft.common,Ft.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:qn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:qn([Ft.sprite,Ft.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:qn([Ft.common,Ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:qn([Ft.lights,Ft.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ki.physical={uniforms:qn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var zc={r:0,b:0,g:0},Uv=new re,im=new le;im.set(-1,0,0,0,1,0,0,0,1);function Fv(n,t,e,i,s,r){let a=new kt(0),o=s===!0?0:1,l,h,u=null,p=0,c=null,f=new WeakMap,d=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===vs||v===Fs||v===oo||v===lo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;d===null&&(d=new Xh(n)),v.renderTarget=d.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(w){let b=!1,v=x(w);v===null?y(a,o):v&&v.isColor&&(y(v,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,b){let v=x(b);v&&v.isCubeTexture?(h===void 0&&(h=new te(new ii(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:pr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(im),h.material.toneMapped=Ae.getTransfer(v.colorSpace)!==Be,(u!==v||p!==v.version||c!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,p=v.version,c=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new te(new Ve(2,2),new Oe({name:"BackgroundMaterial",uniforms:pr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(v.colorSpace)!==Be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||p!==v.version||c!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,p=v.version,c=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,b){w.getRGB(zc,Uh(n)),e.buffers.color.setClear(zc.r,zc.g,zc.b,b,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:g,addToRenderList:_,dispose:M}}function Ov(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,a=!1;function o(I,B,N,q,C){let U=!1,L=p(I,q,N,B);r!==L&&(r=L,h(r.object)),U=f(I,q,N,C),U&&d(I,q,N,C),C!==null&&t.update(C,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(I,B,N,q),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return n.createVertexArray()}function h(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function p(I,B,N,q){let C=q.wireframe===!0,U=i[B.id];U===void 0&&(U={},i[B.id]=U);let L=I.isInstancedMesh===!0?I.id:0,V=U[L];V===void 0&&(V={},U[L]=V);let z=V[N.id];z===void 0&&(z={},V[N.id]=z);let Z=z[C];return Z===void 0&&(Z=c(l()),z[C]=Z),Z}function c(I){let B=[],N=[],q=[];for(let C=0;C<e;C++)B[C]=0,N[C]=0,q[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:q,object:I,attributes:{},index:null}}function f(I,B,N,q){let C=r.attributes,U=B.attributes,L=0,V=N.getAttributes();for(let z in V)if(V[z].location>=0){let J=C[z],K=U[z];if(K===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;L++}return r.attributesNum!==L||r.index!==q}function d(I,B,N,q){let C={},U=B.attributes,L=0,V=N.getAttributes();for(let z in V)if(V[z].location>=0){let J=U[z];J===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),C[z]=K,L++}r.attributes=C,r.attributesNum=L,r.index=q}function x(){let I=r.newAttributes;for(let B=0,N=I.length;B<N;B++)I[B]=0}function m(I){g(I,0)}function g(I,B){let N=r.newAttributes,q=r.enabledAttributes,C=r.attributeDivisors;N[I]=1,q[I]===0&&(n.enableVertexAttribArray(I),q[I]=1),C[I]!==B&&(n.vertexAttribDivisor(I,B),C[I]=B)}function _(){let I=r.newAttributes,B=r.enabledAttributes;for(let N=0,q=B.length;N<q;N++)B[N]!==I[N]&&(n.disableVertexAttribArray(N),B[N]=0)}function y(I,B,N,q,C,U,L){L===!0?n.vertexAttribIPointer(I,B,N,C,U):n.vertexAttribPointer(I,B,N,q,C,U)}function M(I,B,N,q){x();let C=q.attributes,U=N.getAttributes(),L=B.defaultAttributeValues;for(let V in U){let z=U[V];if(z.location>=0){let Z=C[V];if(Z===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let J=Z.normalized,K=Z.itemSize,nt=t.get(Z);if(nt===void 0)continue;let G=nt.buffer,$=nt.type,Y=nt.bytesPerElement,F=$===n.INT||$===n.UNSIGNED_INT||Z.gpuType===tc;if(Z.isInterleavedBufferAttribute){let H=Z.data,it=H.isInterleavedBuffer===!0?H.stride:H.itemSize,ot=Z.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)g(z.location+rt,H.meshPerAttribute);I.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let rt=0;rt<z.locationSize;rt++)y(z.location+rt,K/z.locationSize,$,J,it*Y,(ot+K/z.locationSize*rt)*Y,F)}else{if(Z.isInstancedBufferAttribute){for(let H=0;H<z.locationSize;H++)g(z.location+H,Z.meshPerAttribute);I.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let H=0;H<z.locationSize;H++)m(z.location+H);n.bindBuffer(n.ARRAY_BUFFER,G);for(let H=0;H<z.locationSize;H++)y(z.location+H,K/z.locationSize,$,J,K*Y,K/z.locationSize*H*Y,F)}}else if(L!==void 0){let J=L[V];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}_()}function w(){A();for(let I in i){let B=i[I];for(let N in B){let q=B[N];for(let C in q){let U=q[C];for(let L in U)u(U[L].object),delete U[L];delete q[C]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let B=i[I.id];for(let N in B){let q=B[N];for(let C in q){let U=q[C];for(let L in U)u(U[L].object),delete U[L];delete q[C]}}delete i[I.id]}function v(I){for(let B in i){let N=i[B];for(let q in N){let C=N[q];if(C[I.id]===void 0)continue;let U=C[I.id];for(let L in U)u(U[L].object),delete U[L];delete C[I.id]}}}function S(I){for(let B in i){let N=i[B],q=I.isInstancedMesh===!0?I.id:0,C=N[q];if(C!==void 0){for(let U in C){let L=C[U];for(let V in L)u(L[V].object),delete L[V];delete C[U]}delete N[q],Object.keys(N).length===0&&delete i[B]}}}function A(){E(),a=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Bv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let f=0;f<u;f++)c+=h[f];e.update(c,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Di&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ri&&v!==Qn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(se("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:b}}function kv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ii,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,c){let f=p.length!==0||c||i!==0||s;return s=c,i=p.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,c){e=u(p,c,0)},this.setState=function(p,c,f){let d=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||d===null||d.length===0||r&&!m)r?u(null):h();else{let _=r?0:i,y=_*4,M=g.clippingState||null;l.value=M,M=u(d,c,y,f);for(let w=0;w!==y;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,c,f,d){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=f+x*4,_=c.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=f;y!==x;++y,M+=4)a.copy(p[y]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Bp=256,Hv=3,Gv=20,sm=256,rm=16,Vv=3,Wv=new D,qv=new kt,ra=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Wv}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,c=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(qv));let m=new Ns(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=c,l.autoClearDepth=f,l.autoClearStencil=d,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bp,Bc(t))}_fromTexture(t,e){t.mapping===vs||t.mapping===Fs?this._setSize(t.image.length===0?Bp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Gc(t,!1,!1),i=Math.log2(t)-Hv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xv(),this._integrationMaterial=Yv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Vv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$v());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Xv(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sm}u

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
	`)}function Yv(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rm}},`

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
	`)}function $v(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gv}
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
	`)}function Zv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(c,f=!1){return c==null?null:f?a(c):r(c)}function r(c){if(c&&c.isTexture){let f=c.mapping;if(f===oo||f===lo)if(t.has(c)){let d=t.get(c).texture;return o(d,c.mapping)}else{let d=c.image;if(d&&d.height>0){let x=new mr(d.height);return x.fromEquirectangularTexture(n,c),t.set(c,x),c.addEventListener("dispose",h),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let f=c.mapping,d=f===oo||f===lo,x=f===vs||f===Fs;if(d||x){let m=e.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return i===null&&(i=new ra(n)),m=d?i.fromEquirectangular(c,m):i.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),m.texture;if(m!==void 0)return m.texture;{let _=c.image;return d&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new ra(n)),m=d?i.fromEquirectangular(c):i.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),c.addEventListener("dispose",u),m.texture):null}}}return c}function o(c,f){return f===oo?c.mapping=vs:f===lo&&(c.mapping=Fs),c}function l(c){let f=0,d=6;for(let x=0;x<d;x++)c[x]!==void 0&&f++;return f===d}function h(c){let f=c.target;f.removeEventListener("dispose",h);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function u(c){let f=c.target;f.removeEventListener("dispose",u);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Jv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&_i("WebGLRenderer: "+i+" extension not supported."),s}}}function Kv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function h(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(d){let x=d.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function p(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,y=m.count>=65535?$r:Yr,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,A=0;S<_;S+=3){let E=v[S+0],I=v[S+1],B=v[S+2];w[A++]=E,w[A++]=I,w[A++]=I,w[A++]=B,w[A++]=B,w[A++]=E}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let A=v+0,E=v+1,I=v+2;w[S++]=A,w[S++]=E,w[S++]=E,w[S++]=I,w[S++]=I,w[S++]=A}}M.version=g;let b=r.get(d);b&&t.remove(b),r.set(d,M)}function c(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&p(d)}else p(d);return r.get(d)}function f(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:h,update:u,getWireframeAttribute:c,dispose:f}}function jv(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,c){n.drawElements(i,c,r,p*a),e.update(c,i,1)}function h(p,c,f){f!==0&&(n.drawElementsInstanced(i,c,r,p*a,f),e.update(c,i,f))}function u(p,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,p,0,f);let x=0;for(let m=0;m<f;m++)x+=c[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Qv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function t_(n,t,e){let i=new WeakMap,s=new ze;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,c=i.get(o);if(c===void 0||c.count!==p){let A=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",A)};c!==void 0&&c.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;f===!0&&(y=1),d===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*p),v=new Na(b,M,w,p);v.type=Qn,v.needsUpdate=!0;let S=y*4;for(let E=0;E<p;E++){let I=m[E],B=g[E],N=_[E],q=M*w*4*E;for(let C=0;C<I.count;C++){let U=C*S;f===!0&&(s.fromBufferAttribute(I,C),b[q+U+0]=s.x,b[q+U+1]=s.y,b[q+U+2]=s.z,b[q+U+3]=0),d===!0&&(s.fromBufferAttribute(B,C),b[q+U+4]=s.x,b[q+U+5]=s.y,b[q+U+6]=s.z,b[q+U+7]=0),x===!0&&(s.fromBufferAttribute(N,C),b[q+U+8]=s.x,b[q+U+9]=s.y,b[q+U+10]=s.z,b[q+U+11]=N.itemSize===4?s.w:1)}}c={count:p,texture:v,size:new mt(M,w)},i.set(o,c),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let d=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:r}}function e_(n,t,e,i,s){let r=new WeakMap;function a(h){let u=s.render.frame,p=h.geometry,c=t.get(h,p);if(r.get(c)!==u&&(t.update(c),r.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return c}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var n_={[dh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[mh]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[gh]:"CUSTOM_TONE_MAPPING"};function i_(n,t,e,i,s,r){let a=new In(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new ve;u.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let p=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new te(u,p),f=new ro(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,_=null,y=[],M=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<y.length;S++){let A=y[S];A.setSize&&A.setSize(b,v)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,S=a.height;y.length>0&&o===null&&(o=new In(v,S,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new In(v,S,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&y.some(E=>E.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&h===null&&(h=new ps(v,S),r===!0&&(h.format=Zi,h.type=ur)),a.dispose(),a.depthTexture=A?h:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let E=0;E<y.length;E++){let I=y[E];I.setSize&&I.setSize(v,S),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(b,v){if(m||b.toneMapping===yi&&y.length===0)return!1;if(_=v,v!==null){let S=v.width,A=v.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let A=a,E=o;for(let I=0;I<y.length;I++){let B=y[I];B.enabled!==!1&&(B.render(b,E,A,S),B.needsSwap!==!1&&(A=E,E=E===o?l:o))}if(d!==b.outputColorSpace||x!==b.toneMapping){d=b.outputColorSpace,x=b.toneMapping,p.defines={},Ae.getTransfer(d)===Be&&(p.defines.SRGB_TRANSFER="");let I=n_[x];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(_),b.render(c,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),p.dispose()}}var am=new jn,om=new ps(1,1),lm=new Ha(1),cm=new Na,fm=new Al,hm=new za,zp=[],kp=[],Hp=new Float32Array(16),Gp=new Float32Array(9),Vp=new Float32Array(4);function oa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zp[s];if(r===void 0&&(r=new Float32Array(s),zp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function An(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wc(n,t){let e=kp[t];e===void 0&&(e=new Int32Array(t),kp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function s_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;n.uniform2fv(this.addr,t),An(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;n.uniform3fv(this.addr,t),An(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;n.uniform4fv(this.addr,t),An(e,t)}}function l_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,i))return;Vp.set(i),n.uniformMatrix2fv(this.addr,!1,Vp),An(e,i)}}function c_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,i))return;Gp.set(i),n.uniformMatrix3fv(this.addr,!1,Gp),An(e,i)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,i))return;Hp.set(i),n.uniformMatrix4fv(this.addr,!1,Hp),An(e,i)}}function h_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;n.uniform2iv(this.addr,t),An(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;n.uniform3iv(this.addr,t),An(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;n.uniform4iv(this.addr,t),An(e,t)}}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;n.uniform2uiv(this.addr,t),An(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;n.uniform3uiv(this.addr,t),An(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;n.uniform4uiv(this.addr,t),An(e,t)}}function qc(n){return n.version===0&&(n.compareFunction=Ch,n.needsUpdate=!0),n}function __(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=qc(om):r=am,e.setTexture2D(t||r,s)}function y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fm,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qc(lm):r=hm,e.setTextureCube(t||r,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cm,s)}function S_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return f_;case 5124:case 35670:return h_;case 35667:case 35671:return d_;case 35668:case 35672:return u_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}function w_(n,t){n.uniform1fv(this.addr,t)}function E_(n,t){let e=oa(t,this.size,2);n.uniform2fv(this.addr,e)}function T_(n,t){let e=oa(t,this.size,3);n.uniform3fv(this.addr,e)}function A_(n,t){let e=oa(t,this.size,4);n.uniform4fv(this.addr,e)}function R_(n,t){let e=oa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function C_(n,t){let e=oa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P_(n,t){let e=oa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function I_(n,t){n.uniform1iv(this.addr,t)}function L_(n,t){n.uniform2iv(this.addr,t)}function D_(n,t){n.uniform3iv(this.addr,t)}function N_(n,t){n.uniform4iv(this.addr,t)}function U_(n,t){n.uniform1uiv(this.addr,t)}function F_(n,t){n.uniform2uiv(this.addr,t)}function O_(n,t){n.uniform3uiv(this.addr,t)}function B_(n,t){n.uniform4uiv(this.addr,t)}function z_(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=qc(om):a=am;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function k_(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fm,r[a])}function H_(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=qc(lm):a=hm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function G_(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cm,r[a])}function V_(n){switch(n){case 5126:return w_;case 35664:return E_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}var Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},$h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function Wp(n,t){n.seq.push(t),n.map[t.id]=t}function W_(n,t,e){let i=n.name,s=i.length;for(Wh.lastIndex=0;;){let r=Wh.exec(i),a=Wh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Wp(e,h===void 0?new Yh(o,n,t):new $h(o,n,t));break}else{let p=e.map[o];p===void 0&&(p=new Zh(o),Wp(e,p)),e=p}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);W_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function qp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var q_=37297,X_=0;function Y_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Xp=new le;function $_(n){Ae._getMatrix(Xp,Ae.workingColorSpace,n);let t=`mat3( ${Xp.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case Ia:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Y_(n.getShaderSource(t),o)}else return r}function Z_(n,t){let e=$_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J_={[dh]:"Linear",[uh]:"Reinhard",[ph]:"Cineon",[mh]:"ACESFilmic",[xh]:"AgX",[vh]:"Neutral",[gh]:"Custom"};function K_(n,t){let e=J_[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new D;function j_(){Ae.getLuminanceCoefficients(kc);let n=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function ty(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ey(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function xo(n){return n!==""}function $p(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(ny,iy)}function iy(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(n){return n.replace(sy,ry)}function ry(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ay={[fr]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function oy(n){return ay[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ly={[Fs]:"ENVMAP_MODE_REFRACTION"};function cy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ly[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fy={[hh]:"ENVMAP_BLENDING_MULTIPLY",[hp]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function hy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fy[n.combine]||"ENVMAP_BLENDING_NONE"}function dy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=oy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cy(e),p=hy(e),c=Q_(e),f=ty(r),d=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(x=[Kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[Kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ue.tonemapping_pars_fragment:"",e.toneMapping!==yi?K_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),j_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),a=Jh(a),a=$p(a,e),a=Zp(a,e),o=Jh(o),o=$p(o,e),o=Zp(o,e),a=Jp(a),o=Jp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,y=g+m+o,M=qp(s,s.VERTEX_SHADER,_),w=qp(s,s.FRAGMENT_SHADER,y);s.attachShader(d,M),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(E){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(w)||"",q=I.trim(),C=B.trim(),U=N.trim(),L=!0,V=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,M,w);else{let z=Yp(s,M,"vertex"),Z=Yp(s,w,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+q+`
`+z+`
`+Z)}else q!==""?se("WebGLProgram: Program Info Log:",q):(C===""||U==="")&&(V=!1);V&&(E.diagnostics={runnable:L,programLog:q,vertexShader:{log:C,prefix:x},fragmentShader:{log:U,prefix:m}})}s.deleteShader(M),s.deleteShader(w),v=new sa(s,d),S=ey(s,d)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,q_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=w,this}var uy=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jh(t),e.set(t,i)),i}},jh=class{constructor(t){this.id=uy++,this.code=t,this.usedTimes=0}};function py(n){return n===Os||n===po||n===mo}function my(n,t,e,i,s,r){let a=new Ua,o=new Kh,l=new Set,h=[],u=new Map,p=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,S,A,E,I,B){let N=E.fog,q=I.geometry,C=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,L=t.get(v.envMap||C,U),V=c[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&se("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let Z=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,J=Z!==void 0?Z.length:0,K=0;q.morphAttributes.position!==void 0&&(K=1),q.morphAttributes.normal!==void 0&&(K=2),q.morphAttributes.color!==void 0&&(K=3);let nt,G,$,Y;if(V){let Ut=Ki[V];nt=Ut.vertexShader,G=Ut.fragmentShader}else{nt=v.vertexShader,G=v.fragmentShader;let Ut=o.getVertexShaderStage(v),ge=o.getFragmentShaderStage(v);o.update(v,Ut,ge),$=Ut.id,Y=ge.id}let F=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),it=I.isInstancedMesh===!0,ot=I.isBatchedMesh===!0,rt=!!v.map,yt=!!v.matcap,zt=!!L,et=zt&&L.isPMREMTexture===!0,pt=!!v.aoMap,ut=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,St=!!v.normalMap,he=!!v.displacementMap,Kt=!!v.emissiveMap,ye=!!v.metalnessMap,Ee=!!v.roughnessMap,Ue=v.anisotropy>0,X=v.clearcoat>0,gn=v.diffuseRoughness>0,Me=v.dispersion>0,qe=v.retroreflectivity>0,wt=v.iridescence>0,un=v.sheen>0,ee=v.transmission>0,oe=Ue&&!!v.anisotropyMap,P=X&&!!v.clearcoatMap,T=X&&!!v.clearcoatNormalMap,j=X&&!!v.clearcoatRoughnessMap,gt=gn&&!!v.diffuseRoughnessMap,ht=wt&&!!v.iridescenceMap,Et=wt&&!!v.iridescenceThicknessMap,Rt=un&&!!v.sheenColorMap,lt=un&&!!v.sheenRoughnessMap,ct=!!v.specularMap,Tt=!!v.specularColorMap,Ht=!!v.specularIntensityMap,O=ee&&!!v.transmissionMap,at=ee&&!!v.thicknessMap,xt=!!v.gradientMap,bt=!!v.alphaMap,Lt=v.alphaTest>0,Nt=!!v.alphaHash,ie=!!v.extensions,vt=yi;v.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(vt=n.toneMapping);let pe=et?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Yt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:G,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:ot,batchingColor:ot&&I._colorsTexture!==null,instancing:it,instancingColor:it&&I.instanceColor!==null,instancingMorph:it&&I.morphTexture!==null,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:rt,matcap:yt,envMap:zt,envMapMode:zt&&L.mapping,envMapPMREM:et,envMapMaxLod:et?pe.length-1:null,envMapSize:et?pe[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Dt,normalMap:St,displacementMap:he,emissiveMap:Kt,normalMapObjectSpace:St&&v.normalMapType===mp,normalMapTangentSpace:St&&v.normalMapType===Oc,packedNormalMap:St&&v.normalMapType===Oc&&py(v.normalMap.format),metalnessMap:ye,roughnessMap:Ee,anisotropy:Ue,anisotropyMap:oe,clearcoat:X,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:gn,diffuseRoughnessMap:gt,dispersion:Me,retroreflection:qe,iridescence:wt,iridescenceMap:ht,iridescenceThicknessMap:Et,sheen:un,sheenColorMap:Rt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Tt,specularIntensityMap:Ht,transmission:ee,transmissionMap:O,thicknessMap:at,gradientMap:xt,opaque:v.transparent===!1&&v.blending===ea&&v.alphaToCoverage===!1,alphaMap:bt,alphaTest:Lt,alphaHash:Nt,combine:v.combine,mapUv:rt&&f(v.map.channel),aoMapUv:pt&&f(v.aoMap.channel),lightMapUv:ut&&f(v.lightMap.channel),bumpMapUv:Dt&&f(v.bumpMap.channel),normalMapUv:St&&f(v.normalMap.channel),displacementMapUv:he&&f(v.displacementMap.channel),emissiveMapUv:Kt&&f(v.emissiveMap.channel),metalnessMapUv:ye&&f(v.metalnessMap.channel),roughnessMapUv:Ee&&f(v.roughnessMap.channel),anisotropyMapUv:oe&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:lt&&f(v.sheenRoughnessMap.channel),specularMapUv:ct&&f(v.specularMap.channel),specularColorMapUv:Tt&&f(v.specularColorMap.channel),specularIntensityMapUv:Ht&&f(v.specularIntensityMap.channel),transmissionMapUv:O&&f(v.transmissionMap.channel),thicknessMapUv:at&&f(v.thicknessMap.channel),alphaMapUv:bt&&f(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(St||Ue),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(rt||bt),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&St===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:H,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:K,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:rt&&v.map.isVideoTexture===!0&&Ae.getTransfer(v.map.colorSpace)===Be,decodeVideoTextureEmissive:Kt&&v.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(v.emissiveMap.colorSpace)===Be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ce,flipSided:v.side===Fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)S.push(A),S.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=c[v.type],A;if(S){let E=Ki[S];A=Lp.clone(E.uniforms)}else A=v.uniforms;return A}function y(v,S){let A=u.get(S);return A!==void 0?++A.usedTimes:(A=new dy(n,S,v,s),h.push(A),u.set(S,A)),A}function M(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:b}}function gy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function xy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function jp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function o(c,f,d,x,m,g){let _=n[t];return _===void 0?(_={id:c.id,object:c,geometry:f,material:d,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:m,group:g},n[t]=_):(_.id=c.id,_.object=c,_.geometry=f,_.material=d,_.materialVariant=a(c),_.groupOrder=x,_.renderOrder=c.renderOrder,_.z=m,_.group=g),t++,_}function l(c,f,d,x,m,g,_){_.reversedDepth===!0&&(m=-m);let y=o(c,f,d,x,m,g);d.transmission>0?i.push(y):d.transparent===!0?s.push(y):e.push(y)}function h(c,f,d,x,m,g){let _=o(c,f,d,x,m,g);d.transmission>0?i.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function u(c,f){e.length>1&&e.sort(c||xy),i.length>1&&i.sort(f||jp),s.length>1&&s.sort(f||jp)}function p(){for(let c=t,f=n.length;c<f;c++){let d=n[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:p,sort:u}}function vy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Qp,n.set(i,[a])):s>=r.length?(a=new Qp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _y(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new kt};break;case"SpotLight":e={position:new D,direction:new D,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function yy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var My=0;function by(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sy(n){let t=new _y,e=yy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new re,a=new re;function o(h){let u=0,p=0,c=0,f=0,d=0,x=0,m=0,g=0,_=0,y=0,M=0,w=0,b=0,v=0,S=0,A=0;h.sort(by);for(let I=0,B=h.length;I<B;I++){let N=h[I],q=N.color,C=N.intensity,U=N.distance,L=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Os?L=N.shadow.map.texture:L=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=q.r*C,p+=q.g*C,c+=q.b*C;else if(N.isSunLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,Z=e.get(N);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[d]=Z,i.sunShadowMap[d]=L;let J=z.getViewportCount();for(let K=0;K<J;K++)i.sunShadowMatrix[x+K]=z.getMatrix(K),i.sunShadowCascade[x+K]=z._cascadeData[K];x+=J,d++}i.sun[f]=V,f++}else if(N.isDirectionalLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,Z=e.get(N);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=L,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=V,m++}else if(N.isSpotLight){let V=t.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(q).multiplyScalar(C),V.distance=U,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,i.spot[_]=V;let z=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,z.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[_]=z.matrix,N.castShadow){let Z=e.get(N);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=L,v++}_++}else if(N.isRectAreaLight){let V=t.get(N);V.color.copy(q).multiplyScalar(C),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=V,y++}else if(N.isPointLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let z=N.shadow,Z=e.get(N);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=N.shadow.matrix,b++}i.point[g]=V,g++}else if(N.isHemisphereLight){let V=t.get(N);V.skyColor.copy(N.color).multiplyScalar(C),V.groundColor.copy(N.groundColor).multiplyScalar(C),i.hemi[M]=V,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=c;let E=i.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==y||E.hemiLength!==M||E.numSunShadows!==d||E.numDirectionalShadows!==w||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=y,i.point.length=g,i.hemi.length=M,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=y,E.hemiLength=M,E.numSunShadows=d,E.numDirectionalShadows=w,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=S,i.version=My++)}function l(h,u){let p=0,c=0,f=0,d=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let M=h[_];if(M.isSunLight){let w=i.sun[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let w=i.directional[c];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),c++}else if(M.isSpotLight){let w=i.spot[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function tm(n){let t=new Sy(n),e=[],i=[],s=[];function r(p){u.camera=p,e.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){i.push(p)}function l(){t.setup(e),s.sort((p,c)=>p.priority-c.priority||p.id-c.id)}function h(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function wy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tm(n),t.set(s,[o])):r>=a.length?(o=new tm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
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
}`,Ay=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Ry=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],em=new re,go=new D,qh=new D;function Cy(n,t,e){let i=new Ps,s=new mt,r=new mt,a=new ze,o=new Ol,l=new Bl,h={},u=e.maxTextureSize,p={[Us]:Fn,[Fn]:Us,[Ce]:Ce},c=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Ey,fragmentShader:Ty}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let d=new ve;d.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(d,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let g=this.type;this.render=function(b,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===$u&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(hr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=g!==this.type;N&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(C=>C.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,C=b.length;q<C;q++){let U=b[q],L=U.shadow;if(L===void 0){se("WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let V=L.getFrameExtents();s.multiply(V),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,L.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=z,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===ta){if(U.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new In(s.x,s.y,{format:Os,type:Wn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),L.map.texture.name=U.name+".shadowMap",L.map.depthTexture=new ps(s.x,s.y,Qn),L.map.depthTexture.name=U.name+".shadowMapDepth",L.map.depthTexture.format=Gi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=fn,L.map.depthTexture.magFilter=fn}else U.isPointLight?(L.map=new mr(s.x),L.map.depthTexture=new Ha(s.x,Li)):(L.map=new In(s.x,s.y),L.map.depthTexture=new ps(s.x,s.y,Li)),L.map.depthTexture.name=U.name+".shadowMap",L.map.depthTexture.format=Gi,this.type===fr?(L.map.depthTexture.compareFunction=z?Rh:Ah,L.map.depthTexture.minFilter=wn,L.map.depthTexture.magFilter=wn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=fn,L.map.depthTexture.magFilter=fn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let Z=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();U.isPointLight!==!0&&L.updateMatrices(U,S);let J=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:S.layers;for(let K=0;K<Z;K++){let nt=L.getCamera(K);if(U.isPointLight){let G=L.camera,$=L.matrix,Y=U.distance||G.far;Y!==G.far&&(G.far=Y,G.updateProjectionMatrix()),go.setFromMatrixPosition(U.matrixWorld),G.position.copy(go),qh.copy(G.position),qh.add(Ay[K]),G.up.copy(Ry[K]),G.lookAt(qh),G.updateMatrixWorld(),$.makeTranslation(-go.x,-go.y,-go.z),em.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L._frustum.setFromProjectionMatrix(em,G.coordinateSystem,G.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,K),n.clear();else{K===0&&(n.setRenderTarget(L.map),n.clear());let G=L.getViewport(K);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),B.viewport(a)}i=L.getFrustum(K),M(v,S,nt,U,J,this.type)}L.isPointLightShadow!==!0&&this.type===ta&&_(L,S),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(A,E,I)};function _(b,v){let S=t.update(x);c.defines.VSM_SAMPLES!==b.blurSamples&&(c.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new In(s.x,s.y,{format:Os,type:Wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),c.uniforms.shadow_pass.value=b.map.depthTexture,c.uniforms.resolution.value.set(b.map.width,b.map.height),c.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,S,c,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,S,f,x,null)}function y(b,v,S,A){let E=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=E.uuid,N=v.uuid,q=h[B];q===void 0&&(q={},h[B]=q);let C=q[N];C===void 0&&(C=E.clone(),q[N]=C,v.addEventListener("dispose",w)),E=C}if(E.visible=v.visible,E.wireframe=v.wireframe,A===ta?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:p[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=n.properties.get(E);B.light=S}return E}function M(b,v,S,A,E,I){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===ta)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let q=t.update(b),C=b.material;if(Array.isArray(C)){let U=q.groups;for(let L=0,V=U.length;L<V;L++){let z=U[L],Z=C[z.materialIndex];if(Z&&Z.visible){let J=y(b,Z,A,I);b.onBeforeShadow(n,b,v,S,q,J,z),n.renderBufferDirect(S,null,q,J,b,z),b.onAfterShadow(n,b,v,S,q,J,z)}}}else if(C.visible){let U=y(b,C,A,I);b.onBeforeShadow(n,b,v,S,q,U,null),n.renderBufferDirect(S,null,q,U,b,null),b.onAfterShadow(n,b,v,S,q,U,null)}}let N=b.children;for(let q=0,C=N.length;q<C;q++)M(N[q],v,S,A,E,I)}function w(b){b.target.removeEventListener("dispose",w);for(let S in h){let A=h[S],E=b.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Py(n,t){function e(){let O=!1,at=new ze,xt=null,bt=new ze(0,0,0,0);return{setMask:function(Lt){xt!==Lt&&!O&&(n.colorMask(Lt,Lt,Lt,Lt),xt=Lt)},setLocked:function(Lt){O=Lt},setClear:function(Lt,Nt,ie,vt,pe){pe===!0&&(Lt*=vt,Nt*=vt,ie*=vt),at.set(Lt,Nt,ie,vt),bt.equals(at)===!1&&(n.clearColor(Lt,Nt,ie,vt),bt.copy(at))},reset:function(){O=!1,xt=null,bt.set(-1,0,0,0)}}}function i(){let O=!1,at=!1,xt=null,bt=null,Lt=null;return{setReversed:function(Nt){if(at!==Nt){let ie=t.get("EXT_clip_control");Nt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),at=Nt;let vt=Lt;Lt=null,this.setClear(vt)}},getReversed:function(){return at},setTest:function(Nt){Nt?H(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(Nt){xt!==Nt&&!O&&(n.depthMask(Nt),xt=Nt)},setFunc:function(Nt){if(at&&(Nt=Tp[Nt]),bt!==Nt){switch(Nt){case gl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case yl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=Nt}},setLocked:function(Nt){O=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,at&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){O=!1,xt=null,bt=null,Lt=null,at=!1}}}function s(){let O=!1,at=null,xt=null,bt=null,Lt=null,Nt=null,ie=null,vt=null,pe=null;return{setTest:function(Yt){O||(Yt?H(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(Yt){at!==Yt&&!O&&(n.stencilMask(Yt),at=Yt)},setFunc:function(Yt,Ut,ge){(xt!==Yt||bt!==Ut||Lt!==ge)&&(n.stencilFunc(Yt,Ut,ge),xt=Yt,bt=Ut,Lt=ge)},setOp:function(Yt,Ut,ge){(Nt!==Yt||ie!==Ut||vt!==ge)&&(n.stencilOp(Yt,Ut,ge),Nt=Yt,ie=Ut,vt=ge)},setLocked:function(Yt){O=Yt},setClear:function(Yt){pe!==Yt&&(n.clearStencil(Yt),pe=Yt)},reset:function(){O=!1,at=null,xt=null,bt=null,Lt=null,Nt=null,ie=null,vt=null,pe=null}}}let r=new e,a=new i,o=new s,l={},h=new WeakMap,u={},p={},c={},f=new WeakMap,d=[],x=null,m=!1,g=null,_=null,y=null,M=null,w=null,b=null,v=null,S=new kt(0,0,0),A=0,E=!1,I=null,B=null,N=null,q=null,C=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,V=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=V>=2);let Z=null,J={},K=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),G=new ze().fromArray(K),$=new ze().fromArray(nt);function Y(O,at,xt,bt){let Lt=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(O,Nt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<xt;ie++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(at+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Nt}let F={};F[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(n.DEPTH_TEST),a.setFunc(Gr),St(!1),he(oh),H(n.CULL_FACE),ut(hr);function H(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function it(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function ot(O,at){return O===n.FRAMEBUFFER?c[n.DRAW_FRAMEBUFFER]===at&&c[n.READ_FRAMEBUFFER]===at?!1:(n.bindFramebuffer(n.FRAMEBUFFER,at),c[n.DRAW_FRAMEBUFFER]=at,c[n.READ_FRAMEBUFFER]=at,!0):c[O]===at?!1:(n.bindFramebuffer(O,at),c[O]=at,!0)}function rt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),c[O]||null}function yt(O,at){let xt=d,bt=!1;if(O){xt=f.get(at),xt===void 0&&(xt=[],f.set(at,xt));let Lt=O.textures;if(xt.length!==Lt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,ie=Lt.length;Nt<ie;Nt++)xt[Nt]=n.COLOR_ATTACHMENT0+Nt;xt.length=Lt.length,bt=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(xt)}function zt(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let et={[dr]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[Ju]:n.FUNC_REVERSE_SUBTRACT};et[Ku]=n.MIN,et[ju]=n.MAX;let pt={[Qu]:n.ZERO,[jl]:n.ONE,[tp]:n.SRC_COLOR,[fh]:n.SRC_ALPHA,[ap]:n.SRC_ALPHA_SATURATE,[sp]:n.DST_COLOR,[np]:n.DST_ALPHA,[ep]:n.ONE_MINUS_SRC_COLOR,[ao]:n.ONE_MINUS_SRC_ALPHA,[rp]:n.ONE_MINUS_DST_COLOR,[ip]:n.ONE_MINUS_DST_ALPHA,[op]:n.CONSTANT_COLOR,[lp]:n.ONE_MINUS_CONSTANT_COLOR,[cp]:n.CONSTANT_ALPHA,[fp]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(O,at,xt,bt,Lt,Nt,ie,vt,pe,Yt){if(O===hr){m===!0&&(it(n.BLEND),m=!1);return}if(m===!1&&(H(n.BLEND),m=!0),O!==Kl){if(O!==g||Yt!==E){if((_!==dr||w!==dr)&&(n.blendEquation(n.FUNC_ADD),_=dr,w=dr),Yt)switch(O){case ea:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yn:n.blendFunc(n.ONE,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",O);break}else switch(O){case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",O);break}y=null,M=null,b=null,v=null,S.set(0,0,0),A=0,g=O,E=Yt}return}Lt=Lt||at,Nt=Nt||xt,ie=ie||bt,(at!==_||Lt!==w)&&(n.blendEquationSeparate(et[at],et[Lt]),_=at,w=Lt),(xt!==y||bt!==M||Nt!==b||ie!==v)&&(n.blendFuncSeparate(pt[xt],pt[bt],pt[Nt],pt[ie]),y=xt,M=bt,b=Nt,v=ie),(vt.equals(S)===!1||pe!==A)&&(n.blendColor(vt.r,vt.g,vt.b,pe),S.copy(vt),A=pe),g=O,E=!1}function Dt(O,at){O.side===Ce?it(n.CULL_FACE):H(n.CULL_FACE);let xt=O.side===Fn;at&&(xt=!xt),St(xt),O.blending===ea&&O.transparent===!1?ut(hr):ut(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let bt=O.stencilWrite;o.setTest(bt),bt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ye(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function he(O){O!==Xu?(H(n.CULL_FACE),O!==B&&(O===oh?n.cullFace(n.BACK):O===Yu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),B=O}function Kt(O){O!==N&&(L&&n.lineWidth(O),N=O)}function ye(O,at,xt){O?(H(n.POLYGON_OFFSET_FILL),(q!==at||C!==xt)&&(q=at,C=xt,a.getReversed()&&(at=-at,xt=-xt),n.polygonOffset(at,xt))):it(n.POLYGON_OFFSET_FILL)}function Ee(O){O?H(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function Ue(O){O===void 0&&(O=n.TEXTURE0+U-1),Z!==O&&(n.activeTexture(O),Z=O)}function X(O,at,xt){xt===void 0&&(Z===null?xt=n.TEXTURE0+U-1:xt=Z);let bt=J[xt];bt===void 0&&(bt={type:void 0,texture:void 0},J[xt]=bt),(bt.type!==O||bt.texture!==at)&&(Z!==xt&&(n.activeTexture(xt),Z=xt),n.bindTexture(O,at||F[O]),bt.type=O,bt.texture=at)}function gn(){let O=J[Z];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Me(){try{n.compressedTexImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function qe(){try{n.compressedTexImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function wt(){try{n.texSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function un(){try{n.texSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function P(){try{n.texStorage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function j(){try{n.texImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function gt(){try{n.texImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function ht(O){return p[O]!==void 0?p[O]:n.getParameter(O)}function Et(O,at){p[O]!==at&&(n.pixelStorei(O,at),p[O]=at)}function Rt(O){G.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),G.copy(O))}function lt(O){$.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function ct(O,at){let xt=h.get(at);xt===void 0&&(xt=new WeakMap,h.set(at,xt));let bt=xt.get(O);bt===void 0&&(bt=n.getUniformBlockIndex(at,O.name),n.uniformBlockBinding(at,bt,bt),xt.set(O,bt))}function Tt(O,at,xt){let Lt=h.get(at).get(O);l[Lt]!==xt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Lt,xt),l[Lt]=xt)}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},Z=null,J={},c={},l={},f=new WeakMap,d=[],x=null,m=!1,g=null,_=null,y=null,M=null,w=null,b=null,v=null,S=new kt(0,0,0),A=0,E=!1,I=null,B=null,N=null,q=null,C=null,G.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:it,bindFramebuffer:ot,getBoundFramebuffer:rt,drawBuffers:yt,useProgram:zt,setBlending:ut,setMaterial:Dt,setFlipSided:St,setCullFace:he,setLineWidth:Kt,setPolygonOffset:ye,setScissorTest:Ee,activeTexture:Ue,bindTexture:X,unbindTexture:gn,compressedTexImage2D:Me,compressedTexImage3D:qe,texImage2D:j,texImage3D:gt,pixelStorei:Et,getParameter:ht,updateUBOMapping:ct,uniformBlockBinding:Tt,texStorage2D:P,texStorage3D:T,texSubImage2D:wt,texSubImage3D:un,compressedTexSubImage2D:ee,compressedTexSubImage3D:oe,scissor:Rt,viewport:lt,reset:Ht}}function Iy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,u=new WeakMap,p=new Set,c,f=new WeakMap,d=new Set,x=new FinalizationRegistry(P=>d.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):La("canvas")}function _(P,T,j){let gt=1,ht=oe(P);if((ht.width>j||ht.height>j)&&(gt=j/Math.max(ht.width,ht.height)),gt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Et=Math.floor(gt*ht.width),Rt=Math.floor(gt*ht.height);c===void 0&&(c=g(Et,Rt));let lt=T?g(Et,Rt):c;return lt.width=Et,lt.height=Rt,lt.getContext("2d").drawImage(P,0,0,Et,Rt),se("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Et+"x"+Rt+")."),lt}else return"data"in P&&se("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function y(P){return P.type===Qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,T,j,gt,ht,Et=!1){if(P!==null){if(n[P]!==void 0)return n[P];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Rt;gt&&(Rt=t.get("EXT_texture_norm16"),Rt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=T;if(T===n.RED&&(j===n.FLOAT&&(lt=n.R32F),j===n.HALF_FLOAT&&(lt=n.R16F),j===n.UNSIGNED_BYTE&&(lt=n.R8),j===n.UNSIGNED_SHORT&&Rt&&(lt=Rt.R16_EXT),j===n.SHORT&&Rt&&(lt=Rt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(lt=n.R8UI),j===n.UNSIGNED_SHORT&&(lt=n.R16UI),j===n.UNSIGNED_INT&&(lt=n.R32UI),j===n.BYTE&&(lt=n.R8I),j===n.SHORT&&(lt=n.R16I),j===n.INT&&(lt=n.R32I)),T===n.RG&&(j===n.FLOAT&&(lt=n.RG32F),j===n.HALF_FLOAT&&(lt=n.RG16F),j===n.UNSIGNED_BYTE&&(lt=n.RG8),j===n.UNSIGNED_SHORT&&Rt&&(lt=Rt.RG16_EXT),j===n.SHORT&&Rt&&(lt=Rt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(lt=n.RG8UI),j===n.UNSIGNED_SHORT&&(lt=n.RG16UI),j===n.UNSIGNED_INT&&(lt=n.RG32UI),j===n.BYTE&&(lt=n.RG8I),j===n.SHORT&&(lt=n.RG16I),j===n.INT&&(lt=n.RG32I)),T===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),j===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),j===n.UNSIGNED_INT&&(lt=n.RGB32UI),j===n.BYTE&&(lt=n.RGB8I),j===n.SHORT&&(lt=n.RGB16I),j===n.INT&&(lt=n.RGB32I)),T===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),j===n.UNSIGNED_INT&&(lt=n.RGBA32UI),j===n.BYTE&&(lt=n.RGBA8I),j===n.SHORT&&(lt=n.RGBA16I),j===n.INT&&(lt=n.RGBA32I)),T===n.RGB&&(j===n.UNSIGNED_SHORT&&Rt&&(lt=Rt.RGB16_EXT),j===n.SHORT&&Rt&&(lt=Rt.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(lt=n.R11F_G11F_B10F)),T===n.RGBA){let ct=Et?Ia:Ae.getTransfer(ht);j===n.FLOAT&&(lt=n.RGBA32F),j===n.HALF_FLOAT&&(lt=n.RGBA16F),j===n.UNSIGNED_BYTE&&(lt=ct===Be?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Rt&&(lt=Rt.RGBA16_EXT),j===n.SHORT&&Rt&&(lt=Rt.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function v(P,T){let j;return P?T===null||T===Li||T===ur?j=n.DEPTH24_STENCIL8:T===Qn?j=n.DEPTH32F_STENCIL8:T===na&&(j=n.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Li||T===ur?j=n.DEPTH_COMPONENT24:T===Qn?j=n.DEPTH_COMPONENT32F:T===na&&(j=n.DEPTH_COMPONENT16),j}function S(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==fn&&P.minFilter!==wn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){let T=new WeakRef(P);i.get(P).__ref=T,d.add(T),x.register(P,T,T)}function E(P){let T=i.get(P).__ref;T!==void 0&&(d.delete(T),x.unregister(T))}function I(P){N(P.target)}function B(P){q(P.target)}function N(P){P.removeEventListener("dispose",I),E(P),U(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&p.delete(P)}function q(P){P.removeEventListener("dispose",B),E(P),V(P)}function C(){for(let P of d){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?q(T):N(T))}d.clear(),p.clear()}function U(P){let T=i.get(P);if(T.__webglInit===void 0)return;let j=P.source,gt=f.get(j);if(gt){let ht=gt[T.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&L(P),Object.keys(gt).length===0&&f.delete(j)}i.remove(P)}function L(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let j=P.source,gt=f.get(j);delete gt[T.__cacheKey],a.memory.textures--}function V(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&N(j),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let Et=0;Et<T.__webglFramebuffer[ht].length;Et++)n.deleteFramebuffer(T.__webglFramebuffer[ht][Et]);else n.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)n.deleteFramebuffer(T.__webglFramebuffer[ht]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let gt=P.textures;for(let ht=0,Et=gt.length;ht<Et;ht++){let Rt=i.get(gt[ht]);Rt.__webglTexture&&(n.deleteTexture(Rt.__webglTexture),a.memory.textures--),i.remove(gt[ht])}i.remove(P)}let z=0;function Z(){z=0}function J(){return z}function K(P){z=P}function nt(){let P=z;return P>=s.maxTextures&&se("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,P}function G(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function $(P,T){let j=i.get(P);if(P.isVideoTexture&&un(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let gt=P.image;if(gt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(j,P,T);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+T)}function Y(P,T){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){ut(j,P,T);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+T)}function F(P,T){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){ut(j,P,T);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+T)}function H(P,T){let j=i.get(P);if(P.version>0&&j.__version!==P.version){Dt(j,P,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+T)}let it={[sr]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},ot={[fn]:n.NEAREST,[Ql]:n.NEAREST_MIPMAP_NEAREST,[yh]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[up]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},rt={[xp]:n.NEVER,[Ch]:n.ALWAYS,[vp]:n.LESS,[Ah]:n.LEQUAL,[_p]:n.EQUAL,[Rh]:n.GEQUAL,[yp]:n.GREATER,[Mp]:n.NOTEQUAL};function yt(P,T){let j=T.magFilter,gt=T.minFilter;if(T.type===Qn&&T.format!==Gi&&T.format!==Zi&&t.has("OES_texture_float_linear")===!1&&((j!==fn||gt!==fn&&gt!==Ql)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=fn,gt=gt!==fn&&gt!==wn&&T.mipmaps.length>0?Ql:fn),n.texParameteri(P,n.TEXTURE_WRAP_S,it[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,it[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,it[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ot[j]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ot[gt]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,rt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===fn||T.minFilter!==yh&&T.minFilter!==Mi||T.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function zt(P,T){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),A(T));let gt=T.source,ht=f.get(gt);ht===void 0&&(ht={},f.set(gt,ht));let Et=G(T);if(Et!==P.__cacheKey){ht[Et]===void 0&&(ht[Et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ht[Et].usedTimes++;let Rt=ht[P.__cacheKey];Rt!==void 0&&(ht[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&L(T)),P.__cacheKey=Et,P.__webglTexture=ht[Et].texture}return j}function et(P,T,j){return Math.floor(Math.floor(P/j)/T)}function pt(P,T,j,gt){let Et=P.updateRanges;if(Et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,j,gt,T.data);else{Et.sort((Ht,O)=>Ht.start-O.start);let Rt=0;for(let Ht=1;Ht<Et.length;Ht++){let O=Et[Rt],at=Et[Ht],xt=O.start+O.count,bt=et(at.start,T.width,4),Lt=et(O.start,T.width,4);at.start<=xt+1&&bt===Lt&&et(at.start+at.count-1,T.width,4)===bt?O.count=Math.max(O.count,at.start+at.count-O.start):(++Rt,Et[Rt]=at)}Et.length=Rt+1;let lt=e.getParameter(n.UNPACK_ROW_LENGTH),ct=e.getParameter(n.UNPACK_SKIP_PIXELS),Tt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ht=0,O=Et.length;Ht<O;Ht++){let at=Et[Ht],xt=Math.floor(at.start/4),bt=Math.ceil(at.count/4),Lt=xt%T.width,Nt=Math.floor(xt/T.width),ie=bt,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,Lt,Nt,ie,vt,j,gt,T.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,lt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function ut(P,T,j){let gt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=n.TEXTURE_3D);let ht=zt(P,T),Et=T.source;e.bindTexture(gt,P.__webglTexture,n.TEXTURE0+j);let Rt=i.get(Et);if(Et.version!==Rt.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let vt=Ae.getPrimaries(Ae.workingColorSpace),pe=T.colorSpace===_s?null:Ae.getPrimaries(T.colorSpace),Yt=T.colorSpace===_s||vt===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=_(T.image,!1,s.maxTextureSize);ct=ee(T,ct);let Tt=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type),O=b(T.internalFormat,Tt,Ht,T.normalized,T.colorSpace,T.isVideoTexture);yt(gt,T);let at,xt=T.mipmaps,bt=T.isVideoTexture!==!0,Lt=Rt.__version===void 0||ht===!0,Nt=Et.dataReady,ie=S(T,ct);if(T.isDepthTexture)O=v(T.format===Zi,T.type),Lt&&(bt?e.texStorage2D(n.TEXTURE_2D,1,O,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,O,ct.width,ct.height,0,Tt,Ht,null));else if(T.isDataTexture)if(xt.length>0){bt&&Lt&&e.texStorage2D(n.TEXTURE_2D,ie,O,xt[0].width,xt[0].height);for(let vt=0,pe=xt.length;vt<pe;vt++)at=xt[vt],bt?Nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,at.width,at.height,Tt,Ht,at.data):e.texImage2D(n.TEXTURE_2D,vt,O,at.width,at.height,0,Tt,Ht,at.data);T.generateMipmaps=!1}else bt?(Lt&&e.texStorage2D(n.TEXTURE_2D,ie,O,ct.width,ct.height),Nt&&pt(T,ct,Tt,Ht)):e.texImage2D(n.TEXTURE_2D,0,O,ct.width,ct.height,0,Tt,Ht,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){bt&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,O,xt[0].width,xt[0].height,ct.depth);for(let vt=0,pe=xt.length;vt<pe;vt++)if(at=xt[vt],T.format!==Di)if(Tt!==null)if(bt){if(Nt)if(T.layerUpdates.size>0){let Yt=Bh(at.width,at.height,T.format,T.type);for(let Ut of T.layerUpdates){let ge=at.data.subarray(Ut*Yt/at.data.BYTES_PER_ELEMENT,(Ut+1)*Yt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Ut,at.width,at.height,1,Tt,ge)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,at.width,at.height,ct.depth,Tt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,O,at.width,at.height,ct.depth,0,at.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,at.width,at.height,ct.depth,Tt,Ht,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,O,at.width,at.height,ct.depth,0,Tt,Ht,at.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{bt&&Lt&&e.texStorage2D(n.TEXTURE_2D,ie,O,xt[0].width,xt[0].height);for(let vt=0,pe=xt.length;vt<pe;vt++)at=xt[vt],T.format!==Di?Tt!==null?bt?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,at.width,at.height,Tt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,O,at.width,at.height,0,at.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,at.width,at.height,Tt,Ht,at.data):e.texImage2D(n.TEXTURE_2D,vt,O,at.width,at.height,0,Tt,Ht,at.data)}else if(T.isDataArrayTexture)if(bt){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,O,ct.width,ct.height,ct.depth),Nt)if(T.layerUpdates.size>0){let vt=Bh(ct.width,ct.height,T.format,T.type);for(let pe of T.layerUpdates){let Yt=ct.data.subarray(pe*vt/ct.data.BYTES_PER_ELEMENT,(pe+1)*vt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,ct.width,ct.height,1,Tt,Ht,Yt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Ht,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,ct.width,ct.height,ct.depth,0,Tt,Ht,ct.data);else if(T.isData3DTexture)bt?(Lt&&e.texStorage3D(n.TEXTURE_3D,ie,O,ct.width,ct.height,ct.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Ht,ct.data)):e.texImage3D(n.TEXTURE_3D,0,O,ct.width,ct.height,ct.depth,0,Tt,Ht,ct.data);else if(T.isFramebufferTexture){if(Lt)if(bt)e.texStorage2D(n.TEXTURE_2D,ie,O,ct.width,ct.height);else{let vt=ct.width,pe=ct.height;for(let Yt=0;Yt<ie;Yt++)e.texImage2D(n.TEXTURE_2D,Yt,O,vt,pe,0,Tt,Ht,null),vt>>=1,pe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let vt=n.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==vt){vt.appendChild(ct),p.add(T),vt.onpaint=ge=>{let xn=ge.changedElements;for(let Ei of p)xn.includes(Ei.image)&&(Ei.needsUpdate=!0)},vt.requestPaint();return}let pe;try{pe=vt.getElementImageDefaultSize(ct)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;vt.requestPaint();return}let Yt=Math.ceil(pe.width),Ut=Math.ceil(pe.height);if(Yt===0||Ut===0)return;(Lt||P.__width!==Yt||P.__height!==Ut)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Yt,Ut,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Yt,P.__height=Ut),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ct,{width:Yt,height:Ut}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(bt&&Lt){let vt=oe(xt[0]);e.texStorage2D(n.TEXTURE_2D,ie,O,vt.width,vt.height)}for(let vt=0,pe=xt.length;vt<pe;vt++)at=xt[vt],bt?Nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Tt,Ht,at):e.texImage2D(n.TEXTURE_2D,vt,O,Tt,Ht,at);T.generateMipmaps=!1}else if(bt){if(Lt){let vt=oe(ct);e.texStorage2D(n.TEXTURE_2D,ie,O,vt.width,vt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Ht,ct)}else e.texImage2D(n.TEXTURE_2D,0,O,Tt,Ht,ct);y(T)&&T.mipmapsAutoUpdate===!0&&M(gt),Rt.__version=Et.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Dt(P,T,j){if(T.image.length!==6)return;let gt=zt(P,T),ht=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+j);let Et=i.get(ht);if(ht.version!==Et.__version||gt===!0){e.activeTexture(n.TEXTURE0+j);let Rt=Ae.getPrimaries(Ae.workingColorSpace),lt=T.colorSpace===_s?null:Ae.getPrimaries(T.colorSpace),ct=T.colorSpace===_s||Rt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ht=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Ut=0;Ut<6;Ut++)!Tt&&!Ht?O[Ut]=_(T.image[Ut],!0,s.maxCubemapSize):O[Ut]=Ht?T.image[Ut].image:T.image[Ut],O[Ut]=ee(T,O[Ut]);let at=O[0],xt=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),Lt=b(T.internalFormat,xt,bt,T.normalized,T.colorSpace),Nt=T.isVideoTexture!==!0,ie=Et.__version===void 0||gt===!0,vt=ht.dataReady,pe=S(T,at);yt(n.TEXTURE_CUBE_MAP,T);let Yt;if(T.isDepthTexture){if(Lt=v(T.format===Zi,T.type),ie)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Lt,at.width,at.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,at.width,at.height,0,xt,bt,null)}else if(Tt){Nt&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Lt,at.width,at.height);for(let Ut=0;Ut<6;Ut++){Yt=O[Ut].mipmaps;for(let ge=0;ge<Yt.length;ge++){let xn=Yt[ge];T.format!==Di?xt!==null?Nt?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ge,0,0,xn.width,xn.height,xt,xn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ge,Lt,xn.width,xn.height,0,xn.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ge,0,0,xn.width,xn.height,xt,bt,xn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ge,Lt,xn.width,xn.height,0,xt,bt,xn.data)}}}else{if(Yt=T.mipmaps,Nt&&ie){Yt.length>0&&pe++;let Ut=oe(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Lt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Ht){Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,O[Ut].width,O[Ut].height,xt,bt,O[Ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,O[Ut].width,O[Ut].height,0,xt,bt,O[Ut].data);for(let ge=0;ge<Yt.length;ge++){let Ei=Yt[ge].image[Ut].image;Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ge+1,0,0,Ei.width,Ei.height,xt,bt,Ei.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ge+1,Lt,Ei.width,Ei.height,0,xt,bt,Ei.data)}}else{Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,xt,bt,O[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,xt,bt,O[Ut]);for(let ge=0;ge<Yt.length;ge++){let xn=Yt[ge];Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ge+1,0,0,xt,bt,xn.image[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ge+1,Lt,xt,bt,xn.image[Ut])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Et.__version=ht.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function St(P,T,j,gt,ht,Et){let Rt=r.convert(j.format,j.colorSpace),lt=r.convert(j.type),ct=b(j.internalFormat,Rt,lt,j.normalized,j.colorSpace),Tt=i.get(T),Ht=i.get(j);if(Ht.__renderTarget=T,!Tt.__hasExternalTextures){let O=Math.max(1,T.width>>Et),at=Math.max(1,T.height>>Et);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,Et,ct,O,at,T.depth,0,Rt,lt,null):e.texImage2D(ht,Et,ct,O,at,0,Rt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),wt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,ht,Ht.__webglTexture,0,qe(T)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,ht,Ht.__webglTexture,Et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(P,T,j){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let gt=T.depthTexture,ht=gt&&gt.isDepthTexture?gt.type:null,Et=v(T.stencilBuffer,ht),Rt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(T),Et,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(T),Et,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Et,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,P)}else{let gt=T.textures;for(let ht=0;ht<gt.length;ht++){let Et=gt[ht],Rt=r.convert(Et.format,Et.colorSpace),lt=r.convert(Et.type),ct=b(Et.internalFormat,Rt,lt,Et.normalized,Et.colorSpace);wt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(T),ct,T.width,T.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(T),ct,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ct,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(P,T,j){let gt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(T.depthTexture);ht.__renderTarget=T;let Et=gt?T.depthTexture.image[0]:T.depthTexture.image;(!ht.__webglTexture||Et.width!==T.width||Et.height!==T.height)&&(Et.width=T.width,Et.height=T.height,T.depthTexture.needsUpdate=!0),gt?H(T.depthTexture,0):$(T.depthTexture,0);let Rt=ht.__webglTexture,lt=qe(T),ct=gt?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Tt=T.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Gi)wt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,ct,Rt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,Tt,ct,Rt,0);else if(T.depthTexture.format===Zi)wt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,ct,Rt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,Tt,ct,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(P){let T=i.get(P),j=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let gt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){let ht=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",ht)};gt.addEventListener("dispose",ht),T.__depthDisposeCallback=ht}T.__boundDepthTexture=gt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let gt=0;gt<6;gt++)Kt(T.__webglFramebuffer[gt],P,gt);else P.texture.mipmaps.length>0?Kt(T.__webglFramebuffer[0],P,0):Kt(T.__webglFramebuffer,P,0);else if(j){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=n.createRenderbuffer(),he(T.__webglDepthbuffer[gt],P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer[gt];n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Et)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),he(T.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(P,T,j){let gt=i.get(P);T!==void 0&&St(gt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ye(P)}function Ue(P){let T=P.texture,j=i.get(P),gt=i.get(T);P.addEventListener("dispose",B),A(P);let ht=P.textures,Et=P.isWebGLCubeRenderTarget===!0,Rt=ht.length>1;if(Rt||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=T.version,a.memory.textures++),Et){j.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0){j.__webglFramebuffer[lt]=[];for(let ct=0;ct<T.mipmaps.length;ct++)j.__webglFramebuffer[lt][ct]=n.createFramebuffer()}else j.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)j.__webglFramebuffer[lt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let lt=0,ct=ht.length;lt<ct;lt++){let Tt=i.get(ht[lt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&wt(P)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let lt=0;lt<ht.length;lt++){let ct=ht[lt];j.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[lt]);let Tt=r.convert(ct.format,ct.colorSpace),Ht=r.convert(ct.type),O=b(ct.internalFormat,Tt,Ht,ct.normalized,ct.colorSpace,P.isXRRenderTarget===!0),at=qe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,O,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,j.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),he(j.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Et){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),yt(n.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)St(j.__webglFramebuffer[lt][ct],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else St(j.__webglFramebuffer[lt],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);y(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let lt=0,ct=ht.length;lt<ct;lt++){let Tt=ht[lt],Ht=i.get(Tt),O=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Ht.__webglTexture),yt(O,Tt),St(j.__webglFramebuffer,P,Tt,n.COLOR_ATTACHMENT0+lt,O,0),y(Tt)&&M(O)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,gt.__webglTexture),yt(lt,T),T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)St(j.__webglFramebuffer[ct],P,T,n.COLOR_ATTACHMENT0,lt,ct);else St(j.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,lt,0);y(T)?M(lt):T.mipmaps.length>0&&n.texParameteri(lt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ye(P)}function X(P){let T=P.textures;for(let j=0,gt=T.length;j<gt;j++){let ht=T[j];if(y(ht)&&ht.mipmapsAutoUpdate===!0){let Et=w(P),Rt=i.get(ht).__webglTexture;e.bindTexture(Et,Rt),M(Et),e.unbindTexture()}}}let gn=[];function Me(P){if(P.samples>0){if(wt(P)===!1){let T=P.textures,j=P.width,gt=P.height,ht=n.COLOR_BUFFER_BIT,Et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(P),lt=T.length>1;if(lt)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Ht=i.get(T[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ht,0)}n.blitFramebuffer(0,0,j,gt,0,0,j,gt,ht,n.NEAREST),l===!0&&(gn.length=0,gn.push(n.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&gn.push(Et),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Ht=i.get(T[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,Ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function qe(P){return Math.min(s.maxSamples,P.samples)}function wt(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function un(P){let T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ee(P,T){let j=P.colorSpace,gt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Pa&&j!==_s&&(Ae.getTransfer(j)===Be?(gt!==Di||ht!==ri)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",j)),T}function oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=nt,this.resetTextureUnits=Z,this.getTextureUnits=J,this.setTextureUnits=K,this.setTexture2D=$,this.setTexture2DArray=Y,this.setTexture3D=F,this.setTextureCube=H,this.rebindTextures=Ee,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=St,this.useMultisampledRTT=wt,this.dispose=C}function Ly(n,t){function e(i,s=_s){let r,a=Ae.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mh)return n.BYTE;if(i===bh)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===tc)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===Eh)return n.ALPHA;if(i===Th)return n.RGB;if(i===Di)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===ic)return n.RED;if(i===sc)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===rc)return n.RG_INTEGER;if(i===ac)return n.RGBA_INTEGER;if(i===co||i===fo||i===ho||i===uo)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oc||i===lc||i===cc||i===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hc||i===dc||i===uc||i===pc||i===mc||i===po||i===gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hc||i===dc)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pc)return r.COMPRESSED_R11_EAC;if(i===mc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===po)return r.COMPRESSED_RG11_EAC;if(i===gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xc||i===vc||i===_c||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ec)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ac)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Lc||i===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ic)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Uc||i===mo||i===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Oe({vertexShader:Dy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},td=class extends Vi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,p=null,c=null,f=null,d=null,x=typeof XRWebGLBinding<"u",m=new Qh,g={},_=e.getContextAttributes(),y=null,M=null,w=[],b=[],v=new mt,S=null,A=null,E=new Dn;E.viewport=new ze;let I=new Dn;I.viewport=new ze;let B=[E,I],N=new Zl,q=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=w[G];return $===void 0&&($=new Xr,w[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=w[G];return $===void 0&&($=new Xr,w[G]=$),$.getGripSpace()},this.getHand=function(G){let $=w[G];return $===void 0&&($=new Xr,w[G]=$),$.getHandSpace()};function U(G){let $=b.indexOf(G.inputSource);if($===-1)return;let Y=w[$];Y!==void 0&&(Y.update(G.inputSource,G.frame,h||a),Y.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let G=0;G<w.length;G++){let $=b[G];$!==null&&(b[G]=null,w[G].disconnect($))}q=null,C=null,m.reset();for(let G in g)delete g[G];if(t.setRenderTarget(y),f=null,c=null,p=null,s=null,M=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,F=null,H=null;_.depth&&(H=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=_.stencil?Zi:Gi,F=_.stencil?ur:Li);let it={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};p=this.getBinding(),c=p.createProjectionLayer(it),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),M=new In(c.textureWidth,c.textureHeight,{format:Di,type:ri,depthTexture:new ps(c.textureWidth,c.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new In(f.framebufferWidth,f.framebufferHeight,{format:Di,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(G){for(let $=0;$<G.removed.length;$++){let Y=G.removed[$],F=b.indexOf(Y);F>=0&&(b[F]=null,w[F].disconnect(Y))}for(let $=0;$<G.added.length;$++){let Y=G.added[$],F=b.indexOf(Y);if(F===-1){for(let it=0;it<w.length;it++)if(it>=b.length){b.push(Y),F=it;break}else if(b[it]===null){b[it]=Y,F=it;break}if(F===-1)break}let H=w[F];H&&H.connect(Y)}}function z(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let $=G.near,Y=G.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),N.near=I.near=E.near=$,N.far=I.far=E.far=Y,(q!==N.near||C!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),q=N.near,C=N.far),N.layers.mask=G.layers.mask|6,E.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let F=G.parent,H=N.cameras;z(N,F);for(let it=0;it<H.length;it++)z(H[it],F);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,N,F)};function Z(G,$,Y){Y===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(Y.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Da*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(G){l=G,c!==null&&(c.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(G){return g[G]};let J=null;function K(G,$){if(u=$.getViewerPose(h||a),d=$,u!==null){let Y=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let F=!1;Y.length!==N.cameras.length&&(N.cameras.length=0,F=!0);for(let rt=0;rt<Y.length;rt++){let yt=Y[rt],zt=null;if(f!==null)zt=f.getViewport(yt);else{let pt=p.getViewSubImage(c,yt);zt=pt.viewport,rt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let et=B[rt];et===void 0&&(et=new Dn,et.layers.enable(rt),et.viewport=new ze,B[rt]=et),et.matrix.fromArray(yt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(yt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(zt.x,zt.y,zt.width,zt.height),rt===0&&(N.matrix.copy(et.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),F===!0&&N.cameras.push(et)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let rt=p.getDepthInformation(Y[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,s.renderState)}if(H&&H.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let rt=0;rt<Y.length;rt++){let yt=Y[rt].camera;if(yt){let zt=g[yt];zt||(zt=new Ga,g[yt]=zt);let et=p.getCameraImage(yt);zt.sourceTexture=et}}}}for(let Y=0;Y<w.length;Y++){let F=b[Y],H=w[Y];F!==null&&H!==void 0&&H.update(F,$,h||a)}J&&J(G,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),d=null}let nt=new nm;nt.setAnimationLoop(K),this.setAnimationLoop=function(G){J=G},this.dispose=function(){}}},Uy=new re,dm=new le;dm.set(-1,0,0,0,1,0,0,0,1);function Fy(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Uh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),c(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(dm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function c(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Oy(n,t,e,i){let s={},r={};function a(_,y){let M=y.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(d(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let w=y.program;i.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(h(_),r[_.id]=b)}function l(_){let y=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function h(_){let y=s[_.id],M=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let S=M[b];if(Array.isArray(S))for(let A=0,E=S.length;A<E;A++)u(S[A],b,A,w);else u(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,y,M,w){if(c(_,y,M,w)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let A=0;A<v.length;A++){let E=v[A],I=x(E,!0);p(E,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function p(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function c(_,y,M,w){let b=_.value,v=y+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let S=w[v],A=!1;for(let E=0;E<b.length;E++)f(b[E],S,E)===!0&&(A=!0);return A}return f(b,w,v)}function f(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function d(_){let y=_.uniforms,M=0,w=16;for(let v=0,S=y.length;v<S;v++){let A=Array.isArray(y[v])?y[v]:[y[v]];for(let E=0,I=A.length;E<I;E++){let B=A[E],N=Array.isArray(B.value)?B.value:[B.value],q=Array.isArray(y[v])||Array.isArray(B.value),C=M;for(let L=0,V=N.length;L<V;L++){let z=N[L],Z=x(z,q),J=M%w,K=J%Z.boundary,nt=J+K;M+=K,nt!==0&&w-nt<Z.storage&&(M+=w-nt),L===0&&(C=M),M+=Z.storage}let U=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new U((M-C)/Float32Array.BYTES_PER_ELEMENT),B.__offset=C}}let b=M%w;return b>0&&(M+=w-b),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let y=_.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var By=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function zy(){return Ji===null&&(Ji=new ds(By,16,16,Os,Wn),Ji.name="DFG_LUT",Ji.minFilter=wn,Ji.magFilter=wn,Ji.wrapS=Kn,Ji.wrapT=Kn,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Vc=class{constructor(t={}){let{canvas:e=Sp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:c=!1,outputBufferType:f=ri}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=f,m=new Set([ac,rc,sc]),g=new Set([ri,Li,na,ur,ec,nc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,B=null,N=null,q=null,C=null;this._outputColorSpace=Ln;let U=0,L=0,V=null,z=-1,Z=null,J=new ze,K=new ze,nt=null,G=new kt(0),$=0,Y=e.width,F=e.height,H=1,it=null,ot=null,rt=new ze(0,0,Y,F),yt=new ze(0,0,Y,F),zt=!1,et=new Ps,pt=new Rl,ut=!1,Dt=!1,St=new re,he=new D,Kt=new ze,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ue(){return V===null?H:1}let X=i;function gn(R,W){return e.getContext(R,W)}let Me,qe,wt,un,ee,oe,P,T,j,gt,ht,Et,Rt,lt,ct,Tt,Ht,O,at,xt,bt,Lt,Nt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),X===null){let W="webgl2";if(X=gn(W,R),X===null)throw gn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(R){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ne("WebGLRenderer: "+R.message),R}function ie(){Me=new Jv(X),Me.init(),bt=new Ly(X,Me),qe=new zv(X,Me,t,bt),wt=new Py(X,Me),qe.reversedDepthBuffer&&c&&wt.buffers.depth.setReversed(!0),N=X.createFramebuffer(),q=X.createFramebuffer(),C=X.createFramebuffer(),un=new Qv(X),ee=new gy,oe=new Iy(X,Me,wt,ee,qe,bt,un),P=new Zv(E),T=new jg(X),Lt=new Ov(X,T),j=new Kv(X,T,un,Lt),gt=new e_(X,j,T,Lt,un),O=new t_(X,qe,oe),ct=new kv(ee),ht=new my(E,P,Me,qe,Lt,ct),Et=new Fy(E,ee),Rt=new vy,lt=new wy(Me),Ht=new Fv(E,P,wt,gt,d,l),Tt=new Cy(E,gt,qe),Nt=new Oy(X,un,qe,wt),at=new Bv(X,Me,un),xt=new jv(X,Me,un),un.programs=ht.programs,E.capabilities=qe,E.extensions=Me,E.properties=ee,E.renderLists=Rt,E.shadowMap=Tt,E.state=wt,E.info=un}x!==ri&&(A=new i_(x,e.width,e.height,o,s,r));let vt=new td(E,X);this.xr=vt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=Me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R===void 0||R===H||(H=R,this.setSize(Y,F,!1))},this.getSize=function(R){return R.set(Y,F)},this.setSize=function(R,W,st=!0){if(vt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,F=W,e.width=Math.floor(R*H),e.height=Math.floor(W*H),st===!0&&(e.style.width=R+"px",e.style.height=W+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Y*H,F*H).floor()},this.setDrawingBufferSize=function(R,W,st){Y=R,F=W,H=st,e.width=Math.floor(R*st),e.height=Math.floor(W*st),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(x===ri){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(rt)},this.setViewport=function(R,W,st,Q){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,W,st,Q),wt.viewport(J.copy(rt).multiplyScalar(Ue()).round())},this.getScissor=function(R){return R.copy(yt)},this.setScissor=function(R,W,st,Q){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,W,st,Q),wt.scissor(K.copy(yt).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(R){wt.setScissorTest(zt=R)},this.setOpaqueSort=function(R){it=R},this.setTransparentSort=function(R){ot=R},this.getClearColor=function(R){return R.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,st=!0){let Q=0;if(R){let tt=!1;if(V!==null){let Ct=V.texture.format;tt=m.has(Ct)}if(tt){let Ct=V.texture.type,Gt=g.has(Ct),Pt=Ht.getClearColor(),Ot=Ht.getClearAlpha(),Qt=Pt.r,ae=Pt.g,Te=Pt.b;Gt?(_[0]=Qt,_[1]=ae,_[2]=Te,_[3]=Ot,X.clearBufferuiv(X.COLOR,0,_)):(y[0]=Qt,y[1]=ae,y[2]=Te,y[3]=Ot,X.clearBufferiv(X.COLOR,0,y))}else Q|=X.COLOR_BUFFER_BIT}W&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),A!==null&&A.dispose(),Ht.dispose(),Rt.dispose(),lt.dispose(),oe.dispose(),ee.dispose(),P.dispose(),gt.dispose(),j.dispose(),Lt.dispose(),Nt.dispose(),ht.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",tu),vt.removeEventListener("sessionend",eu),Zs.stop()};function pe(R){R.preventDefault(),Lh("WebGLRenderer: Context Lost."),I=!0}function Yt(){Lh("WebGLRenderer: Context Restored."),I=!1;let R=un.autoReset,W=Tt.enabled,st=Tt.autoUpdate,Q=Tt.needsUpdate,tt=Tt.type;ie(),un.autoReset=R,Tt.enabled=W,Tt.autoUpdate=st,Tt.needsUpdate=Q,Tt.type=tt}function Ut(R){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ge(R){let W=R.target;W.removeEventListener("dispose",ge),xn(W)}function xn(R){Ei(R),ee.remove(R)}function Ei(R){let W=ee.get(R).programs;W!==void 0&&(W.forEach(function(st){ht.releaseProgram(st)}),(R.isShaderMaterial||R.isNodeMaterial)&&ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,st,Q,tt,Ct){W===null&&(W=ye);let Gt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Pt=P0(R,W,st,Q,tt);wt.setMaterial(Q,Gt);let Ot=st.index,Qt=1;if(Q.wireframe===!0){if(Ot=j.getWireframeAttribute(st),Ot===void 0)return;Qt=2}let ae=st.drawRange,Te=st.attributes.position,Xt=ae.start*Qt,be=(ae.start+ae.count)*Qt;Ct!==null&&(Xt=Math.max(Xt,Ct.start*Qt),be=Math.min(be,(Ct.start+Ct.count)*Qt)),Ot!==null?(Xt=Math.max(Xt,0),be=Math.min(be,Ot.count)):Te!=null&&(Xt=Math.max(Xt,0),be=Math.min(be,Te.count));let pn=be-Xt;if(pn<0||pn===1/0)return;Lt.setup(tt,Q,Pt,st,Ot);let Ke,Xe=at;if(Ot!==null&&(Ke=T.get(Ot),Xe=xt,Xe.setIndex(Ke)),tt.isMesh)Q.wireframe===!0?(wt.setLineWidth(Q.wireframeLinewidth*Ue()),Xe.setMode(X.LINES)):Xe.setMode(X.TRIANGLES);else if(tt.isLine){let kn=Q.linewidth;kn===void 0&&(kn=1),wt.setLineWidth(kn*Ue()),tt.isLineSegments?Xe.setMode(X.LINES):tt.isLineLoop?Xe.setMode(X.LINE_LOOP):Xe.setMode(X.LINE_STRIP)}else tt.isPoints?Xe.setMode(X.POINTS):tt.isSprite&&Xe.setMode(X.TRIANGLES);if(tt.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Xe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let kn=tt._multiDrawStarts,Vt=tt._multiDrawCounts,Jn=tt._multiDrawCount,Fe=Ot?T.get(Ot).bytesPerElement:1,Js=ee.get(Q).currentProgram.getUniforms();for(let Hn=0;Hn<Jn;Hn++)Js.setValue(X,"_gl_DrawID",Hn),Xe.render(kn[Hn]/Fe,Vt[Hn])}else if(tt.isInstancedMesh)Xe.renderInstances(Xt,pn,tt.count);else if(st.isInstancedBufferGeometry){let kn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Vt=Math.min(st.instanceCount,kn);Xe.renderInstances(Xt,pn,Vt)}else Xe.render(Xt,pn)};function Qd(R,W,st,Q){B!==null&&R.isNodeMaterial&&B.setObject(Q,R),ut===!0&&ct.setState(R,st,!1),R.transparent===!0&&R.side===Ce&&R.forceSinglePass===!1?(R.side=Fn,R.needsUpdate=!0,_a(R,W,Q),R.side=Us,R.needsUpdate=!0,_a(R,W,Q),R.side=Ce):_a(R,W,Q)}this.compile=function(R,W,st=null){st===null&&(st=R),B!==null&&B.renderStart(R,W,st),b=lt.get(st),b.init(W),S.push(b),st.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),R!==st&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Dt=this.localClippingEnabled,ut=ct.init(this.clippingPlanes,Dt),ut===!0&&ct.setGlobalState(this.clippingPlanes,W),B!==null&&Tt.render(b.state.shadowsArray,st,W);let Q=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Ct=tt.material;if(Ct)if(Array.isArray(Ct))for(let Gt=0;Gt<Ct.length;Gt++){let Pt=Ct[Gt];Qd(Pt,st,W,tt),Q.add(Pt)}else Qd(Ct,st,W,tt),Q.add(Ct)}),b=S.pop(),B!==null&&B.renderEnd(),Q},this.compileAsync=function(R,W,st=null){let Q=this.compile(R,W,st);return new Promise(tt=>{function Ct(){if(Q.forEach(function(Gt){let Ot=ee.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&Q.delete(Gt)}),Q.size===0){tt(R);return}setTimeout(Ct,10)}Me.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let yf=null;function R0(R){yf&&yf(R)}function tu(){Zs.stop()}function eu(){Zs.start()}let Zs=new nm;Zs.setAnimationLoop(R0),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(R){yf=R,vt.setAnimationLoop(R),R===null?Zs.stop():Zs.start()},vt.addEventListener("sessionstart",tu),vt.addEventListener("sessionend",eu),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(R,W);let st=vt.enabled===!0&&vt.isPresenting===!0,Q=A!==null&&(V===null||st)&&A.begin(E,V);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(W),W=vt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,W,V),b=lt.get(R,S.length),b.init(W),b.state.textureUnits=oe.getTextureUnits(),S.push(b),St.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?pt.setFromArrayCamera(W):et.setFromProjectionMatrix(St,vi,W.reversedDepth),Dt=this.localClippingEnabled,ut=ct.init(this.clippingPlanes,Dt),w=Rt.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Gt=E.xr.getDepthSensingMesh();Gt!==null&&Mf(Gt,W,-1/0,E.sortObjects)}Mf(R,W,0,E.sortObjects),w.finish(),B!==null&&B.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(it,ot),Ee=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ee&&Ht.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),ut===!0&&ct.beginShadows();let tt=b.state.shadowsArray;if(Tt.render(tt,R,W),ut===!0&&ct.endShadows(),(Q&&A.hasRenderPass())===!1){let Gt=w.opaque,Pt=w.transmissive;if(b.setupLights(),W.isArrayCamera){let Ot=W.cameras;if(Pt.length>0)for(let Qt=0,ae=Ot.length;Qt<ae;Qt++){let Te=Ot[Qt];iu(Gt,Pt,R,Te)}Ee&&Ht.render(R);for(let Qt=0,ae=Ot.length;Qt<ae;Qt++){let Te=Ot[Qt];nu(w,R,Te,Te.viewport)}}else Pt.length>0&&iu(Gt,Pt,R,W),Ee&&Ht.render(R),nu(w,R,W)}V!==null&&L===0&&(oe.updateMultisampleRenderTarget(V),oe.updateRenderTargetMipmap(V)),Q&&A.end(E),R.isScene===!0&&R.onAfterRender(E,R,W),Lt.resetDefaultState(),z=-1,Z=null,S.pop(),S.length>0?(b=S[S.length-1],oe.setTextureUnits(b.state.textureUnits),ut===!0&&ct.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,B!==null&&B.renderEnd()};function Mf(R,W,st,Q){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Gt=W.isArrayCamera?pt:et;if(!R.frustumCulled||R.intersectsFrustum(Gt)){Q&&Kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);let Pt=gt.update(R),Ot=R.material;Ot.visible&&w.push(R,Pt,Ot,st,Kt.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Gt=W.isArrayCamera?pt:et;if(!R.frustumCulled||R.intersectsFrustum(Gt)){let Pt=gt.update(R),Ot=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Kt.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Kt.copy(Pt.boundingSphere.center)),Kt.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(Ot)){let Qt=Pt.groups;for(let ae=0,Te=Qt.length;ae<Te;ae++){let Xt=Qt[ae],be=Ot[Xt.materialIndex];be&&be.visible&&w.push(R,Pt,be,st,Kt.z,Xt,W)}}else Ot.visible&&w.push(R,Pt,Ot,st,Kt.z,null,W)}}}let Ct=R.children;for(let Gt=0,Pt=Ct.length;Gt<Pt;Gt++)Mf(Ct[Gt],W,st,Q)}function nu(R,W,st,Q){let{opaque:tt,transmissive:Ct,transparent:Gt}=R;b.setupLightsView(st),ut===!0&&ct.setGlobalState(E.clippingPlanes,st),Q&&wt.viewport(J.copy(Q)),tt.length>0&&Fo(tt,W,st),Ct.length>0&&Fo(Ct,W,st),Gt.length>0&&Fo(Gt,W,st),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function iu(R,W,st,Q){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Xt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new In(1,1,{generateMipmaps:!0,type:Xt?Wn:ri,minFilter:Mi,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Ct=b.state.transmissionRenderTarget[Q.id],Gt=Q.viewport||J;Ct.setSize(Gt.z*E.transmissionResolutionScale,Gt.w*E.transmissionResolutionScale);let Pt=E.getRenderTarget(),Ot=E.getActiveCubeFace(),Qt=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(G),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear(),Ee&&Ht.render(st);let ae=E.toneMapping;E.toneMapping=yi;let Te=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),ut===!0&&ct.setGlobalState(E.clippingPlanes,Q),Fo(R,st,Q),oe.updateMultisampleRenderTarget(Ct),oe.updateRenderTargetMipmap(Ct),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let be=0,pn=W.length;be<pn;be++){let Ke=W[be],{object:Xe,geometry:kn,material:Vt,group:Jn}=Ke;if(Vt.side===Ce&&Xe.layers.test(Q.layers)){let Fe=Vt.side;Vt.side=Fn,Vt.needsUpdate=!0,su(Xe,st,Q,kn,Vt,Jn),Vt.side=Fe,Vt.needsUpdate=!0,Xt=!0}}Xt===!0&&(oe.updateMultisampleRenderTarget(Ct),oe.updateRenderTargetMipmap(Ct))}E.setRenderTarget(Pt,Ot,Qt),E.setClearColor(G,$),Te!==void 0&&(Q.viewport=Te),E.toneMapping=ae}function Fo(R,W,st){let Q=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,Ct=R.length;tt<Ct;tt++){let Gt=R[tt],{object:Pt,geometry:Ot,group:Qt}=Gt,ae=Gt.material;ae.allowOverride===!0&&Q!==null&&(ae=Q),Pt.layers.test(st.layers)&&su(Pt,W,st,Ot,ae,Qt)}}function su(R,W,st,Q,tt,Ct){B!==null&&tt.isNodeMaterial&&B.setObject(R,tt),R.onBeforeRender(E,W,st,Q,tt,Ct),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(E,W,st,Q,R,Ct),tt.transparent===!0&&tt.side===Ce&&tt.forceSinglePass===!1?(tt.side=Fn,tt.needsUpdate=!0,E.renderBufferDirect(st,W,Q,tt,R,Ct),tt.side=Us,tt.needsUpdate=!0,E.renderBufferDirect(st,W,Q,tt,R,Ct),tt.side=Ce):E.renderBufferDirect(st,W,Q,tt,R,Ct),R.onAfterRender(E,W,st,Q,tt,Ct)}function ru(R){let W=0;for(let st of R)st.texture!==null&&W++;return W}function _a(R,W,st){W.isScene!==!0&&(W=ye);let Q=ee.get(R),tt=b.state.lights,Ct=b.state.shadowsArray,Gt=tt.state.version,Pt=ht.getParameters(R,tt.state,Ct,W,st,b.state.lightProbeGridArray),Ot=ht.getProgramCacheKey(Pt),Qt=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=P.get(R.envMap||Q.environment,ae),Q.envMapRotation=Q.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",ge),Qt=new Map,Q.programs=Qt,Q.programVariants=new Map);let Te=Qt.get(Ot);if(Te!==void 0){if(Q.currentProgram===Te&&Q.lightsStateVersion===Gt)return ou(R,Pt),Te}else Pt.uniforms=ht.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,st,Pt),R.onBeforeCompile(Pt,E),Te=ht.acquireProgram(Pt,Ot),Qt.set(Ot,Te),Q.uniforms=Pt.uniforms;let Xt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=ct.uniform),ou(R,Pt),Q.needsLights=L0(R),Q.lightsStateVersion=Gt,Q.needsLights&&(Xt.ambientLightColor.value=tt.state.ambient,Xt.sunLights.value=tt.state.sun,Xt.sunLightShadows.value=tt.state.sunShadow,Xt.directionalLights.value=tt.state.directional,Xt.directionalLightShadows.value=tt.state.directionalShadow,Xt.spotLights.value=tt.state.spot,Xt.spotLightShadows.value=tt.state.spotShadow,Xt.rectAreaLights.value=tt.state.rectArea,Xt.ltc_1.value=tt.state.rectAreaLTC1,Xt.ltc_2.value=tt.state.rectAreaLTC2,Xt.pointLights.value=tt.state.point,Xt.pointLightShadows.value=tt.state.pointShadow,Xt.hemisphereLights.value=tt.state.hemi,Xt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Xt.sunShadowCascade.value=tt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=tt.state.spotLightMatrix,Xt.spotLightMap.value=tt.state.spotLightMap,Xt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=ru(b.state.lightProbeGridArray),Q.currentProgram=Te,Q.uniformsList=null,Te}function C0(R,W,st,Q,tt){let Ct=ee.get(R),Gt=Ct.currentProgram.id+","+Q+","+tt,Pt=Ct.programVariants.get(Gt);return Pt===void 0?(Pt=_a(R,W,st),Ct.programVariants.set(Gt,Pt)):(Ct.currentProgram=Pt,Ct.uniformsList=null,Ct.outputColorSpace=Q,Ct.toneMapping=tt),Pt}function au(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=sa.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function ou(R,W){let st=ee.get(R);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function P0(R,W,st,Q,tt){W.isScene!==!0&&(W=ye),oe.resetTextureUnits();let Ct=W.fog,Gt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Pt=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ae.workingColorSpace,Ot=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Qt=P.get(Q.envMap||Gt,Ot),ae=Q.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Te=!!st.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xt=!!st.morphAttributes.position,be=!!st.morphAttributes.normal,pn=!!st.morphAttributes.color,Ke=yi;Q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ke=E.toneMapping);let Xe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,kn=Xe!==void 0?Xe.length:0,Vt=ee.get(Q),Jn=b.state.lights;if(ut===!0&&(Dt===!0||R!==Z)){let Qe=R===Z&&Q.id===z;ct.setState(Q,R,Qe)}let Fe=!1,Js=!1;Q.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Jn.state.version||tt.isBatchedMesh&&Vt.batching===!1||!tt.isBatchedMesh&&Vt.batching===!0||tt.isBatchedMesh&&Vt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Vt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Vt.instancing===!1||!tt.isInstancedMesh&&Vt.instancing===!0||tt.isSkinnedMesh&&Vt.skinning===!1||!tt.isSkinnedMesh&&Vt.skinning===!0||tt.isInstancedMesh&&Vt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Vt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Vt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Vt.instancingMorph===!1&&tt.morphTexture!==null||Vt.envMap!==Qt||Q.fog===!0&&Vt.fog!==Ct||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ct.numPlanes||Vt.numIntersection!==ct.numIntersection)||Vt.vertexAlphas!==ae||Vt.vertexTangents!==Te||Vt.morphTargets!==Xt||Vt.morphNormals!==be||Vt.morphColors!==pn||Vt.morphTargetsCount!==kn||Vt.numLightProbeGrids!==ru(b.state.lightProbeGridArray)?Fe=!0:(Vt.outputColorSpace!==Pt||Vt.toneMapping!==Ke)&&(Js=!0):(Fe=!0,Vt.__version=Q.version);let Hn=Vt.currentProgram;(Fe===!0||Js===!0)&&(Hn=Js===!0?C0(Q,W,tt,Pt,Ke):_a(Q,W,tt),B&&Q.isNodeMaterial&&B.onUpdateProgram(Q,Hn,Vt));let Oo=!1,Es=!1,Ks=!1,De=Hn.getUniforms(),Pn=Vt.uniforms;if(wt.useProgram(Hn.program)&&(Oo=!0,Es=!0,Ks=!0),Q.id!==z&&(z=Q.id,Es=!0),Oo||Z!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),De.setValue(X,"projectionMatrix",R.projectionMatrix),De.setValue(X,"viewMatrix",R.matrixWorldInverse);let Sn=De.map.cameraPosition;Sn!==void 0&&Sn.setValue(X,he.setFromMatrixPosition(R.matrixWorld)),qe.logarithmicDepthBuffer&&De.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&De.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,Es=!0,Ks=!0)}if(Vt.needsLights&&(Jn.state.sunShadowMap.length>0&&De.setValue(X,"sunShadowMap",Jn.state.sunShadowMap,oe),Jn.state.directionalShadowMap.length>0&&De.setValue(X,"directionalShadowMap",Jn.state.directionalShadowMap,oe),Jn.state.spotShadowMap.length>0&&De.setValue(X,"spotShadowMap",Jn.state.spotShadowMap,oe),Jn.state.pointShadowMap.length>0&&De.setValue(X,"pointShadowMap",Jn.state.pointShadowMap,oe)),tt.isSkinnedMesh){De.setOptional(X,tt,"bindMatrix"),De.setOptional(X,tt,"bindMatrixInverse");let Qe=tt.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),De.setValue(X,"boneTexture",Qe.boneTexture,oe))}tt.isBatchedMesh&&(De.setOptional(X,tt,"batchingTexture"),De.setValue(X,"batchingTexture",tt._matricesTexture,oe),De.setOptional(X,tt,"batchingIdTexture"),De.setValue(X,"batchingIdTexture",tt._indirectTexture,oe),De.setOptional(X,tt,"batchingColorTexture"),tt._colorsTexture!==null&&De.setValue(X,"batchingColorTexture",tt._colorsTexture,oe));let Ti=st.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&O.update(tt,st,Hn),(Es||Vt.receiveShadow!==tt.receiveShadow)&&(Vt.receiveShadow=tt.receiveShadow,De.setValue(X,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(Pn.envMapIntensity.value=W.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=zy()),Es){if(De.setValue(X,"toneMappingExposure",E.toneMappingExposure),Vt.needsLights&&I0(Pn,Ks),Ct&&Q.fog===!0&&Et.refreshFogUniforms(Pn,Ct),Et.refreshMaterialUniforms(Pn,Q,H,F,b.state.transmissionRenderTarget[R.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Qe=M,Sn=0;for(let zi of b.state.lightProbeGridArray)zi.texture!==null&&(Qe.textures[Sn]=zi.texture,Qe.min[Sn]=zi.boundingBox.min,Qe.max[Sn]=zi.boundingBox.max,Qe.resolution[Sn]=zi.resolution,Qe.intensity[Sn]=zi.intensity,Sn++);for(let zi in Qe)Qe[zi].length=Sn;Pn.probesSH.value=Qe.textures,Pn.probesMin.value=Qe.min,Pn.probesMax.value=Qe.max,Pn.probesResolution.value=Qe.resolution,Pn.probesIntensity.value=Qe.intensity}sa.upload(X,au(Vt),Pn,oe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(sa.upload(X,au(Vt),Pn,oe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&De.setValue(X,"center",tt.center),De.setValue(X,"modelViewMatrix",tt.modelViewMatrix),De.setValue(X,"normalMatrix",tt.normalMatrix),De.setValue(X,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Qe=Q.uniformsGroups;for(let Sn=0,zi=Qe.length;Sn<zi;Sn++){let cu=Qe[Sn];Nt.update(cu,Hn),Nt.bind(cu,Hn)}}return Hn}function I0(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function L0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,W,st){let Q=ee.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ee.get(R.texture).__webglTexture=W,ee.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:st,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let st=ee.get(R);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,st=0){V=R,U=W,L=st;let Q=null,tt=!1,Ct=!1;if(R){let Pt=ee.get(R);if(Pt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(X.FRAMEBUFFER,Pt.__webglFramebuffer),J.copy(R.viewport),K.copy(R.scissor),nt=R.scissorTest,wt.viewport(J),wt.scissor(K),wt.setScissorTest(nt),z=-1;return}else if(Pt.__webglFramebuffer===void 0)oe.setupRenderTarget(R);else if(Pt.__hasExternalTextures)oe.rebindTextures(R,ee.get(R.texture).__webglTexture,ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(Pt.__boundDepthTexture!==ae){if(ae!==null&&ee.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Ct=!0);let Qt=ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[W])?Q=Qt[W][st]:Q=Qt[W],tt=!0):R.samples>0&&oe.useMultisampledRTT(R)===!1?Q=ee.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?Q=Qt[st]:Q=Qt,J.copy(R.viewport),K.copy(R.scissor),nt=R.scissorTest}else J.copy(rt).multiplyScalar(H).round(),K.copy(yt).multiplyScalar(H).round(),nt=zt;if(st!==0&&(Q=N),wt.bindFramebuffer(X.FRAMEBUFFER,Q)&&wt.drawBuffers(R,Q),wt.viewport(J),wt.scissor(K),wt.setScissorTest(nt),tt){let Pt=ee.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pt.__webglTexture,st)}else if(Ct){let Pt=W;for(let Ot=0;Ot<R.textures.length;Ot++){let Qt=ee.get(R.textures[Ot]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ot,Qt.__webglTexture,st,Pt)}}else if(R!==null&&st!==0){let Pt=ee.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pt.__webglTexture,st)}z=-1};function lu(R){let W=ee.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=qe.textureFormatReadable(R.format),W.__typeReadable=qe.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,st,Q,tt,Ct,Gt,Pt=0){if(!(R&&R.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let Qt=wt.getBoundFramebuffer(X.READ_FRAMEBUFFER);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Ot);try{let ae=R.textures[Pt],Te=ae.format,Xt=ae.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let be=lu(ae);if(be.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-Q&&st>=0&&st<=R.height-tt&&X.readPixels(W,st,Q,tt,bt.convert(Te),bt.convert(Xt),Ct)}finally{wt.bindFramebuffer(X.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(R,W,st,Q,tt,Ct,Gt,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(W>=0&&W<=R.width-Q&&st>=0&&st<=R.height-tt){let Qt=wt.getBoundFramebuffer(X.READ_FRAMEBUFFER);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Ot);let ae=R.textures[Pt],Te=ae.format,Xt=ae.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let be=lu(ae);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,pn),X.bufferData(X.PIXEL_PACK_BUFFER,Ct.byteLength,X.STREAM_READ),X.readPixels(W,st,Q,tt,bt.convert(Te),bt.convert(Xt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(X.READ_FRAMEBUFFER,Qt);let Ke=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Ep(X,Ke,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,pn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ct),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(pn),X.deleteSync(Ke),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,st=0){let Q=Math.pow(2,-st),tt=Math.floor(R.image.width*Q),Ct=Math.floor(R.image.height*Q),Gt=W!==null?W.x:0,Pt=W!==null?W.y:0;oe.setTexture2D(R,0),wt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,st,0,0,Gt,Pt,tt,Ct),wt.unbindTexture()},this.copyTextureToTexture=function(R,W,st=null,Q=null,tt=0,Ct=0){let Gt,Pt,Ot,Qt,ae,Te,Xt,be,pn,Ke=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(st!==null)Gt=st.max.x-st.min.x,Pt=st.max.y-st.min.y,Ot=st.isBox3?st.max.z-st.min.z:1,Qt=st.min.x,ae=st.min.y,Te=st.isBox3?st.min.z:0;else{let De=Math.pow(2,-tt);Gt=Math.floor(R.width*De),Pt=Math.floor(R.height*De),R.isDataArrayTexture?Ot=Ke.depth:R.isData3DTexture?Ot=Math.floor(Ke.depth*De):Ot=1,Qt=0,ae=0,Te=0}Q!==null?(Xt=Q.x,be=Q.y,pn=Q.z):(Xt=0,be=0,pn=0);let Xe=bt.convert(W.format),kn=bt.convert(W.type),Vt;W.isData3DTexture?(oe.setTexture3D(W,0),Vt=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(oe.setTexture2DArray(W,0),Vt=X.TEXTURE_2D_ARRAY):(oe.setTexture2D(W,0),Vt=X.TEXTURE_2D),wt.activeTexture(X.TEXTURE0),wt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),wt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),wt.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Jn=wt.getParameter(X.UNPACK_ROW_LENGTH),Fe=wt.getParameter(X.UNPACK_IMAGE_HEIGHT),Js=wt.getParameter(X.UNPACK_SKIP_PIXELS),Hn=wt.getParameter(X.UNPACK_SKIP_ROWS),Oo=wt.getParameter(X.UNPACK_SKIP_IMAGES);wt.pixelStorei(X.UNPACK_ROW_LENGTH,Ke.width),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ke.height),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,Qt),wt.pixelStorei(X.UNPACK_SKIP_ROWS,ae),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,Te);let Es=R.isDataArrayTexture||R.isData3DTexture,Ks=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let De=ee.get(R),Pn=ee.get(W),Ti=ee.get(De.__renderTarget),Qe=ee.get(Pn.__renderTarget);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Ti.__webglFramebuffer),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let Sn=0;Sn<Ot;Sn++)Es&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ee.get(R).__webglTexture,tt,Te+Sn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ee.get(W).__webglTexture,Ct,pn+Sn)),X.blitFramebuffer(Qt,ae,Qt+Gt,ae+Pt,Xt,be,Xt+Gt,be+Pt,X.DEPTH_BUFFER_BIT,X.NEAREST);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||ee.has(R)){let De=ee.get(R),Pn=ee.get(W);wt.bindFramebuffer(X.READ_FRAMEBUFFER,q),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,C);for(let Ti=0;Ti<Ot;Ti++)Es?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,De.__webglTexture,tt,Te+Ti):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,De.__webglTexture,tt),Ks?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pn.__webglTexture,Ct,pn+Ti):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pn.__webglTexture,Ct),tt!==0?X.blitFramebuffer(Qt,ae,Qt+Gt,ae+Pt,Xt,be,Xt+Gt,be+Pt,X.COLOR_BUFFER_BIT,X.NEAREST):Ks?X.copyTexSubImage3D(Vt,Ct,Xt,be,pn+Ti,Qt,ae,Gt,Pt):X.copyTexSubImage2D(Vt,Ct,Xt,be,Qt,ae,Gt,Pt);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ks?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Vt,Ct,Xt,be,pn,Gt,Pt,Ot,Xe,kn,Ke.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Vt,Ct,Xt,be,pn,Ke.width,Ke.height,Ot,Xe,Ke.data):X.texSubImage3D(Vt,Ct,Xt,be,pn,Gt,Pt,Ot,Xe,kn,Ke):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ct,Xt,be,Gt,Pt,Xe,kn,Ke.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ct,Xt,be,Ke.width,Ke.height,Xe,Ke.data):X.texSubImage2D(X.TEXTURE_2D,Ct,Xt,be,Gt,Pt,Xe,kn,Ke);wt.pixelStorei(X.UNPACK_ROW_LENGTH,Jn),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Fe),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,Js),wt.pixelStorei(X.UNPACK_SKIP_ROWS,Hn),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,Oo),Ct===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Vt),wt.unbindTexture()},this.initRenderTarget=function(R){ee.get(R).__webglFramebuffer===void 0&&oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?oe.setTextureCube(R,0):R.isData3DTexture?oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?oe.setTexture2DArray(R,0):oe.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){U=0,L=0,V=null,wt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};function pm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let h=0;for(let u=0;u<n.length;++u){let p=n[u],c=0,f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(p.attributes[d]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(p.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,u),h+=d}}if(e){let u=0,p=[];for(let c=0;c<n.length;++c){let f=n[c].index;for(let d=0;d<f.count;++d)p.push(f.getX(d)+u);u+=n[c].attributes.position.count}l.setIndex(p)}for(let u in r){let p=um(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(let u in a){let p=a[u][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let c=0;c<p;++c){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][c]);let d=um(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function um(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=u.isInterleavedBufferAttribute?Qn:u.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new en(a,e,i),l=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let p=l/e;for(let c=0,f=u.count;c<f;c++)for(let d=0;d<e;d++){let x=u.getComponent(c,d);o.setComponent(c+p,d,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var ky=new Float64Array(1),e3=new Int32Array(ky.buffer);var vo=new D;function bi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vo.copy(t),vo[i]=0,vo.normalize();let h=.5*a/(a+o),u=1-vo.angleTo(n)/l;return Math.sign(vo[e])===1?u*h:o/(a+o)+h+h*(1-u)}var Xc=class n extends ii{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,h=new D,u=new D(t,e,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,c=this.attributes.normal.array,f=this.attributes.uv.array,d=p.length/6,x=new D,m=.5/a;for(let g=0,_=0;g<p.length;g+=3,_+=2)switch(l.fromArray(p,g),h.copy(l),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),p[g+0]=u.x*Math.sign(l.x)+h.x*r,p[g+1]=u.y*Math.sign(l.y)+h.y*r,p[g+2]=u.z*Math.sign(l.z)+h.z*r,c[g+0]=h.x,c[g+1]=h.y,c[g+2]=h.z,Math.floor(g/d)){case 0:x.set(1,0,0),f[_+0]=bi(x,h,"z","y",r,i),f[_+1]=1-bi(x,h,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-bi(x,h,"z","y",r,i),f[_+1]=1-bi(x,h,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-bi(x,h,"x","z",r,t),f[_+1]=bi(x,h,"z","x",r,i);break;case 3:x.set(0,-1,0),f[_+0]=1-bi(x,h,"x","z",r,t),f[_+1]=1-bi(x,h,"z","x",r,i);break;case 4:x.set(0,0,1),f[_+0]=1-bi(x,h,"x","y",r,t),f[_+1]=1-bi(x,h,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=bi(x,h,"x","y",r,t),f[_+1]=1-bi(x,h,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var we=(n,t,e)=>n<t?t:n>e?e:n,jt=(n,t,e)=>n+(t-n)*e,_e=(n,t,e)=>{let i=we((e-n)/(t-n),0,1);return i*i*(3-2*i)},Rn=(n,t,e,i)=>jt(n,t,1-Math.exp(-e*i)),Mt=Math.PI*2;function Ye(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var yo=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Bs(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return jt(jt(yo(e,i),yo(e+1,i),a),jt(yo(e,i+1),yo(e+1,i+1),a),o)}var nn=(n,t,e=4)=>{let i=.5,s=0;for(let r=0;r<e;r++)s+=i*Bs(n,t),n=n*2.03+17,t=t*2.03+9,i*=.5;return s},Ne={value:0};function $c(n,t=.12,e=!1){return n.onBeforeCompile=i=>{i.uniforms.uT=Ne,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float ph=ip.x*.13+ip.z*.17;
#else
 float ph=0.;
#endif
 float sw=${e?"smoothstep(1.,7.,position.y)":"position.y"};
 transformed.x+=sw*${t.toFixed(3)}*(sin(uT*1.7+ph+position.y*.3)+.4*sin(uT*4.1+ph*3.+position.x*2.));
 transformed.z+=sw*${(t*.7).toFixed(3)}*cos(uT*1.3+ph*1.4+position.x);`)},n.customProgramCacheKey=()=>"sway"+t+e,n}var mn={paint:new si({vertexColors:!0,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),matte:new Se({vertexColors:!0,roughness:.78}),flat:new Se({vertexColors:!0,roughness:.85,flatShading:!0}),metal:new Se({vertexColors:!0,roughness:.2,metalness:1}),glow:new Xi({vertexColors:!0}),two:new Se({vertexColors:!0,roughness:.7,side:Ce})},_o=new kt,At=class{constructor(){this.b={}}add(t,e,i="paint",s=[0,0,0],r=[0,0,0],a=[1,1,1],o=null){t.index?t=t.toNonIndexed():t=t.clone(),typeof a=="number"&&(a=[a,a,a]),this.skin&&this.skin[e]&&(e=this.skin[e],i="skin");let l=this.sub&&this.sub[e],h=new re().compose(new D(...s),r.isQuaternion?r:new Ie().setFromEuler(new _n(...r)),new D(...a));this.xf&&h.premultiply(this.xf),t.applyMatrix4(h);let u=t.attributes.position.count,p=new Float32Array(u*3);_o.set(e);let c=i==="glow"?2.2:1;for(let f=0;f<u;f++){let d=c;o&&(d*=o(t.attributes.position.getX(f),t.attributes.position.getY(f),t.attributes.position.getZ(f),t.attributes.normal.getY(f))),l&&l(t.attributes.position.getX(f),t.attributes.position.getY(f),t.attributes.position.getZ(f),_o),p[f*3]=_o.r*d,p[f*3+1]=_o.g*d,p[f*3+2]=_o.b*d}t.setAttribute("color",new en(p,3));for(let f of Object.keys(t.attributes))["position","normal","color"].includes(f)||t.deleteAttribute(f);return(this.b[i]=this.b[i]||[]).push(t),this}geos(){let t={};for(let e in this.b)t[e]=pm(this.b[e]);return t}mesh(t=!0){let e=new je,i=this.geos();for(let s in i){let r=new te(i[s],mn[s]||this.sm);r.castShadow=t&&s!=="glow",r.receiveShadow=s!=="glow",e.add(r)}return e}},mm={},k=(n=18)=>mm[n]||(mm[n]=new Un(1,n,Math.round(n*.7))),$t=(n,t,e,i=.08,s=3)=>new Xc(n,t,e,s,Math.min(i,n/2.01,t/2.01,e/2.01)),dt=(n,t,e,i=18,s=!1)=>new Jr(n,t,e,i,1,s),Le=(n,t,e=16)=>new ms(n,t,e),qt=(n,t,e=20,i=Mt)=>new or(n,t,10,e,i),On=(n,t,e=12)=>new ci(n,t,5,e),Xn=(n,t=24)=>new Qa(n.map(e=>new mt(e[0],e[1])),t),Zt=(n,t,e=14,i=8)=>new eo(new Yi(n.map(s=>new D(...s))),e,t,i);function ys(n,t=2){let e=new ja(1,t),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=.72+.55*nn(r*1.3+n*7+5,o*1.3+a*1.7+n*3+5,3);i.setXYZ(s,r*l,a*l*.8,o*l)}return e.computeVertexNormals(),e}function Bn(n,t,e,i={}){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new ka(s);return r.wrapS=r.wrapT=sr,r.anisotropy=8,i.data||(r.colorSpace=Ln),r}function Hy(n=256,t=8,e=5){let i=new Uint8Array(n*n*4),s=(r,a,o)=>{let l=Math.floor(r),h=Math.floor(a),u=r-l,p=a-h,c=u*u*(3-2*u),f=p*p*(3-2*p),d=(x,m)=>yo((x%o+o)%o,(m%o+o)%o+o*3);return jt(jt(d(l,h),d(l+1,h),c),jt(d(l,h+1),d(l+1,h+1),c),f)};for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=.5,l=0,h=t;for(let c=0;c<e;c++)l+=o*s(a/n*h,r/n*h,h),h*=2,o*=.55;let u=we(l/1.05*255,0,255),p=(r*n+a)*4;i[p]=i[p+1]=i[p+2]=u,i[p+3]=255}return i}function Yc(n,t){let e=new ds(n,t,t);return e.wrapS=e.wrapT=sr,e.magFilter=wn,e.minFilter=Mi,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function Gy(n,t,e){let i=new Uint8Array(t*t*4),s=(r,a)=>n[((a+t)%t*t+(r+t)%t)*4]/255;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=(s(a-1,r)-s(a+1,r))*e,l=(s(a,r-1)-s(a,r+1))*e,h=Math.hypot(o,l,1),u=(r*t+a)*4;i[u]=(o/h*.5+.5)*255,i[u+1]=(l/h*.5+.5)*255,i[u+2]=(1/h*.5+.5)*255,i[u+3]=255}return i}var ed,Mo=()=>{if(!ed){let n=Hy(256,8,5);ed={noise:Yc(n,256),normal:Yc(Gy(n,256,5),256)}}return ed},Ms=(n,t,e)=>new Ie().setFromUnitVectors(new D(0,1,0),new D(n,t,e).normalize());var Zc=class{constructor(t){this.def=t,this.hw=t.hw;let e=new Yi(t.pts.map(u=>new D(u[0],u[2],u[1])),!0,"centripetal"),i=6e3,s=[];for(let u=0;u<=i;u++)s.push(e.getPoint(u/i));let r=[0];for(let u=1;u<=i;u++)r.push(r[u-1]+Math.hypot(s[u].x-s[u-1].x,s[u].z-s[u-1].z));this.L=r[i];let a=this.n=Math.round(this.L/2);this.ds=this.L/a;let o=()=>new Float32Array(a);Object.assign(this,{px:o(),py:o(),pz:o(),tx:o(),tz:o(),k:o(),ks:o(),bridge:new Uint8Array(a)});let l=0;for(let u=0;u<a;u++){let p=u*this.ds;for(;r[l+1]<p;)l++;let c=(p-r[l])/(r[l+1]-r[l]);this.px[u]=jt(s[l].x,s[l+1].x,c),this.py[u]=jt(s[l].y,s[l+1].y,c),this.pz[u]=jt(s[l].z,s[l+1].z,c)}let h=(u,p)=>{let c=u.slice();for(let f=0;f<a;f++){let d=0;for(let x=-p;x<=p;x++)d+=c[(f+x+a)%a];u[f]=d/(2*p+1)}};h(this.px,3),h(this.pz,3),h(this.py,5);for(let u=0;u<a;u++){let p=(u+1)%a,c=(u-1+a)%a,f=this.px[p]-this.px[c],d=this.pz[p]-this.pz[c],x=Math.hypot(f,d);this.tx[u]=f/x,this.tz[u]=d/x}for(let u=0;u<a;u++){let p=(u+1)%a,c=(u-1+a)%a;this.k[u]=((this.tx[p]-this.tx[c])*-this.tz[u]+(this.tz[p]-this.tz[c])*this.tx[u])/(2*this.ds)}h(this.k,3),this.ks.set(this.k),h(this.ks,8);for(let u=0;u<a;u++)this.bridge[u]=t.water&&t.water(this.px[u],this.pz[u])>.25?1:0;this.ramps=t.ramps.map(([u,p])=>({s:u*this.L,d:p,w:3.4,len:9,h:1.7})),this.terrain()}wrap(t){return(t%this.L+this.L)%this.L}at(t,e){let i=this.wrap(e)/this.ds,s=Math.floor(i)%this.n,r=i-Math.floor(i);return jt(t[s],t[(s+1)%this.n],r)}pos(t,e,i={}){let s=this.at(this.tx,t),r=this.at(this.tz,t);return i.x=this.at(this.px,t)-r*e,i.z=this.at(this.pz,t)+s*e,i.tx=s,i.tz=r,i}lim(t){let e=this.wrap(t)/this.L;return this.def.narrow&&e>this.def.log[0]&&e<this.def.log[1]?this.hw+1.8:this.bridge[Math.floor(this.wrap(t)/this.ds)%this.n]?this.hw-.4:this.hw+5.5}ramp(t,e){for(let i of this.ramps){let s=this.wrap(t-i.s);if(s<i.len&&Math.abs(e-i.d)<i.w)return Math.pow(s/i.len,1.35)*i.h}return 0}ground(t,e){let i=this.at(this.py,t),s=Math.abs(e)-this.hw;if(s<.9)return i+(s>0?.08:0)+this.ramp(t,e);let r=this.pos(t,e);return Math.min(i+.05,jt(i,this.height(r.x,r.z),we((s-.9)/.8,0,1)))}near(t,e){let i=1e9,s=0;for(let r=0;r<this.n;r+=3){let a=(this.px[r]-t)**2+(this.pz[r]-e)**2;a<i&&(i=a,s=r)}return[Math.sqrt(i),s]}inside(t,e){let i=!1;for(let s=0,r=this.n-4;s<this.n;r=s,s+=4){let a=this.pz[s],o=this.pz[r];a>e!=o>e&&t<(this.px[r]-this.px[s])*(e-a)/(o-a)+this.px[s]&&(i=!i)}return i}terrain(){let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let f=0;f<this.n;f++)t=Math.min(t,this.px[f]),e=Math.max(e,this.px[f]),i=Math.min(i,this.pz[f]),s=Math.max(s,this.pz[f]);this.cx=(t+e)/2,this.cz=(i+s)/2;let r=this.size=Math.max(e-t,s-i)+320,a=this.G=Math.round(r/3.1);this.cell=r/a,this.ox=this.cx-r/2,this.oz=this.cz-r/2;let o=a+1;this.h=new Float32Array(o*o),this.dist=new Float32Array(o*o);let l=this.hw,h=this.n,{px:u,py:p,pz:c}=this;for(let f=0;f<o;f++)for(let d=0;d<o;d++){let x=this.ox+d*this.cell,m=this.oz+f*this.cell,g=1e9,_=0,y=0;for(let S=0;S<h;S+=3){let A=(u[S]-x)**2+(c[S]-m)**2;A<g&&(g=A);let E=1/((A+4)*(A+4)*(A+4));_+=E,y+=E*p[S]}let M=Math.sqrt(g),w=M<170&&this.inside(x,m),b=this.def.base(x,m,M,w),v=jt(y/_-.42,b,_e(l+7,l+34,M));if(this.def.water){let S=this.def.water(x,m);S>0&&(v=jt(v,Math.min(v,this.def.deep??-3.2),_e(0,1,S)))}this.h[f*o+d]=v,this.dist[f*o+d]=w?-M:M}}height(t,e){let i=we((t-this.ox)/this.cell,0,this.G-.001),s=we((e-this.oz)/this.cell,0,this.G-.001),r=i|0,a=s|0,o=i-r,l=s-a,h=this.G+1,u=this.h[a*h+r],p=this.h[a*h+r+1],c=this.h[a*h+h+r],f=this.h[a*h+h+r+1];return o+l<1?u+(p-u)*o+(c-u)*l:f+(c-f)*(1-o)+(p-f)*(1-l)}dst(t,e){let i=we(Math.round((t-this.ox)/this.cell),0,this.G),s=we(Math.round((e-this.oz)/this.cell),0,this.G);return this.dist[s*(this.G+1)+i]}check(){let t=1e9,e=1e9;for(let i=0;i<this.n;i++){t=Math.min(t,1/Math.abs(this.k[i]));for(let s=i+40;s<this.n;s+=2)this.n-(s-i)>40&&(e=Math.min(e,Math.hypot(this.px[i]-this.px[s],this.pz[i]-this.pz[s])))}return{L:this.L|0,minR:t|0,near:e|0,bridge:this.bridge.reduce((i,s)=>i+s,0)*this.ds|0}}},la=(n,t,e,i,s,r,a=.35)=>{let o=Math.hypot((n-e)/s,(t-i)/r);return we((1-o)/a,0,1)},nd=[48,64],id={id:"jungle",name:"Junglebaan",hw:6.8,temple:nd,fall:[142,239,13,35],pts:[[0,70,5],[0,-10,5],[12,-90,7],[60,-138,12],[128,-134,18],[168,-84,20],[142,-28,14],[98,8,10],[114,62,7],[176,84,5.4],[198,142,4],[148,184,3.6],[76,172,4],[22,142,5]],base:(n,t,e,i)=>{let s=i?4.5+nn(n*.02+3,t*.02+8)*7:5+nn(n*.016+13,t*.016+2)*12+_e(46,150,e)*(10+nn(n*.02+5,t*.02)*44),r=Math.hypot(n-nd[0],t-nd[1]);s=jt(5.5,s,_e(26,38,r));let a=_e(0,1,we((n-58)/26,0,1))*_e(0,1,we((262-n)/40,0,1));return jt(s,35+nn(n*.05,t*.05)*7,_e(233,243,t+nn(n*.07,3)*9-4)*a)},water:(n,t)=>Math.max(la(n,t,132,208,76,48)*(t<241?1:0),la(n,t,44,9,23,17)),ramps:[[.262,0],[.415,1.5]],pads:[[.055,-2.2],[.345,2.5],[.6,0],[.905,2]],boxes:[.15,.385,.64,.93],log:[.105,.14],arches:[.215,.235,.452,.472]},Vy=[[46,20,20],[-62,-62,24],[-112,62,17],[62,110,26],[-40,112,18],[-215,-120,24],[-100,-205,26],[95,-60,30],[-230,70,28],[-120,148,15],[-20,-190,22],[-235,230,26],[40,215,30],[-112,2,9]],Wy=(n,t)=>{let e=0;for(let[i,s,r]of Vy){let a=Math.hypot(n-i,t-s)/r;a<1.7&&(e+=a<1?(a*a-1)*r*.24+r*.085:r*.085*Math.pow(1-(a-1)/.7,2))}return e},gm={id:"ruimte",hw:7,grav:13.5,deep:-30,narrow:!0,pts:[[0,70,9],[0,-20,9],[-14,-95,11],[-64,-148,16],[-138,-146,23],[-176,-88,22],[-150,-28,15],[-84,8,10],[-76,62,8],[-128,98,11],[-190,122,16],[-206,178,18],[-152,226,16],[-76,216,12],[-16,164,9]],base:(n,t,e)=>6+nn(n*.018+4,t*.018+9)*7+Wy(n,t)+_e(40,90,e)*nn(n*.03,t*.03+3)*18-_e(95,165,e)*70,water:(n,t)=>la(n,t,-112,224,46,46,.28),ramps:[[.085,0],[.455,-1.5],[.9,0]],pads:[[.14,2.2],[.4,-2],[.66,0],[.965,-2]],boxes:[.115,.345,.6,.86],log:[.225,.295]},xm={id:"snoep",hw:6.8,narrow:!0,pts:[[0,60,5],[0,-25,5],[24,-92,9],[84,-122,16],[142,-92,20],[138,-34,15],[104,14,9],[138,58,7],[204,62,6],[250,104,5],[236,162,4.6],[170,190,4.6],[112,172,6],[80,134,9],[44,146,8],[12,118,6]],base:(n,t,e)=>{let i=5+3.2*Math.sin(n*.045+1)*Math.cos(t*.04)+nn(n*.02,t*.02)*5,s=_e(34,100,e);return i+s*(9+11*Math.sin(n*.05)*Math.sin(t*.045+2)+nn(n*.02+7,t*.02)*20)},water:(n,t)=>Math.max(la(n,t,207,182,50,34),la(n,t,52,-22,26,30)),ramps:[[.49,0],[.77,1.2]],pads:[[.06,2.2],[.4,-2.2],[.7,0],[.93,-1.5]],boxes:[.14,.375,.55,.84],log:[.175,.235]},vm={id:"zee",hw:7,grav:16,deep:-24,narrow:!0,pts:[[0,66,6],[0,-24,6],[-26,-88,5],[-86,-112,8],[-134,-76,13],[-176,-42,18],[-224,-10,18],[-228,52,13],[-178,88,9],[-122,66,7],[-82,88,5],[-92,148,6],[-84,206,8],[-28,228,9],[18,186,8],[14,126,6]],base:(n,t,e)=>4+nn(n*.022+2,t*.022)*6+Math.sin(n*.09+nn(n*.03,t*.03)*6)*.5+_e(34,110,e)*(3+Math.pow(nn(n*.032+9,t*.032),1.6)*58),water:(n,t)=>la(n,t,-56,232,42,36,.3),ramps:[[.33,0],[.55,1.5]],pads:[[.07,-2.2],[.44,2],[.68,-1],[.94,1.5]],boxes:[.15,.4,.6,.9],log:[.235,.31]};var $e=n=>new kt(n),sd={dag:{name:"Ochtend",top:"#1f86d8",mid:"#6cc4ee",hor:"#d3eddb",sun:"#fff1cc",sunI:3.9,dir:[-.78,.6,-.2],hemiS:"#bfe6ff",hemiG:"#5f7a35",hemiI:.75,env:.75,fog:"#bfe3d4",fogD:.0031,cloud:"#ffffff",cloudD:"#a9c9dc",cov:.5,water:"#0f8f8c",deep:"#05484f",exp:1,bloom:.35,rays:.5,sat:1.14},avond:{name:"Zonsondergang",top:"#37407f",mid:"#e07a5f",hor:"#ffcf8f",sun:"#ffdcb0",sunI:4,dir:[-.72,.34,-.6],hemiS:"#ffe0cc",hemiG:"#6a6a3a",hemiI:1,env:.95,fog:"#f2bf92",fogD:.0034,cloud:"#ffd0a0",cloudD:"#a8567a",cov:.56,water:"#3a7f86",deep:"#16303f",exp:1.1,bloom:.55,rays:.6,sat:1},nacht:{name:"Vuurvliegnacht",top:"#050d2c",mid:"#12315f",hor:"#2b6a7c",sun:"#9cc4ff",sunI:3,dir:[-.5,.55,-.66],hemiS:"#4f7fc0",hemiG:"#16303a",hemiI:1.5,env:1.3,fog:"#1b4a5c",fogD:.0042,cloud:"#3f6790",cloudD:"#0d1f40",cov:.42,water:"#0b4a5e",deep:"#041a2c",exp:1.45,bloom:.9,rays:0,sat:1.12,night:1},ruimte:{name:"Ruimte",space:1,planet:[.34,.3,-.86],top:"#7a3bd0",mid:"#d03a8a",hor:"#060818",sun:"#fff3e0",sunI:3.6,dir:[.62,.55,.56],hemiS:"#8fa0ff",hemiG:"#6a4a90",hemiI:1.15,env:1,fog:"#1a1440",fogD:.0011,cov:0,exp:1.15,bloom:.75,rays:0,sat:1.12},snoep:{name:"Snoepwereld",top:"#5aa8f0",mid:"#a9dcff",hor:"#ffe3ee",sun:"#fff0d8",sunI:3.5,dir:[-.6,.66,.44],hemiS:"#dff0ff",hemiG:"#f0a8b8",hemiI:.75,env:.7,fog:"#ffdcea",fogD:.003,cloud:"#ffffff",cloudD:"#ffb6d6",cov:.55,exp:.88,bloom:.28,rays:0,sat:1.12},zee:{name:"Onderwater",sea:1,top:"#8ff0ea",mid:"#1f9fc4",hor:"#0f6fa0",sun:"#fff6e6",sunI:3.3,dir:[-.34,.9,.28],hemiS:"#d4e8f0",hemiG:"#8a7a80",hemiI:1.25,env:.5,fog:"#1380ae",fogD:.0095,cov:0,exp:1.1,bloom:.5,rays:.5,sat:1.14}},qy=`float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.07+3.1;a*=.5;}return s;}`;function rd(n,t,e){let i=new D(...t.dir).normalize(),s=new te(new Un(50,48,32),new Oe({side:Fn,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:$e(t.top)},b:{value:$e(t.mid)},c:{value:$e(t.hor)},s:{value:$e(t.sun)},d:{value:i},w:{value:$e(t.cloud)},e:{value:$e(t.cloudD)},cov:{value:t.cov},nt:{value:t.night?1:0},gr:{value:$e(t.hemiG).multiplyScalar(.5)},disc:{value:e?1:.25},md:{value:t.space?1:t.sea?2:0},pd:{value:new D(...t.planet||[0,1,0]).normalize()}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b,c,s,d,w,e,gr;uniform float cov,nt,disc,md;uniform vec3 pd;${qy}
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
  col=mix(col,gr,smoothstep(0.,-.12,y));gl_FragColor=vec4(col,1.);}`})),r=new Wi;r.add(s);let a=new mr(e?1024:128,{type:Wn,generateMipmaps:!0,minFilter:Mi});return new Ns(.1,100,a).update(n,r),s.geometry.dispose(),s.material.dispose(),a}function Xy(){let t=document.createElement("canvas");t.width=512*4,t.height=512*2;let e=t.getContext("2d"),i=Ye(5),s=(u,p,c,f,d,x,m,g=1)=>{e.save(),e.translate(u,p),e.rotate(d);let _=e.createLinearGradient(0,-f,0,f);if(_.addColorStop(0,x),_.addColorStop(.5,m),_.addColorStop(.52,x),_.addColorStop(1,m),e.fillStyle=_,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(c*.25,-f*1.25,c*.75,-f,c,0),e.bezierCurveTo(c*.75,f,c*.25,f*1.25,0,0),e.fill(),g){e.strokeStyle="rgba(255,255,235,.35)",e.lineWidth=Math.max(1,f*.07),e.beginPath(),e.moveTo(0,0),e.lineTo(c*.95,0);for(let y=1;y<7;y++){let M=y/7.5*c,w=f*.62*Math.sin(y/7.5*Math.PI);e.moveTo(M,0),e.lineTo(M+c*.1,-w),e.moveTo(M,0),e.lineTo(M+c*.1,w)}e.stroke()}e.restore()},r=u=>`hsl(0,0%,${u}%)`,a=(u,p)=>{e.save(),e.translate(u%4*512,(u>>2)*512),e.beginPath(),e.rect(2,2,508,508),e.clip(),p(),e.restore()};a(0,()=>{for(let u=0;u<64;u++){let p=1-u/64,c=i()*Mt,f=p*512*.34,d=60+34*(1-p)+i()*8-8;s(512/2+Math.cos(c)*f*.9,512/2+Math.sin(c)*f*.9,512*(.15+i()*.05),512*.042,c+(i()-.5)*1.1,r(d),r(d-15),0)}}),a(1,()=>{e.strokeStyle=r(55),e.lineWidth=9,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.95,512/2),e.stroke();for(let u=0;u<27;u++){let p=u/27,c=512*(.05+p*.9),f=512*.45*Math.pow(Math.sin(Math.PI*(.12+p*.86)),.7)*(1-p*.25);for(let d of[-1,1])s(c,512/2,f,512*.02,d*(1.2-p*.5),r(92-i()*12),r(74),0)}}),a(2,()=>{s(0,512/2,512*.99,512*.36,0,r(93),r(76))}),a(3,()=>{for(let u=0;u<34;u++){let p=512*(.2+i()*.6),c=p+(p-512/2)*(.5+i()*.6),f=512*(.45+i()*.5),d=e.createLinearGradient(0,512,0,512-f);d.addColorStop(0,r(42)),d.addColorStop(1,r(96)),e.fillStyle=d,e.beginPath(),e.moveTo(p-9,512),e.quadraticCurveTo(p-3,512-f*.6,c,512-f),e.quadraticCurveTo(p+9,512-f*.5,p+10,512),e.fill()}}),a(4,()=>{e.fillStyle=r(86),e.beginPath(),e.moveTo(6,512/2),e.bezierCurveTo(512*.02,512*.02,512*.55,-512*.02,512*.97,512/2),e.bezierCurveTo(512*.55,512*1.02,512*.02,512*.98,6,512/2),e.fill(),e.globalCompositeOperation="destination-out";for(let u of[-1,1])for(let p=0;p<6;p++){let c=512*(.16+p*.125);e.beginPath(),e.moveTo(c+512*.03,512/2+u*512*.1),e.quadraticCurveTo(c+512*.11,512/2+u*512*.3,c+512*.2,512/2+u*512*.55),e.lineTo(c+512*.25,512/2+u*512*.55),e.quadraticCurveTo(c+512*.13,512/2+u*512*.28,c+512*.03,512/2+u*512*.1),e.fill()}e.globalCompositeOperation="source-over",e.strokeStyle="rgba(255,255,240,.5)",e.lineWidth=8,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.9,512/2),e.stroke(),e.lineWidth=3,e.beginPath();for(let u of[-1,1])for(let p=0;p<6;p++){let c=512*(.1+p*.125);e.moveTo(c,512/2),e.quadraticCurveTo(c+512*.06,512/2+u*512*.2,c+512*.13,512/2+u*512*.34)}e.stroke()}),a(5,()=>{for(let u=0;u<2;u++)for(let p=0;p<5;p++)s(512/2,512/2,512*(.46-u*.14),512*(.15-u*.04),p/5*Mt+u*.6-.3,r(97),r(80+u*8));e.fillStyle="#ffd23c",e.beginPath(),e.arc(512/2,512/2,512*.075,0,Mt),e.fill()}),a(6,()=>{e.strokeStyle=r(45),e.lineWidth=10,e.beginPath(),e.moveTo(0,512/2);for(let u=0;u<=20;u++)e.lineTo(u*512/20,512/2+Math.sin(u*1.1)*10);e.stroke();for(let u=0;u<26;u++)s(u/26*512,512/2,512*.14,512*.045,(u%2?1:-1)*(.8+i()*.6),r(90-i()*14),r(68),0)}),a(7,()=>{e.strokeStyle=r(80),e.lineWidth=12,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.97,512/2),e.stroke();for(let u=0;u<46;u++){let p=u/46,c=512*(.03+p*.94),f=512*.5*Math.pow(Math.sin(Math.PI*(.16+p*.8)),.6);for(let d of[-1,1])s(c,512/2,f,512*.013,d*(1.15-p*.6)+(i()-.5)*.08,r(95-i()*14),r(72),0)}});let o=e.getImageData(0,0,t.width,t.height),l=o.data;for(let u=0;u<l.length;u+=4)l[u+3]<8&&(l[u]=l[u+1]=l[u+2]=190,l[u+3]=0);let h=new ds(new Uint8Array(l.buffer),t.width,t.height);return h.colorSpace=Ln,h.magFilter=wn,h.minFilter=Mi,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}var Ni=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}strip(t,e,i,s,r={}){let a=this.p.length/3,o=i%4/4,l=(i>>2)/2,h=$e(s),u=t.length,p=.004;return t.forEach((c,f)=>{let d=f/(u-1),x=r.side,m=r.nor?r.nor(c,d):[0,1,0];for(let g of[-1,1]){let _=e*(r.wf?r.wf(d):1)/2,y=(r.fold||0)*_,M=c[0]+x[0]*g*_,w=c[1]+x[1]*g*_-y,b=c[2]+x[2]*g*_;this.p.push(M,w,b),this.n.push(...m),this.u.push(o+p+d*(.25-2*p),l+2*p+(g*.5+.5)*(.5-4*p));let v=r.sh?r.sh(d,w):1;this.c.push(h.r*v,h.g*v,h.b*v)}f&&this.i.push(a+f*2-2,a+f*2-1,a+f*2,a+f*2-1,a+f*2+1,a+f*2)}),this}geo(){let t=new ve,e=(i,s,r)=>t.setAttribute(i,new Wt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("color",this.c,3),t.setIndex(this.i),t}};function bo(n,t,e,i,s,r,a,o,l,h){let u=$e(l);for(let p=0;p<a;p++){let c=1-2*(p+.5)/a*.86,f=p*2.39996+o(),d=Math.sqrt(Math.max(0,1-c*c)),x=[Math.cos(f)*d,c,Math.sin(f)*d],m=.74+o()*.26,g=[t+x[0]*s*m,e+x[1]*r*m,i+x[2]*s*m],_=new D(...x).addScaledVector(new D(o()-.5,o()-.5,o()-.5),1.1).normalize(),y=new D(o()-.5,o()-.5,o()-.5).cross(_).normalize(),M=_.clone().cross(y),w=h*(.8+o()*.5),b=.42+.58*_e(-1,.9,c)+(o()-.5)*.16,v=u.clone().offsetHSL((o()-.5)*.035,0,(o()-.5)*.03),S=new D(x[0],x[1]+.45,x[2]).normalize().toArray();n.strip([[g[0]-y.x*w/2,g[1]-y.y*w/2,g[2]-y.z*w/2],[g[0]+y.x*w/2,g[1]+y.y*w/2,g[2]+y.z*w/2]],w,0,v,{side:M.toArray(),nor:()=>S,sh:()=>b})}}var Jc=(n,t,e,i,s=0,r=5,a=0)=>{let o=[];for(let l=0;l<=r;l++){let h=l/r;o.push([Math.cos(n)*(a+t*h*(1-.18*h)),s+e*Math.sin(h*1.7)-i*h*h,Math.sin(n)*(a+t*h*(1-.18*h))])}return o},Kc=n=>(t,e)=>{let i=[Math.cos(n)*(.2+e*.5),1,Math.sin(n)*(.2+e*.5)],s=Math.hypot(...i);return i.map(r=>r/s)};function Yy(){let n=Ye(11),t={},e=(s,r,a,o=0)=>{let l=new At,h=Ye(a);l.add(Zt([[0,-1,0],[o*.1,s*.35,.2],[o*.5,s*.7,-.2],[o,s,0]],r,10,9),"#8a7156","bark",[0,0,0],[0,0,0],1,(u,p)=>.55+.5*_e(0,s,p));for(let u=0;u<6;u++){let p=u/6*Mt+h();l.add(Zt([[Math.cos(p)*r*.5,2.7,Math.sin(p)*r*.5],[Math.cos(p)*r*1.5,.9,Math.sin(p)*r*1.5],[Math.cos(p)*r*3.1,-.5,Math.sin(p)*r*3.1]],r*.42,6,6),"#7c654c","bark",[0,0,0],[0,0,0],1,(c,f)=>.5+.3*_e(0,3,f))}for(let u=0;u<4;u++){let p=u/4*Mt+h()*1.5,c=s*(.66+h()*.2);l.add(Zt([[o*.5,c,0],[o*.6+Math.cos(p)*1.9,c+1.7,Math.sin(p)*1.9],[o+Math.cos(p)*3.4,c+2.5,Math.sin(p)*3.4]],r*.34,5,6),"#7c654c","bark")}return l.geos().bark};for(let s=0;s<3;s++){let r=[12,15.5,10][s],a=[1,-1.2,.6][s],o=new Ni,l=["#4f9a34","#3b8a3f","#6fae37"][s];bo(o,a,r+1,0,4.1,2.7,44,n,l,3);for(let h=0;h<5;h++){let u=h/5*Mt+s;bo(o,a+Math.cos(u)*3.6,r-.7+n()*1.6,Math.sin(u)*3.6,2.7,1.9,19,n,l,2.6)}for(let h=0;h<7;h++){let u=n()*Mt,p=2+n()*3.6,c=a+Math.cos(u)*p,f=Math.sin(u)*p,d=3+n()*5;o.strip([0,1,2,3].map(x=>[c+Math.sin(x)*.15,r-.5-d*x/3,f]),.75,6,"#5f9b3c",{side:[Math.cos(u+1.5),0,Math.sin(u+1.5)],nor:()=>[Math.cos(u)*.8,.6,Math.sin(u)*.8],sh:()=>.75})}t["boom"+s]=[["bark",e(r,[.62,.8,.5][s],s+3,a)],["leaf",o.geo()]]}for(let s=0;s<2;s++){let r=[8.5,11][s],a=new At,o=new Ni,l=[1.6,-1.9][s];a.add(Zt([[0,-.6,0],[l*.15,r*.4,0],[l*.55,r*.75,0],[l,r,0]],.27,12,8),"#a58a66","bark",[0,0,0],[0,0,0],1,(h,u)=>(.7+.3*_e(0,r,u))*(Math.sin(u*9)>.5?.72:1));for(let h=0;h<4;h++)a.add(k(8),"#8a5a2c","bark",[l+Math.cos(h*1.6)*.36,r-.35,Math.sin(h*1.6)*.36],[0,0,0],.26);for(let h=0;h<13;h++){let u=h/13*Mt+h%2*.1,p=h%2;o.strip(Jc(u,4.6+n(),p?2.3:1.1,p?3.1:4.1,r,6).map(c=>[c[0]+l,c[1],c[2]]),2.5,7,h%3?"#63a83a":"#83bd46",{side:[-Math.sin(u),0,Math.cos(u)],nor:Kc(u),fold:.25,sh:c=>.62+c*.45})}t["palm"+s]=[["bark",a.geos().bark],["leaf",o.geo()]]}let i=new Ni;for(let s=0;s<11;s++){let r=s/11*Mt+n()*.3;i.strip(Jc(r,1.9+n()*.6,1.5,.9,0,5),.95,1,s%2?"#5aa83c":"#3f9138",{side:[-Math.sin(r),0,Math.cos(r)],nor:Kc(r),fold:.18,sh:a=>.4+a*.7})}t.varen=[["leaf",i.geo()]],i=new Ni;for(let s=0;s<9;s++){let r=s/9*Mt+n()*.4;i.strip(Jc(r,2.2+n()*.9,2.7+n()*.6,1.1,0,6),1.05,2,s%3?"#55ad3f":"#8cc63f",{side:[-Math.sin(r),0,Math.cos(r)],nor:Kc(r),fold:.3,sh:a=>.38+a*.7})}t.blad=[["leaf",i.geo()]],i=new Ni;for(let s=0;s<8;s++){let r=s/8*Mt+n()*.5,a=.7+n()*1.1,o=Jc(r,1.5,a,.35,0,3,.3);i.strip([o[1],o[2],o[3]].map((l,h)=>[l[0]*(1+h*.25),l[1],l[2]*(1+h*.25)]),1.5,4,s%2?"#2f9a55":"#46ab4c",{side:[-Math.sin(r),0,Math.cos(r)],nor:Kc(r),fold:.12,sh:l=>.55+l*.5})}t.gaten=[["leaf",i.geo()]],i=new Ni,bo(i,0,.8,0,1.5,1.1,26,n,"#4c9a3a",1.5),t.struik=[["leaf",i.geo()]],i=new Ni,bo(i,0,.7,0,1.3,1,20,n,"#3f8f3a",1.35);for(let s=0;s<11;s++){let r=s*2.4,a=.35+.65*(s*.37%1),o=Math.sqrt(1-a*a*.7),l=Math.cos(r)*1.5*o,h=Math.sin(r)*1.5*o,u=.7+a*1.15,p=.34;i.strip([[l-Math.sin(r)*p,u,h+Math.cos(r)*p],[l+Math.sin(r)*p,u,h-Math.cos(r)*p]],p*2,5,"#ffffff",{side:[-Math.cos(r)*.6,.8,-Math.sin(r)*.6],nor:()=>[Math.cos(r)*.6,.7,Math.sin(r)*.6],sh:()=>1.15})}t.bloem=[["leaf",i.geo()]],i=new Ni;for(let s=0;s<3;s++){let r=s/3*Math.PI,a=.55,o=i.p.length/3;for(let[l,h]of[[-a,0],[a,0],[-a,.72],[a,.72]]){i.p.push(Math.cos(r)*l,h-.04,Math.sin(r)*l),i.n.push(0,1,0);let u=$e("#6bb040"),p=h?1.1:.45;i.c.push(u.r*p,u.g*p,u.b*p),i.u.push(.75+.004+(l/a*.5+.5)*.242,h?.01:.49)}i.i.push(o,o+1,o+2,o+1,o+3,o+2)}return t.gras=[["leaf",i.geo()]],i=new Ni,bo(i,0,0,0,6.5,4.6,40,n,"#3f8a37",6.2),t.ver=[["leaf",i.geo()]],t}function Mm(n,t,e){let i=new je,s=t,r=Ye(77),a=Mo(),o=[],l=[],h=new D(...s.dir).normalize(),u=C=>{C.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+C.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),C.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;
`+C.fragmentShader,C.uniforms.uN={value:a.noise}},p=Xy(),c=$c(new Se({map:p,vertexColors:!0,side:Ce,alphaTest:.42,roughness:.62,envMapIntensity:.8}),.035,!1);c.alphaToCoverage=!0;let f=c.onBeforeCompile;c.onBeforeCompile=C=>{f(C),C.uniforms.uSun={value:h},C.uniforms.uSC={value:$e(s.sun).multiplyScalar(s.sunI*.075)},C.fragmentShader=`uniform vec3 uSun,uSC;
`+C.fragmentShader.replace("#include <normal_fragment_begin>",ue.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - 1\.0/,"1.0")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {vec3 vs=normalize((viewMatrix*vec4(uSun,0.)).xyz);float bk=pow(max(dot(normalize(vViewPosition),-vs),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSC*(.35+bk*3.2);}`)},c.customProgramCacheKey=()=>"leaf";let d=new Se({vertexColors:!0,roughness:.95});d.onBeforeCompile=C=>{u(C),C.fragmentShader=C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float bn=texture2D(uN,vec2((vW.x+vW.z)*.42,vW.y*.07)).r;float ms=smoothstep(.42,.62,texture2D(uN,vW.xz*.05+vW.y*.06).r+max(vWN.y,0.)*.35);diffuseColor.rgb*=.5+bn*.95;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.19,.035)*(.5+bn),ms*.75);`)},d.customProgramCacheKey=()=>"bark";let x=new Se({vertexColors:!0,roughness:.9});x.onBeforeCompile=C=>{u(C),C.fragmentShader=C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 an=abs(vWN);vec2 su=an.y>.7?vW.xz:(an.x>an.z?vW.zy:vW.xy);vec2 gq=su/vec2(2.3,1.15);gq.x+=step(1.,mod(gq.y,2.))*.5;vec2 gf=abs(fract(gq)-.5);float jt=smoothstep(.5,.455,gf.x)*smoothstep(.5,.42,gf.y);
  float n1=texture2D(uN,su*.11).r,n2=texture2D(uN,su*.5).r,id=fract(sin(dot(floor(gq),vec2(12.9,78.2)))*437.5);diffuseColor.rgb*=(.62+.5*n2)*(.84+id*.3)*mix(.42,1.,jt);
  float ms=smoothstep(.40,.66,n1*.9+max(vWN.y,0.)*.34+(1.-jt)*.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.20,.035)*(.55+n2*.9),ms*.85);`)},x.customProgramCacheKey=()=>"stone";let m={leaf:c,bark:d,stone:x,matte:mn.matte,glow:mn.glow,paint:mn.paint,metal:mn.metal,flat:mn.flat},g={},_=(C,U,L,V,z=1,Z=0,J=null,K=1)=>(g[C]=g[C]||[]).push([U,L,V,z,Z,J,K]),y=(C,U,L={})=>{let V={},z=L.cell||95;for(let G of g[C]||[]){let $=Math.floor(G[0]/z)+"_"+Math.floor(G[2]/z);(V[$]=V[$]||[]).push(G)}let Z=new re,J=new Ie,K=new D(0,1,0),nt=new kt;for(let G of Object.values(V))for(let[$,Y]of U){let F=new En(Y,m[$],G.length);G.forEach((H,it)=>{Z.compose(new D(H[0],H[1],H[2]),J.setFromAxisAngle(K,H[4]),new D(H[3],H[3]*H[6],H[3])),F.setMatrixAt(it,Z),($!=="bark"||L.tint)&&F.setColorAt(it,nt.set(H[5]||"#fff"))}),F.castShadow=L.cast!==!1,F.receiveShadow=L.recv!==!1,F.computeBoundingSphere(),i.add(F)}},M=(C,U)=>{let L=n.pos(C,U);return L.y=n.height(L.x,L.z),L};{let C=n.G+1,U=new Float32Array(C*C*3),L=new Float32Array(C*C*3),V=[],z=$e("#4f8a2c"),Z=$e("#7fae3c"),J=$e("#8b5f38"),K=$e("#2f6128"),nt=$e("#8f8a78"),G=$e("#d8bf86"),$=new kt,Y=(ot,rt)=>n.h[we(rt,0,C-1)*C+we(ot,0,C-1)];for(let ot=0;ot<C;ot++)for(let rt=0;rt<C;rt++){let yt=ot*C+rt,zt=n.ox+rt*n.cell,et=n.oz+ot*n.cell,pt=n.h[yt];U[yt*3]=zt,U[yt*3+1]=pt,U[yt*3+2]=et;let ut=Math.abs(n.dist[yt]),Dt=Math.hypot(Y(rt+1,ot)-Y(rt-1,ot),Y(rt,ot+1)-Y(rt,ot-1))/(2*n.cell);$.copy(z).lerp(Z,nn(zt*.05,et*.05,3)*1.1),$.lerp(K,_e(20,60,ut)*.55),$.lerp(J,.85*(1-_e(n.hw+.5,n.hw+3.6+Bs(zt*.2,et*.2)*3,ut))),$.lerp(nt,_e(.75,1.35,Dt)),$.lerp(G,1-_e(.5,1.9,pt)),pt<0&&$.multiplyScalar(jt(1,.35,_e(0,-3,pt))),L[yt*3]=$.r,L[yt*3+1]=$.g,L[yt*3+2]=$.b,rt<C-1&&ot<C-1&&V.push(yt,yt+C,yt+1,yt+1,yt+C,yt+C+1)}let F=new ve;F.setAttribute("position",new en(U,3)),F.setAttribute("color",new en(L,3)),F.setIndex(V),F.computeVertexNormals();let H=new Se({vertexColors:!0,roughness:.97,envMapIntensity:.7});H.onBeforeCompile=ot=>{u(ot),ot.fragmentShader=ot.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float st=smoothstep(.75,.5,vWN.y);float la=texture2D(uN,vec2((vW.x+vW.z)*.004,vW.y*.075)).r;float vi=smoothstep(.5,.62,texture2D(uN,vec2((vW.x+vW.z)*.05,vW.y*.012)).r)*st;vec2 cu=vec2(vW.x*.7+vW.z*.7,vW.y);float na=texture2D(uN,vW.xz*.021).r,nb=mix(texture2D(uN,vW.xz*.17).r,texture2D(uN,cu*vec2(.05,.11)).r,st),nc=mix(texture2D(uN,vW.xz*.9).r,texture2D(uN,cu*.35).r,st);
   diffuseColor.rgb*=(.55+nb*.8)*(.62+nc*.72)*(.8+na*.42);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.08,.6),smoothstep(.5,.75,na)*(1.-st)*.6);diffuseColor.rgb*=mix(1.,.45+la*1.05,st);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.17,.03)*(.5+nc),vi*.9);`)};let it=new te(F,H);it.receiveShadow=!0,i.add(it)}{let C=Bn(1024,1024,(F,H,it)=>{let ot=Ye(3);F.fillStyle="#b67a4c",F.fillRect(0,0,H,it);for(let zt=0;zt<5200;zt++){let et=ot()*H,pt=ot()*it,ut=1+ot()*ot()*16;F.fillStyle=`rgba(${ot()>.5?"90,48,24":"226,172,118"},${.05+ot()*.1})`;for(let Dt of[-it,0,it])F.beginPath(),F.ellipse(et,pt+Dt,ut*.8,ut*1.6,0,0,Mt),F.fill()}for(let zt of[.31,.43,.57,.69]){let et=F.createLinearGradient((zt-.045)*H,0,(zt+.045)*H,0);et.addColorStop(0,"rgba(84,44,24,0)"),et.addColorStop(.5,"rgba(84,44,24,.34)"),et.addColorStop(1,"rgba(84,44,24,0)"),F.fillStyle=et,F.fillRect((zt-.045)*H,0,.09*H,it)}for(let zt=0;zt<420;zt++){let et=ot()*H,pt=ot()*it,ut=1.5+ot()*3.5;F.fillStyle=`rgba(${ot()>.4?"235,205,165":"110,74,48"},.55)`,F.beginPath(),F.arc(et,pt,ut,0,Mt),F.fill(),F.fillStyle="rgba(50,24,12,.25)",F.beginPath(),F.arc(et+1.5,pt+2,ut,0,Mt),F.fill(),F.fillStyle="rgba(236,208,170,.6)",F.beginPath(),F.arc(et,pt,ut*.8,0,Mt),F.fill()}let rt=H*.068,yt=16;for(let zt of[0,1])for(let et=0;et<yt;et++){let pt=et*it/yt,ut=zt?H-rt:0;F.fillStyle="#5a3a22",F.fillRect(ut,pt,rt,it/yt),F.fillStyle=et%2?"#f6ead0":"#12a391",F.beginPath(),F.roundRect(ut+4,pt+4,rt-8,it/yt-8,12),F.fill(),F.fillStyle="rgba(255,255,255,.28)",F.beginPath(),F.roundRect(ut+8,pt+7,rt-20,9,5),F.fill(),F.fillStyle="rgba(0,0,0,.16)",F.beginPath(),F.roundRect(ut+6,pt+it/yt-15,rt-12,9,5),F.fill()}for(let zt of[0,1]){let et=F.createLinearGradient(zt?H-rt:rt,0,zt?H-rt*1.9:rt*1.9,0);et.addColorStop(0,"rgba(50,26,12,.5)"),et.addColorStop(1,"rgba(50,26,12,0)"),F.fillStyle=et,F.fillRect(zt?H-rt*1.9:rt,0,rt*.9,it)}}),U=[[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],L=[];for(let[F,H,it]of U)L.push(F===null?[0,H,.5]:[-n.hw+F,H,it]);for(let F=U.length-2;F>=0;F--)L.push([-L[F][0],L[F][1],1-L[F][2]]);let V=[],z=[],Z=[],J=n.n,K=L.length,nt=Math.round(n.L/15);for(let F=0;F<=J;F++){let H=n.pos(F*n.ds,0),it=n.py[F%J];for(let[ot,rt,yt]of L)V.push(H.x-H.tz*ot,it+rt,H.z+H.tx*ot),z.push(yt,F/J*nt);if(F<J&&!n.bridge[F])for(let ot=0;ot<K-1;ot++){let rt=F*K+ot;Z.push(rt,rt+1,rt+K,rt+1,rt+K+1,rt+K)}}let G=new ve;G.setAttribute("position",new Wt(V,3)),G.setAttribute("uv",new Wt(z,2)),G.setIndex(Z),G.computeVertexNormals();let $=a.normal.clone();$.repeat.set(4,nt*4),$.needsUpdate=!0;let Y=new te(G,new Se({map:C,normalMap:$,normalScale:new mt(.7,.7),roughness:.86,side:Ce}));Y.receiveShadow=!0,i.add(Y)}{let C=new At,U=new At,L=[],V=Ye(9),z=["#a8774a","#96683f","#b58553","#8b5f3a"];for(let J=0;J<n.n;J++)if(n.bridge[J]){L.push(J);for(let K=0;K<2;K++){let nt=(J+K*.5)*n.ds,G=n.pos(nt,0),$=n.at(n.py,nt),Y=Math.atan2(G.tx,G.tz);U.add($t(n.hw*2+1.3,.2,.92,.04,1),z[V()*4|0],"matte",[G.x,$-.06+V()*.03,G.z],[0,Y+(V()-.5)*.025,0],1,(F,H,it,ot)=>.75+ot*.25)}}let Z=[];for(let J of L){if(J%3)continue;let K=J*n.ds,nt=n.py[J],G=n.pos(K,0),$=Math.atan2(G.tx,G.tz);C.add(dt(.2,.24,n.hw*2+1.4,8),"#6e4a2c","matte",[G.x,nt-.32,G.z],[0,$,Math.PI/2]);for(let Y of[-1,1]){let F=n.pos(K,Y*(n.hw+.45)),H=Math.min(n.height(F.x,F.z),nt)-1,it=nt+1.25-H;C.add(dt(.17,.22,it,8),"#7b5433","matte",[F.x,H+it/2,F.z]),C.add(Le(.3,.28,8),"#12a391","matte",[F.x,nt+1.38,F.z]),Z.push([Y,J,F.x,nt,F.z]),J%9===0&&(C.add($t(.36,.44,.36,.06,1),s.night?"#ffb648":"#ffd98a",s.night?"glow":"paint",[F.x,nt+1.75,F.z]),C.add(Le(.36,.26,6),"#5a3a22","matte",[F.x,nt+2.1,F.z]))}}for(let J of[-1,1]){let K=Z.filter(nt=>nt[0]===J);for(let nt=0;nt<K.length-1;nt++){if(K[nt+1][1]-K[nt][1]>4)continue;let G=K[nt],$=K[nt+1];for(let Y of[1.05,.55])C.add(Zt([0,.25,.5,.75,1].map(F=>[jt(G[2],$[2],F),jt(G[3],$[3],F)+Y-Math.sin(F*Math.PI)*.22,jt(G[4],$[4],F)]),.055,6,5),"#e0c184","matte")}}i.add(C.mesh(),U.mesh())}{let C=n.G+1,U=new Uint8Array(C*C*4);for(let J=0;J<C*C;J++)U[J*4]=we(-n.h[J]/5*255,0,255),U[J*4+3]=255;let L=Yc(U,C);L.wrapS=L.wrapT=Kn;let V=new Se({color:"#fff",roughness:.07,metalness:0,transparent:!0,envMapIntensity:1.5,normalMap:a.normal,normalScale:new mt(.35,.35)}),z=n.def.fall;V.onBeforeCompile=J=>{J.uniforms.uT=Ne,J.uniforms.uD={value:L},J.uniforms.uO={value:new ze(n.ox,n.oz,n.size,0)},J.uniforms.uA={value:$e(s.water)},J.uniforms.uB={value:$e(s.deep)},J.uniforms.uF={value:new D(...z.slice(0,3))},J.uniforms.uN={value:a.noise},J.vertexShader=`varying vec3 vW;
`+J.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),J.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uD,uN;uniform vec4 uO;uniform vec3 uA,uB,uF;
`+J.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.045+uT*vec2(.012,.018)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.11+uT*vec2(-.02,.013)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.2,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>",`float dp=texture2D(uD,(vW.xz-uO.xy)/uO.z).r*5.;vec2 wb=(texture2D(uN,vW.xz*.05+uT*.015).rg-.5);float fn=texture2D(uN,vW.xz*.16+wb*.5+uT*vec2(.02,-.015)).r;
    float cau=pow(1.-abs(texture2D(uN,vW.xz*.09+wb+uT*.02).r-.5)*2.,9.);diffuseColor.rgb=mix(uA*1.5+vec3(.05,.07,.04),uB,smoothstep(.2,3.4,dp));diffuseColor.rgb+=cau*.16*(1.-smoothstep(.3,3.,dp));
    float sh=smoothstep(.55+.25*sin(uT*.9+vW.x*.2),.0,dp-fn*.35);float fd=length((vW.xz-uF.xy)*vec2(.62,1.));float ff=smoothstep(17.,2.,fd+fn*13.-3.)+smoothstep(.55,.9,sin(fd*.9-uT*3.2)*.5+.5)*smoothstep(30.,8.,fd)*smoothstep(.35,.6,fn)*.6;
    float fo=clamp(sh*.85+ff,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),fo);diffuseColor.a=mix(smoothstep(-.02,.9,dp)*.5+.44,1.,max(fo,smoothstep(.8,2.6,dp)));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.8,fo);")};let Z=new te(new Ve(n.size*.98,n.size*.98).rotateX(-Math.PI/2),V);Z.position.set(n.cx,0,n.cz),Z.receiveShadow=!0,Z.renderOrder=1,i.add(Z)}{let[C,U,L,V]=n.def.fall,z=new Ve(L*2,1,24,30),Z=z.attributes.position,J=z.attributes.uv;for(let H=0;H<Z.count;H++){let it=1-J.getY(H),ot=Z.getX(H),rt=Math.sqrt(it);Z.setXYZ(H,ot*(1+it*.12)+Math.sin(ot*.9)*.3,jt(V+2.2,-.4,Math.max(0,it*1.1-.1)),it<.1?jt(9,1,it/.1):-rt*6-Math.cos(ot*.55)*1.1+1.5)}z.computeVertexNormals();let K=new Oe({transparent:!0,side:Ce,depthWrite:!1,fog:!1,uniforms:{uT:Ne,uN:{value:a.noise},a:{value:$e(s.water).lerp($e("#dff6f5"),s.night?.25:.45)},l:{value:s.night?.42:1},su:{value:$e(s.sun)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT,l;uniform sampler2D uN;uniform vec3 a,su;void main(){float t=1.-v.y;float y=sqrt(t+.02)*2.2-uT*.62;float n=texture2D(uN,vec2(v.x*2.6,y*.34)).r,k=texture2D(uN,vec2(v.x*6.,y*.55+.3)).r,q=texture2D(uN,vec2(v.x*1.1,y*.12)).r;
   float f=smoothstep(.34,.72,n*.55+k*.5+t*.16);vec3 c=mix(a*.62,mix(vec3(1.),su,.18),f);float e=smoothstep(0.,.09,v.x+n*.07-.04)*smoothstep(0.,.09,1.-v.x+k*.07-.04);gl_FragColor=vec4(c*l,e*(.72+.28*f)*smoothstep(0.,.05,t+.02)*(.82+.3*q));}`}),nt=new te(z,K);nt.position.set(C,0,U-1.5),nt.renderOrder=2,i.add(nt);let G=26,$=new Ve(1,1),Y=new En($,new Oe({transparent:!0,depthWrite:!1,uniforms:{uT:Ne,l:{value:s.night?.3:.95}},vertexShader:"uniform float uT;varying vec2 v;varying float al;void main(){v=uv-.5;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float ph=fract(uT*.16+o.x*.37+o.z*.71);al=sin(ph*3.1416);o.y+=ph*9.;o.z-=ph*5.;vec4 q=modelViewMatrix*o;q.xy+=position.xy*(7.+ph*13.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float al;uniform float l;void main(){float d=smoothstep(.5,.0,length(v));gl_FragColor=vec4(vec3(l),d*d*al*.3);}"}),G),F=new re;for(let H=0;H<G;H++)Y.setMatrixAt(H,F.makeTranslation(C+(H/G-.5)*L*2.3,0,U-8-r()*4));Y.frustumCulled=!1,Y.renderOrder=3,i.add(Y);for(let H=0;H<58;H++){let it=H<30,ot=it?C+(r()<.5?-1:1)*(L+1+r()*9):jt(70,232,r()),rt=it?U-6+r()*6:U-3+r()*4,yt=it?-1+r()*V*.9:n.height(ot,rt)-2;_("rots"+H%3,ot,yt,rt,2.3+r()*3.6,r()*6,zs(r,["#9a927e","#857f70","#aaa08a"]),1.2)}for(let H=0;H<12;H++)_("rots"+H%3,C+(r()-.5)*L*2.4,-.6,U-9-r()*9,1.1+r()*1.9,r()*6,"#7f7a6c")}let w=(C,U,L)=>n.dst(C,U)>=0?!0:Math.hypot(C-n.def.temple[0],U-n.def.temple[1])>L,b=(C,U,L)=>n.height(C,U)>.9&&Math.hypot(C-n.def.temple[0],U-n.def.temple[1])>L&&!(Math.abs(C-n.def.fall[0])<20&&U>225)&&Math.hypot(C-15,U-36)>0,v=C=>{let U=n.wrap(C)/n.L;return U>n.def.log[0]-.006&&U<n.def.log[1]+.006},S=C=>n.wrap(C+45)<75,A=["#ffffff","#e6ffd0","#d2f0c8","#fff3c4","#c8e8d8"],E=["#ff4f86","#ff8a2b","#ffd23c","#c65bff","#ff5d4a"];{let C=Yy(),U=0,L=0,V=[];for(;L<330&&U++<9e3;){let z=r()*n.L,Z=r()<.5?-1:1,J=Z*(n.hw+9+Math.pow(r(),1.5)*48),K=M(z,J),nt=Math.abs(n.dst(K.x,K.z));if(nt<n.hw+8||!b(K.x,K.z,37)||S(z)&&nt<n.hw+15||V.some($=>($[0]-K.x)**2+($[1]-K.z)**2<30))continue;V.push([K.x,K.z]);let G=r()<.25;_(G?"palm"+(r()*2|0):"boom"+(r()*3|0),K.x,K.y-.3,K.z,.8+r()*.55,r()*6.3,zs(r,A),.9+r()*.3),L++}for(let z=0;z<1500;z++){let Z=r()*Mt,J=60+r()*260,K=n.cx+Math.cos(Z)*J,nt=n.cz+Math.sin(Z)*J;n.dst(K,nt)<44||!b(K,nt,20)||Math.abs(K-n.cx)>n.size/2-8||Math.abs(nt-n.cz)>n.size/2-8||_("ver",K,n.height(K,nt)+3.6+r()*2.5,nt,.8+r()*.65,r()*6,zs(r,A))}for(let z=0;z<2300;z++){let Z=r()*n.L,J=r()<.5?-1:1,K=r()<.62,nt=J*(n.hw+(K?6.3+r()*3:7+r()*26)),G=M(Z,nt),$=Math.abs(n.dst(G.x,G.z));if($<n.hw+5.9||!b(G.x,G.z,25)||v(Z)&&$<16||S(Z)&&$<n.hw+12)continue;let Y=r(),F=Y<.34?"varen":Y<.56?"blad":Y<.72?"gaten":Y<.86?"struik":"bloem";_(F,G.x,G.y-.12,G.z,.75+r()*.7,r()*6.3,F==="bloem"?zs(r,E):zs(r,A))}for(let z=0;z<5200;z++){let Z=r()*n.L,J=r()<.5?-1:1,K=J*(n.hw+1.5+Math.pow(r(),1.4)*13),nt=M(Z,K);Math.abs(n.dst(nt.x,nt.z))<n.hw+.9||!b(nt.x,nt.z,23)||_("gras",nt.x,nt.y-.05,nt.z,.6+r()*.8,r()*3,zs(r,A))}for(let z in C)y(z,C[z],{cast:z!=="gras"&&z!=="ver",cell:z==="ver"?160:95});for(let z=0;z<90;z++){let Z=r()*n.L,J=r()<.5?-1:1,K=M(Z,J*(n.hw+6.5+r()*9));!b(K.x,K.z,26)||Math.abs(n.dst(K.x,K.z))<n.hw+6||S(Z)||_("rots"+z%3,K.x,K.y,K.z,.6+r()*1.3,r()*6,zs(r,["#9a927e","#857f70","#aaa08a"]))}}for(let C=0;C<3;C++){let U=new At;U.add(ys(C+1,2),"#fff","bark",[0,0,0],[0,0,0],1,(L,V)=>.7+.3*_e(-.6,.7,V)),y("rots"+C,[["bark",U.geos().bark]],{tint:!0})}let I=(C,...U)=>C.add(U[0],U[1],"stone",U[2],U[3],U[4]),B=C=>{let U=C.geos(),L=new je;for(let V in U){let z=new te(U[V],m[V]);z.castShadow=V!=="glow",z.receiveShadow=V!=="glow",L.add(z)}return L};{let C=new At,[U,L]=n.def.temple,V=5,z="#cdbb96";for(let J=0;J<7;J++){let K=42-J*5;I(C,$t(K,3.3,K,.18,1),z,[U,V+J*3.15+.4,L]),I(C,$t(K+.9,.55,K+.9,.12,1),"#dccaa4",[U,V+J*3.15+2,L])}for(let J=0;J<4;J++){let K=J*Math.PI/2,nt=Math.cos(K),G=Math.sin(K);for(let $=0;$<30;$++){let Y=$/29,F=jt(23.2,6.4,Y);I(C,$t(nt?1.1:6.4,.95,nt?6.4:1.1,.05,1),"#d8c69f",[U+nt*F,V-.7+Y*22.3,L+G*F])}for(let $ of[-1,1])I(C,$t(18.6*Math.SQRT2*1,1.2,1.1,.1,1),"#e2d0a8",[U+nt*14.6-G*$*3.8,V+11.2,L+G*14.6+nt*$*3.8],[0,-K,-.925],1)}let Z=V+22.1;for(let[J,K]of[[-4,-4],[4,-4],[-4,4],[4,4]])I(C,$t(2.6,5,2.6,.1,1),"#d8c69f",[U+J,Z+2.4,L+K]);I(C,$t(12,1.6,12,.15,1),"#dccaa4",[U,Z+5.6,L]),I(C,$t(8.5,1.6,8.5,.15,1),"#cdbb96",[U,Z+7.1,L]),C.add(k(20),s.night?"#39ffd0":"#ffcf3c",s.night?"glow":"paint",[U,Z+3.1,L],[0,0,0],1.9),ym(C,U,Z+7.9,L,2.1,-Math.PI/2,s),i.add(B(C))}{let C=new At;for(let K of n.def.arches){let nt=K*n.L,G=n.pos(nt,0),$=n.at(n.py,nt),Y=Math.atan2(G.tx,G.tz),F=(H,it,ot=0)=>{let rt=n.pos(nt+ot,H);return[rt.x,$+it,rt.z]};for(let H of[-1,1]){let it=H*(n.hw+2.4);for(let ot=0;ot<5;ot++)I(C,$t(3.2-ot%2*.25,2.1,3-ot%2*.25,.14,1),ot%2?"#c9b78f":"#d8c69f",F(it,-.9+ot*2.05),[0,Y+(ot%2?.03:-.02),0])}I(C,$t(n.hw*2+10.5,1.9,3.4,.18,1),"#dccaa4",F(0,10.3),[0,Y,0]),I(C,$t(n.hw*2+6,1.3,2.8,.15,1),"#cdbb96",F(0,11.8),[0,Y,0]),I(C,$t(5.2,3.4,3.9,.2,1),"#dccaa4",F(0,10.9),[0,Y,0]);for(let H of[-1,1]){let it=n.pos(nt-2.05,H*1.15);C.add(k(14),"#12a391","paint",[it.x,$+11.5,it.z],[0,0,0],.62);let ot=n.pos(nt-2.55,H*1.15);C.add(k(10),s.night?"#eaffff":"#fff3c4",s.night?"glow":"paint",[ot.x,$+11.5,ot.z],[0,0,0],.3)}}for(let[K,nt]of[[.2,1],[.25,-1],[.44,-1],[.488,1],[.985,-1],[.985,1]]){let G=K*n.L,$=M(G,nt*(n.hw+8.6)),Y=n.pos(G,0);I(C,$t(5,2,5,.15,1),"#cdbb96",[$.x,$.y+.5,$.z],[0,.2,0]),ym(C,$.x,$.y+1.5,$.z,1.75,Math.atan2(Y.x-$.x,Y.z-$.z),s)}i.add(B(C));let[U,L]=n.def.log.map(K=>K*n.L),V=26,z=Math.round((L-U)/2),Z=(K,nt)=>{let G=[],$=[],Y=[];for(let H=0;H<=z;H++){let it=jt(U,L,H/z),ot=n.at(n.py,it);for(let rt=0;rt<=V;rt++){let yt=jt(-.42,Math.PI+.42,rt/V),zt=H===0||H===z?nn(rt*.9+H,3)*2.6-1.3:0,et=K*(1+.1*(nn(rt*.55,H*.12+(nt?9:0))-.5)+(nt?0:.05*Math.sin(rt*2.1))),pt=n.pos(it+zt,Math.cos(yt)*et);G.push(pt.x,ot+Math.sin(yt)*et*.94,pt.z);let ut=$e(nt?"#6b4426":"#8a6a48"),Dt=nt?.5+.25*Bs(rt,H*.3):.95;if($.push(ut.r*Dt,ut.g*Dt,ut.b*Dt),H<z&&rt<V){let St=H*(V+1)+rt;Y.push(St,St+V+1,St+1,St+1,St+V+1,St+V+2)}}}let F=new ve;return F.setAttribute("position",new Wt(G,3)),F.setAttribute("color",new Wt($,3)),F.setIndex(Y),F.computeVertexNormals(),F},J=d.clone();J.side=Ce,J.onBeforeCompile=d.onBeforeCompile,J.customProgramCacheKey=()=>"bark2";for(let[K,nt]of[[10.2,1],[11.7,0]]){let G=new te(Z(K,nt),J);G.castShadow=G.receiveShadow=!0,i.add(G)}{let K=new At;for(let G of[U,L])for(let $=0;$<22;$++){let Y=jt(-.3,Math.PI+.3,$/21),F=n.pos(G,Math.cos(Y)*10.95);K.add(k(8),"#a98258","bark",[F.x,n.at(n.py,G)+Math.sin(Y)*10.95*.94,F.z],[0,0,0],[1.1,1.1,1.1])}let nt=Ye(4);for(let G=0;G<34;G++){let $=jt(U+2,L-2,nt()),Y=nt()<.5?-1:1,F=.05+nt()*.75,H=9.5,it=Y*Math.cos(F)*H,ot=n.pos($,it),rt=n.at(n.py,$)+Math.sin(F)*H*.94,yt=.35+nt()*.5,zt=zs(nt,["#36f0d0","#ff7ad0","#ffd34a"]);K.add(new Un(1,14,8,0,Mt,0,1.5),zt,"glow",[ot.x,rt,ot.z],[0,0,0],[yt,yt*.7,yt],(et,pt,ut,Dt)=>.5+.5*Dt),K.add(dt(yt*.22,yt*.3,yt*1.1,8),"#fff0d8","bark",[ot.x,rt-yt*.4,ot.z])}i.add(B(K))}}{let C=new At,U=n.py[0],L=n.pos(0,0),V=Math.atan2(L.tx,L.tz);for(let Y of[-1,1]){let F=n.pos(0,Y*(n.hw+2.1));for(let it=0;it<4;it++){let ot=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]][it];C.add(dt(.26,.28,11.5,10),it%2?"#d9b75a":"#c8a347","paint",[F.x+ot[0],U+4.9,F.z+ot[1]],[0,0,0],1,(rt,yt)=>Math.abs(((yt-U)%1.5+1.5)%1.5)<.1?.55:1)}for(let it of[1.5,5,8.4])C.add(qt(.95,.13,16),"#e9d6a0","matte",[F.x,U+it,F.z],[Math.PI/2,0,0]);let H=n.pos(0,Y*(n.hw+2.1));C.add(Le(2.1,2,9),"#4f9a34","matte",[H.x,U+11.5,H.z]),C.add(Le(1.5,1.6,9),"#7fbf45","matte",[H.x,U+12.6,H.z])}for(let Y of[7.1,9.7])C.add(dt(.22,.22,n.hw*2+5,10),"#d9b75a","paint",[L.x,U+Y,L.z],[0,V,Math.PI/2]);let z=[];for(let Y of[-1,1])for(let F=0;F<2;F++){for(let H=0;H<3;H++){let it=-24+F*-0+(F?44:0),ot=n.pos(it,Y*(n.hw+8+H*1.9)),rt=n.at(n.py,it)-.4,yt=Math.atan2(n.at(n.tx,it),n.at(n.tz,it));C.add($t(1.9,1+H*.9,17,.08,1),H%2?"#a8774a":"#bb8855","matte",[ot.x,rt+(1+H*.9)/2,ot.z],[0,yt,0]);for(let zt=0;zt<9;zt++){if(r()<.14)continue;let et=n.pos(it-7.4+zt*1.85,Y*(n.hw+8+H*1.9));z.push([et.x,rt+1+H*.9,et.z,Math.atan2(-Y*-et.tz*-1,-Y*et.tx),r()])}}for(let H of[-8.3,8.3]){let it=-24+(F?44:0),ot=n.pos(it+H,Y*(n.hw+12.9));C.add(dt(.2,.2,8,8),"#d9b75a","paint",[ot.x,U+3.8,ot.z]);let rt=n.pos(it+H,Y*(n.hw+7));C.add(dt(.2,.2,6.4,8),"#d9b75a","paint",[rt.x,U+3,rt.z])}{let H=-24+(F?44:0);for(let it=0;it<9;it++){let ot=n.pos(H-8+it*2,Y*(n.hw+10)),rt=Math.atan2(n.at(n.tx,H),n.at(n.tz,H));C.add($t(7.4,.16,2.02,.05,1),it%2?"#fff3da":["#ff6a4d","#12a391"][F],"matte",[ot.x,U+7,ot.z],[0,rt,Y*-.24])}}}i.add(C.mesh());let Z=Bn(2048,360,(Y,F,H)=>{let it=Y.createLinearGradient(0,0,0,H);it.addColorStop(0,"#ff7d4d"),it.addColorStop(1,"#e8432f"),Y.fillStyle=it,Y.fillRect(0,0,F,H),Y.fillStyle="#fff3da";for(let ot=0;ot<32;ot++)for(let rt=0;rt<2;rt++)(ot+rt)%2&&(Y.fillRect(ot*F/32,rt*22,F/32,22),Y.fillRect(ot*F/32,H-44+rt*22,F/32,22));Y.font="700 232px Fredoka,sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.lineJoin="round",Y.lineWidth=34,Y.strokeStyle="#5a1f2a",Y.strokeText("TOETERTOER",F/2,H/2+8),Y.fillStyle="#ffe15a",Y.fillText("TOETERTOER",F/2,H/2+8)});Z.wrapS=Z.wrapT=Kn;for(let Y of[0,1]){let F=new te(new Ve(n.hw*2+3,2.6,20,1),new Se({map:Z,roughness:.8})),H=F.geometry.attributes.position;for(let ot=0;ot<H.count;ot++)H.setZ(ot,Math.cos(H.getX(ot)*1.3)*.1);let it=n.pos(Y?.32:-.32,0);F.position.set(it.x,U+8.4,it.z),F.rotation.y=V+(Y?0:Math.PI),F.castShadow=!Y,i.add(F)}{let Y=Bn(512,64,(H,it,ot)=>{for(let rt=0;rt<16;rt++)for(let yt=0;yt<2;yt++)H.fillStyle=(rt+yt)%2?"#2a1c18":"#fff6e4",H.fillRect(rt*32,yt*32,32,32)}),F=new te(new Ve(n.hw*2,1.9).rotateX(-Math.PI/2),new Se({map:Y,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));F.position.set(L.x,U+.085,L.z),F.rotation.y=V,F.receiveShadow=!0,i.add(F)}let J=new At;J.add(new ci(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),J.add(k(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]);for(let Y of[-1,1])J.add(k(7),"#ffffff","matte",[Y*.17,1.16,.3],[0,0,0],.14),J.add(k(6),"#1c1420","matte",[Y*.17,1.17,.41],[0,0,0],.075),J.add(k(6),"#ffffff","matte",[Y*.33,1.45,0],[0,0,0],.16),J.add(new ci(.1,.4,2,5),"#ffffff","matte",[Y*.5,1,0],[0,0,Y*-.7]);J.add(k(6),"#1c1420","matte",[0,1,.42],[0,0,0],[.09,.05,.05]);let K=new Se({vertexColors:!0,roughness:.7});K.onBeforeCompile=Y=>{Y.uniforms.uT=Ne,Y.vertexShader=`uniform float uT;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)};let nt=new En(J.geos().matte,K,z.length),G=new re,$=["#ff8f4d","#ffcb3d","#57c26a","#4fb5e8","#b27be0","#ff7ba6","#a87950"];z.forEach((Y,F)=>{G.makeRotationY(Math.atan2(L.x-Y[0],0)+0).setPosition(Y[0],Y[1],Y[2]),nt.setMatrixAt(F,G),nt.setColorAt(F,$e($[Y[4]*99%7|0]))}),nt.castShadow=!0,nt.computeBoundingSphere(),i.add(nt)}{let C=[],U=[],L=new At,V=["#ff6a4d","#ffd23c","#12a391","#fff3da","#4fa3e8"].map($e),z=($,Y)=>{let F=n.pos($,-(n.hw+2.4)),H=n.pos($,n.hw+2.4),it=n.at(n.py,$)+Y,ot=[];for(let rt=0;rt<=14;rt++){let yt=rt/14;ot.push([jt(F.x,H.x,yt),it-Math.sin(yt*Math.PI)*1.5,jt(F.z,H.z,yt)])}L.add(Zt(ot,.035,20,4),"#f2e2bd","matte");for(let rt=0;rt<14;rt++){let yt=ot[rt],zt=ot[rt+1],et=V[rt%5];C.push(...yt,...zt,(yt[0]+zt[0])/2,(yt[1]+zt[1])/2-.95,(yt[2]+zt[2])/2);for(let pt=0;pt<3;pt++)U.push(et.r,et.g,et.b)}for(let rt of[F,H])L.add(dt(.14,.18,Y+1.5,8),"#d9b75a","paint",[rt.x,it-Y/2-.5,rt.z])};for(let $ of[-50,-36,14,34,48])z($,7.6);let Z=new ve;Z.setAttribute("position",new Wt(C,3)),Z.setAttribute("color",new Wt(U,3)),Z.computeVertexNormals(),i.add(new te(Z,mn.two));let J=Bn(256,256,($,Y)=>{$.fillStyle="#fff3da",$.fillRect(0,0,Y,Y),$.fillStyle="#e8432f";for(let F=0;F<2;F++){$.beginPath();let H=30+F*100;$.moveTo(H,24),$.lineTo(H+50,24),$.lineTo(H+110,128),$.lineTo(H+50,232),$.lineTo(H,232),$.lineTo(H+60,128),$.fill()}}),K=new Se({map:J,roughness:.7}),nt=-99;for(let $=0;$<n.n;$++){let Y=$*n.ds;if(Math.abs(n.ks[$])<.021||n.bridge[$]||Y-nt<9||v(Y)||n.def.arches.some(rt=>Math.abs(rt*n.L-Y)<7))continue;nt=Y;let F=-Math.sign(n.ks[$]),H=M(Y,F*(n.hw+6.1)),it=n.pos(Y-16,0),ot=new te($y(),K);ot.position.set(H.x,H.y+1.75,H.z),ot.lookAt(it.x,H.y+1.75,it.z),F>0&&(ot.scale.x=-1),ot.castShadow=!0,i.add(ot),L.add(dt(.13,.15,2.6,8),"#6e4a2c","matte",[H.x,H.y+.6,H.z]),L.add(dt(.13,.15,2.6,8),"#6e4a2c","matte",[H.x,H.y+.6,H.z])}let G=[];for(let $=20;$<n.L-10;$+=s.night?21:34){if(n.bridge[Math.floor($/n.ds)]||v($))continue;let Y=($/21|0)%2?1:-1,F=M($,Y*(n.hw+5.9));L.add(dt(.1,.14,3.2,8),"#6e4a2c","matte",[F.x,F.y+1.3,F.z]),L.add(dt(.42,.2,.5,9),"#3c2a20","matte",[F.x,F.y+3,F.z]),(s.night||s.name==="Zonsondergang")&&G.push([F.x,F.y+3.25,F.z])}if(G.length){let $=new Ve(1,1),Y=new En($,new Oe({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uT:Ne,uN:{value:a.noise}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);ph=o.x;vec4 q=modelViewMatrix*o;q.xy+=vec2(position.x*2.6,(position.y+.32)*3.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT;uniform sampler2D uN;void main(){vec2 p=v-vec2(.5,.18);float n=texture2D(uN,vec2(v.x*.35+ph,v.y*.3-uT*.75)).r-.5;p.x+=n*p.y*.7;float w=.17*(1.-smoothstep(0.,.62,p.y));float f=smoothstep(w,w*.2,abs(p.x))*smoothstep(-.1,.05,p.y)*smoothstep(.62,.1,p.y);float g=exp(-length(p-vec2(0.,.08))*6.5)*.42*smoothstep(.5,.3,length(v-.5));vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.82,.35),f);gl_FragColor=vec4(c*(f*3.+g),1.);}"}),G.length),F=new re;G.forEach((H,it)=>Y.setMatrixAt(it,F.makeTranslation(...H))),Y.computeBoundingSphere(),Y.boundingSphere.radius+=4,Y.renderOrder=4,i.add(Y)}if(G.length){let $=new Ve(1,1).rotateX(-Math.PI/2),Y=new Oe({transparent:!0,depthWrite:!1,blending:yn,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:Ne,k:{value:s.night?.5:.16}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv-.5;ph=instanceMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT,k;void main(){float d=smoothstep(.5,0.,length(v));gl_FragColor=vec4(vec3(1.,.5,.16)*d*d*k*(.85+.15*sin(uT*9.+ph)),1.);}"}),F=new En($,Y,G.length),H=new re;G.forEach((it,ot)=>{F.setMatrixAt(ot,H.makeScale(17,1,17).setPosition(it[0],it[1]-2.75,it[2]))}),F.computeBoundingSphere(),F.renderOrder=2,i.add(F)}i.add(L.mesh())}if(s.rays){let C=new Ve(1,1),U=new Oe({transparent:!0,depthWrite:!1,side:Ce,blending:yn,uniforms:{uT:Ne,c:{value:$e(s.sun).multiplyScalar(s.rays*.3)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),L=[];for(let nt=0;nt<34;nt++){let G=jt(.05,.98,nt/34)*n.L+r()*8,$=M(G,(r()<.5?-1:1)*(r()*n.hw*1.6+1));n.bridge[Math.floor(n.wrap(G)/n.ds)]||v(G)||L.push($)}let V=new En(C,U,L.length),z=new re,Z=h.clone(),J=new D(1,0,0).cross(Z).normalize(),K=Z.clone().cross(J).negate();L.forEach((nt,G)=>{let $=2.5+r()*3.5,Y=r()*Math.PI,F=J.clone().applyAxisAngle(Z,Y),H=F.clone().cross(Z);z.makeBasis(F.multiplyScalar($),Z.clone().multiplyScalar(26),H).setPosition(nt.x+Z.x*10,nt.y+Z.y*10,nt.z+Z.z*10),V.setMatrixAt(G,z)}),V.frustumCulled=!1,V.renderOrder=5,i.add(V)}{let C=s.night?420:200,U=new ve,L=new Float32Array(C*3);for(let Z=0;Z<C*3;Z++)L[Z]=r();U.setAttribute("position",new en(L,3));let V=new Oe({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uT:Ne,cam:{value:new D},px:{value:1},c:{value:s.night?new kt(1.5,2.6,.5):$e(s.sun).multiplyScalar(.5)},nt:{value:s.night?1:0}},vertexShader:"uniform float uT,px,nt;uniform vec3 cam;varying float al;void main(){vec3 b=vec3(70.,nt>.5?15.:24.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*2.,sin(uT*.7+position.x*50.)*1.2,cos(uT*.4+position.z*45.)*2.);p=mod(p-cam,b)-b*.5+cam;p.y=mod(position.y*b.y+sin(uT+position.x*30.),b.y)+cam.y-4.;vec4 q=viewMatrix*vec4(p,1.);al=(nt>.5?pow(sin(uT*1.6+position.x*80.)*.5+.5,2.):.5)*smoothstep(35.,20.,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=px*(nt>.5?.34:.11)/-q.z;}",fragmentShader:"varying float al;uniform vec3 c;void main(){float d=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(c*(d*d)*al,1.);}"}),z=new us(U,V);z.frustumCulled=!1,z.renderOrder=6,i.add(z),o.push((Z,J,K)=>{V.uniforms.cam.value.copy(J.position),V.uniforms.px.value=K/(2*Math.tan(J.fov*Math.PI/360))})}{let C=[];for(let L=0;L<3;L++)for(let V=0;V<5;V++){let z=["#ff4b3a","#2f9df0","#ffc62e"][(L+V)%3],Z=["#2f7de0","#ffcf3c","#22a86b"][(L+V)%3],J=new At;J.add(k(10),z,"matte",[0,0,0],[0,0,0],[.28,.26,.62]),J.add(k(10),z,"matte",[0,.14,.6],[0,0,0],.25),J.add(Le(.12,.3,8),"#2a2024","matte",[0,.1,.9],[1.9,0,0]),J.add($t(.22,.05,1,.02,1),Z,"matte",[0,0,-.95]);let K=J.mesh(!1),nt=[-1,1].map(G=>{let $=new At;$.add($t(1,.05,.5,.02,1),Z,"matte",[G*.5,0,0]),$.add($t(.55,.05,.36,.02,1),z,"matte",[G*1.1,0,-.08]);let Y=$.mesh(!1);return K.add(Y),[Y,G]});i.add(K),C.push([K,nt,L,V])}let U=[[10,20,-40,34],[120,26,170,44],[120,34,-80,38]];o.push((L,V)=>{let z=Ne.value;for(let[Z,J,K,nt]of C){let[G,$,Y,F]=U[K],H=-z*.28+nt*.17+K*2,it=F+nt%2*3;Z.position.set(G+Math.cos(H)*it,$+Math.sin(z*.8+nt)*1.2+nt*.5,Y+Math.sin(H)*it),Z.rotation.set(0,-H+Math.PI,0),Z.rotateZ(-.3);for(let[ot,rt]of J)ot.rotation.z=rt*Math.sin(z*9+nt*1.3)*.75}})}let N=new xs(s.sun,s.sunI);N.castShadow=!0,N.shadow.mapSize.set(2048,2048),Object.assign(N.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),N.shadow.bias=-6e-4,N.shadow.normalBias=.07,N.shadow.radius=1.6,i.add(N,N.target,new lr(s.hemiS,s.hemiG,s.hemiI));let q=new D;return o.push((C,U,L,V)=>{V&&(q.set(Math.round(V.x/2)*2,V.y,Math.round(V.z/2)*2),N.target.position.copy(q),N.position.copy(q).addScaledVector(h,130))}),{group:i,update:(C,U,L,V)=>{for(let z of o)z(C,U,L,V)},sun:N,mats:m}}var zs=(n,t)=>t[n()*t.length|0],_m,$y=()=>_m||(_m=new ii(2.1,2.1,.16));function ym(n,t,e,i,s,r,a){let o=Math.cos(r),l=Math.sin(r),h=(c,f,d)=>[t+(c*o+d*l)*s,e+f*s,i+(-c*l+d*o)*s],u="#c8b88f",p=(c,f,d,x=u,m="stone",g=[0,r,0])=>n.add(c,x,m,h(...f),g,(Array.isArray(d)?d:[d,d,d]).map(_=>_*s));p(k(18),[0,.95,-.1],[1.15,1,1]),p(k(18),[0,1.85,.35],[1.05,.62,.85]);for(let c of[-1,1])p(k(14),[c*.6,2.4,.35],.38),p(k(12),[c*.66,2.45,.62],.2,a.night?"#39ffd0":"#ffcf3c",a.night?"glow":"paint"),p(k(12),[c*1.05,.5,.25],[.5,.55,.75]),p(On(.2,.7,8),[c*.72,.75,.85],1),p(k(10),[c*.78,.15,1.15],[.36,.16,.42]);n.add(Le(.5,1.1,16),"#e0a93a","metal",h(0,1.62,1.75),Ms(-l,-.25,-o),[s,s,s]),n.add(qt(.5,.07,20),"#f0c050","metal",h(0,1.76,2.28),Ms(l,.25,o).multiply(new Ie().setFromAxisAngle(new D(1,0,0),Math.PI/2)),[s,s,s])}var rn=n=>new kt(n),an=(n,t)=>t[n()*t.length|0];function Zy(n){n.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+n.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),n.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;uniform float uT;
`+n.fragmentShader,n.uniforms.uN={value:Mo().noise},n.uniforms.uT=Ne}var Jy=0;function Si(n,t="",e="",i=""){let s=new Se(n),r="wm"+(i||Jy++);return s.onBeforeCompile=a=>{Zy(a),t&&(a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t)),e&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e))},s.customProgramCacheKey=()=>r,s}var gr="vec2 cq=vW.xz*.085+vW.y*.03;vec2 cw=(texture2D(uN,cq*.5+uT*.012).rg-.5)*.7;float c1=texture2D(uN,cq+cw+uT*vec2(.014,.01)).r,c2=texture2D(uN,cq*1.17-cw-uT*vec2(.011,.016)).r;float cau=pow(1.-abs(c1-c2)*2.2,11.)*clamp(vWN.y*1.2,0.,1.);",ca=class{constructor(t,e,i){Object.assign(this,{T:t,m:e,W:new je,up:[],r:Ye(i),tx:Mo(),sunDir:new D(...e.dir).normalize(),inst:{},haz:[]}),this.mats={matte:mn.matte,glow:mn.glow,paint:mn.paint,metal:mn.metal,flat:mn.flat,two:mn.two}}add(...t){this.W.add(...t)}mesh(t,e=!0){let i=new je,s=t.geos();for(let r in s){let a=new te(s[r],this.mats[r]);a.castShadow=e&&r!=="glow",a.receiveShadow=r!=="glow",i.add(a)}return i}put(t,e,i,s,r=1,a=0,o=null,l=1){(this.inst[t]=this.inst[t]||[]).push([e,i,s,r,a,o,l])}flush(t,e,i={}){let s=e instanceof At?Object.entries(e.geos()):e,r={},a=i.cell||95;for(let p of this.inst[t]||[]){let c=Math.floor(p[0]/a)+"_"+Math.floor(p[2]/a);(r[c]=r[c]||[]).push(p)}let o=new re,l=new Ie,h=new D(0,1,0),u=new kt;for(let p of Object.values(r))for(let[c,f]of s){let d=new En(f,this.mats[c],p.length),x=!i.tint||i.tint.includes(c);p.forEach((m,g)=>{o.compose(new D(m[0],m[1],m[2]),l.setFromAxisAngle(h,m[4]),new D(m[3],m[3]*m[6],m[3])),d.setMatrixAt(g,o),d.setColorAt(g,u.set(x&&m[5]||"#fff"))}),d.castShadow=i.cast!==!1&&c!=="glow",d.receiveShadow=i.recv!==!1&&c!=="glow",d.computeBoundingSphere(),this.W.add(d)}}place(t,e){let i=this.T.pos(t,e);return i.y=this.T.height(i.x,i.z),i}start(t,e=45,i=32){return this.T.wrap(t+e)<e+i}bridge(t){return this.T.bridge[Math.floor(this.T.wrap(t)/this.T.ds)%this.T.n]}inLog(t,e=.006){let i=this.T.wrap(t)/this.T.L;return i>this.T.def.log[0]-e&&i<this.T.def.log[1]+e}scatter(t,e,i,s,r,a={}){let{T:o,r:l}=this,h=[],u=0,p=0;for(;u<t&&p++<t*14;){let c=l()*o.L,f=l()<.5?-1:1,d=this.place(c,f*(o.hw+e+Math.pow(l(),s)*i)),x=Math.abs(o.dst(d.x,d.z));if(!(x<o.hw+e-.4||this.start(c)&&x<o.hw+(a.start||15)||a.low!=null&&d.y<a.low||this.blocked(d.x,d.z,a.size||1))){if(a.gap){if(h.some(m=>(m[0]-d.x)**2+(m[1]-d.z)**2<a.gap*a.gap))continue;h.push([d.x,d.z])}r(d.x,d.y,d.z,x,c,f),u++}}return u}block(t,e,i){(this.bl=this.bl||[]).push([t,e,i])}blocked(t,e,i){return(this.bl||[]).some(s=>(s[0]-t)**2+(s[1]-e)**2<(s[2]+i)**2)}spot(t,e,i){let s=this.place(t*this.T.L,e),r=Math.abs(this.T.dst(s.x,s.z));r<this.T.hw+i&&console.warn("decor te dicht bij de baan",t,e,r|0),this.block(s.x,s.z,i),s.a=Math.atan2(-s.tz*-Math.sign(e)*-1,s.tx*-Math.sign(e));let a=this.T.pos(t*this.T.L,0);return s.a=Math.atan2(a.x-s.x,a.z-s.z),s}terrain(t,e){let{T:i}=this,s=i.G+1,r=new Float32Array(s*s*3),a=new Float32Array(s*s*3),o=[],l=new kt,h=(c,f)=>i.h[we(f,0,s-1)*s+we(c,0,s-1)];for(let c=0;c<s;c++)for(let f=0;f<s;f++){let d=c*s+f,x=i.ox+f*i.cell,m=i.oz+c*i.cell,g=i.h[d];r[d*3]=x,r[d*3+1]=g,r[d*3+2]=m,t(l,x,m,g,Math.abs(i.dist[d]),Math.hypot(h(f+1,c)-h(f-1,c),h(f,c+1)-h(f,c-1))/(2*i.cell)),a[d*3]=l.r,a[d*3+1]=l.g,a[d*3+2]=l.b,f<s-1&&c<s-1&&o.push(d,d+s,d+1,d+1,d+s,d+s+1)}let u=new ve;u.setAttribute("position",new en(r,3)),u.setAttribute("color",new en(a,3)),u.setIndex(o),u.computeVertexNormals();let p=new te(u,e);p.receiveShadow=!0,this.add(p)}ribbon(t,e,i,s={}){let{T:r}=this,a=[];for(let[d,x,m]of t)a.push(d===null?[0,x,m]:[-r.hw+d,x,m]);if(!s.open)for(let d=t.length-2;d>=0;d--)a.push([-a[d][0],a[d][1],1-a[d][2]]);let o=[],l=[],h=[],u=r.n,p=a.length;for(let d=0;d<=u;d++){let x=r.pos(d*r.ds,0),m=r.py[d%u];for(let[g,_,y]of a)o.push(x.x-x.tz*g,m+_,x.z+x.tx*g),l.push(y,d/u*i);if(d<u&&(s.all||!r.bridge[d]))for(let g=0;g<p-1;g++){let _=d*p+g;h.push(_,_+1,_+p,_+1,_+p+1,_+p)}}let c=new ve;c.setAttribute("position",new Wt(o,3)),c.setAttribute("uv",new Wt(l,2)),c.setIndex(h),c.computeVertexNormals();let f=new te(c,e);return f.receiveShadow=!0,this.add(f),f}road(t,e={}){this.ribbon([[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],t,Math.round(this.T.L/(e.every||15)),e)}normal(t,e){let i=this.tx.normal.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}deck(t){let{T:e}=this,i=new At,s=new At,r=[],a=Ye(9);for(let l=0;l<e.n;l++)if(e.bridge[l]){r.push(l);for(let h=0;h<2;h++){let u=(l+h*.5)*e.ds,p=e.pos(u,0),c=e.at(e.py,u),f=Math.atan2(p.tx,p.tz);if(s.add($t(e.hw*2+1.3,.26,t.gap||.94,t.round||.05,t.round?2:1),t.deck[(l*2+h)%t.deck.length],t.mat||"matte",[p.x,c-.09+a()*.02,p.z],[0,f,0],1,(d,x,m,g)=>.75+g*.25),t.edge)for(let d of[-1,1]){let x=e.pos(u,d*(e.hw+.3));s.add($t(.3,.14,.8,.05,1),t.edge[(l*2+h)%t.edge.length],t.edgeMat||"paint",[x.x,c+.08,x.z],[0,f,0])}}}let o=[];for(let l of r){if(l%3)continue;let h=l*e.ds,u=e.py[l],p=e.pos(h,0),c=Math.atan2(p.tx,p.tz);i.add(dt(.22,.26,e.hw*2+1.4,8),t.beam,t.mat||"matte",[p.x,u-.4,p.z],[0,c,Math.PI/2]);for(let f of[-1,1]){let d=e.pos(h,f*(e.hw+.45)),x=1.5;if(i.add(dt(.15,.18,x,8),t.post,t.mat||"matte",[d.x,u+x/2-.3,d.z]),i.add(k(10),t.tip[(l/3|0)%t.tip.length],t.tipMat||"paint",[d.x,u+1.32,d.z],[0,0,0],.27),o.push([f,l,d.x,u,d.z]),l%12===0){let m=Math.max(1,u-e.height(d.x,d.z)+1);i.add(dt(.34,.5,m,10),t.post,t.mat||"matte",[d.x,u-.4-m/2,d.z])}}}for(let l of[-1,1]){let h=o.filter(u=>u[0]===l);for(let u=0;u<h.length-1;u++){if(h[u+1][1]-h[u][1]>4)continue;let p=h[u],c=h[u+1];for(let f of[1.05,.55])i.add(Zt([0,.25,.5,.75,1].map(d=>[jt(p[2],c[2],d),jt(p[3],c[3],d)+f-Math.sin(d*Math.PI)*(t.sag??.2),jt(p[4],c[4],d)]),.07,6,5),t.rail,t.railMat||"matte")}}this.add(this.mesh(i),this.mesh(s))}gate(t){let{T:e,r:i}=this,s=new At,r=e.py[0],a=e.pos(0,0),o=Math.atan2(a.tx,a.tz);for(let d of[-1,1]){let x=e.pos(0,d*(e.hw+2.1));t.post(s,x.x,r,x.z,d)}for(let d of[7.1,9.7])s.add(dt(.22,.22,e.hw*2+5,10),t.bar,t.barMat||"paint",[a.x,r+d,a.z],[0,o,Math.PI/2]);let l=[];for(let d of[-1,1])for(let x=0;x<2;x++){let m=-24+x*44,g=Math.atan2(e.at(e.tx,m),e.at(e.tz,m));for(let _=0;_<3;_++){let y=e.pos(m,d*(e.hw+8+_*1.9)),M=e.at(e.py,m)-.4;s.add($t(1.9,1+_*.9,17,.12,2),t.seat[_%t.seat.length],t.seatMat||"matte",[y.x,M+(1+_*.9)/2,y.z],[0,g,0]),t.trim&&s.add($t(.2,.16,17.1,.05,1),t.trim,t.trimMat||"glow",[y.x-Math.cos(g)*d*0,M+1+_*.9,y.z],[0,g,0]);for(let w=0;w<9;w++){if(i()<.14)continue;let b=e.pos(m-7.4+w*1.85,d*(e.hw+8+_*1.9));l.push([b.x,M+1+_*.9,b.z,i()])}}for(let _ of[-8.3,8.3]){let y=e.pos(m+_,d*(e.hw+12.9));s.add(dt(.2,.2,8,8),t.bar,"paint",[y.x,r+3.8,y.z]);let M=e.pos(m+_,d*(e.hw+7));s.add(dt(.2,.2,6.4,8),t.bar,"paint",[M.x,r+3,M.z])}for(let _=0;_<9;_++){let y=e.pos(m-8+_*2,d*(e.hw+10));s.add($t(7.4,t.roofH||.2,2.02,t.roofH?.3:.06,t.roofH?3:1),t.roof[_%t.roof.length],t.roofMat||"matte",[y.x,r+7,y.z],[0,g,d*-.24])}}this.add(this.mesh(s));let h=Bn(1024,180,(d,x,m)=>{d.scale(.5,.5),x*=2,m*=2;let g=d.createLinearGradient(0,0,0,m);g.addColorStop(0,t.ban[0]),g.addColorStop(1,t.ban[1]),d.fillStyle=g,d.fillRect(0,0,x,m),t.deco&&t.deco(d,x,m),d.font="700 232px Fredoka,sans-serif",d.textAlign="center",d.textBaseline="middle",d.lineJoin="round",d.lineWidth=34,d.strokeStyle=t.ban[2],d.strokeText("TOETERTOER",x/2,m/2+8),d.fillStyle=t.ban[3],d.fillText("TOETERTOER",x/2,m/2+8)});h.wrapS=h.wrapT=Kn;for(let d of[0,1]){let x=new te(new Ve(e.hw*2+3,2.6,20,1),new Se({map:h,roughness:.8,emissive:"#ffffff",emissiveMap:h,emissiveIntensity:t.lit||0})),m=x.geometry.attributes.position;for(let _=0;_<m.count;_++)m.setZ(_,Math.cos(m.getX(_)*1.3)*.1);let g=e.pos(d?.32:-.32,0);x.position.set(g.x,r+8.4,g.z),x.rotation.y=o+(d?0:Math.PI),x.castShadow=!d,this.add(x)}{let d=Bn(512,64,(m,g,_)=>{for(let y=0;y<16;y++)for(let M=0;M<2;M++)m.fillStyle=(y+M)%2?t.line[0]:t.line[1],m.fillRect(y*32,M*32,32,32)}),x=new te(new Ve(e.hw*2,1.9).rotateX(-Math.PI/2),new Se({map:d,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));x.position.set(a.x,r+.085,a.z),x.rotation.y=o,x.receiveShadow=!0,this.add(x)}let u=new At;u.add(new ci(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),u.add(k(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]),t.fan(u);let p=new Se({vertexColors:!0,roughness:.7});p.onBeforeCompile=d=>{d.uniforms.uT=Ne,d.vertexShader=`uniform float uT;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)},p.customProgramCacheKey=()=>"fans";let c=new En(u.geos().matte,p,l.length),f=new re;l.forEach((d,x)=>{f.makeRotationY(Math.atan2(a.x-d[0],0)).setPosition(d[0],d[1],d[2]),c.setMatrixAt(x,f),c.setColorAt(x,rn(t.fans[d[3]*99%t.fans.length|0]))}),c.castShadow=!0,c.computeBoundingSphere(),this.add(c)}flags(t,e,i,s="paint"){let{T:r}=this,a=[],o=[],l=new At,h=t.map(rn);for(let p of i){let f=r.pos(p,-(r.hw+2.4)),d=r.pos(p,r.hw+2.4),x=r.at(r.py,p)+7.6,m=[];for(let g=0;g<=14;g++){let _=g/14;m.push([jt(f.x,d.x,_),x-Math.sin(_*Math.PI)*1.5,jt(f.z,d.z,_)])}l.add(Zt(m,.035,20,4),"#f2e2bd","matte");for(let g=0;g<14;g++){let _=m[g],y=m[g+1],M=h[g%h.length];a.push(..._,...y,(_[0]+y[0])/2,(_[1]+y[1])/2-.95,(_[2]+y[2])/2);for(let w=0;w<3;w++)o.push(M.r,M.g,M.b)}for(let g of[f,d])l.add(dt(.14,.18,7.6+1.5,8),e,s,[g.x,x-7.6/2-.5,g.z])}let u=new ve;u.setAttribute("position",new Wt(a,3)),u.setAttribute("color",new Wt(o,3)),u.computeVertexNormals(),this.add(new te(u,mn.two),this.mesh(l))}signs(t,e,i,s=0){let{T:r}=this,a=new At,o=Bn(256,256,(p,c)=>{p.fillStyle=t,p.fillRect(0,0,c,c),p.fillStyle=e;for(let f=0;f<2;f++){p.beginPath();let d=30+f*100;p.moveTo(d,24),p.lineTo(d+50,24),p.lineTo(d+110,128),p.lineTo(d+50,232),p.lineTo(d,232),p.lineTo(d+60,128),p.fill()}}),l=new Se({map:o,roughness:.6,emissive:"#fff",emissiveMap:o,emissiveIntensity:s}),h=new ii(2.1,2.1,.16),u=-99;for(let p=0;p<r.n;p++){let c=p*r.ds;if(Math.abs(r.ks[p])<.021||r.bridge[p]||c-u<9||this.inLog(c))continue;u=c;let f=-Math.sign(r.ks[p]),d=this.place(c,f*(r.hw+6.1)),x=r.pos(c-16,0),m=new te(h,l);m.position.set(d.x,d.y+1.75,d.z),m.lookAt(x.x,d.y+1.75,x.z),f>0&&(m.scale.x=-1),m.castShadow=!0,this.add(m),a.add(dt(.13,.15,2.6,8),i,"paint",[d.x,d.y+.6,d.z])}this.add(this.mesh(a))}motes(t){let{r:e,up:i}=this,s=t.n,r=new ve,a=new Float32Array(s*3);for(let h=0;h<s*3;h++)a[h]=e();r.setAttribute("position",new en(a,3));let o=new Oe({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uT:Ne,cam:{value:new D},px:{value:1},c:{value:rn(t.col).multiplyScalar(t.k||1)},sz:{value:t.size},rs:{value:t.rise||0},ring:{value:t.ring?1:0}},vertexShader:"uniform float uT,px,sz,rs;uniform vec3 cam;varying float al;varying float id;void main(){vec3 b=vec3(70.,26.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*1.6,uT*rs*(.6+position.x*.8),cos(uT*.4+position.z*45.)*1.6);p=mod(p-cam+vec3(0.,6.,0.),b)-vec3(b.x*.5,0.,b.z*.5)+cam-vec3(0.,6.,0.);vec4 q=viewMatrix*vec4(p,1.);al=smoothstep(35.,20.,-q.z)*smoothstep(.5,2.5,-q.z);id=fract(position.x*91.);gl_Position=projectionMatrix*q;gl_PointSize=min(px*sz*(.5+id)/-q.z,60.);}",fragmentShader:"varying float al,id;uniform vec3 c;uniform float ring;void main(){vec2 q=gl_PointCoord-.5;float l=length(q);float d=smoothstep(.5,0.,l);d*=d;if(ring>.5)d=smoothstep(.5,.44,l)*(.1+.9*smoothstep(.3,.47,l))+smoothstep(.12,.04,length(q+vec2(.16,.16)))*.9;gl_FragColor=vec4(c*d*al,1.);}"}),l=new us(r,o);l.frustumCulled=!1,l.renderOrder=6,this.add(l),i.push((h,u,p)=>{o.uniforms.cam.value.copy(u.position),o.uniforms.px.value=p/(2*Math.tan(u.fov*Math.PI/360))})}rays(t,e){let{T:i,r:s,sunDir:r}=this,a=new Ve(1,1),o=new Oe({transparent:!0,depthWrite:!1,side:Ce,blending:yn,uniforms:{uT:Ne,c:{value:rn(this.m.sun).multiplyScalar(t)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),l=[];for(let f=0;f<e;f++)l.push(this.place(f/e*i.L+s()*8,(s()<.5?-1:1)*(s()*i.hw*2.6+1)));let h=new En(a,o,l.length),u=new re,p=r.clone(),c=new D(1,0,0).cross(p).normalize();l.forEach((f,d)=>{let x=2.5+s()*4.5,m=c.clone().applyAxisAngle(p,s()*Math.PI),g=m.clone().cross(p);u.makeBasis(m.multiplyScalar(x),p.clone().multiplyScalar(34),g).setPosition(f.x+p.x*13,f.y+p.y*13,f.z+p.z*13),h.setMatrixAt(d,u)}),h.frustumCulled=!1,h.renderOrder=5,this.add(h)}hazard(t,e,i={}){let s=this.mesh(e);this.add(s),this.haz.push({s:t*this.T.L,g:s,amp:this.T.hw-1.5,w:i.w||.8,ph:t*40,hop:i.hop||0,spin:i.spin||0,say:i.say||"Oei!",face:i.face})}done(){let{m:t,W:e,up:i,sunDir:s}=this,r=new xs(t.sun,t.sunI);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),r.shadow.bias=-6e-4,r.shadow.normalBias=.07,r.shadow.radius=1.6,e.add(r,r.target,new lr(t.hemiS,t.hemiG,t.hemiI));let a=new D;return i.push((o,l,h,u)=>{u&&(a.set(Math.round(u.x/2)*2,u.y,Math.round(u.z/2)*2),r.target.position.copy(a),r.position.copy(a).addScaledVector(s,130))}),{group:e,update:(o,l,h,u)=>{for(let p of i)p(o,l,h,u)},sun:r,mats:this.mats,haz:this.haz}}};var bs=(n=20,t=1.571)=>new Un(1,n,Math.round(n*.5),0,Mt,0,t),ks=(n,t,e)=>new Ie().setFromEuler(new _n(n,t,e));function jc(n,t,e,i,s,r,a="paint",o=1){let l=new Yi(t.map(h=>new D(...h)));for(let h=0;h<i;h++){let u=[0,.5,1].map(p=>l.getPoint((h+p)/i).toArray());n.add(Zt(u,e,2,9),h%2?s:r,a)}for(let h of[0,1])n.add(k(9),h&&(i-1)%2?s:r,a,l.getPoint(h).toArray(),[0,0,0],e)}function bm(n,t){let e=new ca(n,t,101),{r:i,up:s,mats:r}=e,a=r.cry=new Se({vertexColors:!0,roughness:.12,flatShading:!0,envMapIntensity:1.6});a.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*1.15;`)},a.customProgramCacheKey=()=>"cry",r.moon=Si({vertexColors:!0,roughness:.95,flatShading:!0},"float n1=texture2D(uN,vW.xz*.09+vW.y*.07).r;diffuseColor.rgb*=.6+n1*.8;","","moonrock"),r.glass=new si({color:"#bfe9ff",roughness:.03,transparent:!0,opacity:.24,envMapIntensity:3,clearcoat:1,depthWrite:!1,emissive:"#3fc8ff",emissiveIntensity:.16});{let p=rn("#7d74ad"),c=rn("#a79bd0"),f=rn("#4f4680"),d=rn("#d7cdf0"),x=rn("#2a2258");e.terrain((m,g,_,y,M,w)=>{m.copy(p).lerp(c,nn(g*.03,_*.03,3)*1.3-.1),m.lerp(f,_e(.35,.9,w)*.8),m.lerp(d,_e(.55,.75,nn(g*.07+3,_*.07,3))*.5),m.lerp(f,_e(60,120,M)*.4),m.lerp(x,_e(-3,-14,y))},Si({vertexColors:!0,roughness:.96,envMapIntensity:.5},`float na=texture2D(uN,vW.xz*.03).r,nb=texture2D(uN,vW.xz*.14).r,nc=texture2D(uN,vW.xz*.7).r;diffuseColor.rgb*=(.55+nb*.75)*(.62+nc*.72);
   vec2 g=vW.xz*.16;vec2 ci=floor(g),cf=fract(g);float hh=fract(sin(dot(ci,vec2(12.9,78.2)))*4375.5);vec2 cc=vec2(.5)+(vec2(fract(hh*7.3),fract(hh*13.7))-.5)*.4;float cr=.10+.18*fract(hh*3.1),cd=length(cf-cc)/cr;float on=step(.45,hh)*smoothstep(.5,.9,vWN.y);diffuseColor.rgb*=mix(1.,cd<1.?.62+.25*dot(normalize(cf-cc+.001),vec2(-.7,-.7)):1.+.35*smoothstep(1.35,1.,cd),on);`,"float dp=smoothstep(-9.,-27.,vW.y);float vn=texture2D(uN,vW.xz*.045+uT*.004).r;totalEmissiveRadiance+=vec3(.02,.85,.95)*dp*pow(smoothstep(.35,.65,vn),2.)*1.6+vec3(.5,.05,.9)*dp*.35;","maan"))}{let p=c=>Bn(512,1024,(f,d,x)=>{let m=Ye(4);if(f.fillStyle=c?"#000":"#39405f",f.fillRect(0,0,d,x),!c){for(let g=0;g<8;g++)for(let _=0;_<4;_++){let y=d*.07+_*d*.215,M=g*x/8;f.fillStyle=["#3f4769","#454e72","#3a4262","#414a6c"][m()*4|0],f.fillRect(y+2,M+2,d*.215-4,x/8-4),f.fillStyle="rgba(190,210,255,.13)",f.fillRect(y+2,M+2,d*.215-4,3),f.fillStyle="rgba(0,0,10,.35)",f.fillRect(y+2,M+x/8-5,d*.215-4,3);for(let[w,b]of[[9,9],[d*.215-12,9],[9,x/8-13],[d*.215-12,x/8-13]])f.fillStyle="#232842",f.beginPath(),f.arc(y+w,M+b,3.4,0,Mt),f.fill(),f.fillStyle="#8f9cc8",f.beginPath(),f.arc(y+w-1,M+b-1,1.6,0,Mt),f.fill()}for(let g=0;g<260;g++){f.strokeStyle=`rgba(${m()>.5?"200,215,255":"10,12,30"},.10)`;let _=m()*d,y=m()*x;f.beginPath(),f.moveTo(_,y),f.lineTo(_+(m()-.5)*16,y+20+m()*70),f.stroke()}}for(let g of[0,1]){let _=g?d*.934:0,y=d*.066;c||(f.fillStyle="#e9edfb",f.fillRect(_,0,y,x));for(let M=0;M<16;M++){let w=M*x/16;f.fillStyle=c?M%2?"#ff3fa8":"#21d8ff":M%2?"#ff5db6":"#45dcff",f.beginPath(),f.roundRect(_+6,w+5,y-12,x/16-10,7),f.fill()}f.fillStyle=c?"#2bd9ff":"#7be9ff",f.fillRect(g?d*.915:d*.078,0,d*.007,x)}for(let g=0;g<4;g++){let _=g*x/4+30;f.fillStyle=c?"#31406a":"#9fb0e6",f.beginPath(),f.moveTo(d*.5-26,_+50),f.lineTo(d*.5,_+20),f.lineTo(d*.5+26,_+50),f.lineTo(d*.5+26,_+66),f.lineTo(d*.5,_+36),f.lineTo(d*.5-26,_+66),f.fill()}});e.road(new Se({map:p(0),emissiveMap:p(1),emissive:"#ffffff",emissiveIntensity:1.15,normalMap:e.normal(4,140),normalScale:new mt(.16,.16),roughness:.66,metalness:.1,side:Ce}))}e.deck({deck:["#4a5378","#3e4668"],gap:.9,round:.08,mat:"matte",edge:["#21d8ff","#ff3fa8"],edgeMat:"glow",beam:"#9aa6d0",post:"#c8d0ee",tip:["#21d8ff","#ff5db6"],tipMat:"glow",rail:"#d6def8",railMat:"metal",sag:0}),e.gate({post:(p,c,f,d,x)=>{p.add(dt(.55,.75,1.2,14),"#e9edfb","paint",[c,f+.2,d]),p.add(dt(.34,.34,11,14),"#dfe5fa","paint",[c,f+5.5,d]);for(let m=0;m<5;m++)p.add(qt(.42,.1,18),m%2?"#ff3fa8":"#21d8ff","glow",[c,f+1.6+m*2.1,d],[Math.PI/2,0,0]);p.add(Xn([[0,0],[.8,.1],[1.1,.9],[.8,1.9],[0,3]],18),"#ff5a4a","paint",[c,f+10.8,d]),p.add(k(12),"#ffe15a","glow",[c,f+13.9,d],[0,0,0],.28),p.add(qt(1.5,.07,26),"#ffe15a","metal",[c,f+11.9,d],[1.3,.3,0])},bar:"#c9d2f2",barMat:"metal",seat:["#5a63a0","#6d77b8"],seatMat:"paint",trim:"#21d8ff",roof:["#e9edfb","#7a5ad0"],roofMat:"paint",ban:["#3a2a8a","#1a1650","#0a0830","#7df0ff"],lit:.5,deco:(p,c,f)=>{let d=Ye(8);for(let x=0;x<120;x++)p.fillStyle=an(d,["#fff","#ffe15a","#ff8fd0"]),p.beginPath(),p.arc(d()*c,d()*f,1+d()*4,0,Mt),p.fill()},line:["#10142c","#f2f6ff"],fans:["#8df05a","#4fd8e8","#ff8fd0","#ffcb3d","#b98cff","#ff9a4d"],fan:p=>{p.add(k(8),"#ffffff","matte",[0,1.2,.3],[0,0,0],.24),p.add(k(7),"#1c1420","matte",[0,1.22,.47],[0,0,0],.13);for(let c of[-1,1])p.add(dt(.03,.03,.5,5),"#ffffff","matte",[c*.16,1.62,0],[0,0,c*-.3]),p.add(k(6),"#ffffff","matte",[c*.24,1.9,0],[0,0,0],.1),p.add(new ci(.09,.4,2,5),"#ffffff","matte",[c*.5,1,0],[0,0,c*-.7]);p.add($t(.3,.06,.06,.02,1),"#1c1420","matte",[0,.9,.42])}}),e.flags(["#21d8ff","#ff5db6","#ffe15a","#8df05a","#b98cff"],"#c9d2f2",[-50,-36,14,34,48],"metal"),e.signs("#16183a","#35e0ff","#9aa6d0",.9);{let p=new At,[c,f]=n.def.log.map(v=>v*n.L),d=Math.round((f-c)/5),x=n.hw+3.3;for(let v=0;v<=d;v++){let S=jt(c,f,v/d),A=n.pos(S,0),E=n.at(n.py,S),I=Math.atan2(A.tx,A.tz);p.add(qt(x,.34,40),"#dfe5fa","paint",[A.x,E+.6,A.z],[0,I,0]),p.add(qt(x-.36,.09,40),v%2?"#ff3fa8":"#21d8ff","glow",[A.x,E+.6,A.z],[0,I,0]),p.add(qt(x+.2,.12,30),"#7a5ad0","metal",[A.x,E+.6,A.z],[0,I,0])}for(let v=0;v<7;v++){let S=jt(.02,Math.PI-.02,v/6),A=[];for(let E=0;E<=d*2;E++){let I=jt(c,f,E/d/2),B=n.pos(I,Math.cos(S)*(x+.1));A.push([B.x,n.at(n.py,I)+.6+Math.sin(S)*(x+.1),B.z])}p.add(Zt(A,v%2?.1:.2,d*4,7),v%2?"#9aa6d0":"#e9edfb","metal")}e.add(e.mesh(p));let m=[],g=[],_=Math.round((f-c)/3),y=16;for(let v=0;v<=_;v++){let S=jt(c,f,v/_),A=n.at(n.py,S);for(let E=0;E<=y;E++){let I=jt(.35,Math.PI-.35,E/y),B=n.pos(S,Math.cos(I)*x);if(m.push(B.x,A+.6+Math.sin(I)*x,B.z),v<_&&E<y){let N=v*(y+1)+E;g.push(N,N+y+1,N+1,N+1,N+y+1,N+y+2)}}}let M=new ve;M.setAttribute("position",new Wt(m,3)),M.setIndex(g),M.computeVertexNormals();let w=r.glass.clone();w.side=Ce,w.opacity=.13;let b=new te(M,w);b.renderOrder=4,e.add(b)}let o=(p,c,f,d)=>{let x=new te(bs(32),r.glass);x.position.set(p,c,f),x.scale.setScalar(d),x.renderOrder=4,e.add(x)},l=(p,c,f,d)=>{let x=e.spot(p,c,10*f),m=new At,g=(y,M,w)=>{let b=Math.cos(x.a),v=Math.sin(x.a);return[x.x+(y*b+w*v)*f,x.y-.4+M*f,x.z+(-y*v+w*b)*f]},_=y=>[y*f,y*f,y*f];if(m.add(dt(6.2,6.6,1.6,32),"#dfe5fa","paint",g(0,.6,0),[0,0,0],_(1)),m.add(qt(6.3,.18,40),"#21d8ff","glow",g(0,1.45,0),[Math.PI/2,0,0],_(1)),d===0){o(...g(0,1.3,0),5.9*f),m.add(dt(5.6,5.6,.3,28),"#3fae5a","matte",g(0,1.4,0),[0,0,0],_(1));for(let y=0;y<9;y++){let M=y*2.4,w=1+y*.45;m.add(dt(.14,.2,1.6,7),"#8a6a4a","matte",g(Math.cos(M)*w,2.2,Math.sin(M)*w),[0,0,0],_(1)),m.add(ys(y,1),an(i,["#5fd13e","#8de05a","#ff9ad0"]),"flat",g(Math.cos(M)*w,3.5,Math.sin(M)*w),[0,y,0],_(.95))}}else{m.add(bs(28),"#f4f6ff","paint",g(0,1.3,0),[0,0,0],_(5.4));for(let y=0;y<7;y++){let M=y/7*Mt;m.add(k(14),"#ffcf5a","glow",g(Math.cos(M)*4.72,3.6,Math.sin(M)*4.72),[0,0,0],[.75*f,.75*f,.75*f])}m.add(qt(4.1,.28,34),"#ff5a4a","paint",g(0,4.8,0),[Math.PI/2,0,0],_(1)),m.add(dt(.09,.09,4,6),"#c9d2f2","metal",g(0,8.2,0),[0,0,0],_(1)),m.add(k(10),"#ff3fa8","glow",g(0,10.3,0),[0,0,0],_(.3))}for(let y of[-1,1]){m.add(dt(1.7,1.7,5.5,20),"#e9edfb","paint",g(y*8.2,1.2,0),[0,x.a,Math.PI/2],_(1));for(let M of[-1,1])m.add(qt(1.75,.18,22),"#7a5ad0","metal",g(y*(8.2+M*1.5),1.2,0),[0,x.a+Math.PI/2,0],_(1));m.add(bs(20),"#f4f6ff","paint",g(y*11.6,.6,0),[0,0,0],_(2.9)),m.add(k(12),"#ffcf5a","glow",g(y*11.6,2,2.35),[0,0,0],_(.62))}m.add(dt(.25,.5,4,10),"#9aa6d0","metal",g(-6,1.8,-7),[0,0,0],_(1)),m.add(Xn([[0,0],[1.3,.25],[2.3,1],[2.4,1.05],[1.3,.4],[0,.15]],26),"#f4f6ff","paint",g(-6,4,-7),[.9,x.a,0],_(1)),m.add(dt(.05,.05,2,5),"#ff5a4a","paint",g(-6,4.8,-6),[.9,x.a,0],_(1));for(let y=0;y<3;y++)m.add(dt(.12,.12,2.4,6),"#9aa6d0","metal",g(6+y*3.4,.9,-7),[0,0,0],_(1)),m.add($t(3,.12,2.1,.04,1),"#2338a8","paint",g(6+y*3.4,2.3,-7),[.7,x.a,0],_(1)),m.add($t(3.15,.08,2.25,.04,1),"#dfe5fa","metal",g(6+y*3.4,2.25,-7),[.7,x.a,0],_(1));e.add(e.mesh(m))};l(.035,38,1,0),l(.165,-34,1.1,1),l(.52,-36,1,1),l(.575,36,1.15,0),l(.7,38,1,1),l(.93,36,.9,0);{let p=e.spot(.36,40,15),c=new At,f=p.y-.5;c.add(dt(8,9,1.6,8),"#9aa6d0","paint",[p.x,f+.6,p.z]),c.add(dt(5,5,.2,28),"#2a3052","matte",[p.x,f+1.5,p.z]),c.add(qt(5.2,.16,36),"#ffe15a","glow",[p.x,f+1.5,p.z],[Math.PI/2,0,0]);for(let g=0;g<9;g++)for(let[_,y]of[[-1,-1],[1,-1],[-1,1],[1,1]])c.add($t(.28,2.8,.28,.03,1),"#ff5a4a","paint",[p.x-7.4+_,f+2.6+g*2.7,p.z+y]),_===y&&c.add(dt(.09,.09,3.4,5),"#ffd0c8","metal",[p.x-7.4,f+2.6+g*2.7,p.z+y],[0,0,.63*(g%2?1:-1)]);for(let g of[9,19])c.add($t(3.6,.3,1,.05,1),"#ffe15a","paint",[p.x-4.9,f+g,p.z]);e.add(e.mesh(c));let d=new At;d.add(Xn([[1.1,0],[1.9,2],[2.4,6],[2.5,11],[2.1,16],[1.2,20],[0,23.5]],30),"#f6f8ff","paint",[0,2.6,0]),d.add(Xn([[2.14,0],[1.24,4.05],[0,7.6]],30),"#ff5a4a","paint",[0,18.6,0]);for(let g of[7,13.4])d.add(qt(g>9?2.5:2.42,.16,34),"#21d8ff","glow",[0,g,0],[Math.PI/2,0,0]);for(let g=0;g<4;g++){let _=g/4*Mt+.4,y=Math.cos(_),M=Math.sin(_);d.add($t(2.4,4.4,.35,.14,2),"#ff5a4a","paint",[y*3,3.6,M*3],ks(0,-_,0).multiply(ks(0,0,.42))),d.add(k(16),"#ffcf5a","glow",[y*2.25,15.2,M*2.25],[0,0,0],.55),d.add(qt(.62,.13,18),"#c9d2f2","metal",[y*2.28,15.2,M*2.28],[0,-_+Math.PI/2,0])}d.add(dt(1.1,1.7,1.5,20,!0),"#5a6080","metal",[0,2.2,0]);let x=e.mesh(d);x.position.set(p.x,f+.2,p.z),e.add(x);let m=new te(new ms(1.5,9,16,5,!0).rotateX(Math.PI).translate(0,-4.5,0),new Oe({transparent:!0,depthWrite:!1,blending:yn,side:Ce,uniforms:{uT:Ne},vertexShader:"varying float y;uniform float uT;void main(){y=-position.y/9.;vec3 p=position;p.xz*=1.+.2*sin(uT*40.+p.y*3.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){vec3 c=mix(vec3(1.5,2.,4.),vec3(4.,1.2,.2),smoothstep(0.,.4,y));gl_FragColor=vec4(c*(1.-y),1.);}"}));m.position.y=2,x.add(m),s.push(()=>{let g=(Ne.value+9)%34,_=Math.max(0,g-10);m.visible=g>8.2,x.position.y=f+.2+_*_*3.2,x.visible=_<13,x.position.x=p.x+(g>8.2&&g<11?Math.sin(g*70)*.08:0),_>=13&&g<33&&(m.visible=!1)})}for(let p=0;p<3;p++){let c=new At,f=Ye(p+40);for(let d=0;d<5+p;d++){let x=d*2.4+p,m=(d?1.1:2.6)+f()*1.5,g=d?.35+f()*.35:.06,_=.22+m*.12,y=Ms(Math.cos(x)*g,1,Math.sin(x)*g),M=new D(0,m*.5,0).applyQuaternion(y);c.add(dt(_,_*.75,m,6),"#ffffff","cry",[Math.cos(x)*g*1.2+M.x,M.y-.2,Math.sin(x)*g*1.2+M.z],y);let w=new D(0,m+_*.6,0).applyQuaternion(y);c.add(Le(_,_*1.5,6),"#ffffff","cry",[Math.cos(x)*g*1.2+w.x,w.y-.2+_*.1,Math.sin(x)*g*1.2+w.z],y)}e["kr"+p]=c}let h=["#2fe0ff","#ff4fc0","#8f6bff","#5affb0","#ffb03a"];e.scatter(190,7.4,40,1.6,(p,c,f,d,x)=>e.put("kr"+(i()*3|0),p,c,f,.7+i()*1.1,i()*6,h[(x/n.L*9+i()*1.4|0)%5],.9+i()*.5),{gap:5,low:2});for(let p=0,c=0;p<900&&c<70;p++){let f=-112+(i()-.5)*92,d=224+(i()-.5)*92,x=n.height(f,d);x>-14||(c++,e.put("kr"+(i()*3|0),f,x-.3,d,2+i()*3.5,i()*6,an(i,["#2fe0ff","#5affb0","#8f6bff"]),1+i()*.7))}for(let p=0;p<3;p++){e.flush("kr"+p,e["kr"+p],{cast:!1});let c=new At;c.add(ys(p+60,2),"#ffffff","moon"),e["ro"+p]=c}e.scatter(420,7,52,1.3,(p,c,f,d)=>e.put("ro"+(i()*3|0),p,c-.1,f,.35+i()*i()*(d>22?4.2:1.3),i()*6,an(i,["#8d83bd","#a79ad2","#6f659f","#b9aede"]),.6+i()*.6),{gap:2.5});for(let p=0;p<70;p++){let c=i()*Mt,f=90+i()*190;e.put("as"+p%3,n.cx+Math.cos(c)*f,34+i()*70,n.cz+Math.sin(c)*f,1.5+i()*i()*8,i()*6,an(i,["#8d83bd","#c9a0a8","#6f659f"]),.8)}for(let p=0;p<3;p++)e.flush("ro"+p,e["ro"+p]),e.flush("as"+p,e["ro"+p],{cast:!1,cell:190});{let p=new At;p.add(dt(.11,.17,3,8),"#c9d2f2","metal",[0,1.4,0]),p.add(qt(.5,.09,20),"#ffffff","glow",[0,3.4,0]),p.add(k(10),"#ffffff","glow",[0,3.4,0],[0,0,0],.2);for(let c=18,f=0;c<n.L-8;c+=22,f++){if(e.bridge(c)||e.inLog(c))continue;let d=f%2?1:-1,x=e.place(c,d*(n.hw+5.9));e.put("lamp",x.x,x.y,x.z,1,Math.atan2(x.tx,x.tz),h[f%5])}e.flush("lamp",p,{tint:["glow"]})}{let p=[];for(let f=0;f<4;f++){let d=new At;d.add(Xn([[0,-.5],[1.6,-.35],[3,.1],[1.7,.55],[0,.6]],32),an(i,["#c9d2f2","#b98cff","#8df0c0"]),"paint"),d.add(bs(22),"#9ff3ff","paint",[0,.5,0],[0,0,0],[1.25,1.1,1.25]),d.add(qt(2.55,.1,30),"#5a63a0","metal",[0,.12,0],[Math.PI/2,0,0]);for(let m=0;m<9;m++){let g=m/9*Mt;d.add(k(8),h[m%5],"glow",[Math.cos(g)*2.45,-.12,Math.sin(g)*2.45],[0,0,0],.2)}let x=e.mesh(d,!1);e.add(x),p.push(x)}let c=[[40,26,-30,46],[-120,34,-60,50],[-130,30,170,48],[-20,38,210,52]];s.push(()=>{let f=Ne.value;p.forEach((d,x)=>{let[m,g,_,y]=c[x],M=f*.22+x*2;d.position.set(m+Math.cos(M)*y,g+Math.sin(f*.9+x)*3,_+Math.sin(M*1.3)*y),d.rotation.set(Math.sin(f+x)*.16,f*1.4,Math.cos(f*.8+x)*.16)})})}{let c=new Ve(1,1),f=new Oe({transparent:!0,depthWrite:!1,side:Ce,blending:yn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float a=pow(v.x,3.)*smoothstep(.5,0.,abs(v.y-.5));gl_FragColor=vec4(vec3(1.2,1.7,2.4)*a*2.,1.);}"}),d=[];for(let x=0;x<5;x++){let m=new te(c,f);m.scale.set(46,1.1,1),m.frustumCulled=!1,e.add(m),d.push(m)}s.push((x,m)=>{d.forEach((g,_)=>{let y=(Ne.value*.55+_*1.37)%5.5,M=Math.floor((Ne.value*.55+_*1.37)/5.5),w=M*2.4+_;g.visible=y<1,g.position.set(m.position.x+Math.cos(w)*220+y*120,130-y*60,m.position.z+Math.sin(w)*220),g.rotation.set(0,0,-.46)})})}let u=()=>{let p=new At;p.add(dt(1.15,1.25,.55,26),"#f4f6ff","paint",[0,.45,0]),p.add(qt(1.2,.12,28),"#ff5a4a","paint",[0,.35,0],[Math.PI/2,0,0]),p.add(bs(18),"#2a3052","paint",[0,.7,0],[0,0,0],[.7,.5,.7]);for(let c of[-1,1]){p.add(k(10),"#35e0ff","glow",[c*.24,.98,.52],[0,0,0],.13),p.add(dt(.5,.5,.08,14),"#ffe15a","matte",[c*.9,.12,.8]);for(let f=0;f<6;f++)p.add($t(.9,.04,.07,.02,1),"#ffb03a","matte",[c*.9,.09,.8],[0,f*.52,0])}return p.add(dt(.03,.03,.7,5),"#c9d2f2","metal",[0,1.4,-.2]),p.add(k(8),"#ff3fa8","glow",[0,1.8,-.2],[0,0,0],.13),p};for(let[p,c]of[[.2,.75],[.505,-.9],[.685,.8]])e.hazard(p,u(),{w:c,spin:1,say:"Biep biep!"});return e.motes({n:160,col:"#9fc8ff",size:.1,k:.7}),e.done()}var Ky="vec2 sq=vW.xz*SC;vec2 si=floor(sq),sf=fract(sq)-.5;float sh=fract(sin(dot(si,vec2(12.98,78.23)))*43758.5);float sa=sh*6.283;vec2 sd=vec2(cos(sa),sin(sa));sf+=(vec2(fract(sh*7.1),fract(sh*11.3))-.5)*.35;float sl=clamp(dot(sf,sd),-.2,.2);float sp=smoothstep(.085,.06,length(sf-sd*sl))*step(.42,fract(sh*5.7));vec3 sc2=.5+.5*cos(6.283*(fract(sh*9.3)+vec3(0.,.33,.67)));sc2=sc2*.75+.2;";function Sm(n,t){let e=new ca(n,t,202),{r:i,up:s,mats:r}=e,a=["#ff5d8f","#ffcf3c","#57c9f0","#7fd858","#b98cff","#ff8f4d"];r.sugar=Si({vertexColors:!0,roughness:.55,envMapIntensity:1},"float g1=texture2D(uN,vW.xy*.9+vW.zz*.7).r,g2=fract(sin(dot(floor(vW*26.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb=mix(diffuseColor.rgb*(.86+g1*.28),vec3(1.),step(.86,g2)*.55);","","suiker"),r.cake=Si({vertexColors:!0,roughness:.92},"float g1=texture2D(uN,vec2(vW.x+vW.z,vW.y*1.3)*.22).r,g2=texture2D(uN,vW.xz*.9+vW.y).r;diffuseColor.rgb*=.55+g1*.45+g2*.45;","","cake");{let c=rn("#ff9cc4"),f=rn("#a6e8b4"),d=rn("#ffeccb"),x=rn("#d7b8ff"),m=rn("#7a4528"),g=rn("#ff8fb8");e.terrain((_,y,M,w,b,v)=>{let S=nn(y*.018+2,M*.018+6,3);_.copy(f).lerp(c,_e(.38,.56,S)),_.lerp(x,_e(.56,.72,nn(y*.022+20,M*.022,3))*.8),_.lerp(d,1-_e(n.hw+1,n.hw+4+Bs(y*.2,M*.2)*3,b)),_.lerp(m,_e(.75,1.2,v)*.85),w<1.2&&_.lerp(g,_e(1.2,.2,w))},Si({vertexColors:!0,roughness:.6,envMapIntensity:.9},`float na=texture2D(uN,vW.xz*.02).r,nb=texture2D(uN,vW.xz*.11).r;diffuseColor.rgb*=.80+nb*.36;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.1,1.02,.95),na);${Ky.replace("SC","1.05")}float flt=smoothstep(.75,.92,vWN.y)*smoothstep(95.,45.,-vViewPosition.z*-1.);diffuseColor.rgb=mix(diffuseColor.rgb,sc2,sp*flt);`,"","snoepgrond"))}{let c=Bn(1024,1024,(f,d,x)=>{let m=Ye(6);f.fillStyle="#6f3f26",f.fillRect(0,0,d,x);let g=d*.075,_=d*.85,y=4,M=8;for(let b=0;b<M;b++)for(let v=0;v<y;v++){let S=g+v*_/y,A=b*x/M,E=_/y,I=x/M;f.fillStyle=["#74432a","#7a472c","#6f3f26","#7f4c30"][m()*4|0],f.fillRect(S,A,E,I),f.fillStyle="rgba(255,214,170,.20)",f.fillRect(S+6,A+6,E-12,7),f.fillRect(S+6,A+6,7,I-12),f.fillStyle="rgba(50,20,8,.38)",f.fillRect(S+6,A+I-13,E-12,7),f.fillRect(S+E-13,A+6,7,I-12),f.fillStyle="rgba(50,20,8,.5)",f.fillRect(S-2,A,4,I),f.fillRect(S,A-2,E,4)}for(let b=0;b<900;b++){let v=g+m()*_,S=m()*x;f.fillStyle=`rgba(255,240,220,${.1+m()*.25})`,f.beginPath(),f.arc(v,S,1+m()*2,0,Mt),f.fill()}let w=d*.068;for(let b of[0,1]){let v=b?d-w:0;f.save(),f.beginPath(),f.rect(v,0,w,x),f.clip(),f.fillStyle="#fffaf2",f.fillRect(v,0,w,x),f.fillStyle="#f0395f";for(let A=-2;A<18;A++){let E=A*x/16;f.beginPath(),f.moveTo(v,E),f.lineTo(v+w,E-44*(b?-1:1)),f.lineTo(v+w,E-44*(b?-1:1)+32),f.lineTo(v,E+32),f.fill()}f.fillStyle="rgba(255,255,255,.45)",f.fillRect(v+w*.25,0,w*.14,x),f.fillStyle="rgba(120,20,40,.18)",f.fillRect(v+w*.8,0,w*.2,x),f.restore();let S=f.createLinearGradient(b?d-w:w,0,b?d-w*1.8:w*1.8,0);S.addColorStop(0,"rgba(50,20,8,.45)"),S.addColorStop(1,"rgba(50,20,8,0)"),f.fillStyle=S,f.fillRect(b?d-w*1.8:w,0,w*.8,x)}});e.road(new Se({map:c,normalMap:e.normal(3,120),normalScale:new mt(.14,.14),roughness:.5,envMapIntensity:.55,side:Ce}))}e.deck({deck:["#e9b06a","#dd9f57","#eeba78"],gap:.97,round:.12,edge:["#fff4e0","#ff8fb8"],beam:"#c98a48",post:"#fff4f0",tip:a,rail:"#f0395f",railMat:"paint",sag:.15});{let c=new Se({color:"#ffb3cf",roughness:.16,envMapIntensity:1.1,normalMap:e.tx.normal,normalScale:new mt(.3,.3)});c.onBeforeCompile=d=>{d.uniforms.uT=Ne,d.uniforms.uN={value:e.tx.noise},d.vertexShader=`varying vec3 vW;
`+d.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),d.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uN;
`+d.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.03+uT*vec2(.01,.016)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.07+uT*vec2(-.016,.01)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.16,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>","vec2 wq=vW.xz*.035+(texture2D(uN,vW.xz*.012+uT*.006).rg-.5)*1.6;float sw=sin(wq.x*9.+sin(wq.y*7.+uT*.3)*1.6);diffuseColor.rgb=mix(vec3(1.,.38,.58),vec3(1.,.80,.88),smoothstep(-.2,.7,sw));")},c.customProgramCacheKey=()=>"melk";let f=new te(new Ve(n.size*.98,n.size*.98).rotateX(-Math.PI/2),c);f.position.set(n.cx,0,n.cz),f.receiveShadow=!0,e.add(f)}e.gate({post:(c,f,d,x,m)=>{jc(c,[[f,d-.6,x],[f,d+5.5,x],[f,d+11.6,x]],.5,15,"#f0395f","#fffaf2"),c.add(dt(1.5,1.05,1.5,18),"#57c9f0","paint",[f,d+12,x]);for(let g=0;g<3;g++)c.add(k(18),"#fff0f6","sugar",[f,d+13.1+g*.75,x],[0,0,0],[1.5-g*.42,.66,1.5-g*.42]);c.add(k(14),"#f0234a","paint",[f,d+15.2,x],[0,0,0],.5)},bar:"#fffaf2",seat:["#f6c489","#ffd9a8"],seatMat:"cake",trim:"#fff0f6",trimMat:"paint",roof:["#ff8fb8","#fffaf2","#8fd8f5","#fffaf2"],roofMat:"paint",roofH:.5,ban:["#ff8fc0","#f0498f","#7a1f4a","#fff6c8"],deco:(c,f,d)=>{let x=Ye(3);for(let m=0;m<160;m++)c.save(),c.translate(x()*f,x()*d),c.rotate(x()*6),c.fillStyle=an(x,a),c.beginPath(),c.roundRect(-16,-5,32,10,5),c.fill(),c.restore()},line:["#5a2f1c","#fff6e4"],fans:["#ff6a5a","#ffcb3d","#6ad85a","#57b9f0","#b98cff","#ff8fc8"],fan:c=>{for(let f of[-1,1])c.add(k(7),"#ffffff","matte",[f*.2,1.4,0],[0,0,0],.17),c.add(k(6),"#1c1420","matte",[f*.16,1.08,.37],[0,0,0],.07),c.add(new ci(.12,.3,2,5),"#ffffff","matte",[f*.5,.9,0],[0,0,f*-.8]);c.add(k(6),"#1c1420","matte",[0,.95,.42],[0,0,0],[.1,.04,.05])}}),e.flags(["#ff5d8f","#fffaf2","#57c9f0","#ffcf3c","#7fd858"],"#fffaf2",[-50,-36,14,34,48]),e.signs("#fffaf2","#f0395f","#8a5232");{let[c,f]=n.def.log.map(m=>m*n.L),d=Math.round((f-c)/8.5),x=n.hw+5.6;for(let m=0;m<=d;m++){let g=new At,_=jt(c,f,m/d),y=n.pos(_,0),M=n.at(n.py,_)+1.2,w=Math.atan2(y.tx,y.tz),b=["#ff7fb0","#7a4528","#fff0f6","#8fd8f5","#c8a0ff"][m%5],v=Ye(m+5);g.add(qt(x,2.35,44),"#e0a056","cake",[0,0,0]),g.add(new or(x,2.42,12,60),b,"paint",[0,0,-.28],[0,0,0],[1,1,.94]);for(let A=0;A<90;A++){let E=v()*Math.PI*1.25-.4,I=Math.PI*(1+v()),B=x+Math.cos(I)*2.45,N=Math.sin(I)*2.32-.28;g.add(On(.1,.36,5),an(v,b==="#fff0f6"?a:[...a,"#ffffff"]),"paint",[Math.cos(E)*B,Math.sin(E)*B,N],[v()*6,v()*6,v()*6])}let S=e.mesh(g);S.position.set(y.x,M,y.z),S.rotation.y=w,e.add(S)}}let o=(c,f,d,x,m)=>{let g=e.spot(c,f,6*d),_=new At;for(let b=0;b<22;b++){let v=b/22*Mt;_.add(dt(.62,.44,5,6),b%2?"#fffaf2":x,"paint",[Math.cos(v)*4.1,2.3,Math.sin(v)*4.1],ks(0,-v,0).multiply(ks(0,0,-.16)))}_.add(dt(4.5,3.6,4.9,26),"#c98a48","cake",[0,2.3,0]);let y=["#ff9cc8","#fff3dc","#b4f0d0","#c8a8ff"][m%4];for(let b=0;b<5;b++)_.add(qt(4.1-b*.95,1.15-b*.08,34),y,"sugar",[0,5.3+b*1.28,0],[Math.PI/2+.05*(b%2?1:-1),0,b]);_.add(k(16),y,"sugar",[0,10.3,0],[0,0,0],[1.5,1.5,1.5]),_.add(k(18),"#f0234a","paint",[0,12.3,0],[0,0,0],1.1),_.add(Zt([[0,13.2,0],[.3,14.4,0],[1.1,15.1,0]],.08,6,5),"#3f8a3a","matte");let M=Ye(m);for(let b=0;b<46;b++){let v=M()*Mt,S=M()*.9,A=jt(5.1,1.6,S);_.add(On(.13,.5,5),an(M,a),"paint",[Math.cos(v)*A,5.5+S*5.2,Math.sin(v)*A],[M()*6,M()*6,M()*6])}let w=e.mesh(_);w.position.set(g.x,g.y-.5,g.z),w.scale.setScalar(d),e.add(w)},l=(c,f,d,x)=>{let m=e.spot(c,f,5*d),g=new At;g.add(Le(3.2,10,26),"#e8ab60","cake",[0,4.4,0],[Math.PI,0,0]);for(let M=0;M<12;M++)for(let w of[-1,1]){let b=[];for(let v=0;v<=6;v++){let S=v/6,A=M/12*Mt+w*S*1.4,E=3.25*(1-S*.97);b.push([Math.cos(A)*E,9.3-S*9.6,Math.sin(A)*E])}g.add(Zt(b,.09,10,4),"#b8783a","matte")}x.forEach((M,w)=>{let b=10.6+w*3.6,v=3.5-w*.45;g.add(k(24),M,"sugar",[0,b,0],[0,0,0],[v,v*.95,v]);for(let S=0;S<12;S++){let A=S/12*Mt+w;g.add(k(10),M,"sugar",[Math.cos(A)*v*.86,b-v*.5-S%3*.18,Math.sin(A)*v*.86],[0,0,0],.85)}});let _=10.6+(x.length-1)*3.6+3;g.add(dt(.45,.45,6,14),"#d89a54","cake",[1.5,_,.3],[0,0,-.35]),g.add(k(14),"#f0234a","paint",[-.4,_+.5,0],[0,0,0],.85);let y=e.mesh(g);y.position.set(m.x,m.y+.2,m.z),y.scale.setScalar(d),y.rotation.y=i()*6,e.add(y)},h=(c,f,d)=>{let x=e.spot(c,f,10*d),m=new At;[[9,5,"#ffb3d1"],[6.6,4.4,"#fff3dc"],[4.2,3.8,"#a8e8f5"]].reduce((_,[y,M,w],b)=>{m.add(dt(y,y,M,44),"#d99c5c","cake",[0,_+M/2,0]),m.add(dt(y+.12,y+.12,M*.34,44),"#fff6ea","paint",[0,_+M*.42,0]),m.add(dt(y+.22,y+.16,.9,44),w,"paint",[0,_+M-.2,0]);for(let v=0;v<Math.round(y*3.2);v++){let S=v/Math.round(y*3.2)*Mt,A=.7+v*7%5*.34;m.add(On(.5,A,7),w,"paint",[Math.cos(S)*(y+.06),_+M-.4-A/2,Math.sin(S)*(y+.06)]),v%2&&m.add(k(10),"#fffaf2","sugar",[Math.cos(S)*(y-.5),_+M+.5,Math.sin(S)*(y-.5)],[0,0,0],.62)}return _+M},0);for(let _=0;_<6;_++){let y=_/6*Mt;jc(m,[[Math.cos(y)*2.4,13,Math.sin(y)*2.4],[Math.cos(y)*2.4,14.2,Math.sin(y)*2.4],[Math.cos(y)*2.4,15.6,Math.sin(y)*2.4]],.22,7,a[_],"#fffaf2"),m.add(k(10),"#ffb03a","glow",[Math.cos(y)*2.4,16.2,Math.sin(y)*2.4],[0,0,0],[.2,.42,.2])}let g=e.mesh(m);g.position.set(x.x,x.y-.8,x.z),g.scale.setScalar(d),e.add(g)};h(.325,44,1.05),h(.8,-38,.85),o(.06,30,1,"#57c9f0",0),o(.115,-27,.85,"#ff5d8f",1),o(.28,28,.9,"#7fd858",2),o(.6,27,1.1,"#b98cff",3),o(.93,-26,.9,"#ffcf3c",0),l(.145,26,1,["#ffb3d1","#fff3dc","#8a5232"]),l(.43,26,1.15,["#a8e8c8","#ffb3d1"]),l(.455,-25,.9,["#8fd8f5","#fff3dc","#ff9cc8"]),l(.635,26,1.1,["#ffcf3c","#ff8f6a","#ffb3d1"]),l(.875,-27,1,["#c8a8ff","#fff3dc"]);for(let c=0;c<3;c++){let f=new At,d=[["#ff5d8f","#fffaf2"],["#57c9f0","#ffe98a"],["#7fd858","#fffaf2"]][c],x=[5.2,6.6,4.4][c],m=[1.7,2,1.45][c];f.add(dt(.13,.13,x,8),"#fffdf6","paint",[0,x/2-.4,0]),f.add(dt(m,m,.42,34),d[0],"paint",[0,x+m*.7,0],[Math.PI/2,0,0]);for(let g of[-1,1]){let _=[];for(let y=0;y<=34;y++){let M=y/34,w=M*Mt*2.6;_.push([Math.cos(w)*m*(.06+.84*M),x+m*.7+Math.sin(w)*m*(.06+.84*M),g*.2])}f.add(Zt(_,m*.1,44,5),d[1],"paint")}f.add(qt(m,.2,36),d[0],"paint",[0,x+m*.7,0]);for(let g of[-1,1])f.add(Le(.34,.7,8),"#ff5d8f","paint",[g*.36,x-.75,.12],[0,0,g*1.57]);e["lo"+c]=f}for(let c=0;c<2;c++){let f=new At,d=[6,4.6][c];jc(f,[[0,-.5,0],[0,d*.5,0],[0,d,0],[.5,d+1.1,0],[1.5,d+1.3,0],[2.1,d+.5,0],[2.1,d-.2,0]],.34,22,["#f0395f","#37b86a"][c],"#fffaf2"),e["zk"+c]=f}for(let c=0;c<3;c++){let f=new At,d=Ye(c+30),x=[4,5.4,3.2][c];jc(f,[[0,-.5,0],[.15,x*.5,0],[0,x+1,0]],.34,10,["#57c9f0","#ffcf3c","#b98cff"][c],"#fffaf2");let m=[[0,x+1.9,0,2.2]];for(let g=0;g<11;g++){let _=g*2.4,y=(g/10-.45)*2.6;m.push([Math.cos(_)*1.7*(1-Math.abs(y)*.18),x+2+y,Math.sin(_)*1.7*(1-Math.abs(y)*.18),1.05+d()*.5])}for(let[g,_,y,M]of m)f.add(k(10),"#ffffff","matte",[g,_,y],[0,0,0],M,(w,b)=>.74+.3*_e(x,x+4,b));e["sp"+c]=f}{let c=new At;c.add(Xn([[0,0],[1,0],[1.02,.2],[.82,1],[.5,1.35],[0,1.45]],20),"#ffffff","sugar"),e.wg=c;let f=new At;f.add(dt(1.5,1.5,.36,26),"#d99c5c","cake",[0,1.3,0],[1.35,0,0]);let d=Ye(2);for(let m=0;m<11;m++){let g=m*2.4,_=Math.sqrt(m/11)*1.3;f.add(k(8),m%3?"#5a2f1c":a[m%6],"paint",[Math.cos(g)*_,1.3+Math.sin(g)*_*.97,.2+Math.sin(g)*_*.2],[0,0,0],[.2,.2,.14])}e.ko=f;let x=new At;for(let m of[0,1])x.add(bs(22),"#ffffff","matte",[0,.5+m*.55,0],[m?0:Math.PI,0,0],[1.3,.5,1.3]);x.add(dt(1.2,1.2,.5,22),"#fff6ea","sugar",[0,.78,0]),e.ma=x}let u=["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2","sp0","sp1","sp2"];e.scatter(300,7.2,50,1.5,(c,f,d,x,m,g)=>{let _=an(i,u);e.put(_,c,f-.1,d,(.8+i()*.6)*(x>30?1.35:1),_[0]==="s"?i()*6:Math.atan2(n.at(n.tx,m),n.at(n.tz,m))+(i()-.5)*.8,_[0]==="s"?an(i,["#ffb0d4","#ffd0e6","#b8e0ff","#ffe9a8","#d8c0ff"]):"#fff")},{gap:5.2,low:1.4}),e.scatter(620,6.3,30,1.5,(c,f,d)=>{let x=i();e.put(x<.72?"wg":x<.86?"ko":"ma",c,f-.05,d,.5+i()*i()*1.1,i()*6,an(i,a))},{gap:1.8,low:1.2,start:12});for(let c of["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2"])e.flush(c,e[c],{tint:["matte"]});e.flush("wg",e.wg,{cast:!1}),e.flush("ko",e.ko,{tint:[],cast:!1}),e.flush("ma",e.ma,{tint:["matte"],cast:!1});{let c=new At;c.add(k(16),"#ffffff","sugar",[0,0,0],[0,0,0],[10,9,10]);for(let f=0;f<13;f++){let d=f/13*Mt;c.add(k(7),"#ffffff","sugar",[Math.cos(d)*9.2,-3.4-f%3*.5,Math.sin(d)*9.2],[0,0,0],2.6)}for(let f=0;f<220;f++){let d=i()*Mt,x=70+i()*230,m=n.cx+Math.cos(d)*x,g=n.cz+Math.sin(d)*x;n.dst(m,g)<70||Math.abs(m-n.cx)>n.size/2-10||Math.abs(g-n.cz)>n.size/2-10||e.put("berg",m,n.height(m,g)+3,g,.8+i()*1.1,i()*6,an(i,["#ffb3d1","#fff3dc","#b4f0d0","#c8b0ff","#a8dcf5","#9a6040"]),.9+i()*.5)}e.flush("berg",c,{cast:!1})}{let c=[];for(let d=0;d<6;d++){let x=new At,m=a[d],g=a[(d+2)%6];for(let y=0;y<12;y++)x.add(new Un(1,4,14,y/12*Mt,Mt/12),y%2?m:"#fffaf2","paint",[0,0,0],[0,0,0],[4,4.6,4]);x.add(Le(2,2.2,16),m,"paint",[0,-4.6,0],[Math.PI,0,0]),x.add($t(1.7,1.3,1.7,.25,2),"#d99c5c","cake",[0,-7.8,0]);for(let[y,M]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])x.add(dt(.04,.04,2.4,4),"#fffaf2","matte",[y,-6.2,M]);let _=e.mesh(x,!1);e.add(_),c.push(_)}let f=[[40,40,-150],[70,46,60],[180,42,-60],[-60,44,20],[170,50,120],[10,42,200]];s.push(()=>c.forEach((d,x)=>{let m=Ne.value*.05+x*2;d.position.set(f[x][0]+Math.cos(m)*22,f[x][1]+Math.sin(m*5)*2,f[x][2]+Math.sin(m)*22),d.rotation.y=m*2}))}let p=c=>{let f=new At;f.add(dt(1.35,1.45,.14,24),"#fffaf2","paint",[0,.1,0]),f.add(Xn([[0,0],[1.2,0],[1.15,.35],[.95,1.1],[.75,1.5],[.3,1.62],[0,1.62]],26),c,"paint",[0,.16,0]);for(let d=0;d<8;d++){let x=d/8*Mt;f.add(k(8),c,"paint",[Math.cos(x)*1.1,.42,Math.sin(x)*1.1],[0,0,0],[.28,.3,.28])}for(let d of[-1,1])f.add(k(12),"#ffffff","paint",[d*.34,1.05,.86],[0,0,0],.24),f.add(k(10),"#1b1320","paint",[d*.34,1.05,1.03],[0,0,0],.13);return f.add(Zt([[-.22,.72,1.03],[0,.62,1.1],[.22,.72,1.03]],.04,6,5),"#7a1f4a","matte"),f.add(k(12),"#fffaf2","sugar",[0,1.85,0],[0,0,0],[.5,.3,.5]),f.add(k(10),"#f0234a","paint",[0,2.15,0],[0,0,0],.24),f};for(let[c,f,d]of[[.085,.75,"#ff8a3c"],[.355,-.85,"#7fd858"],[.63,.8,"#ff5d8f"]])e.hazard(c,p(d),{w:f,hop:.9,say:"Blubber!"});return e.motes({n:170,col:"#fff0f8",size:.16,k:.5,rise:-1.1}),e.done()}function wm(n,t){let e=new ca(n,t,303),{r:i,up:s,mats:r}=e,a=["#ff6a7a","#ff9a3c","#ffd23c","#c86bff","#ff7ac8","#39d8b8"];r.sway=$c(new Se({vertexColors:!0,roughness:.7,side:Ce}),.07),r.coral=Si({vertexColors:!0,roughness:.75},"float g1=fract(sin(dot(floor(vW*7.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb*=.82+.3*g1;"+gr,"totalEmissiveRadiance+=diffuseColor.rgb*(cau*.8+.05);","koraal"),r.reef=Si({vertexColors:!0,roughness:.92,flatShading:!1},"float g1=texture2D(uN,vW.xz*.16+vW.y*.11).r,g2=texture2D(uN,vW.xz*.6+vW.y*.5).r;diffuseColor.rgb*=.5+g1*.6+g2*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.18,.42)*(.5+g2),smoothstep(.52,.68,g1)*.6);"+gr,"totalEmissiveRadiance+=diffuseColor.rgb*cau*1.1;","rif"),r.bone=Si({vertexColors:!0,roughness:.7},"float g1=texture2D(uN,vW.xz*.2+vW.y*.16).r;diffuseColor.rgb*=.78+g1*.4;"+gr,"totalEmissiveRadiance+=diffuseColor.rgb*(cau*.7+.16);","bot"),r.wood=Si({vertexColors:!0,roughness:.9,side:Ce},"float g1=texture2D(uN,vec2((vW.x+vW.z)*.3,vW.y*.06)).r,g2=texture2D(uN,vW.xz*.1+vW.y*.1).r;diffuseColor.rgb*=.5+g1*.9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.30,.20),smoothstep(.48,.66,g2)*.7);"+gr,"totalEmissiveRadiance+=diffuseColor.rgb*cau*.8;","wrak");{let c=rn("#f2dcb4"),f=rn("#e0b890"),d=rn("#6a6f8a"),x=rn("#3f6a88"),m=rn("#123a5a"),g=rn("#a85a90");e.terrain((_,y,M,w,b,v)=>{_.copy(c).lerp(f,nn(y*.04,M*.04,3)*1.2-.1),_.lerp(x,_e(30,90,b)*.55),_.lerp(d,_e(.5,1,v)),_.lerp(g,_e(.55,.7,nn(y*.05+9,M*.05,3))*_e(14,26,b)*.5),_.lerp(m,_e(0,-10,w))},Si({vertexColors:!0,roughness:.95,envMapIntensity:.6},"float nb=texture2D(uN,vW.xz*.12).r,nc=texture2D(uN,vW.xz*.8).r;float rp=sin(vW.x*1.5+vW.z*.9+texture2D(uN,vW.xz*.035).r*16.)*.5+.5;float fl=smoothstep(.8,.95,vWN.y);diffuseColor.rgb*=(.66+nb*.5)*(.72+nc*.5)*mix(1.,.80+rp*.3,fl);"+gr,"totalEmissiveRadiance+=diffuseColor.rgb*vec3(.8,.95,1.)*cau*1.15;float dp=smoothstep(-6.,-22.,vW.y);totalEmissiveRadiance+=vec3(.05,.5,.9)*dp*.25;","zeebodem"))}{let c=Bn(1024,1024,(d,x,m)=>{let g=Ye(7);d.fillStyle="#c9805a",d.fillRect(0,0,x,m);for(let M=0;M<4200;M++){let w=g()*x,b=g()*m,v=1+g()*g()*12;d.fillStyle=`rgba(${g()>.5?"140,96,52":"255,236,196"},${.05+g()*.1})`;for(let S of[-m,0,m])d.beginPath(),d.ellipse(w,b+S,v*1.5,v*.7,0,0,Mt),d.fill()}for(let M of[.32,.44,.56,.68]){let w=d.createLinearGradient((M-.04)*x,0,(M+.04)*x,0);w.addColorStop(0,"rgba(130,86,46,0)"),w.addColorStop(.5,"rgba(130,86,46,.30)"),w.addColorStop(1,"rgba(130,86,46,0)"),d.fillStyle=w,d.fillRect((M-.04)*x,0,.08*x,m)}for(let M=0;M<46;M++){let w=x*(.12+g()*.76),b=40+g()*(m-80),v=9+g()*9;if(d.save(),d.translate(w,b),d.rotate(g()*6),d.fillStyle=an(g,["#fff4e0","#ffc8b0","#f6a8a0","#c8e8e0"]),d.strokeStyle="rgba(110,60,40,.45)",d.lineWidth=2,M%3){d.beginPath();for(let S=0;S<=10;S++){let A=Math.PI*(1+S/10);d.lineTo(Math.cos(A)*v,Math.sin(A)*v*(S%2?1:.9))}d.lineTo(0,v*.5),d.closePath(),d.fill(),d.stroke();for(let S=1;S<5;S++){let A=Math.PI*(1+S/5);d.beginPath(),d.moveTo(0,v*.4),d.lineTo(Math.cos(A)*v*.9,Math.sin(A)*v*.85),d.stroke()}}else{d.fillStyle="#ff8a5a",d.beginPath();for(let S=0;S<10;S++){let A=S/10*Mt,E=S%2?v*.45:v*1.15;d.lineTo(Math.cos(A)*E,Math.sin(A)*E)}d.closePath(),d.fill(),d.stroke()}d.restore()}let _=x*.068,y=14;for(let M of[0,1])for(let w=0;w<y;w++){let b=w*m/y,v=M?x-_:0,S=m/y;d.fillStyle="#8a6a58",d.fillRect(v,b,_,S),d.fillStyle=w%2?"#fff4e6":"#ff7a6a",d.beginPath(),d.ellipse(v+_/2,b+S/2,_*.46,S*.45,0,0,Mt),d.fill(),d.strokeStyle="rgba(120,60,50,.35)",d.lineWidth=3;for(let A=-2;A<=2;A++)d.beginPath(),d.moveTo(v+_/2,b+S*.9),d.lineTo(v+_/2+A*_*.17,b+S*.12),d.stroke();d.fillStyle="rgba(255,255,255,.35)",d.beginPath(),d.ellipse(v+_*.38,b+S*.3,_*.13,S*.1,0,0,Mt),d.fill()}}),f=Si({map:c,normalMap:e.normal(4,260),normalScale:new mt(.6,.6),roughness:.9,side:Ce},gr,"totalEmissiveRadiance+=diffuseColor.rgb*cau*.9;","zeeweg");e.road(f)}e.deck({deck:["#9a7450","#8a6644","#a98058"],gap:.86,mat:"wood",beam:"#6a4a30",post:"#8a6644",tip:["#fff6ee","#ffd0d8"],rail:"#e0c890",sag:.25}),e.gate({post:(c,f,d,x,m)=>{for(let g=0;g<7;g++){let _=1.25-g*.1;c.add(dt(_*.62,_*.78,1.7,12),g%2?"#ff8a7a":"#fff0e0","coral",[f,d+g*1.62+.4,x])}c.add(k(20),"#fff6f8","paint",[f,d+12.4,x],[0,0,0],1);for(let g of[-1,1])for(let _=-3;_<=3;_++)c.add(k(10),"#ff9ab0","coral",[f+_*.44,d+12.1+Math.cos(_*.42)*.9,x+g*.95],ks(g*.5,0,-_*.22),[.26,1.25,.14])},bar:"#e0b060",seat:["#c88a70","#e0a080"],seatMat:"coral",roof:["#ff8a7a","#fff0e0"],roofMat:"coral",ban:["#19c0c0","#0a7f9a","#083a50","#fff0b0"],lit:.12,deco:(c,f,d)=>{for(let x=0;x<70;x++)c.strokeStyle="rgba(255,255,255,.35)",c.lineWidth=4,c.beginPath(),c.arc(x*137%f,x*71%d,6+x%5*5,0,Mt),c.stroke()},line:["#123a4a","#f4fff8"],fans:["#ff8f4d","#ffcb3d","#57d89a","#4fc5f8","#c27be8","#ff7ba6"],fan:c=>{for(let f of[-1,1])c.add(k(7),"#ffffff","matte",[f*.2,1.34,.18],[0,0,0],.16),c.add(k(6),"#1c1420","matte",[f*.2,1.36,.31],[0,0,0],.085),c.add(Le(.2,.5,6),"#ffffff","matte",[f*.52,.8,0],[0,0,f*1.9]);c.add(Le(.16,.55,6),"#ffffff","matte",[0,1.62,-.1],[-.3,0,0]),c.add(k(6),"#ff8fa0","matte",[0,1.02,.44],[0,0,0],[.14,.08,.07])}}),e.flags(["#ff8a7a","#ffe08a","#39d8b8","#fff6ee","#c86bff"],"#d8a878",[-50,-36,14,34,48]),e.signs("#fff4e0","#ff6a5a","#8a6644");{let[c,f]=n.def.log.map(g=>g*n.L),d=new At,x=Math.round((f-c)/5.4),m=[];for(let g=0;g<=x;g++){let _=jt(c,f,g/x),y=n.at(n.py,_),M=.82+.26*Math.sin(g/x*Math.PI),w=n.hw+3.6,b=11.5*M;for(let S of[-1,1]){let A=[];for(let E=0;E<=8;E++){let I=E/8,B=-.12+I*1.69,N=n.pos(_+Math.sin(I*3)*1.1,S*Math.cos(B)*w*(1+.16*Math.sin(I*3.1)));A.push([N.x,y-.9+Math.sin(B)*b,N.z])}for(let E=0;E<4;E++)d.add(Zt(A.slice(E*2,E*2+3),.62-E*.07,5,9),"#f6ecd4","bone");d.add(k(10),"#f6ecd4","bone",A[0],[0,0,0],.8)}let v=n.pos(_,0);m.push([v.x,y-.7+b,v.z]),d.add(k(14),"#fff6e2","bone",[v.x,y-.5+b,v.z],[0,Math.atan2(v.tx,v.tz),0],[1.5,.8,1.25]),d.add(Le(.5,1.7,8),"#fff6e2","bone",[v.x,y+.8+b,v.z])}d.add(Zt(m,.6,x*3,9),"#efe2c4","bone"),e.add(e.mesh(d))}let o=(c,f,d,x)=>{let m=e.spot(c,f,13*d),g=new je,_=new At,y=E=>{let I=3.9*Math.pow(Math.sin(Math.PI*we(.1+E*.86,0,1)),.55),B=Math.pow(Math.abs(E-.45)*2,2.4);return[I,B*2.6]},M=18;for(let E=0;E<M;E++){let I=E/M,B=(I-.5)*25;for(let N of[-1,1])for(let q=0;q<7;q++){if(N>0&&E>6&&E<10&&q>1&&q<6||(E*7+q*5+(N>0?3:0))%19===0)continue;let C=q/7*1.5,U=(q+1)/7*1.5,[L,V]=y(I),[z,Z]=y((E+1)/M),J=(C+U)/2,K=(L+z)/2*Math.sin(J)*N,nt=(V+Z)/2+5.2*(1-Math.cos(J)),G=Math.cos(J)*N,$=Math.sin(J);_.add($t(1.28,.2,1.5,.04,1),["#8a6040","#7a5236","#96694a"][(E+q)%3],"wood",[K,nt,B],ks(0,-(z-L)/1.4*N*.9,0).multiply(ks(0,0,N*J)))}if(E%3===0)for(let N of[-1,1]){let[q,C]=y(I);_.add(Zt([0,.35,.7,1.05,1.4,1.55].map(U=>[q*.97*Math.sin(U)*N,C+5.2*(1-Math.cos(U))+(U>1.5?1:0),B]),.2,10,6),"#5d3e28","wood")}}for(let E=0;E<7;E++)_.add($t(6.6,.16,1.3,.03,1),"#9a7450","wood",[0,4.3,-9+E*1.45]);_.add(dt(.34,.46,13,10),"#6a4a30","wood",[0,9.6,-2],[.16,0,.1]),_.add(dt(.16,.2,8.5,8),"#6a4a30","wood",[.6,12,-1.2],[0,.3,1.45]),_.add(qt(.9,.14,20),"#d8a848","metal",[2.9,3.6,11],[0,.7,0]),_.add($t(5.6,3,4,.2,2),"#8a6040","wood",[0,6.2,-10.4]);for(let E of[-1,1])_.add(k(12),"#ffd060","glow",[E*1.4,6.6,-12.42],[0,0,0],[.6,.6,.12]),_.add(qt(.7,.12,18),"#d8a848","metal",[E*1.4,6.6,-12.45]);g.add(e.mesh(_));let w=new Ve(7.6,5.6,12,10),b=w.attributes.position;for(let E=0;E<b.count;E++){let I=b.getX(E),B=b.getY(E);b.setZ(E,Math.cos(I*.4)*1.1*Math.cos(B*.3)+Bs(I,B)*.4),Bs(I*1.3+5,B*1.3)>.78&&B<1&&b.setXYZ(E,I*.9,B+.5,b.getZ(E))}w.computeVertexNormals();let v=new te(w,new Se({color:"#f0e2c4",side:Ce,roughness:.9}));v.position.set(.5,9,-1),v.rotation.set(0,.2,-.1),v.castShadow=!0,g.add(v),g.position.set(m.x,m.y-1,m.z),g.rotation.set(-.1,x??m.a+1.2,.26),g.scale.setScalar(d),e.add(g);let S=new At,A=e.place(c*n.L,f-Math.sign(f)*12);S.add($t(1.9,.95,1.2,.1,2),"#8a5232","paint",[A.x,A.y+.45,A.z],[0,.5,0]),S.add(dt(.6,.6,1.9,18),"#96603c","paint",[A.x-.2,A.y+1.35,A.z-.55],[0,.5,Math.PI/2]);for(let E=0;E<16;E++)S.add(k(8),E%4?"#ffd23c":l(E),E%4?"metal":"glow",[A.x+(i()-.5)*1.5,A.y+1+i()*.3,A.z+(i()-.5)*.8+.1],[0,0,0],.2);e.add(e.mesh(S))},l=c=>["#ff4f80","#39e8c8","#57a8ff"][c%3];o(.185,32,1.15),o(.66,-31,1,2.2);let h=(c,f,d,x,m,g,_,y,M,w,b,v)=>{let S=[f+m*y,d+g*y,x+_*y];if(c.add(dt(M*.72,M,y*1.06,5,!0),"#ffffff",v,[(f+S[0])/2,(d+S[1])/2,(x+S[2])/2],Ms(m,g,_)),!w){c.add(k(6),"#fff6f0",v,S,[0,0,0],M*1.05);return}for(let A=0;A<(w>1?3:2);A++){let E=b()*Mt,I=.55+b()*.35,B=new D(m+Math.cos(E)*I,g*.9+.25,_+Math.sin(E)*I).normalize();h(c,...S,B.x,B.y,B.z,y*(.68+b()*.2),M*.74,w-1,b,v)}};for(let c=0;c<2;c++){let f=new At,d=Ye(c+70);for(let x=0;x<3+c;x++){let m=x/(3+c)*Mt;h(f,Math.cos(m)*.15,-.2,Math.sin(m)*.15,Math.cos(m)*.45,1,Math.sin(m)*.45,.95,.2,2,d,"coral")}e["ta"+c]=f}{let c=new At;for(let x=0;x<7;x++){let m=x*2.4,g=x?.55+x%2*.3:0,_=1.1+x*5%4*.45;c.add(Xn([[.22,0],[.3,_*.6],[.42,_],[.34,_],[.2,_*.55],[0,_*.5]],12),"#ffffff","coral",[Math.cos(m)*g,-.1,Math.sin(m)*g],[Math.sin(m)*.22,0,-Math.cos(m)*.22])}e.buis=c,c=new At;let f=ys(9,2),d=f.attributes.position;for(let x=0;x<d.count;x++){let m=d.getX(x),g=d.getY(x),_=d.getZ(x),y=1+.07*Math.sin(m*13+Math.sin(_*9)*2)*Math.sin(g*12+Math.cos(m*8)*2);d.setXYZ(x,m*y*1.2,g*y,_*y*1.2)}f.computeVertexNormals(),c.add(f,"#ffffff","coral",[0,.3,0]),e.brein=c,c=new At;for(let x=0;x<3;x++){let m=new Va(1.5,22,.25,Math.PI-.5),g=m.attributes.position;for(let _=0;_<g.count;_++){let y=Math.atan2(g.getY(_),g.getX(_)),M=Math.hypot(g.getX(_),g.getY(_))*(1+.09*Math.sin(y*16));g.setXYZ(_,Math.cos(y)*M,Math.sin(y)*M,Math.sin(y*5)*.14*M)}m.computeVertexNormals(),c.add(m,"#ffffff","sway",[0,0,x*.25-.25],[0,x*.9,0],[1-.16*x,1-.16*x,1]);for(let _=0;_<7;_++){let y=.45+_*.38;c.add(dt(.025,.06,1.4,4),"#fff0f0","sway",[Math.cos(y)*.7*(1-.16*x),Math.sin(y)*.7*(1-.16*x),x*.25-.22],[0,0,y-Math.PI/2])}}e.waaier=c,c=new At,c.add(dt(.7,.85,.7,16),"#ffe8e0","coral",[0,.2,0]);for(let x=0;x<17;x++){let m=Math.sqrt(x/17)*.72,g=x*2.4,_=.9+x%3*.12;c.add(Zt([[Math.cos(g)*m,.5,Math.sin(g)*m],[Math.cos(g)*m*1.25,.5+_*.5,Math.sin(g)*m*1.25],[Math.cos(g)*m*1.7,.5+_,Math.sin(g)*m*1.7]],.075,4,5),"#ffffff","sway"),c.add(k(6),"#fff8d0","sway",[Math.cos(g)*m*1.7,.5+_,Math.sin(g)*m*1.7],[0,0,0],.12)}e.anem=c;for(let x=0;x<2;x++){let m=[],g=[],_=[],y=Ye(x+3);for(let w=0;w<7;w++){let b=y()*Mt,v=y()*.9,S=(x?8:4)*(.6+y()*.6),A=.24+y()*.12,E=Math.cos(b)*v,I=Math.sin(b)*v,B=y()*3,N=9,q=(C,U)=>{let L=C/N,V=A*(1-L*.75)*(1+.3*Math.sin(C*1.9));return[E+Math.cos(B+L*2)*V*U+Math.sin(L*5+B)*.25,L*S-.3,I+Math.sin(B+L*2)*V*U]};for(let C=0;C<N;C++){let U=q(C,-1),L=q(C,1),V=q(C+1,-1),z=q(C+1,1);m.push(...U,...L,...V,...L,...z,...V);for(let Z of[C,C,C+1,C,C+1,C+1]){let J=.4+.75*Z/N;_.push(J,J,J),g.push(Math.cos(B)*.3,.9,Math.sin(B)*.3)}}}let M=new ve;M.setAttribute("position",new Wt(m,3)),M.setAttribute("normal",new Wt(g,3)),M.setAttribute("color",new Wt(_,3)),e["wier"+x]=[["sway",M]]}c=new At,c.add(ys(21,2),"#ffffff","reef"),e.st0=c,c=new At,c.add(ys(23,2),"#ffffff","reef"),c.add(ys(24,2),"#ffffff","reef",[.9,.3,.3],[0,1,0],.7),e.st1=c}let u=["ta0","ta1","buis","brein","waaier","anem"];e.scatter(620,6.4,34,1.5,(c,f,d)=>{let x=an(i,u);e.put(x,c,f-.05,d,.7+i()*.85,i()*6,an(i,a),.85+i()*.4)},{gap:1.9,low:-.5,start:12}),e.scatter(70,11,26,1.2,(c,f,d)=>{let x=an(i,["ta0","ta1","waaier","buis"]);e.put(x,c,f-.2,d,2.4+i()*2.2,i()*6,an(i,a))},{gap:9,low:0,size:3}),e.scatter(420,6.8,44,1.4,(c,f,d,x)=>e.put(x>18&&i()<.7?"wier1":"wier0",c,f,d,.8+i()*.7,i()*6,an(i,["#3fae5a","#2f9a6a","#7fc04a","#a8c84a"])),{gap:2.2,low:-1}),e.scatter(230,8.5,50,1.1,(c,f,d,x)=>e.put("st"+(i()*2|0),c,f-.2,d,.5+i()*i()*(x>24?6.5:1.6),i()*6,an(i,["#8a90a8","#a89a90","#7a88a0"]),.7+i()*.9),{gap:3});for(let c=0,f=0;c<700&&f<46;c++){let d=-56+(i()-.5)*80,x=232+(i()-.5)*70,m=n.height(d,x);m>-12||(f++,e.put(an(i,["ta0","ta1","anem"]),d,m,x,2.5+i()*3,i()*6,an(i,["#39e8c8","#57a8ff","#c86bff"])))}for(let c of u)e.flush(c,e[c],{cast:c[0]==="t"||c==="buis"});for(let c of["wier0","wier1"])e.flush(c,e[c],{cast:!1});for(let c of["st0","st1"])e.flush(c,e[c]);{let c=new At;c.add(bs(18),"#ffb0b8","coral",[0,.45,0],[Math.PI,0,0],[.75,.5,.75]),c.add(k(14),"#fff6e0","glow",[0,.6,0],[0,0,0],.26);for(let f=-3;f<=3;f++)c.add(k(8),"#ffc8cc","coral",[f*.2,1,-.5],ks(-.35,0,-f*.2),[.15,.62,.08]);for(let f=16,d=0;f<n.L-8;f+=24,d++){if(e.bridge(f)||e.inLog(f))continue;let x=e.place(f,(d%2?1:-1)*(n.hw+5.8));e.put("parel",x.x,x.y,x.z,1.25,Math.atan2(-x.tx,-x.tz))}e.flush("parel",c)}{let c=new At;c.add(k(9),"#ffffff","matte",[0,0,0],[0,0,0],[.16,.3,.5]),c.add(Le(.26,.42,4),"#ffffff","matte",[0,0,-.62],[Math.PI/2,0,0],[.3,1,1]),c.add(Le(.16,.3,4),"#ffffff","matte",[0,.3,-.05],[-.5,0,0],[.3,1,1]);for(let M of[-1,1])c.add(k(5),"#1b1320","matte",[M*.14,.06,.3],[0,0,0],.06);let f=c.geos().matte,d=[];[[-10,12,-60,26,"#ffb03a"],[-130,24,-60,30,"#ff6a7a"],[-215,24,30,28,"#ffe15a"],[-110,14,90,24,"#57e0ff"],[-60,16,215,34,"#ff8fd0"],[10,15,150,24,"#8dff9a"],[8,13,40,22,"#ffb03a"]].forEach(([M,w,b,v,S],A)=>{let I=new En(f,mn.matte,26),B=[];for(let N=0;N<26;N++)B.push([i()*.9,(i()-.5)*4,(i()-.5)*7,.9+i()*.7]),I.setColorAt(N,rn(S).offsetHSL((i()-.5)*.06,0,(i()-.5)*.1));I.frustumCulled=!1,e.add(I),d.push([I,M,w,b,v,B,A])});let x=new re,m=new Ie,g=new D(0,1,0),_=new D,y=new D;s.push((M,w)=>{let b=Ne.value;for(let[v,S,A,E,I,B,N]of d){let q=Math.hypot(w.position.x-S,w.position.z-E)<I+110;v.visible=q,q&&(B.forEach((C,U)=>{let L=b*.33*(N%2?1:-1)+C[0]+N,V=I+C[2];_.set(S+Math.cos(L)*V,A+C[1]+Math.sin(b*.8+U)*.4,E+Math.sin(L)*V),m.setFromAxisAngle(g,(N%2?-L:-L+Math.PI)+Math.sin(b*9+U*2)*.16),v.setMatrixAt(U,x.compose(_,m,y.setScalar(C[3])))}),v.instanceMatrix.needsUpdate=!0)}})}{let c=new Se({vertexColors:!0,roughness:.25,transparent:!0,opacity:.72,side:Ce,depthWrite:!1,envMapIntensity:1.4});c.onBeforeCompile=y=>{y.uniforms.uT=Ne,y.vertexShader=`uniform float uT;varying float vy;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float jp=instanceMatrix[3].x;float pu=sin(uT*2.2+jp);transformed.xz*=position.y>-.1?1.+.14*pu*(1.-position.y):1.+.25*sin(uT*2.+position.y*1.4+jp);transformed.x+=position.y<0.?sin(uT*1.5+position.y*1.3+jp)*.28:0.;vy=position.y;`),y.fragmentShader=`varying float vy;
`+y.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.55+.5*smoothstep(-.2,.1,vy)*smoothstep(.5,0.,vy));`)},c.customProgramCacheKey=()=>"kwal",r.kwal=c;let f=new At;f.add(bs(22,1.75),"#ffffff","kwal",[0,0,0],[0,0,0],[1,.85,1]),f.add(k(12),"#ffffff","kwal",[0,.2,0],[0,0,0],[.45,.35,.45]);for(let y=0;y<9;y++){let M=y/9*Mt,w=y%2?.72:.4;f.add(Zt([0,1,2,3].map(b=>[Math.cos(M)*w*(1-b*.1),-.1-b*(y%2?.55:.85),Math.sin(M)*w*(1-b*.1)]),y%2?.03:.075,8,4),"#ffffff","kwal")}let d=f.geos().kwal,x=30,m=new En(d,c,x),g=[],_=new re;for(let y=0;y<x;y++){let M=e.place(y/x*n.L+i()*20,(i()<.5?-1:1)*(i()*26+3));g.push([M.x,Math.max(M.y,n.py[0]*0)+9+i()*9,M.z,.9+i()*1.5]),m.setColorAt(y,rn(an(i,["#ff8fe0","#8fd0ff","#c8a0ff","#8ff5d8","#ffb89a"])))}m.frustumCulled=!1,m.renderOrder=4,e.add(m),s.push(()=>{let y=Ne.value;g.forEach((M,w)=>{_.makeScale(M[3],M[3],M[3]).setPosition(M[0],M[1]+Math.sin(y*.6+w)*1.3,M[2]),m.setMatrixAt(w,_)}),m.instanceMatrix.needsUpdate=!0})}{let c=new At,f="#3f78b0",d="#e6f2f8";c.add(k(36),f,"paint",[0,0,0],[0,0,0],[3.4,3,8.4]),c.add(k(30),d,"matte",[0,-.9,1.4],[0,0,0],[3.05,2.5,7]);for(let M of[-1,1])c.add(k(14),"#ffffff","paint",[M*2.85,.1,5],[0,0,0],.42),c.add(k(12),"#1b1320","paint",[M*3.12,.12,5.16],[0,0,0],.27),c.add(k(16),f,"paint",[M*4.1,-1.3,2],[0,M*.5,M*-.45],[2.4,.28,1]);c.add(Zt([[-2.6,-.5,6],[0,-1.1,8.35],[2.6,-.5,6]],.09,12,5),"#2a4a70","matte");let x=e.mesh(c,!1),m=new At;m.add(Le(2.1,7,16),f,"paint",[0,0,-2.2],[-Math.PI/2,0,0],[1,1,.85]);for(let M of[-1,1])m.add(k(16),f,"paint",[M*1.9,0,-5.7],[0,M*-.5,0],[2.2,.24,1.1]);let g=e.mesh(m,!1);g.position.z=-5.6,x.add(g),e.add(x);let _=[];for(let M=0;M<4;M++){let w=new At;w.add(bs(20),"#5a9a4a","paint",[0,0,0],[0,0,0],[1.2,.75,1.45]);for(let S=0;S<7;S++){let A=S/6*Mt;w.add(dt(.34,.4,.1,6),"#8ac85a","paint",S?[Math.cos(A)*.7,.55,Math.sin(A)*.85]:[0,.76,0],S?[Math.sin(A)*.5,0,-Math.cos(A)*.5]:[0,0,0])}w.add(k(16),"#f0dca0","matte",[0,-.05,0],[0,0,0],[1.1,.25,1.35]),w.add(k(14),"#a8d878","matte",[0,.12,1.75],[0,0,0],[.42,.38,.5]);for(let S of[-1,1])w.add(k(8),"#1b1320","paint",[S*.3,.22,2],[0,0,0],.1),w.add(k(10),"#a8d878","matte",[S*.85,-.1,-1.2],[0,S*.6,0],[.5,.1,.3]);let b=e.mesh(w,!1),v=[-1,1].map(S=>{let A=new At;A.add(k(12),"#a8d878","matte",[S*.9,0,0],[0,S*-.45,0],[1,.1,.38]);let E=A.mesh(!1);return E.position.set(S*.85,0,.8),b.add(E),[E,S]});e.add(b),_.push([b,v])}let y=[[0,17,-20,32],[-150,27,-10,46],[-95,19,140,38],[-10,20,190,34]];s.push(()=>{let M=Ne.value,w=M*.07;x.position.set(-105+Math.cos(w)*105,40+Math.sin(M*.3)*3,60+Math.sin(w)*120),x.rotation.set(Math.sin(M*.3)*.06,-w+0,0),x.rotation.y=Math.atan2(-Math.sin(w)*105,Math.cos(w)*120),g.rotation.x=Math.sin(M*1.1)*.3,_.forEach(([b,v],S)=>{let[A,E,I,B]=y[S],N=M*.16+S*2;b.position.set(A+Math.cos(N)*B,E+Math.sin(M*.5+S)*1.5,I+Math.sin(N)*B),b.rotation.set(0,-N,0),b.rotateZ(-.2);for(let[q,C]of v)q.rotation.z=C*Math.sin(M*2.4+S)*.5})})}let p=()=>{let c=new At,f="#ff5a3c";c.add(k(22),f,"paint",[0,.75,0],[0,0,0],[1.15,.6,.85]),c.add(k(18),"#ffb89a","matte",[0,.6,.15],[0,0,0],[.95,.45,.76]);for(let d of[-1,1]){c.add(dt(.06,.06,.5,6),f,"paint",[d*.32,1.45,.4]),c.add(k(12),"#ffffff","paint",[d*.32,1.75,.42],[0,0,0],.22),c.add(k(10),"#1b1320","paint",[d*.32,1.77,.58],[0,0,0],.12),c.add(Zt([[d*1,.8,.4],[d*1.6,1.1,.7],[d*1.6,1.6,.9]],.13,8,6),f,"paint"),c.add(k(14),f,"paint",[d*1.55,1.95,.95],[0,0,d*.3],[.36,.48,.26]),c.add(Le(.16,.5,8),"#ffd0c0","paint",[d*1.35,2.4,.98],[0,0,d*.3]);for(let x=0;x<3;x++)c.add(Zt([[d*.9,.65,-.3+x*.25],[d*1.5,.7,-.5+x*.35],[d*1.7,.05,-.6+x*.4]],.08,8,5),f,"paint")}return c.add(Zt([[-.2,.68,.9],[0,.6,.95],[.2,.68,.9]],.035,6,5),"#7a2018","matte"),c};for(let[c,f]of[[.1,.9],[.455,-.8],[.715,.95]])e.hazard(c,p(),{w:f,hop:.12,face:1,say:"Knip knap!"});return e.rays(t.rays*.34,46),e.motes({n:210,col:"#cff6ff",size:.34,k:.9,rise:2.1,ring:1}),e.done()}var Qc=(n,t)=>new Oe({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+n}),tf=class{constructor(t){let e=this.r=new Vc({canvas:t,antialias:!1,alpha:!!globalThis.ALPHA,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=fr,e.toneMapping=yi,e.info.autoReset=!1,this.q=new te(new Ve(2,2)),this.q.frustumCulled=!1,this.qs=new Wi,this.qs.add(this.q),this.qc=new cr,this.scale=1,this.boost=0;let i=()=>({t:{value:null},p:{value:new mt}});this.pre=Qc("uniform sampler2D t;uniform vec2 p;vec3 g(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(12.));return c/(1.+max(c.r,max(c.g,c.b))*.25);}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.5,l),1.);}",i()),this.dn=Qc("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+vec2(-1.,-1.)*p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb;gl_FragColor=vec4(c/8.,1.);}",i()),this.upm=Qc("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v+vec2(-2.,0.)*p).rgb+texture2D(t,v+vec2(2.,0.)*p).rgb+texture2D(t,v+vec2(0.,2.)*p).rgb+texture2D(t,v+vec2(0.,-2.)*p).rgb+2.*(texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v-p).rgb);gl_FragColor=vec4(c/12.,1.);}",i()),this.upm.blending=yn,this.upm.transparent=!0,this.fin=Qc(`uniform sampler2D t,b;uniform float ex,bl,bo,sat,asp,fade;
  vec3 aces(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 d=v-vec2(.5,.45);vec3 c=texture2D(t,v).rgb;float r=dot(d,d);if(bo>.01){float w=smoothstep(.03,.3,r)*bo;vec3 s=c;for(int i=1;i<7;i++)s+=texture2D(t,v-d*w*.012*float(i)).rgb;c=s/7.;}
  c+=texture2D(b,v).rgb*bl;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sat),0.);c*=1.-smoothstep(.16,.62,r)*.34;c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:.4},bo:{value:0},sat:{value:1.1},asp:{value:1},fade:{value:1}})}size(t,e,i){this.w=t,this.h=e,this.dpr=i,this.r.setPixelRatio(1),this.r.setSize(Math.round(t*i),Math.round(e*i),!1),this.alloc()}alloc(){let t=Math.max(2,Math.round(this.w*this.dpr*this.scale)),e=Math.max(2,Math.round(this.h*this.dpr*this.scale));this.rt&&this.rt.dispose(),(this.mips||[]).forEach(r=>r.dispose()),this.rt=new In(t,e,{type:Wn,samples:this.scale<.6?2:4}),this.mips=[];let i=t,s=e;for(let r=0;r<5;r++)i=Math.max(2,i>>1),s=Math.max(2,s>>1),this.mips.push(new In(i,s,{type:Wn,depthBuffer:!1}))}setScale(t){this.scale=t,this.alloc()}pass(t,e,i,s=!0){t.uniforms.p&&(t.uniforms.t.value=e.texture,t.uniforms.p.value.set(1/e.width,1/e.height)),this.q.material=t,this.r.setRenderTarget(i);let r=this.r.autoClear;this.r.autoClear=s,this.r.render(this.qs,this.qc),this.r.autoClear=r}render(t,e){let i=this.r,s=this.mips;i.info.reset(),i.setRenderTarget(this.rt),i.render(t,e),this.stats={calls:i.info.render.calls,tris:i.info.render.triangles},this.pass(this.pre,this.rt,s[0]);for(let a=1;a<5;a++)this.pass(this.dn,s[a-1],s[a]);for(let a=4;a>0;a--)this.pass(this.upm,s[a],s[a-1],!1);let r=this.fin.uniforms;r.t.value=this.rt.texture,r.b.value=s[0].texture,r.bo.value=this.boost,this.q.material=this.fin,i.setRenderTarget(null),i.render(this.qs,this.qc)}mood(t){let e=this.fin.uniforms;e.ex.value=t.exp,e.bl.value=t.bloom*.5,e.sat.value=t.sat}};var Ui=[{k:"f",n:"Vacht",o:[["","Gewoon",0],["honing","Honing",0,"#f2b23c"],["hemel","Hemels\xADblauw",0,"#4fb4ee"],["roze","Roze",0,"#ff8fbd"],["mint","Mint",2,"#6fdcb0"],["paars","Paars",4,"#a06be8"],["vuur","Vuurrood",7,"#f2553a"],["sneeuw","Sneeuw\xADwit",10,"#f3f5fb"],["nacht","Nacht\xADblauw",14,"#3a4a94"],["rb","Regenboog",24,"rb"]]},{k:"h",n:"Hoed",o:[["","Niets",0],["feest","Feestmuts",0],["strik","Strik",0],["pompom","Pompom\xADmuts",1],["krans","Bloemen\xADkrans",3],["antenne","Sterren\xADantennes",5],["kok","Koksmuts",6],["ijs","IJs\xADhoorntje",8],["prop","Propeller\xADpet",11],["tover","Tovenaars\xADhoed",15],["kroon","Kroon",18],["ananas","Ananas",22]]},{k:"b",n:"Bril",o:[["","Niets",0],["zon","Zonnebril",0],["rond","Ronde bril",2],["hart","Hartjes\xADbril",6],["ster","Sterren\xADbril",9],["duik","Duikbril",13]]},{k:"n",n:"Hals",o:[["","Gewoon",0],["strikje","Strikje",0],["slinger","Bloemen\xADslinger",3],["cape","Cape",7],["medaille","Medaille",12],["parels","Parel\xADketting",17]]},{k:"c",n:"Kleur",o:[["","Gewoon",0],["rood","Rood",0,"#ec3f38"],["blauw","Blauw",0,"#2f74ea"],["groen","Groen",0,"#45b944"],["geel","Geel",0,"#ffcc2e"],["roze","Roze",2,"#ff7fb4"],["paars","Paars",4,"#8d55dc"],["wit","Wit",8,"#f7f8fc"],["zwart","Zwart",10,"#2c2936"],["goud","Goud",16,"#ffb92e"],["zilver","Zilver",20,"#dfe4ee"],["rb","Regenboog",28,"rb"]]},{k:"p",n:"Patroon",o:[["","Effen",0],["streep","Strepen",0],["stip","Stippen",0],["golf","Golven",3],["ruit","Ruitjes",5],["flits","Bliksem",8],["hart","Hartjes",10],["ster","Sterren",13],["vlam","Vlammen",17]]}],jy=Ui[5].o.map(n=>n[0]),Qi=(n,t)=>{let e=Ui.find(i=>i.k===n).o;return e.find(i=>i[0]===t)||e[0]},xr=n=>n?Ui.map(t=>n[t.k]||"").join("|").replace(/^\|+$/,""):"",Qy=new kt,tM=(n,t,e,i)=>i.copy(Qy.setHSL(((e*.35+t*.55)%1+1)%1,.85,.6));function eM(n,t,e,i){let s=n.c||"",r=s==="goud"||s==="zilver",a=new si({vertexColors:!0,roughness:r?.24:.32,metalness:s==="zilver"?.7:r?1:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),o=new kt(i),l=o.r*.3+o.g*.6+o.b*.1,h=new kt(n.p==="vlam"&&s!=="geel"&&s!=="goud"?"#ffc22e":s==="rb"?"#ffffff":l>.5?s==="geel"||s==="goud"?"#d8332e":"#3f6fe0":s==="zwart"?"#ffc22e":"#fff6df");return a.onBeforeCompile=u=>{Object.assign(u.uniforms,{uPt:{value:Math.max(0,jy.indexOf(n.p||""))},uAx:{value:t},uCy:{value:e},uRb:{value:s==="rb"?1:0},uC2:{value:h}}),u.vertexShader=`varying vec3 oP;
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
 diffuseColor.rgb=mix(diffuseColor.rgb,uC2,m);}`)},a.customProgramCacheKey=()=>"skin1",a}var hn="paint",ke="matte",Em={feest(n){n.add(Le(.27,.6,24),"#2fb5e0",hn,[0,.28,0]);for(let t=0;t<14;t++){let e=.06+t%4*.115,i=t*2.4,s=.27*(1-e/.6)+.012;n.add(k(8),["#ffd23c","#ff5d8f","#ffffff"][t%3],hn,[Math.cos(i)*s,e,Math.sin(i)*s],[0,0,0],.036)}n.add(qt(.265,.045,26),"#ffd23c",ke,[0,0,0],[Math.PI/2,0,0]);for(let t=0;t<9;t++)n.add(k(8),"#ff5d8f",ke,[Math.cos(t*2.4)*.06,.6+Math.sin(t*1.7)*.05,Math.sin(t*2.4)*.06],[0,0,0],.062)},strik(n){for(let t of[-1,1])n.add(k(18),"#ff4f8b",hn,[t*.23,.12,0],[0,0,t*.35],[.23,.17,.1]),n.add(k(12),"#d92f6c",hn,[t*.17,.11,.05],[0,0,t*.35],[.1,.05,.07]);n.add(k(14),"#ffd23c",hn,[0,.11,.03],[0,0,0],[.09,.11,.1])},pompom(n){n.add(new Un(1,22,12,0,Mt,0,1.6),"#12a391",ke,[0,.02,0],[0,0,0],[.35,.4,.35]);for(let t of[.14,.26])n.add(qt(Math.sqrt(1-Math.pow((t-.02)/.4,2))*.35,.026,26),"#fff3da",ke,[0,t,0],[Math.PI/2,0,0]);n.add(qt(.33,.075,26),"#0d7f72",ke,[0,.02,0],[Math.PI/2,0,0]);for(let t=0;t<14;t++){let e=t*2.4,i=1-t/6.5,s=Math.sqrt(Math.max(0,1-i*i));n.add(k(8),"#fff3da",ke,[Math.cos(e)*s*.085,.5+i*.085,Math.sin(e)*s*.085],[0,0,0],.06)}},krans(n){n.add(qt(.33,.035,28),"#4f9a34",ke,[0,.03,0],[Math.PI/2,0,0]);for(let t=0;t<9;t++){let e=t/9*Mt,i=Math.cos(e)*.34,s=Math.sin(e)*.34,r=["#ff5d8f","#fff6df","#ffb02e"][t%3];for(let a=0;a<5;a++){let o=a/5*Mt;n.add(k(8),r,ke,[i+Math.cos(o)*.055,.07,s+Math.sin(o)*.055],[0,0,0],[.045,.03,.045])}n.add(k(8),t%3===2?"#8a3d12":"#ffd23c",ke,[i,.09,s],[0,0,0],.033),n.add(k(8),"#6dbb45",ke,[Math.cos(e+.35)*.35,.03,Math.sin(e+.35)*.35],[0,-e,.4],[.07,.02,.04])}},antenne(n){n.add(qt(.3,.035,24,Math.PI),"#8d55dc",hn,[0,-.12,0],[0,0,0]);for(let t of[-1,1]){let e=[];for(let s=0;s<=30;s++){let r=s*1.25;e.push([t*(.14+s*.006)+Math.cos(r)*.03,.13+s*.0125,Math.sin(r)*.03])}n.add(Zt(e,.014,60,6),"#e9ecf2","metal");let i=new $i;for(let s=0;s<10;s++){let r=s/10*Mt,a=s%2?.065:.14;i[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}n.add(new gs(i,{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),"#ffcb2e",hn,[t*.33,.62,-.025],[0,0,-t*.2])}},kok(n){n.add(dt(.27,.25,.26,24),"#ffffff",ke,[0,.12,0],[0,0,0],1,(t,e,i)=>.9+.1*Math.abs(Math.sin(Math.atan2(i,t)*9)));for(let t=0;t<7;t++){let e=t/7*Mt;n.add(k(14),"#ffffff",ke,[Math.cos(e)*.2,.36,Math.sin(e)*.2],[0,0,0],[.19,.16,.19])}n.add(k(16),"#ffffff",ke,[0,.45,0],[0,0,0],[.25,.17,.25]),n.add(qt(.262,.022,26),"#ff6a3a",hn,[0,.05,0],[Math.PI/2,0,0])},ijs(n){for(let[t,e,i,s,r]of[[0,.13,0,.29,"#ffb3cf"],[0,.12,0,.27,"#ff9ac0"]])n.add(k(20),r,ke,[t,e,i],[0,0,0],[s,s*.8,s]);for(let t=0;t<9;t++){let e=t/9*Mt;n.add(k(10),"#ffb3cf",ke,[Math.cos(e)*.25,.02+t%3*.02,Math.sin(e)*.25],[0,0,0],[.09,.07+t%2*.04,.09])}n.add(Le(.23,.56,20),"#e0a04e",ke,[0,.56,0],[0,0,0],1,(t,e,i)=>{let s=Math.atan2(i,t)*3;return .8+.3*Math.abs(Math.sin(s+e*12))});for(let t=0;t<10;t++)n.add(On(.014,.05,6),["#2fb5e0","#ffd23c","#ffffff","#5fd13e"][t%4],hn,[Math.cos(t*2.4)*.26,.16+t%3*.03,Math.sin(t*2.4)*.26],[t,t*2,0])},prop(n){let t=["#ffcc2e","#2f74ea","#45b944","#ff7fb4"];for(let e=0;e<8;e++)n.add(new Un(1,5,12,e/8*Mt,Mt/8,0,1.58),t[e%4],hn,[0,0,0],[0,0,0],[.34,.34,.34]);n.add(k(16),"#2f74ea",hn,[0,.02,.3],[.12,0,0],[.25,.025,.2]),n.add(dt(.02,.02,.16,8),"#c9ccd6","metal",[0,.4,0]);for(let e of[-1,1])n.add(k(12),e>0?"#ffcc2e":"#ec3f38",hn,[e*.17,.48,0],[e*.5,0,0],[.18,.02,.065]);n.add(k(10),"#ffffff",hn,[0,.48,0],[0,0,0],.045)},tover(n){n.add(dt(.5,.5,.035,30),"#4a35a8",ke,[0,0,0]),n.add(qt(.5,.022,30),"#ffcf3c","metal",[0,0,0],[Math.PI/2,0,0]);for(let[t,e,i,s,r,a]of[[.14,.27,.21,0,0,0],[.36,.215,.13,.01,-.02,-.08],[.55,.135,.06,.03,-.05,-.22]])n.add(dt(i,e,.25,20),"#5a42c8",ke,[s,t,r],[a,0,0]);n.add(Le(.062,.24,12),"#5a42c8",ke,[.05,.74,-.12],[-.75,0,0]),n.add(qt(.275,.035,26),"#ffcf3c","metal",[0,.06,0],[Math.PI/2,0,0]);for(let[t,e,i]of[[1.2,.2,.255],[2.4,.3,.215],[.2,.34,.2],[4,.22,.25],[5.2,.36,.19],[1.7,.48,.155]])n.add(k(8),"#ffe15a","glow",[Math.cos(t)*i,e,Math.sin(t)*i],[0,0,0],.022)},kroon(n){n.add(dt(.29,.27,.16,26,!0),"#ffc02e","metal",[0,.06,0]),n.add(dt(.27,.25,.16,26,!0).scale(-1,1,1),"#e09a1c",hn,[0,.06,0]);for(let t=0;t<8;t++){let e=t/8*Mt;n.add(Le(.085,.24,4),"#ffc02e","metal",[Math.cos(e)*.28,.23,Math.sin(e)*.28],[0,-e+Math.PI/4,0],[1,1,1]),n.add(k(10),"#ffe9b0","metal",[Math.cos(e)*.28,.37,Math.sin(e)*.28],[0,0,0],.036),n.add(k(10),["#ec2f5a","#2f8bea","#3cc06a"][t%3],hn,[Math.cos(e+.39)*.292,.06,Math.sin(e+.39)*.292],[0,0,0],.045)}n.add(qt(.285,.03,28),"#ffd86a","metal",[0,-.02,0],[Math.PI/2,0,0]),n.add(k(16),"#b02a5c",ke,[0,.06,0],[0,0,0],[.25,.16,.25])},ananas(n){n.add(k(22),"#ffb52e",ke,[0,.27,0],[0,0,0],[.27,.34,.27]);for(let t=0;t<5;t++)for(let e=0;e<9;e++){let i=-.7+t*.34,s=Math.sqrt(1-i*i),r=(e+t%2*.5)/9*Mt;n.add(k(6),"#d9831c",ke,[Math.cos(r)*s*.272,.27+i*.342,Math.sin(r)*s*.272],[0,0,0],.034)}for(let t=0;t<13;t++){let e=t*2.4,i=.34-t*.012,s=.95-t*.07;n.add(Le(.05,i,6),t%2?"#4fa83a":"#3b8a34",ke,[Math.cos(e)*Math.sin(s)*i*.5,.58+Math.cos(s)*i*.5,Math.sin(e)*Math.sin(s)*i*.5],new Ie().setFromUnitVectors(new D(0,1,0),new D(Math.cos(e)*Math.sin(s),Math.cos(s),Math.sin(e)*Math.sin(s))),[1,1,1])}}},nM={plons:[.77,-.04,1],sloom:[.79,-.06,1.02],kwebbel:[.78,-.06,.98],klieder:[.69,-.08,.86],boing:[.72,-.1,.82],vlek:[.77,-.05,.9]},Tm=(n,t,e)=>new re().compose(new D(...n),new Ie().setFromEuler(new _n(...t)),new D(e,e,e));function iM(n,t,e,i){if(!Em[e])return;let s=nM[t];n.xf=i?Tm([0,1.12,t==="kwebbel"?.22:.03],[-.03,0,-.07],.95):Tm([0,s[0],s[1]],[-.08,0,-.09],s[2]),Em[e](n),n.xf=null}var Am={plons:[.2,.47,.35,.125,0],sloom:[.18,.39,.43,.115,0],kwebbel:[.29,.48,.3,.125,.42],klieder:[.37,.53,.27,.165,.36],boing:[.335,.61,.175,.185,.2],vlek:[.2,.46,.37,.125,0]},sM=(n,t)=>{let e=new $i;if(t==="hart"){let s=n*1.28;e.moveTo(0,-s*1.15),e.bezierCurveTo(-s*1.6,-s*.1,-s*1.05,s*1.25,0,s*.55),e.bezierCurveTo(s*1.05,s*1.25,s*1.6,-s*.1,0,-s*1.15)}else if(t==="ster")for(let s=0;s<10;s++){let r=s/10*Mt,a=s%2?n*1.16:n*1.3+Math.min(n*.75,.1);e[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}else e.absarc(0,0,n*1.25,0,Mt);let i=new rr;return i.absarc(0,0,n*.88,0,Mt,!0),e.holes.push(i),new gs(e,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14})};function rM(n,t,e){let i=Am[t]||Am.plons;if(!e)return;let[s,r,a,o,l]=i,h={zon:"#1b1320",rond:"#e8b53a",hart:"#ff3f7f",ster:"#ffc02e",duik:"#ff8a2e"}[e],u=o*1.12,p=o+.045,c=e==="rond"?"metal":hn;for(let x of[-1,1]){let m=[x*s+Math.sin(x*l)*p,r+.01,a+Math.cos(l)*p],g=[0,x*l,0];if(e==="zon"){let y=(M,w)=>{let b=new $i,v=u*M*1.25,S=u*M;return b.moveTo(-v,S*.75),b.quadraticCurveTo(-v,S*.95,-v*.7,S*.95),b.lineTo(v*.7,S*.95),b.quadraticCurveTo(v,S*.95,v,S*.75),b.quadraticCurveTo(v*.95,-S,0,-S),b.quadraticCurveTo(-v*.95,-S,-v,S*.75),new gs(b,{depth:w,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:2})};n.add(y(1.02,.03),h,hn,[m[0],m[1],m[2]-.02],g),n.add(y(.8,.01),"#3c4f86",hn,[m[0]+Math.sin(x*l)*.015,m[1],m[2]+.015],g)}else e==="rond"?n.add(qt(u*1.15,.028,30),h,c,m,g):e==="duik"?(n.add(qt(u*1.2,.065,26),h,ke,m,g),n.add(qt(u*1.05,.03,26),"#3fd0e8",hn,[m[0],m[1],m[2]+.04],g)):n.add(sM(u,e),h,hn,[m[0],m[1]-(e==="hart"?.01:0),m[2]-.02],g);let _=x*(Math.abs(m[0])+u*1.15*Math.cos(l));n.add(Zt([[_,r+.01,m[2]-Math.sin(l)*u],[x*Math.max(.47,Math.abs(_)*.98),r+.03,a*.45],[x*.46,r+.02,-.1]],e==="duik"?.03:.018,10,6),e==="duik"?"#26222a":h,c)}let f=s+Math.sin(l)*p-u*1.1,d=a+Math.cos(l)*p;n.add(Zt([[-f,r+.02,d+Math.sin(l)*u],[0,r+.05,d+Math.sin(l)*u*1.4+.01],[f,r+.02,d+Math.sin(l)*u]],e==="duik"?.035:.02,8,6),h,c)}function aM(n,t){if(t==="strikje"){n.add(qt(.3,.035,24),"#8c1f33",ke,[0,.63,0],[Math.PI/2,0,0]);for(let e of[-1,1])n.add(Le(.15,.24,14),"#e8324f",hn,[e*.13,.6,.35],[0,0,e*Math.PI/2],[1,1,.5]);n.add(k(12),"#ffd23c",hn,[0,.6,.37],[0,0,0],.065)}else if(t==="slinger")for(let e=0;e<13;e++){let i=e/13*Mt,s=Math.sin(i)*.37,r=Math.cos(i)*.35+.03,a=.55-Math.cos(i)*.1,o=["#ff5d8f","#ffd23c","#8d55dc","#fff6df"][e%4];for(let l=0;l<5;l++)n.add(k(7),o,ke,[s+Math.cos(l*1.257)*.06,a+Math.sin(l*1.257)*.06,r],[0,0,0],[.05,.05,.035]);n.add(k(7),e%4===1?"#ff8a2e":"#ffd23c",ke,[s*1.1,a,r*1.1],[0,0,0],.035)}else if(t==="cape"){let e=new Ve(1,1,14,12),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s)*2,a=.5-i.getY(s);i.setXYZ(s,r*(.24+.42*a),.67+.3*Math.sin(a*2.1)-.12*a*a+Math.cos(r*8)*.045*a,-.16-1.15*a+Math.abs(r)*.16*(1-a))}e.computeVertexNormals(),n.add(e,"#e02f4c","two"),n.add(qt(.29,.055,24),"#e02f4c",ke,[0,.64,0],[Math.PI/2,0,0]),n.add(k(12),"#ffc02e","metal",[0,.61,.33],[0,0,0],.075)}else if(t==="medaille"){for(let e of[-1,1])n.add(Zt([[e*.24,.66,-.1],[e*.25,.58,.2],[e*.12,.42,.37],[0,.3,.41]],.035,12,6),e>0?"#2f74ea":"#ec3f38",ke);n.add(dt(.14,.14,.05,26),"#ffc02e","metal",[0,.2,.43],[Math.PI/2-.1,0,0]),n.add(qt(.14,.025,26),"#ffe08a","metal",[0,.2,.44],[-.1,0,0]),n.add(k(10),"#fff2b8","metal",[0,.2,.455],[0,0,0],[.06,.06,.03])}else if(t==="parels")for(let e=0;e<20;e++){let i=e/20*Mt,s=e===0;n.add(k(12),s?"#ff9ac0":"#fdf6ee",hn,[Math.sin(i)*.34,.56-Math.cos(i)*.1-(s?.03:0),Math.cos(i)*.33+.04],[0,0,0],s?.085:.056)}}var Rm={plons:{"#8a5a3a":1,"#6e4429":.74,"#5d3822":.62},sloom:{"#a98f6c":1,"#5b4331":.55},kwebbel:{"#26222e":1},klieder:{"#4cc76a":1,"#35a653":.78,"#62d67c":1.12,"#2a7a40":.5,"#23663a":.45},boing:{"#5fd13e":1,"#2c7a2a":.5,"#23662a":.45},vlek:{"#f5a63a":1}};function Cm(n,t,e,i,s){let r=t&&Qi("f",t.f),a=r&&r[3];if(a){let o={};for(let l in Rm[n]){let h=Rm[n][l];if(a==="rb")o[l]=(u,p,c,f)=>tM(u,p,c,f).multiplyScalar(h);else{let u=new kt(a).multiplyScalar(h);o[l]=(p,c,f,d)=>d.copy(u)}}e.sub=i.sub=o}e.neck=t&&Qi("n",t.n)[0],i.hat=t&&Qi("h",t.h)[0]}function Pm(n,t,e,i,s){e.sub=i.sub=null,t&&(aM(e,Qi("n",t.n)[0]),rM(i,n,Qi("b",t.b)[0]),iM(i,n,Qi("h",t.h)[0],s))}var oM={plons:["#fdfdff"],sloom:["#8a5f3a"],kwebbel:["#d79a4a","#b97a34"],klieder:["#b45be0"],boing:["#ff5d8f","#ff85ab"],vlek:["#d8432f"]};function Im(n,t,e,i,s){let r=e&&Qi("c",e.c)[3],a=e&&Qi("p",e.p)[0];if(!r&&!a)return t;let o=s?[t]:oM[n],l=r==="rb"?"#ffffff":r||o[0];i.skin={},o.forEach((u,p)=>{let c=new kt(r?l:u);r&&p&&c.multiplyScalar(.82),i.skin[u]="#"+c.getHexString()});let h=s||n==="sloom";return i.sm=eM({c:r?e.c:"",p:a},h?0:1,s==="duik"?.78:s?.72:.66,l),r&&r!=="rb"?l:t}var Ze=[{id:"plons",name:"Plons",what:"de rivierotter",kart:"de Badkuip",col:"#2fb5e0"},{id:"sloom",name:"Sloom",what:"de luiaard met haast",kart:"de Boomstam",col:"#8ac63f"},{id:"kwebbel",name:"Kwebbel",what:"de toekan",kart:"de Fruitmand",col:"#ffb02e"},{id:"klieder",name:"Klieder",what:"de kameleon",kart:"de Verfpot",col:"#b45be0"},{id:"boing",name:"Boing",what:"de boomkikker",kart:"de Bloemkelk",col:"#ff5d8f"},{id:"vlek",name:"Vlek",what:"de jaguar",kart:"de Trommel",col:"#ff6a3a"}],cd="#1b1320";function fa(n,t,e,i,s,r,a=[0,0,1]){n.add(k(16),"#ffffff","paint",[t,e,i],[0,0,0],s);let o=Math.hypot(...a),l=a.map(u=>u/o),h=(u,p,c,f=[0,0])=>n.add(k(14),c,"paint",[t+l[0]*s*u+f[0]*s,e+l[1]*s*u+f[1]*s,i+l[2]*s*u],[0,0,0],s*p);h(.42,.68,r),h(.66,.47,cd),n.add(k(8),"#ffffff","glow",[t+l[0]*s*1.05+s*.2,e+l[1]*s*1.02+s*.28,i+l[2]*s*1.02],[0,0,0],s*.15)}var ef=(n,t,e,i=.3)=>{n.neck||n.add(qt(i,.085,20),e,"matte",[0,t,0],[Math.PI/2,0,0])},nf=(n,t,e,i=.38,s=.34)=>{for(let r of[-1,1])n.add(Zt([[r*s,i,0],[r*(s+.13),i-.16,.28],[r*.2,i-.1,.55]],.095,8,8),t,"matte"),n.add(k(12),e,"matte",[r*.2,i-.09,.57],[0,0,0],.125)},lM=(n,t,e,i,s=.5,r=.2)=>{n.add(qt(s,.05,28),"#3a2a24","matte",[0,t,0],[Math.PI/2-.12,0,0]);for(let a of[-1,1])n.add(dt(.16,.17,.12,18),i,"metal",[a*r,t+.06,e],[Math.PI/2-.3,0,0]),n.add(k(14),"#8fe6ff","paint",[a*r,t+.08,e+.05],[-.3,0,0],[.13,.13,.05])},cM={plons(n,t){let e="#8a5a3a",i="#e9cfa6";n.add(On(.33,.4,16),e,"matte",[0,.28,0]),n.add(k(16),i,"matte",[0,.28,.12],[0,0,0],[.26,.36,.25]),nf(n,e,"#6e4429"),ef(n,.64,"#ffcf3c"),n.add(Zt([[0,.1,-.25],[.08,.35,-.48],[.25,.8,-.55]],.1,8,8),e,"matte"),t.add(k(24),e,"matte",[0,.36,0],[0,0,0],[.5,.44,.46]),t.add(k(18),i,"matte",[0,.24,.22],[0,0,0],[.36,.27,.3]);for(let s of[-1,1]){t.add(k(14),i,"matte",[s*.13,.25,.44],[0,0,0],[.17,.13,.13]),t.add(k(12),e,"matte",[s*.42,.68,-.05],[0,0,0],.13),t.add(k(10),"#5d3822","matte",[s*.43,.69,.04],[0,0,0],.08),fa(t,s*.2,.47,.35,.125,"#5b3a1e");for(let r of[-1,0,1])t.add(dt(.008,.004,.34,4),"#fff6e6","matte",[s*.4,.24+r*.05,.45],[0,0,Math.PI/2+s*r*.2])}t.add(k(12),cd,"paint",[0,.33,.55],[0,0,0],[.09,.065,.06]),t.add(Zt([[-.1,.17,.5],[0,.13,.53],[.1,.17,.5]],.014,6,5),"#5d2b20","matte"),t.hat||lM(t,.7,.42,"#ffb52e",.415,.17)},sloom(n,t){let e="#a98f6c",i="#f3e2bf",s="#5b4331";n.add(On(.35,.36,16),e,"matte",[0,.28,0]),n.add(k(16),i,"matte",[0,.28,.13],[0,0,0],[.26,.34,.26]),nf(n,e,s,.4,.36);for(let r of[-1,1])for(let a of[-1,0,1])n.add(Le(.03,.16,6),"#fff3da","paint",[r*.2+a*.05,.3,.7],[Math.PI/2+.5,0,0]);ef(n,.63,"#ff6a4d"),t.add(k(24),e,"matte",[0,.36,-.02],[0,0,0],[.52,.47,.46]),t.add(k(20),i,"matte",[0,.33,.16],[0,0,0],[.42,.36,.34]);for(let r of[-1,1])t.add(k(14),s,"matte",[r*.23,.35,.38],[0,0,r*.55],[.19,.115,.12]),fa(t,r*.18,.39,.43,.105,"#4a2f1c"),t.add(Zt([[r*.28,.52,.44],[r*.18,.55,.47],[r*.09,.53,.47]],.02,6,5),s,"matte");if(t.add(k(12),cd,"paint",[0,.27,.5],[0,0,0],[.1,.07,.06]),t.add(Zt([[-.17,.17,.45],[0,.09,.49],[.17,.17,.45]],.018,8,5),"#5d2b20","matte"),!t.hat)for(let r=0;r<7;r++)t.add(Le(.07,.3,6),r%2?"#8fbf4a":e,"matte",[(r-3)*.07,.82,-.05-Math.abs(r-3)*.02],[-.3,0,-(r-3)*.22]);t.add(qt(.5,.06,28),"#e8432f","matte",[0,.6,-.02],[Math.PI/2-.18,0,0]),t.add(k(8),"#e8432f","matte",[-.5,.55,-.12],[0,0,0],.1)},kwebbel(n,t){let e="#26222e",i="#fff7e6";n.add(On(.34,.36,16),e,"paint",[0,.28,0]),n.add(k(16),i,"matte",[0,.4,.13],[0,0,0],[.25,.3,.25]);for(let r of[-1,1])n.add(k(14),e,"matte",[r*.36,.3,.18],[-.7,0,r*.25],[.1,.34,.18]),n.add(k(10),"#2f7de0","matte",[r*.33,.24,.45],[0,0,0],.12);for(let r of[-1,0,1])n.add($t(.12,.04,.55,.02,1),r?e:"#e8432f","matte",[r*.12,.1,-.5],[.45,r*.2,0]);t.add(k(24),e,"paint",[0,.38,-.02],[0,0,0],[.44,.44,.43]),t.add(k(18),i,"matte",[0,.26,.13],[0,0,0],[.34,.28,.32]);let s=(r,a,o)=>t.add(k(20),a,"paint",r,[o[3]||0,0,0],o.slice(0,3));s([0,.4,.62],"#ffb02e",[.17,.2,.42,.12]),s([0,.44,.86],"#ff7a2e",[.13,.155,.24,.35]),s([0,.37,1.02],"#26222e",[.075,.09,.12,.6]),s([0,.29,.58],"#ff8f3a",[.13,.08,.33,.16]),s([0,.55,.6],"#8fd44a",[.05,.06,.3,.16]);for(let r of[-1,1])t.add(k(16),"#39c2e8","matte",[r*.25,.46,.24],[0,0,0],[.17,.19,.16]),fa(t,r*.29,.48,.3,.125,"#2b6b30",[r*.5,.05,1]);if(!t.hat)for(let r of[-1,0,1])t.add(k(8),r?"#e8432f":"#ffcf3c","matte",[r*.05,.85,-.1-Math.abs(r)*.04],[-.5,0,-r*.45],[.05,.2,.06])},klieder(n,t){let e="#4cc76a",i="#d9f2a0",s="#ffd23c";n.add(On(.32,.38,16),e,"paint",[0,.28,0]),n.add(k(16),i,"matte",[0,.28,.11],[0,0,0],[.24,.35,.25]),nf(n,e,"#35a653");let r=[];for(let a=0;a<26;a++){let o=a/26*Mt*1.7,l=.36*(1-a/30);r.push([0,.45+Math.sin(o-1.2)*l,-.62-Math.cos(o-1.2)*l+0])}if(n.add(Zt([[0,.05,-.2],[0,.02,-.45],...r],.07,50,8),e,"paint"),ef(n,.62,"#b45be0"),t.add(k(24),e,"paint",[0,.34,0],[0,0,0],[.44,.38,.5]),t.add(k(18),e,"paint",[0,.25,.34],[0,0,0],[.31,.22,.3]),t.add(k(16),i,"matte",[0,.14,.26],[0,0,0],[.28,.14,.33]),t.hat||t.add(new Un(1,18,10),"#ff8a3c","paint",[0,.6,-.2],[-.55,0,0],[.07,.3,.34]),!t.hat)for(let a=0;a<4;a++)t.add(k(8),s,"paint",[0,.98-a*.17,-.38-a*.09+(a===0?.06:0)],[0,0,0],.07);for(let a of[-1,1])t.add(k(18),"#62d67c","paint",[a*.31,.5,.17],[0,0,0],.215),t.add(qt(.15,.05,18),s,"paint",[a*.4,.53,.3],[0,a*.4,0],1),fa(t,a*.37,.53,.27,.155,"#8a3fd0",[a*.45,.1,1]),t.add(k(8),s,"paint",[a*.38,.25,.2],[0,0,0],[.05,.08,.1]),t.add(k(6),"#2a7a40","matte",[a*.08,.33,.62],[0,0,0],.022);t.add(Zt([[-.27,.2,.45],[0,.13,.64],[.27,.2,.45]],.017,10,5),"#23663a","matte")},boing(n,t){let e="#5fd13e",i="#fff3c9",s="#2c7fe0",r="#ff7a2e";n.add(k(18),e,"paint",[0,.3,0],[0,0,0],[.37,.42,.33]),n.add(k(16),i,"paint",[0,.28,.1],[0,0,0],[.28,.34,.27]);for(let a of[-1,1]){n.add(k(12),s,"paint",[a*.34,.2,.02],[0,0,0],[.08,.26,.2]),n.add(Zt([[a*.3,.42,.05],[a*.46,.25,.3],[a*.2,.28,.55]],.07,8,8),e,"paint");for(let o of[-1,0,1])n.add(k(8),r,"paint",[a*.2+o*.08,.3,.62],[0,0,0],.055)}t.add(k(24),e,"paint",[0,.3,.02],[0,0,0],[.54,.37,.44]),t.add(k(20),i,"paint",[0,.2,.1],[0,0,0],[.48,.24,.39]);for(let a of[-1,1])t.add(k(18),e,"paint",[a*.32,.58,.1],[0,0,0],.225),fa(t,a*.335,.61,.175,.185,"#ff3b2e",[a*.25,.05,1]),t.add(k(10),"#ff9db5","matte",[a*.41,.27,.33],[0,0,0],[.07,.05,.04]),t.add(k(6),"#2c7a2a","matte",[a*.06,.4,.46],[0,0,0],.02);if(t.add(Zt([[-.37,.3,.3],[-.2,.2,.45],[0,.17,.5],[.2,.2,.45],[.37,.3,.3]],.018,14,5),"#23662a","matte"),t.hat||t.add(k(16),"#ff5d8f","matte",[0,.72,-.12],[0,0,0],[.2,.11,.2]),!t.hat)for(let a=0;a<5;a++)t.add(k(10),"#ff7fa8","matte",[Math.cos(a*1.257)*.17,.74,-.12+Math.sin(a*1.257)*.17],[0,0,0],[.11,.05,.11]);t.hat||t.add(k(10),"#ffd23c","matte",[0,.82,-.12],[0,0,0],.07)},vlek(n,t){let e="#f5a63a",i="#fff3dc",s="#4a2a1c";n.add(On(.34,.38,16),e,"matte",[0,.28,0]),n.add(k(16),i,"matte",[0,.28,.12],[0,0,0],[.25,.35,.26]),nf(n,e,i),ef(n,.63,"#2fb5a0"),n.add(Zt([[0,.1,-.25],[.1,.1,-.6],[.3,.4,-.8],[.25,.75,-.75]],.08,12,8),e,"matte"),n.add(k(10),s,"matte",[.25,.78,-.75],[0,0,0],.11),t.add(k(24),e,"matte",[0,.36,0],[0,0,0],[.52,.45,.46]),t.add(k(14),i,"matte",[0,.15,.3],[0,0,0],[.24,.14,.2]);let r=(a,o,l,h)=>{let u=new D(a/.52,(o-.36)/.45,l/.46).normalize();t.add(k(8),s,"matte",[u.x*.52,.36+u.y*.45,u.z*.46],Ms(u.x,u.y,u.z),[h,.014,h])};for(let a of[-1,1]){t.add(k(14),i,"matte",[a*.12,.23,.42],[0,0,0],[.16,.13,.12]),t.add(k(14),e,"matte",[a*.38,.72,-.04],[0,0,0],[.17,.19,.1]),t.add(k(12),"#ff9db5","matte",[a*.38,.71,.03],[0,0,0],[.1,.12,.06]),t.add(k(12),i,"matte",[a*.2,.5,.34],[0,0,0],[.16,.17,.1]),fa(t,a*.2,.46,.37,.125,"#2f9a3c"),r(a*.45,.5,.15,.075),r(a*.48,.3,.1,.06),r(a*.3,.78,.15,.06),r(a*.42,.4,-.2,.09),r(a*.25,.65,-.35,.09);for(let o of[-1,0,1])t.add(dt(.008,.004,.32,4),"#ffffff","matte",[a*.4,.22+o*.05,.43],[0,0,Math.PI/2+a*o*.2])}r(0,.9,.12,.06),r(0,.7,-.45,.09),t.add(k(12),"#e8577a","paint",[0,.31,.53],[0,0,0],[.085,.06,.055]),t.add(Zt([[-.14,.16,.47],[-.06,.13,.51],[0,.18,.53],[.06,.13,.51],[.14,.16,.47]],.015,12,5),"#5d2b20","matte")}},fM=(n,t)=>{n.add($t(1,.16,2.1,.07),"#3a3440","metal",[0,.3,0]);for(let e of[.82,-.78])n.add(dt(.06,.06,1.5,10),"#c9ccd6","metal",[0,.36,e],[0,0,Math.PI/2]);n.add(Zt([[-.62,.34,1.1],[-.35,.34,1.36],[.35,.34,1.36],[.62,.34,1.1]],.075,14,8),"#e9ecf2","metal"),n.add(Zt([[-.6,.36,-1.08],[-.35,.36,-1.22],[.35,.36,-1.22],[.6,.36,-1.08]],.065,14,8),"#e9ecf2","metal");for(let e of[-1,1])n.add(Zt([[e*.34,.5,-.75],[e*.42,.62,-1.05],[e*.42,.72,-1.36]],.085,10,10),"#d7dae3","metal"),n.add(dt(.12,.1,.12,12),"#8f93a0","metal",[e*.42,.735,-1.4],[-1.25,0,0]),n.add($t(.2,.1,.75,.05),t,"paint",[e*.72,.34,0]);n.add(Zt([[.72,.45,.1],[.86,.62,.15],[.86,.72,.3],[.86,.74,.5]],.035,10,8),"#e8b53a","metal"),n.add(Le(.16,.34,18),"#e8b53a","metal",[.86,.75,.62],[-Math.PI/2,0,0]),n.add(qt(.16,.022,20),"#f6cf66","metal",[.86,.75,.79]),n.add(k(14),"#2a2230","paint",[.86,.72,.16],[0,0,0],[.1,.1,.14]),n.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,.72,.55],[-.95,0,0])},hM={plons(n){n.add(Xn([[0,0],[.5,.02],[.66,.2],[.72,.48],[.8,.55],[.78,.6],[.68,.56],[.6,.3],[.4,.14],[0,.12]],30),"#fdfdff","paint",[0,.38,0],[0,0,0],[.92,1,1.48]),n.add(qt(.75,.055,34),"#2fb5e0","paint",[0,.955,0],[Math.PI/2,0,0],[.92,1.48,1]);for(let[e,i]of[[.5,.75],[-.5,.75],[.5,-.75],[-.5,-.75]])n.add(k(12),"#e8b53a","metal",[e,.34,i],[0,0,0],[.11,.16,.13]);n.add(Zt([[0,.9,1],[0,1.3,1],[0,1.36,.84],[0,1.24,.74]],.055,14,10),"#e8b53a","metal");for(let e of[-1,1])n.add(dt(.03,.03,.24,8),"#e8b53a","metal",[e*.16,1.05,1],[0,0,Math.PI/2]),n.add(k(10),e>0?"#ff5040":"#3a8fff","paint",[e*.28,1.05,1],[0,0,0],.07);for(let[e,i,s,r]of[[.45,1.02,-.7,.17],[.2,1.08,-.85,.2],[-.1,1.06,-.9,.22],[-.38,1.03,-.78,.18],[.55,.98,-.45,.12],[-.56,.98,-.5,.13],[.05,1.22,-.88,.14]])n.add(k(14),"#ffffff","paint",[e,i,s],[0,0,0],r);n.add(k(14),"#ffd23c","paint",[.5,1.03,.72],[0,0,0],[.15,.11,.19]),n.add(k(12),"#ffd23c","paint",[.5,1.18,.83],[0,0,0],.1),n.add(Le(.05,.1,8),"#ff7a2e","paint",[.5,1.17,.95],[1.57,0,0])},sloom(n){n.add(dt(.6,.64,2,22),"#8a5f3a","matte",[0,.66,0],[Math.PI/2,0,0],1,(t,e,i)=>.75+.35*Math.abs(Math.sin(Math.atan2(e-.66,t)*9)));for(let t of[1.005,-1.005])for(let e=0;e<4;e++)n.add(dt(.56-e*.14,.56-e*.14,.02+e*.012,22),e%2?"#c99559":"#eac88f","matte",[0,.66,t],[Math.PI/2,0,0]);n.add($t(.86,.3,.95,.14),"#5a3d26","matte",[0,1.16,-.15]),n.add($t(.9,.5,.16,.07),"#8ac63f","paint",[0,1.36,-.62],[-.15,0,0]);for(let[t,e,i]of[[.5,1.05,.6],[-.48,1.1,.3],[.55,.9,-.6],[-.5,1,-.75]])n.add(k(12),"#7fbf45","matte",[t,e,i],[0,0,0],[.2,.09,.24]);for(let[t,e,i]of[[.36,.75,.14],[.2,.88,.1],[-.4,-.85,.13]])n.add(dt(.04*i*8,.05*i*8,.2,8),"#fff3da","matte",[t,1.2,e]),n.add(new Un(1,16,8,0,Mt,0,1.6),"#ff5040","paint",[t,1.28,e],[0,0,0],[i,i*.8,i]),n.add(k(6),"#fff","paint",[t+i*.4,1.28+i*.6,e+i*.3],[0,0,0],i*.18);n.add(Zt([[-.5,.95,.75],[-.75,1.2,.85],[-.72,1.45,.95]],.06,8,7),"#7b5433","matte"),n.add(k(10),"#8ac63f","matte",[-.72,1.55,.97],[.4,0,.3],[.14,.05,.24])},kwebbel(n){let t="#d79a4a";for(let i=0;i<5;i++)for(let s=0;s<22;s++){let r=s/22*Mt,a=(s+i)%2*.05;n.add($t(.235,.13,.1,.04,1),(s+i)%2?t:"#b97a34","matte",[Math.cos(r)*(.66+i*.03+a),.46+i*.115,Math.sin(r)*(.98+i*.035+a)],[0,-r+Math.PI/2,0])}n.add(qt(.83,.07,30),"#e6b15f","matte",[0,1,0],[Math.PI/2,0,0],[.97,1.4,1]),n.add(dt(.6,.55,.1,20),"#8a5a2c","matte",[0,.45,0],[0,0,0],[1,1,1.5]);let e=[["#ff4b3a",.3,1.06,.95,.2],["#ffb02e",-.05,1.1,1,.22],["#8fd44a",-.38,1.05,.88,.19],["#8a3fd0",.5,1.02,.7,.13],["#8a3fd0",.56,1.1,.6,.12],["#ff4b3a",-.3,1.08,-.95,.2],["#ffb02e",.08,1.12,-1.02,.22],["#8fd44a",.42,1.06,-.9,.19]];for(let[i,s,r,a,o]of e)n.add(k(16),i,"paint",[s,r,a],[0,0,0],o),n.add(dt(.012,.016,.1,5),"#5a3a22","matte",[s,r+o,a]),n.add(k(8),"#4f9a34","matte",[s+.06,r+o+.03,a],[0,0,.4],[.07,.015,.035]);n.add(Zt([[-.8,1,-.3],[-.78,1.5,-.5],[0,1.95,-.62],[.78,1.5,-.5],[.8,1,-.3]],.05,24,8),"#e6b15f","matte")},klieder(n){n.add(dt(.68,.68,.78,30),"#e9ecf4","metal",[0,.74,-.05],[0,0,0],[1,1,1.25]),n.add(dt(.69,.69,.46,30),"#b45be0","paint",[0,.72,-.05],[0,0,0],[1,1,1.25]);for(let e of[.38,1.13])n.add(qt(.69,.045,30),"#cfd3de","metal",[0,e,-.05],[Math.PI/2,0,0],[1,1.25,1]);let t=["#ff4b3a","#ffd23c","#2fb5e0","#5fd13e","#ff7ab8"];for(let e=0;e<15;e++){let i=e/15*Mt+.2,s=.14+e*7%5*.08,r=Math.cos(i)*.7,a=Math.sin(i)*.875-.05;n.add(On(.065,s,8),t[e%5],"paint",[r,1.1-s/2,a]),n.add(k(10),t[e%5],"paint",[r,1.13,a],[0,0,0],[.1,.07,.1])}n.add(dt(.5,.5,.07,30),"#e9ecf4","metal",[0,.66,.93],[.42,0,0]),n.add(qt(.5,.04,30),"#cfd3de","metal",[0,.67,.93],[Math.PI/2+.42,0,0]),n.add(k(20),"#ffd23c","paint",[0,.69,.94],[.42,0,0],[.4,.07,.4]);for(let[e,i]of[[-.2,.2],[.02,.3],[.22,.16]])n.add(On(.06,i,8),"#ffd23c","paint",[e,.5-i/2,1.36]);for(let e of[-1,1])n.add(dt(.035,.045,.8,8),"#e0a45a","paint",[e*.42,1.35,-.95],[-.5,0,-e*.15]),n.add(dt(.08,.07,.16,10),"#d7dae3","metal",[e*.48,1.72,-1.15],[-.5,0,-e*.15]),n.add(Le(.09,.28,10),e>0?"#ff4b3a":"#2fb5e0","matte",[e*.51,1.92,-1.26],[-.5,0,-e*.15])},boing(n){let t="#ff5d8f";n.add(Xn([[0,0],[.45,.03],[.62,.22],[.66,.5],[.6,.5],[.5,.25],[0,.15]],26),"#58b947","paint",[0,.36,0],[0,0,0],[1,1,1.4]);for(let e=0;e<9;e++){let i=e/9*Mt+.35;if(Math.abs(Math.sin(i)-.95)<.02)continue;let s=Math.cos(i),r=Math.sin(i);n.add(k(16),e%2?t:"#ff85ab","paint",[s*.7,.88,r*1],new Ie().setFromEuler(new _n(0,-i,0)).multiply(new Ie().setFromEuler(new _n(0,0,-.5))),[.07,.42,.36],(a,o)=>.72+.35*we((o-.5)/.7,0,1))}for(let e of[-1,1])n.add(k(14),"#7fd05a","paint",[e*.78,.5,-.35],[0,e*.3,e*.5],[.3,.05,.55]),n.add(Zt([[e*.15,.8,1.05],[e*.25,1.25,1.3],[e*.3,1.35,1.5]],.028,10,6),"#ffd23c","paint"),n.add(k(10),"#ffb02e","paint",[e*.3,1.37,1.53],[0,0,0],.085);for(let e=0;e<6;e++)n.add(k(10),"#bff2ff","paint",[Math.cos(e*2.1)*.72,.72+e%3*.13,Math.sin(e*2.1)*1.12],[0,0,0],.05)},vlek(n){n.add(dt(.66,.56,.62,28),"#d8432f","paint",[0,.7,0],[0,0,0],[1,1,1.42]);for(let t of[.42,.99])n.add(qt(t>.6?.67:.58,.06,30),"#ffcf3c","metal",[0,t,0],[Math.PI/2,0,0],[1,1.42,1]);for(let t=0;t<14;t++){let e=t/14*Mt,i=(t+.5)/14*Mt;for(let[s,r]of[[e,i],[i,e+Mt/14]])n.add(Zt([[Math.cos(s)*.685,s===e?.97:.45,Math.sin(s)*.97],[Math.cos(r)*.66,s===e?.45:.97,Math.sin(r)*.94]].map((a,o)=>{let l=a[1]<.6;return[a[0]*(l?.9:1),a[1],a[2]*(l?.9:1)]}),.022,2,5),"#fff3da","matte")}n.add(k(20),"#2fb5a0","paint",[0,.6,1.02],[.3,0,0],[.5,.14,.34]);for(let t of[-1,0,1])n.add(k(12),t?"#fff3da":"#ffcf3c","paint",[t*.24,.72,1.06+(t?0:.06)],[.3,0,0],[.09,.04,.09]);for(let t of[-1,1])n.add(dt(.2,.17,.3,18),"#2fb5a0","paint",[t*.58,1.12,-.72]),n.add(dt(.205,.205,.04,18),"#fff3da","matte",[t*.58,1.28,-.72]),n.add(dt(.035,.035,.75,8),"#e0a45a","paint",[t*.3,1.35,-1],[-.5,0,t*.5]),n.add(k(10),"#fff3da","paint",[t*.13,1.65,-1.18],[0,0,0],.1)}},dM={plons:.5,sloom:1.02,kwebbel:.62,klieder:.85,boing:.62,vlek:.82},Lm={plons:"#fdfdff",sloom:"#f3e2bf",kwebbel:"#26222e",klieder:"#ffd23c",boing:"#5fd13e",vlek:"#ffcf3c"};function Dm(n,t,e,i){let s=(a,o,l,h,u=k(10),p="paint")=>{let c=i(o);n.add(u,h,p,[Math.cos(a)*c,e+Math.sin(a)*c*.9,o],Ms(Math.cos(a),Math.sin(a),0),[l,l*.35,l])},r=[-.5,-.05,.4,.85];for(let a of[0,Math.PI])r.forEach((o,l)=>{let h=a?Math.PI-.1-l%2*.35:.1+l%2*.35;if(t==="plons")s(h,o,.13,"#bdf0ff");else if(t==="sloom")s(h,o,.17,"#7fbf45"),s(h+.2,o+.14,.09,"#5f9b3c");else if(t==="kwebbel")s(h,o,.15,["#ff4b3a","#ffb02e","#8fd44a","#8a3fd0"][l]);else if(t==="klieder")s(h,o,.16,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][l]),s(h-.25,o+.1,.07,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][l]);else if(t==="boing"){for(let u=0;u<5;u++){let p=u*Mt/5;s(h+Math.sin(p)*.17,o+Math.cos(p)*.11,.07,"#fff3da")}s(h,o,.07,"#ffd23c")}else s(h,o,.15,"#4a2a1c"),s(h,o+.01,.08,"#f5a63a")})}var uM={raket(n,t,e){let i=Lm[t],s=a=>a<-.5?.56+.16*(a+1.3)/.8:a<.2?.72:.72-.5*Math.pow((a-.2)/1.7,1.6),r=[];for(let a=0;a<=16;a++){let o=-1.3+a/16*3.2;r.push([Math.max(.001,s(o)),o])}n.add(Xn(r,30),e,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.9]),n.add(Xn([[.5,1.12],[.43,1.36],[.3,1.64],[.14,1.86],[0,1.98]].map(([a,o])=>[a*1.02,o]),26),i,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.92]),n.add(k(12),"#ffcf3c","metal",[0,.72,2],[0,0,0],.1);for(let a of[-.95,1.08])n.add(qt(s(a)+.015,.05,30),"#e9ecf2","metal",[0,.72,a],[0,0,0],[1,.92,1]);n.add(qt(.5,.1,28),"#e9ecf2","metal",[0,1.3,-.2],[Math.PI/2,0,0],[1,1.15,1]),n.add(dt(.5,.42,.3,22),"#3a2a44","matte",[0,1.22,-.2],[0,0,0],[1,1,1.15]),n.add($t(.72,.62,.14,.07),i,"matte",[0,1.55,-.74],[-.22,0,0]);for(let a of[-1,1])n.add($t(.9,.1,.95,.05),i,"paint",[a*1,.6,-.72],[0,a*.5,a*-.18]),n.add(On(.2,.75,12),"#f4f6ff","paint",[a*1.36,.58,-.78],[Math.PI/2,0,0]),n.add(k(12),e,"paint",[a*1.36,.58,-.34],[0,0,0],[.2,.2,.34]),n.add(dt(.15,.22,.22,14,!0),"#8f93a0","metal",[a*1.36,.58,-1.36],[-Math.PI/2,0,0]),n.add(Zt([[a*.5,.34,.75],[a*.62,.12,.5],[a*.62,.12,-.6],[a*.5,.34,-.85]],.05,12,7),"#c9ccd6","metal"),n.add(k(10),"#8ff0ff","glow",[a*.36,.86,1.3],[0,0,0],[.11,.09,.1]);n.add($t(.1,1,.8,.05),i,"paint",[0,1.5,-1.12],[-.5,0,0]),n.add(dt(.36,.52,.34,20,!0),"#8f93a0","metal",[0,.72,-1.42],[Math.PI/2*-1,0,0]),n.add(dt(.3,.3,.04,18),"#ffb648","glow",[0,.72,-1.34],[Math.PI/2,0,0]),n.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,1.3,.42],[-.95,0,0]),Dm(n,t,.72,s)},duik(n,t,e){let i=Lm[t],s=r=>.86*Math.sqrt(Math.max(0,1-Math.pow((r-.1)/1.65,2)));n.add(k(34),e,"paint",[0,.78,.1],[0,0,0],[.86,.74,1.65]),n.add(qt(.865,.055,36),i,"paint",[0,.78,.1],[Math.PI/2,0,0],[1,1.91,1]),n.add(k(22),"#9fe9ff","paint",[0,.82,1.28],[0,0,0],[.5,.4,.46]),n.add(qt(.5,.075,28),"#e8b53a","metal",[0,.82,1.42],[0,0,0],[1,.82,1]);for(let r=0;r<10;r++){let a=r/10*Mt;n.add(k(7),"#f6cf66","metal",[Math.cos(a)*.5,.82+Math.sin(a)*.41,1.49],[0,0,0],.045)}n.add(qt(.52,.11,28),"#e8b53a","metal",[0,1.42,-.2],[Math.PI/2,0,0],[1,1.15,1]),n.add(dt(.52,.44,.34,22),"#3a2a44","matte",[0,1.3,-.2],[0,0,0],[1,1,1.15]),n.add($t(.72,.62,.14,.07),i,"matte",[0,1.62,-.74],[-.22,0,0]);for(let r of[-1,1])n.add(k(16),i,"paint",[r*.98,.62,-.15],[0,r*.4,r*-.25],[.42,.07,.38]),n.add(k(16),i,"paint",[r*.55,.82,-1.38],[0,r*-.35,0],[.42,.06,.24]),n.add(dt(.13,.16,.2,14),"#e9ecf2","metal",[r*.62,1.16,.82],[Math.PI/2-.1,0,0]),n.add(k(10),"#fff2b0","glow",[r*.62,1.17,.92],[0,0,0],[.11,.11,.05]),n.add(qt(.24,.05,20),"#e8b53a","metal",[r*.83,.84,.3],[0,Math.PI/2,0]),n.add(k(14),"#9fe9ff","paint",[r*.8,.84,.3],[0,0,0],[.07,.22,.22]),n.add(Zt([[r*.45,.2,.7],[r*.5,.06,.5],[r*.5,.06,-.5],[r*.45,.2,-.7]],.05,12,7),"#c9ccd6","metal");n.add(k(14),i,"paint",[0,1.28,-1.3],[-.35,0,0],[.06,.42,.3]),n.add(Zt([[.62,1.1,-.5],[.66,1.9,-.5],[.66,2.02,-.4],[.66,2.04,-.2]],.06,12,8),"#e9ecf2","metal"),n.add(k(10),"#8ff0ff","glow",[.66,2.04,-.16],[0,0,0],[.07,.07,.03]),n.add(qt(.4,.05,26),"#e9ecf2","metal",[0,.78,-1.72]),n.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,1.42,.42],[-.95,0,0]),Dm(n,t,.76,r=>s(r)*.98)}},ad=null,od=null,ld=null,sf=null;function pM(){if(od)return od;let n=new At;n.add(qt(.27,.125,26),"#26222a","matte",[0,0,0],[0,Math.PI/2,0],[1,1,1.25]);for(let t=0;t<14;t++){let e=t/14*Mt;n.add(new ii(.26,.07,.07),"#1b181f","matte",[0,Math.sin(e)*.385,Math.cos(e)*.385],[-e,0,0])}n.add(dt(.2,.2,.2,20),"#f6ead0","paint",[0,0,0],[0,0,Math.PI/2]);for(let t of[-1,1]){n.add(qt(.19,.03,20),"#ffcf3c","metal",[t*.1,0,0],[0,Math.PI/2,0]),n.add(k(12),"#ffcf3c","metal",[t*.1,0,0],[0,0,0],[.06,.07,.07]);for(let e=0;e<5;e++){let i=e/5*Mt;n.add(k(8),"#12a391","paint",[t*.1,Math.sin(i)*.125,Math.cos(i)*.125],[0,0,0],[.02,.035,.035])}}return od=n}function So(n,t,e){let i=Ze[n],s=new je,r=new je,a=new At,o=t?.9+(t==="duik"?.1:0):dM[i.id],l=Im(i.id,i.col,e,a,t);if(t)uM[t](a,i.id,i.col);else{let b=a.skin;a.skin=null,fM(a,l),a.skin=b,hM[i.id](a)}r.add(a.mesh());let h=new je,u=new At,p=new At;Cm(i.id,e,u,p,t),cM[i.id](u,p),Pm(i.id,e,u,p,t);let c=p.mesh();c.position.set(0,.62,.02);let f=u.mesh();h.add(f,c),h.position.set(0,o,-.2),r.add(h);let d=new At;d.add(qt(.19,.035,20),"#3a2a24","matte"),d.add(k(10),i.col,"paint",[0,0,0],[0,0,0],[.06,.06,.03]);for(let b=0;b<3;b++)d.add(dt(.015,.015,.19,6),"#c9ccd6","metal",[Math.sin(b*2.09)*.09,Math.cos(b*2.09)*.09,0],[0,0,-b*2.09]);let x=d.mesh(!1);x.position.set(0,o+(t?.5:.27),.42),x.rotation.x=-.55,r.add(x);let m=[];if(t){ad||(ad=new si({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.2,envMapIntensity:3,clearcoat:1,depthWrite:!1}));let b=new te(k(28),ad),v=i.id==="kwebbel";b.scale.set(.74,.74,v?.98:.74),b.position.set(0,.42,v?.3:.06),b.renderOrder=5,c.add(b);let S=new te(new At().add(qt(.44,.06,24),"#e9ecf2","metal",[0,0,0],[Math.PI/2,0,0]).geos().metal,mn.metal);S.position.y=-.14,c.add(S)}let g=null;if(t==="duik"){let b=new At;for(let v=0;v<4;v++)b.add(k(10),"#f6cf66","metal",[Math.cos(v*1.571)*.19,Math.sin(v*1.571)*.19,0],new Ie().setFromEuler(new _n(0,0,v*1.571)).multiply(new Ie().setFromEuler(new _n(.6,0,0))),[.19,.09,.03]);b.add(k(10),"#e8b53a","metal",[0,0,0],[0,0,0],.09),g=b.mesh(!1),g.position.set(0,.78,-1.72),r.add(g)}if(!t)for(let[b,v]of[[-.78,.82],[.78,.82],[-.8,-.78],[.8,-.78]]){let S=new je,A=pM().mesh(),E=v<0?1.06:.92;A.scale.setScalar(E),S.position.set(b,.385*E+.03,v),S.add(A),s.add(S),m.push([S,A])}sf||(sf=new Oe({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uT:{value:0}},vertexShader:"varying float y;uniform float uT;void main(){y=position.y;vec3 p=position;p.xz*=1.+.18*sin(uT*50.+p.y*9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){float t=clamp(y,0.,1.);vec3 c=mix(vec3(1.2,1.5,3.),vec3(3.2,1.1,.18),smoothstep(0.,.45,t));gl_FragColor=vec4(c*(1.-t)*1.3,1.);}"}));let _=(t==="raket"?[-1,1,0]:[-1,1]).map(b=>{let v=new te(new ms(.17,1,12,4,!0).translate(0,.5,0),sf);return t==="raket"?(v.position.set(b*1.36,b?.58:.72,-1.42),v.rotation.x=-1.571,v.scale.x=v.scale.z=b?.9:1.9,v.userData.main=!b):(v.position.set(b*.42,.75,-1.42),v.rotation.x=-1.38),v.visible=!1,r.add(v),v});ld||(ld=Bn(64,64,b=>{let v=b.createRadialGradient(32,32,4,32,32,32);v.addColorStop(0,"rgba(0,0,0,.62)"),v.addColorStop(.55,"rgba(0,0,0,.4)"),v.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=v,b.fillRect(0,0,64,64)}));let y=new te(new Ve(2.5,3.6).rotateX(-Math.PI/2),new Xi({map:ld,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));y.renderOrder=1;let M=new te(k(32),new si({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.15,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:150,iridescenceThicknessMaximum:600,envMapIntensity:2.6,clearcoat:1,depthWrite:!1,emissive:"#4fc4ff",emissiveIntensity:.12}));M.scale.setScalar(1.9),M.position.y=1.05,M.visible=!1,M.renderOrder=7,s.add(M),s.add(r);let w={roll:0,pitch:0,spin:0,hr:0};return t&&y.scale.setScalar(1),{root:s,blob:y,seat:o,skin:a.sm,drop(){let b=new Set([M.material,y.material,a.sm].filter(Boolean));for(let v of[s,y])v.traverse(S=>{S.isMesh&&S.geometry!==k(32)&&S.geometry!==k(28)&&S.geometry.dispose(),b.has(S.material)&&S.material.dispose()})},ch:i,i:n,bub:M,veh:t,anim(b,v){w.roll=Rn(w.roll,v.steer*.1+v.slip*.16,9,b),w.pitch=Rn(w.pitch,v.boost?-.11:v.air?-.09:0,8,b),r.rotation.set(w.pitch,0,w.roll),r.position.y=t?.2+Math.sin(v.t*2.6+n*1.7)*.07:(v.air?0:Math.sin(v.t*38+n)*.011*we(v.v/15,0,1))+(v.v<.5?Math.sin(v.t*26)*.008:0),t&&(r.rotation.z+=v.steer*.14+v.slip*.1),g&&(g.rotation.z+=(4+v.v*1.2+(v.boost?20:0))*b);for(let S=0;S<m.length;S++){let[A,E]=m[S];E.rotation.x+=v.v*b/.4,S<2&&(A.rotation.y=Rn(A.rotation.y,-v.steer*.45+v.slip*.35,12,b))}x.rotation.z=Rn(x.rotation.z,v.steer*.9,12,b),w.hr=Rn(w.hr,-v.steer*.42-v.slip*.25,8,b),c.rotation.set(v.spin?0:Math.sin(v.t*9+n)*.02,w.hr+(v.look||0),v.steer*.13+(v.spin?Math.sin(v.t*22)*.35:0)),h.rotation.z=Rn(h.rotation.z,-v.steer*.12,8,b),h.position.y=o+(v.happy?Math.abs(Math.sin(v.t*7+n))*.22:0),c.scale.y=1+Math.sin(v.t*17+n*2)*.012,sf.uniforms.uT.value=v.t;for(let S of _)if(t==="raket"){let A=S.userData.main,E=(A?1.9:.9)*(v.boost?1.25:1);S.visible=!0,S.scale.set(E,(v.boost?2.3:A?.4+v.v*.02:.2+v.v*.012)+Math.random()*.22,E)}else S.visible=!!v.boost,S.scale.set(1,1.1+Math.random()*.5,1);M.visible=!!v.shield,v.shield&&M.scale.setScalar(1.86+Math.sin(v.t*6)*.05)}}}var rf=class{constructor(t=700){this.n=t,this.i=0,this.d=[];for(let s=0;s<t;s++)this.d.push({l:0});let e=this.g=new ve;this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let i=(s,r,a)=>{let o=new en(r,a);o.setUsage(Ph),e.setAttribute(s,o)};i("position",this.p,3),i("c",this.c,4),i("s",this.s,1),this.m=new Oe({transparent:!0,depthWrite:!1,blending:Kl,blendSrc:jl,blendDst:ao,uniforms:{px:{value:500}},vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 q;void main(){q=c;vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(s*px/-e.z,300.);}",fragmentShader:"varying vec4 q;void main(){float d=smoothstep(.5,.12,length(gl_PointCoord-.5));gl_FragColor=q*d;}"}),this.o=new us(e,this.m),this.o.frustumCulled=!1,this.o.renderOrder=8}add(t,e,i,s,r,a,o,l,h,u,p=1,c=!1,f=0,d=0){let x=this.d[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:i,vx:s,vy:r,vz:a,l:o,L:o,s0:l,s1:h,r:u[0],gg:u[1],b:u[2],a:p,add:c,gr:f,drag:d})}burst(t,e,i,s,r,a,o={}){for(let l=0;l<s;l++){let h=Math.random()*Mt,u=Math.random()*1.4-.2,p=r*(.4+Math.random()*.8);this.add(t,e,i,Math.cos(h)*p*Math.cos(u),Math.sin(u)*p+(o.up||2),Math.sin(h)*p*Math.cos(u),(o.life||.9)*(.6+Math.random()*.7),o.s||.2,o.s1??.08,a[l%a.length],o.a??1,o.add,o.gr??-9,o.drag||0)}}step(t,e){this.m.uniforms.px.value=e;for(let i=0;i<this.n;i++){let s=this.d[i];if(s.l<=0){this.s[i]=0;continue}s.l-=t,s.vy+=s.gr*t;let r=1-s.drag*t;s.vx*=r,s.vz*=r,s.vy*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let a=Math.max(0,s.l/s.L),o=s.a*Math.min(1,a*2);this.p[i*3]=s.x,this.p[i*3+1]=s.y,this.p[i*3+2]=s.z,this.c[i*4]=s.r*o,this.c[i*4+1]=s.gg*o,this.c[i*4+2]=s.b*o,this.c[i*4+3]=s.add?0:o,this.s[i]=s.s1+(s.s0-s.s1)*a}for(let i of["position","c","s"])this.g.attributes[i].needsUpdate=!0}},Fi=n=>{let t=new kt(n);return[t.r,t.g,t.b]},mM={jungle:[["#b98450","#a87340","#c59160","#9c6a3b"],"#ffd23c","#12a391","#7b5433"],ruimte:[["#4a5378","#444d72","#515b84","#3e4668"],"#2fe0ff","#ff5db6","#c9d2f2"],snoep:[["#e9b06a","#dd9f57","#eeba78","#d99850"],"#ff5d8f","#57c9f0","#fffaf2"],zee:[["#9a7450","#8a6644","#a98058","#7f5c3c"],"#39d8b8","#ff8a7a","#8a6644"]};function Nm(n,t){let e=mM[n.def.id],i=new je,s=Ye(21),r=[],a=[],o=["#ff5d8f","#ffb02e","#2fb5e0","#8a5be0"];for(let b of n.def.boxes)[-4.6,-1.55,1.55,4.6].forEach((v,S)=>{let A=b*n.L,E=n.pos(A,v),I=new At,B=o[S];I.add($t(1.25,1.15,1.25,.16,3),B,"paint"),I.add($t(1.32,.3,.34,.06,2),"#fff3da","paint",[0,.5,0]),I.add($t(.34,.3,1.32,.06,2),"#fff3da","paint",[0,.5,0]);for(let q of[[.33,0],[0,.33]])I.add($t(q[0]?.34:1.31,1.18,q[0]?1.31:.34,.05,2),"#fff3da","paint");for(let q of[-1,1])I.add(qt(.22,.075,16),"#ffe15a","paint",[q*.24,.82,0],[.2,0,q*.5]);I.add(k(10),"#ffe15a","paint",[0,.72,0],[0,0,0],.12);let N=I.mesh();N.position.set(E.x,n.at(n.py,A)+1.15,E.z),i.add(N),a.push({s:A,d:v,g:N,t:0,y:N.position.y})});let l=[],h=["#39d0ff","#ff6ab0","#8fe85a","#ffb13a"];for(let[b,v,S]of[[.045,0,2],[.17,-3,0],[.2,3,0],[.31,0,3],[.375,-3.5,0],[.43,2,0],[.5,0,-3],[.56,3,0],[.675,-3,0],[.72,0,3],[.78,2,0],[.86,-2,3],[.965,0,-2]])for(let A=0;A<6;A++){let E=b*n.L+A*3.1,I=v+Math.sin(A/5*Math.PI)*S;l.push({s:E,d:I,t:0,c:A%4})}let u=new At;u.add(k(20),"#ffffff","paint",[0,0,0],[0,0,0],.42);let p=new si({vertexColors:!0,roughness:.04,clearcoat:1,envMapIntensity:1.9,emissiveIntensity:t?.9:.35,emissive:"#ffffff"});p.onBeforeCompile=b=>{b.uniforms.uT=Ne,b.vertexShader=`varying vec3 oP;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),b.fragmentShader=`varying vec3 oP;uniform float uT;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sw=sin(atan(oP.z,oP.x)*2.+oP.y*13.);float sm=smoothstep(.25,.5,sw);vec3 bc=diffuseColor.rgb;diffuseColor.rgb=mix(bc,vec3(1.),sm*.85);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=mix(bc,vec3(1.),sm*.5)*.6;")};let c=new En(u.geos().paint,p,l.length),f=new re,d=new Ie,x=new D(.2,1,.1).normalize(),m=new D,g=new D;l.forEach((b,v)=>{let S=n.pos(b.s,b.d);b.x=S.x,b.z=S.z,b.y=n.ground(b.s,b.d)+.75,c.setColorAt(v,new kt(h[b.c]))}),c.castShadow=!0,c.frustumCulled=!1,i.add(c),r.push((b,v)=>{for(let S of a)S.t>0?(S.t-=b,S.g.visible=S.t<=0,S.pop=0):(S.pop=Math.min(1,(S.pop??1)+b*3),S.g.scale.setScalar(.25+.75*S.pop),S.g.rotation.set(Math.sin(v*1.3+S.d)*.14,v*1.1+S.d,0),S.g.position.y=S.y+Math.sin(v*2.4+S.d)*.15);l.forEach((S,A)=>{S.t>0&&(S.t-=b);let E=S.t>0?1e-4:1;c.setMatrixAt(A,f.compose(m.set(S.x,S.y+Math.sin(v*3+A)*.09,S.z),d.setFromAxisAngle(x,v*2.2+A*.5),g.set(E,E,E)))}),c.instanceMatrix.needsUpdate=!0});let _=new Oe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:Ne},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT;void main(){vec2 p=v;float y=fract(p.y*3.-abs(p.x-.5)*1.5-uT*1.9);float a=smoothstep(.02,.1,y)*smoothstep(.62,.5,y);float e=smoothstep(0.,.05,p.x)*smoothstep(1.,.95,p.x)*smoothstep(0.,.04,p.y)*smoothstep(1.,.96,p.y);float br=1.-smoothstep(.0,.045,min(p.x,1.-p.x))*1.;vec3 c=mix(vec3(.02,.20,.17),vec3(1.9,1.35,.12),a);c=mix(c,vec3(.15,1.5,1.2),br);gl_FragColor=vec4(c,(.82+.18*a)*max(e,br));}"}),y=n.def.pads.map(([b,v])=>({s:b*n.L,d:v,w:1.9,len:7})),M=(b,v,S,A,E,I=8)=>{let B=[],N=[],q=[];for(let U=0;U<=I;U++){let L=b+v*U/I;for(let V of[-1,0,1]){let z=n.pos(L,S+V*A);B.push(z.x,E(L,S+V*A),z.z),N.push((V+1)/2,U/I)}if(U<I)for(let V=0;V<2;V++){let z=U*3+V;q.push(z,z+1,z+3,z+1,z+4,z+3)}}let C=new ve;return C.setAttribute("position",new Wt(B,3)),C.setAttribute("uv",new Wt(N,2)),C.setIndex(q),C.computeVertexNormals(),C};_.side=Ce;for(let b of y){let v=new te(M(b.s,b.len,b.d,b.w,(S,A)=>n.at(n.py,S)+.1),_);v.renderOrder=1,i.add(v)}let w=Bn(512,512,(b,v)=>{for(let S=0;S<8;S++){b.fillStyle=e[0][S%4],b.fillRect(0,S*64,v,64),b.fillStyle="rgba(40,20,8,.5)",b.fillRect(0,S*64,v,4),b.fillStyle="rgba(255,255,255,.1)",b.fillRect(0,S*64+5,v,5);for(let A=0;A<14;A++)b.fillStyle="rgba(60,32,14,.18)",b.fillRect(s()*v,S*64+10+s()*48,40+s()*160,2)}b.strokeStyle=e[1],b.lineWidth=44,b.lineJoin="miter";for(let S=0;S<2;S++)b.beginPath(),b.moveTo(90,300+S*170),b.lineTo(256,150+S*170),b.lineTo(422,300+S*170),b.stroke()});for(let b of n.ramps){let v=(I,B)=>n.at(n.py,I)+Math.pow(Math.max(0,n.wrap(I-b.s)>b.len+1?0:n.wrap(I-b.s))/b.len,1.35)*b.h+.06,S=new te(M(b.s,b.len,b.d,b.w,v,10),new Se({map:w,roughness:.7,side:Ce}));S.castShadow=S.receiveShadow=!0,i.add(S);let A=new At,E=I=>n.at(n.py,I);for(let I of[-1,1]){let B=[];for(let N=0;N<=8;N++){let q=b.s+b.len*N/8,C=n.pos(q,b.d+I*b.w);B.push([C.x,v(q)+.05,C.z]),N>1&&N%2===0&&A.add(dt(.1,.1,v(q)-E(q),8),e[3],"matte",[C.x,(v(q)+E(q))/2,C.z])}A.add(Zt(B,.11,12,8),e[2],"paint")}for(let I=0;I<5;I++){let B=n.pos(b.s+b.len-.05,b.d+(I-2)*b.w*.42);A.add($t(.18,b.h,.18,.03,1),e[3],"matte",[B.x,E(b.s+b.len)+b.h/2,B.z])}i.add(A.mesh())}return{group:i,boxes:a,mar:l,pads:y,step:(b,v)=>r.forEach(S=>S(b,v))}}function Um(){let n=new At,t=Ye(3);n.add(k(22),"#d3123f","paint",[0,0,0],[0,0,0],[1.15,.13,1.05]);for(let e=0;e<9;e++){let i=e/9*Mt;n.add(k(12),"#d3123f","paint",[Math.cos(i)*1.05,0,Math.sin(i)*1],[0,0,0],[.28+t()*.25,.1,.26+t()*.22])}for(let e=0;e<7;e++)n.add(k(10),"#ff5470","paint",[(t()-.5)*1.3,.1,(t()-.5)*1.3],[0,0,0],[.13,.1,.13]);return n.mesh()}function Fm(n){let t=new At;return t.add(k(22),n,"paint",[0,0,0],[0,0,0],[.5,.5,.6]),t.add(Le(.12,.16,10),n,"paint",[0,0,-.64],[Math.PI/2,0,0]),t.add(k(10),"#ffffff","glow",[.18,.26,.3],[0,0,0],[.1,.06,.08]),t.mesh()}function Om(){let n=new te(new to(.72,1,48).rotateX(-Math.PI/2),new Xi({color:new kt(3,2.1,.5),transparent:!0,depthWrite:!1,blending:yn,side:Ce}));return n.renderOrder=6,n}var gM=["boost","toet","pak","bel","tol","coin","splash","pop","hit","jump","drop","win","lose"],xM={boost:.7,toet:.6,pak:.6,bel:.7,tol:.6,coin:.38,splash:.8,pop:.5,hit:.5,drop:.5,jump:.3,win:.8,lose:.6},fd=!0,hd=null,dd=[1,1],de,wi,ha,Hs,wo=!0,ud=null,ai=null,vr=null,To={},pd={},Bm={},Jt={unlock(){if(!de){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;de=new n,wi=de.createGain(),wi.gain.value=wo?1:0;let t=de.createDynamicsCompressor();wi.connect(t),t.connect(de.destination),ha=de.createGain(),ha.gain.value=.5,ha.connect(wi),gM.forEach(Eo),Eo("sfeer").then(c=>{if(!c)return;vr=de.createBufferSource(),vr.buffer=c,vr.loop=!0,vr.loopStart=.15,vr.loopEnd=c.duration-.15;let f=de.createGain();f.gain.value=fd?.16:0,hd=f,vr.connect(f),f.connect(wi),vr.start()});let e=de.createOscillator(),i=de.createOscillator(),s=de.createBiquadFilter(),r=de.createGain();e.type="sawtooth",i.type="square",e.frequency.value=i.frequency.value=40,s.type="lowpass",s.frequency.value=300,r.gain.value=0;let a=de.createGain();a.gain.value=.35,e.connect(s),i.connect(a),a.connect(s),s.connect(r),r.connect(wi),e.start(),i.start();let o=de.createBuffer(1,de.sampleRate,de.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;let h=de.createBufferSource();h.buffer=o,h.loop=!0;let u=de.createBiquadFilter();u.type="bandpass",u.frequency.value=900,u.Q.value=.8;let p=de.createGain();p.gain.value=0,h.connect(u),u.connect(p),p.connect(wi),h.start(),Hs={o1:e,o2:i,f:s,g:r,nf:u,ng:p}}de.state!=="running"&&de.resume().catch(()=>{})},set(n){wo=n,wi&&(wi.gain.value=n?1:0)},play(n,t=1,e=1){if(!de||!wo)return;let i=de.currentTime;if(i-(Bm[n]||-1)<.05)return;if(Bm[n]=i,!To[n])return void Eo(n);let s=de.createBufferSource(),r=de.createGain();return s.buffer=To[n],s.playbackRate.value=e,r.gain.value=(xM[n]||.8)*t,s.connect(r),r.connect(wi),s.start(),s},say(n){!de||!wo||Eo(n).then(t=>{if(!t)return;let e=de.createBufferSource(),i=de.createGain();e.buffer=t,i.gain.value=1.05,e.connect(i),i.connect(wi),ha.gain.setTargetAtTime(.2,de.currentTime,.05),ha.gain.setTargetAtTime(.5,de.currentTime+t.duration,.25),e.start()})},world(n,t){fd=n==="jungle",hd&&(hd.gain.value=fd?.16:0),dd=t==="raket"?[1.7,5]:t==="duik"?[.62,1.6]:[1,1]},beep(n,t=.16,e=.25){if(!de||!wo)return;let i=de.currentTime,s=de.createOscillator(),r=de.createGain();s.type="triangle",s.frequency.value=n,r.gain.setValueAtTime(e,i),r.gain.exponentialRampToValueAtTime(1e-4,i+t),s.connect(r),r.connect(wi),s.start(i),s.stop(i+t+.02)},music(n,t=1){if(ud===n&&ai){ai.playbackRate.value=t;return}if(ai){try{ai.stop()}catch{}ai=null}ud=n,!(!n||!de)&&Eo("m_"+n).then(e=>{!e||ud!==n||ai||(ai=de.createBufferSource(),ai.buffer=e,ai.loop=!0,ai.loopStart=.06,ai.loopEnd=e.duration-.06,ai.playbackRate.value=t,ai.connect(ha),ai.start(0,.06))})},engine(n,t,e,i,s){if(!Hs)return;let r=de.currentTime,a=(38+n*3.1+(t?26:0))*dd[0];Hs.o1.frequency.setTargetAtTime(a,r,.05),Hs.o2.frequency.setTargetAtTime(a*.503,r,.05),Hs.f.frequency.setTargetAtTime(220+n*26+(t?500:0),r,.08),Hs.g.gain.setTargetAtTime(s?.075+n*.0012:0,r,.08),Hs.nf.frequency.setTargetAtTime(i?420:1300,r,.05),Hs.ng.gain.setTargetAtTime(s?e?.09:i?.1:.012*dd[1]:0,r,.06)},pause(n){de&&(n?de.suspend():de.resume()).catch(()=>{})},get ready(){return!!de}};function Eo(n){return To[n]?Promise.resolve(To[n]):de?pd[n]||(pd[n]=(async()=>{try{let t,e=window.TT_ASSETS&&window.TT_ASSETS[n];if(e){let i=atob(e),s=new Uint8Array(i.length);for(let r=0;r<s.length;r++)s[r]=i.charCodeAt(r);t=s.buffer}else{let i=await fetch("audio/"+n+".mp3");if(!i.ok)throw 0;t=await i.arrayBuffer()}return To[n]=await new Promise((i,s)=>de.decodeAudioData(t,i,s))}catch{return delete pd[n],null}})()):Promise.resolve(null)}var es=n=>document.querySelector(n),zn=es("#ui"),_t=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},Je=(n,t="")=>`<svg viewBox="0 0 64 64" ${t}>${n}</svg>`,di='stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',fe={pepper:Je(`<path ${di} fill="#ff4b2e" d="M44 18c10 8 8 34-22 40-8 1-14-3-14-7 14 0 20-10 20-20 0-9 8-18 16-13z"/><path ${di} fill="#5fc13e" d="M34 20c2-7 12-9 15 1-5-3-9 2-15-1zM43 14c0-5 3-8 8-8"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M42 27c2 8-1 15-7 20"/>`),jam:Je(`<path ${di} fill="#e0184a" d="M14 24h36l3 8v20a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7V32z"/><path ${di} fill="#ffb02e" d="M12 10h40v13H12z"/><path ${di} fill="#fff3da" d="M18 36h28v14H18z"/><circle cx="32" cy="43" r="4.500" fill="#e0184a"/>`),ballon:Je(`<path ${di} fill="#2fb5e0" d="M32 50C10 40 12 7 32 7s22 33 0 43z"/><path ${di} fill="#2fb5e0" d="m27 57 5-7 5 7z"/><path fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" d="M23 27c0-6 3-10 7-11"/>`),bel:Je(`<circle ${di} cx="32" cy="32" r="25" fill="#bdf0ff"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M17 30c1-7 6-12 12-13"/><circle cx="45" cy="44" r="3.500" fill="#ff9fd0"/><circle cx="38" cy="49" r="2" fill="#fff"/>`),toet:Je(`<path ${di} fill="#ffc02e" d="M24 26 54 10v44L24 38z"/><path ${di} fill="#e8432f" d="M8 25h10a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H8a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z"/><path ${di} fill="#ffe07a" d="M54 10c6 6 6 38 0 44-4-8-4-36 0-44z"/>`),drift:Je('<path fill="none" stroke="#fff3da" stroke-width="6" stroke-linecap="round" d="M12 54c0-26 12-36 34-36M26 56c0-18 8-24 22-24"/><path fill="#fff3da" d="m42 6 18 12-18 12z"/>'),l:Je('<path fill="#fff3da" d="M44 10v44L12 32z"/>'),r:Je('<path fill="#fff3da" d="M20 10v44l32-22z"/>'),back:Je('<path fill="none" stroke="#fff3da" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M40 12 20 32l20 20"/>'),pause:Je('<path stroke="#fff3da" stroke-width="10" stroke-linecap="round" d="M22 14v36M42 14v36"/>'),on:Je('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path fill="none" stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="M43 24q5 8 0 16M51 17q10 15 0 30"/>'),off:Je('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="m44 24 14 16M58 24 44 40"/>'),full:Je('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M10 24V10h14M40 10h14v14M54 40v14H40M24 54H10V40"/>'),small:Je('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M24 10v14H10M54 24H40V10M40 54V40h14M10 40h14v14"/>'),lock:Je('<path fill="none" stroke="#0d2f28" stroke-width="7" d="M20 30V20a12 12 0 0 1 24 0v10"/><rect x="12" y="28" width="40" height="28" rx="8" fill="#0d2f28"/><circle cx="32" cy="41" r="5" fill="#fff3da"/>'),paw:Je('<g fill="#fff3da"><ellipse cx="32" cy="43" rx="15" ry="12"/><ellipse cx="13" cy="29" rx="6" ry="8"/><ellipse cx="51" cy="29" rx="6" ry="8"/><ellipse cx="24" cy="17" rx="6" ry="9"/><ellipse cx="40" cy="17" rx="6" ry="9"/></g>'),kwast:Je('<path fill="#ffc02e" stroke="#0d2f28" stroke-width="3" stroke-linejoin="round" d="M32 6c10 14 17 22 17 33a17 17 0 0 1-34 0C15 28 22 20 32 6z"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M23 40c0 5 3 8 7 9"/>'),dob:Je('<rect x="8" y="8" width="48" height="48" rx="12" fill="#0d2f28"/><g fill="#fff3da"><circle cx="21" cy="21" r="5"/><circle cx="43" cy="43" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="43" cy="21" r="5"/><circle cx="21" cy="43" r="5"/></g>'),niet:Je('<circle cx="32" cy="32" r="20" fill="none" stroke="#8a7a58" stroke-width="6"/><path stroke="#8a7a58" stroke-width="6" d="m18 46 28-28"/>'),lijst:Je('<rect x="12" y="10" width="40" height="48" rx="7" fill="#fff3da"/><rect x="23" y="5" width="18" height="11" rx="4" fill="#ff6a3a"/><path fill="none" stroke="#12a391" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="m19 28 4 4 7-8M19 44l4 4 7-8"/><path stroke="#0d2f28" stroke-width="4" stroke-linecap="round" d="M36 29h9M36 45h9"/>'),bek:n=>Je(`<path fill="none" stroke="#0d2f28" stroke-width="5" d="M16 14H7c0 12 5 17 13 18M48 14h9c0 12-5 17-13 18"/><path ${di} fill="${n}" d="M15 7h34c0 18-5 31-13 33v8h9v9H19v-9h9v-8C20 38 15 25 15 7z"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8" d="M23 14c0 8 2 13 4 17"/>`),med:n=>Je(`<path fill="#2f74ea" d="M18 4h12l6 22H26z"/><path fill="#ec3f38" d="M46 4H34l-6 22h10z"/><circle ${di} cx="32" cy="42" r="16" fill="${n}"/><path fill="#fff" opacity=".75" d="m32 32 3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>`),home:Je('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M32 10 8 32h7v20h12V38h10v14h12V32h7z"/>'),star:n=>Je(`<path fill="${n?"#ffc02e":"#dcc79a"}" stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" d="m32 5 8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 24l19-2z"/>`),mar:Je('<circle cx="32" cy="32" r="26" fill="#39d0ff"/><path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" d="M16 40c8 4 10-18 18-16s8 12 14 8"/>')},Jm={pepper:"Turbopeper!",jam:"Plakjam!",ballon:"Waterballon!",bel:"Zeepbel!",toet:"Megatoeter!"},Km=[{id:"rustig",n:"Rustig",top:20,ai:.915,rub:.36},{id:"vlot",n:"Vlot",top:25,ai:.985,rub:.24},{id:"turbo",n:"Turbo",top:30,ai:1.005,rub:.15}],jm=Object.fromEntries(Object.entries({dag:[80,64,52.3],avond:[80,64,52.3],nacht:[80,64,52.3],snoep:[84.5,67.3,58],ruimte:[98,78.3,66],zee:[86.2,73,59]}).map(([n,t])=>[n,t.map(e=>[e*1.04,e*1.14])])),xf={dag:"jungle",avond:"woud",nacht:"pool",ruimte:"ruimte",snoep:"snoep",zee:"zee"},Qm="toetertoer-v2",Lo=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},Od=(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}},Bd=()=>{let n=Lo("speelkist-v1");return n&&Array.isArray(n.kids)&&n.kids.length?n:null},qs=()=>Bd()?.kids.map((n,t)=>String(n.name||"Speler "+(t+1)))||["Speler 1","Speler 2"],vM=n=>Object.values(n||{}).reduce((t,e)=>t+(+e||0),0),We=Lo(Qm),ft;if(!We||!Array.isArray(We.kids)){let n=Lo("toetertoer-v1");if(We={snd:n?.snd!==!1,cur:0,kids:[]},n){let{snd:t,...e}=n;e.tot=Math.max(vM(e.st),+e.n||0),We.kids=qs().map(()=>JSON.parse(JSON.stringify(e)))}}var ni=()=>Od(Qm,We),zd=null,kd=n=>{let t=We.kids[n]={ch:0,mood:"dag",sp:0,help:!0,st:{},best:{},n:0,tot:0,look:{},tb:{},cups:{},ct:{},op:{},...We.kids[n]};return sd[t.mood]||(t.mood="dag"),Ze[t.ch]||(t.ch=0),t};function Hd(n){We.cur=n,ft=kd(n),window.TT_TEST?.tot!=null&&(ft.tot=window.TT_TEST.tot),ma(Ys(ft.mood))||(ft.mood="dag")}var Vs={jungle:0,ruimte:5,snoep:12,zee:20},vf=["jungle","ruimte","snoep","zee"],ma=n=>ft.tot>=Vs[n]||(ft.st[n]||0)>0,mi=n=>{let t=zd||ft;return t.look[Ze[n].id]||(t.look[Ze[n].id]={})};Jt.set(We.snd);var $n=new tf(es("#gl")),ln=new Dn(58,1,.25,900),It,Ge,Yn,ns,bn,is=[],on="menu",ws=1,Ss=1,_r=!1,Bi=0,Re=null,Co=null,gi=[],Bt=null,Xs={jungle:{def:id,mk:Mm,veh:"",n:"Jungle",load:"De jungle wordt geplant...",dust:["#b98a5e","#6f9a3a"],leaf:["#7fbf45","#d6b23c","#4f9a34"]},ruimte:{def:gm,mk:bm,veh:"raket",n:"Ruimte",load:"De raketten worden volgetankt...",dust:["#a9a0d8","#c9c0ea"],leaf:["#2fe0ff","#ff5db6","#d7cdf0"]},snoep:{def:xm,mk:Sm,veh:"",n:"Snoepland",load:"De taarten komen uit de oven...",dust:["#c9986e","#ffe3ef"],leaf:["#ff5d8f","#ffcf3c","#57c9f0"]},zee:{def:vm,mk:wm,veh:"duik",n:"Onderwater",load:"De duikboten gaan te water...",dust:["#e8c8a0","#f2e4c8"],leaf:["#ffd8b0","#fff0d8","#ff9a8a"]}},Ys=n=>Xs[n]?n:"jungle",zm={},Sd={},ei=null,Gd,Vd,Wd,wd=Fi("#ffffff"),qd=["#ff5d8f","#ffd23c","#2fb5e0","#5fd13e","#ff6a3a"].map(Fi),_M=[[3,1.6,.3],[.5,1.7,3.2],[3.2,.6,2.6]];for(let n=qs().length;n-- >0;)Hd(n);Hd(Math.min(Bd()?.cur??We.cur,qs().length-1)||0);var md=n=>{let t=new Set;Object.values(Sd).flat().forEach(e=>{e.m.root.traverse(i=>{t.add(i.geometry),t.add(i.material)})}),n.traverse(e=>{e.geometry&&!t.has(e.geometry)&&e.geometry.dispose(),(e.isInstancedMesh||e.isLight)&&e.dispose?.();let i=e.material;if(i&&!t.has(i)&&!Object.values(t0).includes(i)){for(let s of["map","emissiveMap","normalMap"])i[s]?.dispose();for(let s of Object.values(i.uniforms||{}))s?.value?.isTexture&&s.value.dispose();i.dispose()}})},t0={},km=[];function mf(n){if(Co===n)return;let t=sd[n],e=$n.r;Ge&&(md(Yn.group),md(ns.group),md(bn.o),km.forEach(l=>l.dispose())),Ge=new Wi;let i=rd(e,t,!0),s=rd(e,t,!1),r=new ra(e);Ge.background=i.texture;let a=r.fromCubemap(s.texture);Ge.environment=a.texture,km=[i,a],r.dispose(),Ge.environmentIntensity=t.env,s.dispose(),Ge.fog=new Fa(t.fog,t.fogD),$n.mood(t);let o=Ys(n);if(ei=Xs[o],It=zm[o]=zm[o]||new Zc(ei.def),Ro=null,[Gd,Vd]=ei.dust.map(Fi),Wd=ei.leaf.map(Fi),Jt.world(o,ei.veh),Yn=ei.mk(It,t,e),t0=mn,ns=Nm(It,t.night),Ge.add(Yn.group,ns.group),is=Sd[ei.veh]=Sd[ei.veh]||Ze.map((l,h)=>({m:So(h,ei.veh,mi(h)),lk:xr(mi(h))})),is.forEach(l=>Ge.add(l.m.root,l.m.blob)),pa(),bn=new rf,Ge.add(bn.o),t.night){let l=new so("#ffe2b0",260,48,.52,.75,1.5);Ge.add(l,l.target),Yn.lamp=l}gi=[],Co=n,ln.position.set(0,8,40),yM(-10,ln),$n.r.compile(Ge,ln)}function pa(){is.forEach((n,t)=>{let e=xr(mi(t));if(e===n.lk)return;let i=n.m;n.m=So(t,ei.veh,mi(t)),n.lk=e;for(let s of["root","blob"])n.m[s].position.copy(i[s].position),n.m[s].rotation.copy(i[s].rotation),n.m[s].visible=i[s].visible,Ge.remove(i[s]),Ge.add(n.m[s]);i.drop()})}var yM=(n,t)=>{let e=It.pos(n,0);t.position.set(e.x,It.at(It.py,n)+3,e.z)};function e0(n,t){let e=es("#load");e.querySelector("p").textContent=n,e.classList.remove("off"),setTimeout(()=>requestAnimationFrame(()=>{t(),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("off")))}),window.TT_TEST?0:480)}var me=(n,t)=>n+Math.random()*(t-n);function MM(n,t,e,i){return{...is[n],i:n,me:i,D:t,d:e,phi:0,v:0,y:It.ground(t,e),vy:0,gvy:0,air:!1,steer:0,drift:0,ch:0,slip:0,boost:0,spin:0,inv:0,shield:0,item:null,roul:0,mar:0,ai:{lane:me(-2.5,2.5),t:me(1,3),use:0,sk:me(-.025,.02)},rank:0,done:0,top:0,jmp:0}}function Ed(n,t,e){let i=It.wrap(n.D),s=It.at(It.k,i),r=It.lim(i),a=n.top*(1+.011*n.mar),o=Math.abs(n.d)>It.hw+.4&&!n.air;n.boost>0?(n.boost-=e,a*=1.4):o&&(a*=.68),n.spin>0&&(n.spin-=e,a*=.22),n.inv>0&&(n.inv-=e),n.shield>0&&(n.shield-=e),n.v+=(a-n.v)*(1-Math.exp(-e*(n.v>a?n.spin>0?4:1.6:n.boost>0?4.5:.95))),n.steer=Rn(n.steer,n.spin>0?0:t.steer,t.ana?18:9,e);let l=n.steer;if(t.drift&&!n.drift&&!n.air&&n.spin<=0&&n.v>9&&Math.abs(l)>.28&&(n.drift=Math.sign(l),n.ch=0,n.vy=3.1*Math.sqrt((It.def.grav||23)/23),n.air=!0,n.me&&Jt.play("jump")),n.drift)if(!t.drift||n.spin>0||n.v<7){let c=n.ch>2.1?1.45:n.ch>.85?.75:0;c&&n.spin<=0&&(n.boost=Math.max(n.boost,c),n.me&&(Jt.play("boost",.8,c>1?1:1.2),Tr(c>1?"Superdrift!":"Drift!"),Mn(c>1?"sdrift":"drift"),c>1&&Mn("drift"))),n.drift=0}else n.ch+=e*(.75+.5*Math.max(0,l*n.drift));n.slip=Rn(n.slip,n.drift*.42,8,e);let h=n.v*Math.cos(n.phi)/Math.max(.45,1-s*n.d)*e;if(t.help){let c=n.drift?n.drift*.26+l*.36:l*.5;n.phi+=(c-n.phi)*(1-Math.exp(-5*e))-s*h*.24;let f=Math.abs(n.d)-(It.hw-1);f>0&&Math.abs(l)<.9&&(n.phi-=Math.sign(n.d)*Math.min(f,2)*.5*e*(1-Math.abs(l)*.5))}else n.phi+=(n.drift?n.drift*.62+l*1.05:l*1.5)*we(n.v/9,0,1)*e-s*h;if(n.phi=we(n.phi,-.95,.95),n.d+=n.v*Math.sin(n.phi)*e,Math.abs(n.d)>r){let c=Math.sign(n.d);if(n.d=c*r,n.phi*c>.12&&n.v>8){n.me&&Jt.play("hit",we(n.phi*c,0,1)*1.5);let f=n.p;bn.burst(f.x,f.y+.5,f.z,6,4,Wd,{s:.3,drag:1})}n.phi*c>0&&(n.phi=-c*.1),n.v*=1-1.1*e}n.D+=h;let u=It.ground(n.D,n.d);if(n.air)n.vy-=(It.def.grav||23)*e,n.y+=n.vy*e,n.jmp+=e,n.y<=u&&n.vy<=Math.max(0,n.gvy)+.01&&(n.y=u,n.air=!1,n.jmp>.42&&(bM(n,9),n.me&&Jt.play("drop",.6),n.boost=Math.max(n.boost,.5)),n.vy=0),n.gvy=0;else{let c=(u-n.y)/e;n.y-u>.55?(n.air=!0,n.jmp=0,n.vy=we(n.gvy,0,7.5),n.me&&n.vy>3&&(Tr("Hoppa!"),Jt.play("jump"),Mn("sprong"))):(n.gvy=Rn(n.gvy,c,20,e),n.y=c<0?Math.max(u,n.y-Math.max(9,-c)*e):u),n.air===!1&&(n.jmp=0)}let p=It.pos(n.D,n.d);n.p={x:p.x,y:n.y,z:p.z},n.yaw=Math.atan2(p.tx,p.tz)-n.phi}var bM=(n,t)=>{let e=Math.abs(n.d)>It.hw?Vd:Gd;for(let i=0;i<t;i++)bn.add(n.p.x+me(-.9,.9),n.p.y+.15,n.p.z+me(-.9,.9),me(-2,2),me(.6,2.4),me(-2,2),me(.4,.9),.35,1.5,e,.42,!1,-1,2)};function SM(n,t){let e=Math.sin(n.yaw-n.slip*1),i=Math.cos(n.yaw-n.slip),s=Math.abs(n.d)>It.hw+.3;if(!(n.me||Math.abs(n.D-Re.D)<45))return;let a=(o,l)=>[n.p.x-e*l-i*o*-1*-1,n.p.y+.14,n.p.z-i*l+e*o];if(!n.air&&n.v>6){let o=n.drift||s?.9:.28;if(Math.random()<o){let l=Math.random()<.5?-1:1,[h,u,p]=a(l*.8,1);bn.add(h,u,p,-e*2+me(-.8,.8),me(.5,1.7),-i*2+me(-.8,.8),me(.35,.75),.3,s||n.drift?1.5:1,s?Vd:Gd,n.drift||s?.42:.26,!1,-.5,1.5)}if(s&&Math.random()<.3){let[l,h,u]=a(me(-.8,.8),.9);bn.add(l,h,u,me(-2,2),me(2,5),me(-2,2),.7,.16,.12,Wd[Math.random()*3|0],1,!1,-9)}}if(n.drift&&!n.air){let o=_M[n.ch>2.1?2:n.ch>.85?1:0];if(n.ch>.25)for(let l of[-1,1]){let[h,u,p]=a(l*.82,.95);bn.add(h,u,p,-e*3+me(-2.5,2.5),me(1,4.5),-i*3+me(-2.5,2.5),me(.15,.38),.2,.05,o,1,!0,-9)}}if(n.boost>0&&Math.random()<.8){let[o,l,h]=a(me(-.4,.4),1.7);bn.add(o,l+.5,h,-e*4+me(-1,1),me(0,1.4),-i*4+me(-1,1),.3,.42,.08,[2.6,.9,.2],.8,!0,0)}if(ei.veh==="duik"&&Math.random()<(n.boost>0?.9:.35)){let[o,l,h]=a(me(-.5,.5),1.8);bn.add(o,l+.5,h,me(-.6,.6),me(1,2.6),me(-.6,.6),me(.5,1.1),.16,.26,[.8,1,1.1],.55,!0,2)}ei.def===id&&It.bridge[Math.floor(It.wrap(n.D)/It.ds)%It.n]&&n.me&&Math.random()<.05&&bn.burst(n.p.x+i*6,1,n.p.z-e*6,4,2,[wd],{s:.2})}function wM(n){let t=n.rank/5,e={pepper:1+t*3,jam:1.6-t,ballon:n.rank?1.2+t*.6:0,bel:1.3-t*.6,toet:n.rank?.5+t*1.1:.35},i=Object.values(e).reduce((s,r)=>s+Math.max(0,r),0)*Math.random();for(let s in e)if(i-=Math.max(0,e[s]),i<=0)return s;return"pepper"}function Po(n,t){if(n.shield>0){n.shield=0,n.inv=.8,Jt.play("pop",Mr(n)),bn.burst(n.p.x,n.p.y+1,n.p.z,16,5,[Fi("#bdf0ff"),wd],{s:.22,gr:-3});return}if(n.inv>0||n.done)return;n.spin=t==="toet"?.7:1.05,n.inv=2.6,n.boost=0,n.drift=0;let e=Math.min(n.mar,2);n.mar-=e,Jt.play(t==="ballon"?"splash":"tol",Mr(n)),n.me&&(Tr(t.say||(t==="ballon"?"Kletsnat!":t==="jam"?"Plak plak!":"Toet! Schrik!")),Er()),bn.burst(n.p.x,n.p.y+.8,n.p.z,t==="ballon"?34:14,t==="ballon"?6:4,t==="ballon"?[Fi("#7fdcff"),wd]:t==="jam"?[Fi("#e0184a")]:[Fi("#ffe15a")],{s:.3})}var Mr=n=>n.me?1:we(1-Math.abs(n.D-Re.D)/55,0,1)*.7;function Xd(n){if(!Bt||!Bt.go||n.spin>0||n.done)return;if(!n.item){n.me&&(Jt.play("toet",.8,1.1),n.toot=.5);return}let t=n.item;if(n.item=null,n.me&&(Tr(Jm[t]),Er(),Bt.solo||Mn("ding")),t==="pepper")n.boost=1.9,Jt.play("boost",Mr(n));else if(t==="bel")n.shield=7,Jt.play("bel",Mr(n));else if(t==="jam"){let e=n.D-3.2,i=n.d,s=It.pos(e,i),r=Um();r.position.set(s.x,It.ground(e,i)+.06,s.z),Ge.add(r),gi.push({k:"jam",D:e,d:i,m:r,own:n,t:45,age:0}),Jt.play("drop",Mr(n))}else if(t==="ballon"){let e=Fm(Ze[n.i].col);Ge.add(e);let i=null,s=150;for(let r of Bt.ks){let a=r.D-n.D;r!==n&&!r.done&&a>1&&a<s&&(s=a,i=r)}gi.push({k:"ballon",D:n.D+2.2,d:n.d,m:e,own:n,tg:i,t:5,age:0}),Jt.play("jump",Mr(n))}else{Jt.play("toet",Math.max(Mr(n),.25),.72);let e=Om();e.position.set(n.p.x,n.p.y+.7,n.p.z),Ge.add(e),gi.push({k:"ring",m:e,t:.55,T:.55}),n.toot=.8;for(let i of Bt.ks)i!==n&&Math.abs(i.D-n.D)<24&&(Po(i,"toet"),n.me&&Mn("raak"))}}function EM(n){gi=gi.filter(t=>{t.t-=n,t.age=(t.age||0)+n;let e=t.t<=0;if(t.k==="ring"){let i=1-t.t/t.T;t.m.scale.setScalar(2+i*24),t.m.material.opacity=1-i}else{if(t.k==="ballon"){t.D+=n*(Math.max(t.own.v,Bt.sp.top)+17),t.tg&&(t.d=Rn(t.d,t.tg.d,5,n));let i=It.pos(t.D,t.d);t.m.position.set(i.x,It.ground(t.D,t.d)+1+Math.sin(t.age*9)*.12,i.z),t.m.rotation.set(0,Math.atan2(i.tx,i.tz),t.age*6),Math.random()<.5&&bn.add(i.x,t.m.position.y,i.z,me(-1,1),me(0,1),me(-1,1),.5,.16,.04,Fi("#9fe6ff"),.9,!1,-6),t.tg&&t.D>t.tg.D+4&&(e=!0)}else{let i=Math.min(1,t.age*4);t.m.scale.set(i,i,i)}for(let i of Bt.ks)!(i===t.own&&t.age<(t.k==="jam"?1.2:9))&&!e&&Math.abs(i.D-t.D-(t.k==="jam"?Math.round((i.D-t.D)/It.L)*It.L:0))<1.5&&Math.abs(i.d-t.d)<1.5&&i.y-It.at(It.py,i.D)<1.6&&(Po(i,t.k),t.own.me&&!i.me&&Mn("raak"),e=!0);e&&t.k==="ballon"&&t.t>0&&bn.burst(t.m.position.x,t.m.position.y,t.m.position.z,12,4,[Fi("#9fe6ff")],{s:.2})}return e&&(Ge.remove(t.m),t.m.traverse(i=>i.geometry&&i.geometry.dispose())),!e})}var n0=(n,t)=>Math.sin(t*n.w+n.ph)*n.amp;function TM(){for(let n of Yn.haz||[]){let t=n.d=n0(n,Bi),e=It.pos(n.s,t),i=Math.abs(Math.sin(Bi*(n.hop>.5?3.4:9)+n.ph)),s=It.ground(n.s,t);if(n.y=s+n.hop*i,n.g.position.set(e.x,n.y,e.z),n.g.rotation.y=n.spin?Bi*2.5:Math.atan2(-e.tx,-e.tz),n.hop>.5&&n.g.scale.set(1.12-.2*i,.82+.3*i,1.12-.2*i),Bt&&Bt.go)for(let r of Bt.ks){let a=It.wrap(r.D)-n.s;Math.abs(a)<1.9&&Math.abs(r.d-t)<(Bt.sp.id==="rustig"&&r.me?1.15:1.6)&&r.y-s<1.5&&r.inv<=0&&!r.done&&(n.n=(n.n||0)+(r.me?1:0),Po(r,n),Bt.sp.id==="rustig"&&r.spin>0&&(r.spin=Math.min(r.spin,.6)))}}}function AM(n){let t=It.wrap(n.D);if(n.y-It.at(It.py,t)>2.4)return;let e=i=>{let s=Math.abs(i-t);return Math.min(s,It.L-s)};for(let i of ns.mar)if(i.t<=0&&Math.abs(i.d-n.d)<1.35&&e(i.s)<1.3){if(!n.me&&n.mar>5)continue;i.t=9,n.mar<10&&n.mar++,n.me&&(Mn("parel"),Jt.play("coin",1,1+n.mar*.05),bn.burst(i.x,i.y,i.z,7,3,[[1.5,2.4,3]],{s:.16,add:!0,life:.5,up:1}),Er())}for(let i of ns.boxes)if(i.t<=0&&Math.abs(i.d-n.d)<1.6&&e(i.s)<1.5){i.t=3.5;let s=i.g.position;Math.abs(n.D-Re.D)<60&&bn.burst(s.x,s.y,s.z,22,5,qd,{s:.22,gr:-7,drag:1}),!n.item&&n.roul<=0&&(n.roul=n.me?1:.5,n.me&&Jt.play("pak"))}for(let i of ns.pads)It.wrap(t-i.s)<i.len&&Math.abs(n.d-i.d)<i.w+.3&&!n.air&&(n.boost<.3&&n.me&&(Jt.play("boost"),Mn("strook")),n.boost=Math.max(n.boost,.95))}function RM(n,t){let e=n.ai,i=It.wrap(n.D),s=It.at(It.ks,i+14);e.t-=t,e.t<0&&(e.t=me(1.5,4),e.lane=me(-3.2,3.2));let r=we(s*95,-1,1)*(It.hw-2.6)*.75+e.lane*.6;if(!n.item){for(let l of ns.boxes)if(It.wrap(l.s-i)<34&&l.t<=0&&Math.abs(l.d-n.d)<2.6){r=l.d;break}}for(let l of gi)if(l.k==="jam"){let h=l.D-n.D;h>0&&h<20&&Math.abs(l.d-n.d)<2.2&&(n.i+(l.age*.2|0))%4&&(r=l.d+(n.d>=l.d?3:-3))}for(let l of Bt.ks)if(l!==n){let h=l.D-n.D;h>0&&h<7&&Math.abs(l.d-n.d)<1.7&&(r+=(n.d>=l.d?1:-1)*2.4)}for(let l of Yn.haz||[]){let h=It.wrap(l.s-i);if(h<26&&h>.5){let u=n0(l,Bi+h/Math.max(n.v,8));Math.abs(u-n.d)<2.9&&(n.i+Math.floor(n.D/It.L))%4&&(r=u+(n.d>=u?3.4:-3.4)),Math.abs(r)>It.hw-1.3&&(r=u-Math.sign(r)*3.6)}}r=we(r,-(It.hw-1.3),It.hw-1.3);let a=Bt.sp,o=n.D-Re.D;if(n.top=a.top*(a.ai+e.sk-we(o/95,-.6,.75)*a.rub),n.done&&(n.top=a.top*.8),n.item&&Bt.go){e.use+=t;let l=-o;if(e.use>2.2+n.i*.5){let h=n.item==="ballon"&&l>0&&l<60;(!(a.id==="rustig"&&(h||n.item==="toet"&&Math.abs(o)<26))||e.use>9)&&(a.id==="rustig"&&h?n.item=null:Xd(n),e.use=0)}}return{steer:we((r-n.d)*.34-n.phi*.6,-1,1),drift:Math.abs(s)>.026&&n.v>14,help:!0}}function CM(){let n=Bt.ks;for(let t=0;t<n.length;t++)for(let e=t+1;e<n.length;e++){let i=n[t],s=n[e],r=i.D-s.D,a=i.d-s.d;if(Math.abs(r)<2.5&&Math.abs(a)<1.65&&Math.abs(i.y-s.y)<1.3){let o=1.65-Math.abs(a),l=2.5-Math.abs(r);if(o<l){let h=(a>=0?1:-1)*o*.5;i.d+=h,s.d-=h,i.phi+=Math.sign(h)*.05,s.phi-=Math.sign(h)*.05}else{let h=r>=0?1:-1;i.D+=h*l*.5,s.D-=h*l*.5;let u=(i.v+s.v)/2;i.v=jt(i.v,u+h*.8,.5),s.v=jt(s.v,u-h*.8,.5)}(i.me||s.me)&&Jt.play("hit",.45),i.shield>0&&s.shield<=0?Po(s,"bel"):s.shield>0&&i.shield<=0&&Po(i,"bel")}}}function Do(){ui=null,ma(Ys(ft.mood))||(ft.mood="dag"),zn.replaceChildren(),pi=He==="beker"?Cn.list[Cn.i]:ft.mood,e0(Xs[Ys(pi)].load,()=>{mf(pi),He==="samen"&&Pd(dn.k[dn.i]),Jt.music(xf[pi]),$s()})}function $s(){gi.forEach(a=>Ge.remove(a.m)),gi=[];let n=He==="tijd"||He==="samen",t=He==="samen"?dn.k[dn.i].ch:ft.ch;h0(),is.forEach(a=>a.m.root.visible=a.m.blob.visible=!1),n&&(Bi=0),ns.mar.forEach(a=>a.t=0),ns.boxes.forEach(a=>{a.t=n?1e9:0,a.g.visible=!n});let e=Km[ft.sp],i=Ze.map((a,o)=>o).filter(a=>a!==t).sort(()=>Math.random()-.5),r=(n?[t]:[i[0],i[1],i[2],t,i[3],i[4]]).map((a,o)=>MM(a,-5.5-o*3.5,o%2?2.6:-2.6,a===t));Bt={ks:r,sp:e,solo:n,laps:He==="race"?3:2,tot0:ft.tot,gr:n?[]:null,rn:0,t:-4.3,go:!1,n:4,time:0,res:null},Re=r.find(a=>a.me),r.forEach(a=>{a.top=e.top,a.m.root.visible=a.m.blob.visible=!0,Ed(a,{steer:0,help:!0},1e-4),a.v=0}),on="race",ti=null,n&&kM(),t2(),Yd(!0)}var ts={steer:0,drift:!1,ana:!1},ua={},Pe={};function Yd(n){[...Bt.ks].sort((e,i)=>e.done&&i.done?e.done-i.done:e.done?-1:i.done?1:i.D-e.D).forEach((e,i)=>e.rank=i),(n||Bt.pr!==Re.rank)&&(Bt.pr=Re.rank,Er(!0))}function i0(n){if(Bi+=n,Ne.value+=n,on==="race"||on==="done"){let e=Bt;if(e.t+=n,e.go)e.clock=(e.clock||0)+n,e.gr&&!Re.done&&OM(e),on==="race"&&(e.time=e.clock);else{let a=Math.ceil(-e.t);a!==e.n&&a<=3&&(e.n=a,a>0&&($m(a),Jt.beep(523))),e.t>=0&&(e.go=!0,$m("Toet!","go"),Jt.beep(1046,.45,.3),Jt.play("toet",.6,1.15),e.early!=null&&e.early>-.45&&(Re.boost=1.2,Tr("Raketstart!"),Mn("start"),Jt.play("boost")),Bt.ks.forEach(o=>{!o.me&&Math.random()<.3&&(o.boost=.5)}))}let i=Math.max(1,Math.ceil(n/.0168)),s=n/i;for(let a=0;a<i;a++)for(let o of e.ks){if(!e.go){o.m.hold=1;continue}o.me&&!o.done?(o.top=e.sp.top,Ed(o,{...ts,help:ft.help},s)):Ed(o,RM(o,s),s),AM(o),o.roul>0&&(o.roul-=s,o.me&&(o.roul*12|0)!==o.rq&&(o.rq=o.roul*12|0,b0(Object.keys(Jm)[Math.random()*5|0])),o.roul<=0&&(o.item=wM(o),o.me&&(Er(),Jt.play("pop")))),!o.done&&o.D>=e.laps*It.L&&(o.done=e.clock+1e-4-Math.min(.016,(o.D-e.laps*It.L)/Math.max(o.v,1)*.5),o.me&&IM())}e.go&&(CM(),EM(n),Yd());let r=we(Math.floor(Re.D/It.L)+1,1,e.laps);r!==e.lap&&(e.solo&&e.go&&(Re.item="pepper"),r===e.laps&&e.lap&&(Jt.say("v_laatste"),Jt.music(xf[pi],1.07),Tr("Laatste ronde!")),e.lap=r,Er());for(let a of e.ks)SM(a,n),r0(a,n);Oi&&d0(e,n),Jt.engine(Re.v,Re.boost>0,Re.drift&&!Re.air,Math.abs(Re.d)>It.hw+.4,on==="race"&&!e.res),e2(),PM(n)}else on==="podium"?XM(n):NM(n);TM(),ns.step(n,Bi),bn.step(n,$n.rt.height/(2*Math.tan(ln.fov*Math.PI/360)));let t=Re&&on!=="menu"&&on!=="podium"?Re.p:sn;if(Yn.update(n,ln,$n.rt.height,t),Yn.lamp&&Re&&on!=="menu"&&on!=="podium"){let e=Re,i=Math.sin(e.yaw),s=Math.cos(e.yaw);Yn.lamp.intensity=130,Yn.lamp.position.set(e.p.x+i*1.4,e.p.y+1.5,e.p.z+s*1.4),Yn.lamp.target.position.set(e.p.x+i*14,e.p.y-.2,e.p.z+s*14)}else Yn.lamp&&(Yn.lamp.intensity=45,Yn.lamp.position.set(sn.x,sn.y+6,sn.z+2),Yn.lamp.target.position.copy(sn))}var Td=new D,X3=new D,Hm=new Ie,Gm=new Ie,s0=new D(0,1,0);function r0(n,t){let e=n.m.root,i=It.at(It.py,n.D+1.3)+It.ramp(n.D+1.3,n.d),s=It.at(It.py,n.D-1.3)+It.ramp(n.D-1.3,n.d);e.position.set(n.p.x,n.y+.02,n.p.z);let r=n.spin>0?n.spin/1.05*Mt*2:0;n.pt=Rn(n.pt||0,n.air?we(-n.vy*.035,-.2,.25):-Math.atan2(i-s,2.6),10,t),Hm.setFromAxisAngle(s0,n.yaw-n.slip+r),Gm.setFromAxisAngle(Td.set(1,0,0),n.pt),e.quaternion.copy(Hm).multiply(Gm);let a=It.ground(n.D,n.d);n.m.blob.position.set(n.p.x,a+.07,n.p.z),n.m.blob.rotation.set(0,n.yaw-n.slip+r,0),n.m.blob.scale.setScalar(we(1-(n.y-a)*.13,.4,1)),n.m.anim(t,{steer:n.steer,v:Bt.go?n.v:.2,slip:n.slip,boost:n.boost>0,spin:n.spin>0,air:n.air,shield:n.shield>0,t:Bi,happy:n.done&&n.rank<3})}var ti=null;function PM(n){let t=Re,e=Bt,i=t.yaw-t.slip*.35,s=6.3,r=3.45,a=58;t.done&&(e.orb=(e.orb||0)+n*.55,i+=Math.PI-.55+Math.sin(e.orb)*.5,s=5.2,r=1.7,a=44);let o=!e.go&&e.t<-3?a0((-3-e.t)/1.3):0;ti||(ti={yaw:i,y:t.p.y,fov:a});let l=((i-ti.yaw+Math.PI)%Mt+Mt)%Mt-Math.PI;ti.yaw+=l*(1-Math.exp(-n*(t.done?2.4:6.5))),ti.y=Rn(ti.y,t.p.y,t.air?4:11,n),ti.fov=Rn(ti.fov,a+(t.boost>0?13:0),t.boost>0?6:3,n),$n.boost=Rn($n.boost,t.boost>0&&!t.done?1:0,7,n);let h=ti.yaw+o*1.9,u=s+o*3,p=t.p.x-Math.sin(h)*u,c=t.p.z-Math.cos(h)*u;ln.position.set(p,Math.max(ti.y+r-o*.8,It.height(p,c)+.7),c),ln.fov=ti.fov;let f=t.done?0:7;Td.set(t.p.x+Math.sin(ti.yaw)*f*(1-o),ti.y+(t.done?.9:1.25),t.p.z+Math.cos(ti.yaw)*f*(1-o)),ln.lookAt(Td),ln.rotateZ(-t.steer*.018),$d(t.done&&e.res?[.2,0]:[0,0])}var a0=n=>(n=we(n,0,1),n*n*(3-2*n)),af=0,of=0;function $d([n,t]){af=jt(af,n,.08),of=jt(of,t,.08),Math.abs(af)+Math.abs(of)>.002?ln.setViewOffset(ws,Ss,af*ws,of*Ss,ws,Ss):ln.clearViewOffset(),ln.updateProjectionMatrix()}function IM(){on="done";let n=Re.rank;Jt.engine(0,0,0,0,!1),Jt.play("win"),setTimeout(()=>Jt.say(n===0&&!Bt?.solo?"v_eerste":"v_klaar"),500),Tr(Bt.solo?"Finish!":n===0?"Eerste!":"Finish!"),FM(n),ni(),Pe.ctl?.forEach(i=>i.remove());let t=0,e=setInterval(()=>{if(!Bt||t++>9||on!=="done")return clearInterval(e);let i=Re.p;bn.burst(i.x+me(-3,3),i.y+4+me(0,2),i.z+me(-3,3),22,4,qd,{s:.24,gr:-3,drag:1.2,life:2})},260);setTimeout(()=>on==="done"&&S0(),window.TT_TEST?1e9:2700)}var ce=(n,t,e,i)=>{let s=_t("button",n,t);return i&&s.setAttribute("aria-label",i),s.onclick=()=>{Jt.unlock(),Jt.play("pop"),e(s)},s},Ad=document.documentElement,hf=()=>document.fullscreenElement||document.webkitFullscreenElement,o0=Ad.requestFullscreen||Ad.webkitRequestFullscreen,Vm=!!o0&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),LM=()=>navigator.standalone===!0||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches,l0=/iPhone|iPod/.test(navigator.userAgent);function DM(){return LM()&&!hf()||!Vm&&!l0?"":ce("rnd fs",hf()?fe.small:fe.full,async()=>{if(!Vm)return Wm();try{if(hf())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await o0.call(Ad,{navigationUI:"hide"});try{await screen.orientation.lock("landscape")}catch{}}}catch{Wm()}},"Volledig scherm")}function Wm(){let n=_t("div","ov"),t=_t("div","box");t.append(_t("h2","","Volledig scherm"),_t("p","",l0?window.TT_PREVIEW?"Op een iPhone kan dit niet in de proefversie. Zet Speelkist op je beginscherm en open Toetertoer van daaruit.":"Tik in Safari op Deel en kies \u201CZet op beginscherm\u201D. Open Speelkist daarna vanaf het beginscherm: dan vult de race het hele scherm.":"Deze browser laat hier geen volledig scherm toe."),ce("big","Ok\xE9",()=>n.remove())),n.append(t),zn.append(n)}for(let n of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(n,()=>{document.querySelectorAll(".fs").forEach(t=>t.innerHTML=hf()?fe.small:fe.full),va()});var Zd=()=>ce("rnd",We.snd?fe.on:fe.off,n=>{We.snd=!We.snd,ni(),Jt.set(We.snd),n.innerHTML=We.snd?fe.on:fe.off},"Geluid aan of uit"),wr=n=>`${n/60|0}:${(n%60).toFixed(1).padStart(4,"0").replace(".",",")}`,No=(n,t)=>window.TT_IMG&&window.TT_IMG[t]||`img/${t}.${n}`,sn=new D,gd=0,Gs=1;function Zn(){on="menu",ui=null,Cn=dn=null,g0(),h0(),zd=null,pa(),Bt=null,Re=null,$n.boost=0,Jt.engine(0,0,0,0,!1),gi.forEach(u=>Ge.remove(u.m)),gi=[],qm(ft.ch);let n=_t("div","gar"),t=_t("h1"),e=_t("p"),i=_t("div","por"),s=u=>{ft.ch=u,ni(),qm(u),t.textContent=Ze[u].name,e.textContent=`${Ze[u].what}, ${{raket:"in een raket",duik:"in een duikboot"}[ei.veh]||"met "+Ze[u].kart}`,[...i.children].forEach((p,c)=>p.className=c===u?"on":"")};Ze.forEach((u,p)=>{let c=ce("",`<img alt="" data-p="${p}" src="${Uo(p)}">`,()=>{s(p),Jt.play("toet",.4,.9+p*.08)},u.name);c.style.setProperty("--c",u.col),i.append(c)});let r=_t("div","row");r.append(ce("sm","Aankleden",()=>Kd()),ce("big","Kies een race",ga)),n.append(t,e,i,r),setTimeout(y0,60);let a=_t("div","top");!window.TT_PREVIEW&&a.append(ce("rnd",fe.home,()=>location.href="../index.html","Terug naar Speelkist"));let l=ce("chip",`<span></span>${fe.star(1)}<b>${ft.tot}</b>`,_0,"Wie speelt er?");l.firstChild.textContent=qs()[We.cur],a.append(_t("div","logo","Toetertoer"),_t("i"),ZM(),l,DM(),Zd()),a.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",zn.replaceChildren(a,n),s(ft.ch);let h=xf[Co]||"jungle";if(Jt.ready)Jt.music(h);else{let u=()=>{Jt.unlock(),on==="menu"&&(Jt.music(h),Jt.say("v_welkom"))};addEventListener("pointerup",u,{once:!0})}}function qm(n){Gs=0;let t=-9,e=It.pos(t,0),i=It.ground(t,0);sn.set(e.x,i,e.z),is.forEach((s,r)=>{let a=n===r;s.m.root.visible=s.m.blob.visible=a,a&&(s.m.root.position.copy(sn),s.m.root.rotation.set(0,Math.atan2(e.tx,e.tz),0),s.m.blob.position.set(e.x,i+.07,e.z),s.m.blob.rotation.set(0,s.m.root.rotation.y,0),s.m.blob.scale.setScalar(1))})}var ui=null,lf=0,cf=1;function NM(n){let t=ei.veh?1:0;gd+=n,Gs=Math.min(1,Gs+n*2.4);let e=is[ft.ch].m,i=e.root.rotation.y+.55+Math.sin(gd*.35)*.38,s=5.5+t*1.1,r=1+2.2*Math.pow(1-Gs,2)*Math.sin(Gs*9)*.12;ln.fov=38;let a=ui&&ui!=="c"&&ui!=="p",o=mi(ft.ch).h?1:0;lf=Rn(lf,a?1:0,5,n),cf=Rn(cf,a?e.seat+.95+(ui==="h"?.3+t*.35:0):1+t*.3+o*(.12+t*.2),5,n);let l=jt(s+o*(.3+t*.5),t?5:3.9,lf);ln.position.set(sn.x+Math.sin(i)*l,sn.y+jt(1.65,cf+.35,lf),sn.z+Math.cos(i)*l),ln.lookAt(sn.x,sn.y+cf,sn.z),e.root.scale.set(1/Math.sqrt(r),r,1/Math.sqrt(r)),e.anim(n,{steer:Math.sin(gd*.9)*.5,v:0,slip:0,t:Bi,happy:Gs<1,look:0}),$d([.2,0])}var da={dag:["Ochtend",'<circle cx="32" cy="32" r="12" fill="#ffc02e"/><path stroke="#ffc02e" stroke-width="5" stroke-linecap="round" d="M32 6v7M32 51v7M6 32h7M51 32h7M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5"/>'],avond:["Zonsondergang",'<path fill="#ff8a3c" d="M14 42a18 18 0 0 1 36 0z"/><path stroke="#ff8a3c" stroke-width="5" stroke-linecap="round" d="M6 51h52M32 10v8M10 24l6 5M54 24l-6 5"/>'],nacht:["Vuurvliegnacht",'<path fill="#8fb4ff" d="M40 8a24 24 0 1 0 16 36A22 22 0 0 1 40 8z"/>']},UM=Object.keys(da),Xm=[["race","Race"],["beker","Beker"],["tijd","Tijdrit"],["samen","Met twee"]];function ga(){let n=_t("div","pick"),t=_t("div","cards"),e=_t("div","opt"),i=ce("big","Racen!",()=>{if(He==="beker"){if(!Ym(Io[ft.cu||0]))return;Jd(ft.cu||0)}else He==="samen"?u0():Do()}),s=()=>da[ft.mood]?ft.mood:da[ft.jm]?ft.jm:"dag",r=_t("div","seg jm"),a=_t("div","vs"),o=(x,m,g,_)=>{let y=ce("dicht",`${x}<i>${fe.lock}</i><b>${m}</b><span>${_||`nog ${g} ${fe.star(1)}`}</span>`,()=>{Jt.play("drop",.6),y.classList.remove("nee"),y.offsetWidth,y.classList.add("nee")},m+(_?"":`, nog ${g} sterren`));return y},l=x=>`<img alt="" src="${No("jpg","m_"+x)}">`,h=()=>{if(t.replaceChildren(),n.dataset.md=He,[...u.children].forEach((x,m)=>x.className=Xm[m][0]===He?"on":""),He==="beker")Io.forEach((x,m)=>{let g=`<div class="trio">${x.list.map(l).join("")}</div>`,_=ft.cups[x.id]||0;t.append(Ym(x)?ce(m===(ft.cu||0)?"on":"",`${g}<b>${x.n}</b><span>${_?fe.bek(Rd[_]):"nog te winnen"}</span>`,()=>{ft.cu=m,ni(),h()}):o(g,x.n,0,"nog "+(Vs[x.list.map(Ys).sort((y,M)=>Vs[M]-Vs[y])[0]]-ft.tot)+" "+fe.star(1)))});else for(let x of vf){let m=x==="jungle"?s():x,g=ft.st[m]||0;if(!ma(x)){t.append(o(l(m),Xs[x].n,Vs[x]-ft.tot));continue}let _=ft.tb[m+ft.sp];t.append(ce(m===ft.mood?"on":"",`${l(m)}<b>${Xs[x].n}</b><span>${He==="tijd"?_?fe.med(Cd[f0(m,ft.sp,_)])+wr(_):"nog geen tijd":[1,2,3].map(y=>fe.star(y<=g)).join("")}</span>`,()=>{ft.mood=m,ni(),h()}))}if(r.style.display=He!=="beker"&&da[ft.mood]?"":"none",r.replaceChildren(...UM.map(x=>ce(x===ft.mood?"on":"",Je(da[x][1]),()=>{ft.mood=ft.jm=x,ni(),h()},da[x][0]))),a.style.display=He==="samen"?"":"none",He==="samen"){let x=qs();(ft.vs==null||ft.vs===We.cur||ft.vs>=x.length)&&(ft.vs=x.findIndex((_,y)=>y!==We.cur));let m=_t("b"),g=ce("",null,()=>{let _=ft.vs;do _=(_+1)%x.length;while(_===We.cur);ft.vs=_,ni(),h()});m.textContent=x[We.cur],g.textContent=ft.vs<0?"Speler 2":x[ft.vs],a.replaceChildren(m,_t("i","","tegen"),g)}i.textContent=He==="beker"?"Start de beker!":He==="samen"?"Samen racen!":"Racen!"},u=_t("div","seg mds");Xm.forEach(([x,m])=>u.append(ce("",m,()=>{He=x,h()})));let p=_t("div","seg");Km.forEach((x,m)=>{let g=ce(m===ft.sp?"on":"",x.n,()=>{ft.sp=m,ni(),[...p.children].forEach((_,y)=>_.className=y===m?"on":""),h()});p.append(g)});let c=_t("div","seg");[["Stuurhulp",!0],["Zelf sturen",!1]].forEach(([x,m])=>{let g=ce(m===ft.help?"on":"",x,()=>{ft.help=m,ni(),[...c.children].forEach(_=>_.className=_===g?"on":"")});c.append(g)}),e.append(r,p,c);let f=_t("div","top");f.append(ce("rnd",fe.back,Zn,"Terug"),_t("i"),u,_t("i"),Zd());let d=_t("div","row");d.append(a,i),n.append(t,e,d),h(),zn.replaceChildren(n,f)}var He="race",pi="dag",Cn=null,dn=null,Oi=null,Ws=null,c0=[10,8,6,4,3,1],Rd=["","#d58a4e","#d7dde8","#ffc02e"],Cd=["#d8c39a","#d58a4e","#d7dde8","#ffc02e"],Io=[{id:"jungle",n:"Junglebeker",list:["dag","avond","nacht"]},{id:"zoet",n:"Snoepbeker",list:["ruimte","dag","snoep"]},{id:"diep",n:"Parelbeker",list:["nacht","snoep","zee"]},{id:"groot",n:"Grote Beker",list:["ruimte","snoep","avond","zee"]}],Ym=n=>n.list.every(t=>ma(Ys(t)));function Pd(n){zd=n,pa()}function FM(n){let t=pi+ft.sp,e=Bt.tot0;if(Bt.news=[],Bt.solo){let i=Bt.time;if(He==="tijd"){let s=ft.tb[t];Bt.old=s,Bt.med=f0(pi,ft.sp,i),Bt.rec=!s||i<s,Bt.stars=Math.max(1,Bt.med),Bt.rec&&(ft.tb[t]=+i.toFixed(3),BM(t,Bt)),Mn("tijd"),Bt.med===3&&Mn("ttgoud")}else if(dn.t[dn.i]=i,dn.rec[dn.i]=Bt.gr,Bt.rec=!1,Bt.stars=dn.i?1:0,dn.i){Mn("samen");let s=dn.k[1];s!==ft&&(s.tot+=1)}}else{let i=Bt.stars=[3,2,1][n]||1;ft.st[pi]=Math.max(ft.st[pi]||0,i),Bt.rec=He==="race"&&(!ft.best[t]||Bt.time<ft.best[t]),Bt.rec&&(ft.best[t]=Bt.time),He==="beker"&&Bt.ks.forEach(s=>Cn.p[s.i]+=c0[s.rank]),Mn("race"),ft.ct.dier=(ft.ct.dier||0)|1<<ft.ch,n===0&&(Mn("win"),ft.sp>0&&Mn("winvlot"),ft.sp>1&&Mn("winturbo"),ft.ct.wereld=(ft.ct.wereld||0)|1<<vf.indexOf(Ys(pi))),Mn()}ft.tot+=Bt.stars,ft.n++,Bt.news=_f(e,ft.tot)}var f0=(n,t,e)=>{let i=jm[n]?.[t]||[0,0];return e<=i[0]?3:e<=i[1]?2:1},Id="toetertoer-schim";function OM(n){if(n.clock<n.rn*.2)return;n.rn++;let t=Re;n.gr.push(Math.round(t.D*10),Math.round(t.d*20),Math.round(Math.max(0,t.y-It.ground(t.D,t.d))*20),Math.round(t.slip*50))}function BM(n,t){let e=Lo(Id)||{},i=t.gr,s=i.map((a,o)=>o<4?a:a-i[o-4]);e[We.cur+n]={c:ft.ch,l:{...mi(ft.ch)},r:s.join()};let r=Object.keys(e);r.length>40&&delete e[r[0]],Od(Id,e)}function zM(n){let t=(Lo(Id)||{})[We.cur+n];if(!t)return null;let e=t.r.split(",").map(Number);for(let i=4;i<e.length;i++)e[i]+=e[i-4];return{c:t.c,l:t.l,r:e}}var xd=null;function kM(){let n=null;if(He==="tijd"?n=zM(pi+ft.sp):dn.i&&(n={c:dn.k[0].ch,l:dn.k[0].look[Ze[dn.k[0].ch].id],r:dn.rec[0]}),!n||!n.r||n.r.length<8||!Ze[n.c])return;xd||(xd=new Se({vertexColors:!0,transparent:!0,opacity:.42,roughness:.4,emissive:"#5fc8ff",emissiveIntensity:.35,depthWrite:!1}));let t=So(n.c,ei.veh,n.l);t.root.traverse(e=>{e.isMesh&&e.geometry.attributes.color&&(e.material=xd,e.castShadow=e.receiveShadow=!1,e.renderOrder=4)}),Ge.add(t.root),Oi={m:t,i:n.c,r:n.r,p:{x:0,y:0,z:0},D:0,d:0,y:0,yaw:0,slip:0,v:0,steer:0,vy:0,spin:0},d0({clock:0,go:!1},.016)}function h0(){Oi&&(Oi.m.root.parent?.remove(Oi.m.root),Oi.m.drop(),Oi=null)}function d0(n,t){let e=Oi,i=e.r.length/4,s=Math.min(i-1,(n.clock||0)/.2),r=Math.min(i-2,s|0),a=Math.min(1,s-r),o=f=>jt(e.r[r*4+f],e.r[r*4+4+f],a),l=o(0)/10;e.v=Math.max(0,(l-e.D)/t),e.D=l;let h=o(1)/20;e.steer=Rn(e.steer,we((h-e.d)/t*.15,-1,1),6,t),e.d=h,e.slip=o(3)/50,e.y=It.ground(l,h)+o(2)/20,e.air=o(2)>4;let u=It.pos(l,h);e.p={x:u.x,y:e.y,z:u.z},e.yaw=Math.atan2(u.tx,u.tz),Bt&&r0(e,t);let c=Re?Math.abs(l-Re.D):9;e.m.root.visible=c>2.2||c<-1,e.m.blob.visible=!1}var Ld=(n,t)=>`${Math.abs(n-t).toFixed(1).replace(".",",")} seconden`;function Dd(n,t,e,...i){Pe.pos?.remove(),Pe.inf?.remove(),Pe.map?.parentNode?.remove(),Bt.res=1;let s=_t("div","ov res"),r=_t("div","box");return r.append(_t("h2","",n)),t!=null&&r.append(_t("div","sts",t)),r.append(_t("div","mid",e),...i),s.append(r),zn.append(s),r}function HM(){let n=Bt,t=jm[pi]?.[ft.sp]||[0,0],e=_t("div","row");e.append(ce("sm","Andere baan",()=>{Zn(),ga()}),ce("sm","Ander dier",Zn)),Dd(n.rec&&n.old?"Nieuw record!":["","Gereden!","Zilver, knap!","Goud, wauw!"][n.med],fe.med(Cd[n.med]),`<div class="groot">${wr(n.time)}</div>${n.old?n.rec?`${Ld(n.time,n.old)} sneller dan je schim`:`${Ld(n.time,n.old)} trager dan je schim`:"Volgende keer race je tegen je eigen schim."}<br>${n.med<3?`${fe.med(Cd[n.med+1])} vanaf ${wr(t[n.med===1?1:0])}`:""}`,ce("big","Nog een keer",()=>$s()),e),n.news?.length&&xa(n.news)}function u0(){let n=ft.vs>=0?ft.vs:1;dn={i:0,k:[ft,kd(n)],n:[qs()[We.cur],qs()[n]||"Speler 2"],t:[],rec:[]},Do()}var vd=n=>{let t=_t("i");return t.textContent=n,t.innerHTML};function GM(){let n=dn;if(!n.i){let s=Dd("Klaar, "+n.n[0]+"!",null,`<div class="groot">${wr(Bt.time)}</div>Geef de telefoon door aan <b>${vd(n.n[1])}</b>. Je racet tegen de schim van ${vd(n.n[0])}.`,ce("big","",()=>{n.i=1,Pd(n.k[1]),$s()}));s.querySelector("h2").textContent="Klaar, "+n.n[0]+"!",s.querySelector(".big").textContent=n.n[1]+" is klaar!";return}let t=n.t[0]<=n.t[1]?0:1,e=_t("div","row");e.append(ce("sm","Andere baan",()=>{Zn(),ga()}),ce("sm","Stoppen",Zn));let i=Dd("",fe.bek("#ffc02e"),`<ol class="duo">${[t,1-t].map((s,r)=>`<li class="${r?"":"me"}"><span>${vd(n.n[s])}</span><b>${wr(n.t[s])}</b></li>`).join("")}</ol>Het scheelt ${Ld(n.t[0],n.t[1])}. Jullie krijgen elk een ster.`,ce("big","Revanche!",()=>{n.i=0,n.t=[],n.rec=[],n.k.reverse(),n.n.reverse(),Pd(n.k[0]),$s()}),e);i.querySelector("h2").textContent=n.n[t]+" wint!",Bt.news?.length&&xa(Bt.news)}function Jd(n){let t=Io[n];Cn={q:t,list:t.list,i:0,p:Ze.map(()=>0)},Do()}var p0=()=>Ze.map((n,t)=>t).sort((n,t)=>Cn.p[t]-Cn.p[n]||(t===ft.ch)-(n===ft.ch)),VM=()=>{let n=p0(),t=n.indexOf(ft.ch);return`Race ${Cn.i+1} van ${Cn.list.length}. Jij staat <b>${t+1}e</b> met <b>${Cn.p[ft.ch]}</b> punten${t?`, ${Ze[n[0]].name} leidt met ${Cn.p[n[0]]}`:""}.`};function WM(){Cn.i<Cn.list.length-1?(Cn.i++,Do()):m0()}function qM(n){let t=new At,e="metal";t.add(Xn([[0,0],[.42,0],[.42,.12],[.3,.2],[.12,.3],[.1,.55],[.2,.68],[.44,.9],[.56,1.25],[.6,1.5],[.55,1.5],[.5,1.25],[.38,.95],[0,.8]],30),n,e);for(let s of[-1,1])t.add(Zt([[s*.53,1.35,0],[s*.85,1.35,0],[s*.82,1,0],[s*.42,.88,0]],.05,16,8),n,e);t.add($t(.95,.24,.95,.06),"#4a2f6a","paint",[0,-.1,0]);let i=new $i;for(let s=0;s<10;s++){let r=s/10*Mt,a=s%2?.1:.22;i[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}for(let s of[.5,-.5])t.add(new gs(i,{depth:.04,bevelEnabled:!1}),"#ffffff","paint",[0,1.18,s-(s<0?.04:0)]);return t.mesh()}function m0(){let n=p0(),t=n.indexOf(ft.ch),e=t<3?3-t:0,i=Cn.q,s=ft.tot;e&&(ft.cups[i.id]=Math.max(ft.cups[i.id]||0,e),ft.tot+=e*2,e===3&&Mn("beker")),ni(),on="podium",Bt=null,Re=null,gi.forEach(x=>Ge.remove(x.m)),gi=[],Jt.engine(0,0,0,0,!1),Jt.music(xf[Co]||"jungle"),Jt.play("win");let r=It.pos(-9,0),a=It.ground(-9,0),o=Math.atan2(r.tx,r.tz);sn.set(r.x,a,r.z);let l=new je,h=new At;if([[0,1.5,"#ffc02e"],[3,1,"#d7dde8"],[-3,.6,"#d58a4e"]].forEach(([x,m,g],_)=>{h.add($t(2.9,m,4,.12),_?"#fff3da":"#ff6a3a","paint",[x,m/2,0]),h.add(dt(.5,.5,.08,28),g,"metal",[x,m/2,2.02],[Math.PI/2,0,0])}),l.add(h.mesh()),l.position.copy(sn),l.rotation.y=o,is.forEach(x=>x.m.root.visible=x.m.blob.visible=!1),Ws={g:l,ks:[],t:0},n.slice(0,3).forEach((x,m)=>{let g=is[x].m,_=[0,3,-3][m];g.root.visible=!0,g.root.position.set(_,[1.5,1,.6][m],0).applyAxisAngle(s0,o).add(sn),g.root.quaternion.identity(),g.root.rotation.set(0,o,0),g.root.scale.setScalar(1),Ws.ks.push(g)}),e){let x=Ws.tr=qM(Rd[e]);x.position.set([0,3,-3][t],[1.5,1,.6][t]+4.1,.2),x.scale.setScalar(.85),l.add(x)}Ge.add(l);let u=_t("div","ov res"),p=_t("div","box");p.append(_t("h2","",["Jij wint de "+i.n+"!","Zilver in de "+i.n+"!","Brons in de "+i.n+"!"][t]||"Goed geracet!"),_t("div","sts",e?fe.bek(Rd[e]):""),_t("ol","rank",n.map((x,m)=>`<li class="${x===ft.ch?"me":""}">${m+1}<img alt="" src="${Uo(x)}">${Ze[x].name}<em>${Cn.p[x]}</em></li>`).join("")),_t("div","",e?`Extra: +${e*2} ${fe.star(1)}`:"Bij de eerste drie win je een beker. Probeer het nog eens!"));let c=_f(s,ft.tot),f=Io.indexOf(i),d=_t("div","row");d.append(ce("sm","Opnieuw",()=>{g0(),Jd(f)}),ce("big","Klaar",()=>{Zn(),ga()})),p.append(d),u.append(p),zn.replaceChildren(u),c.length&&xa(c)}function g0(){Ws&&(Ge.remove(Ws.g),Ws.g.traverse(n=>n.geometry?.dispose()),Ws=null)}function XM(n){let t=Ws;t.t+=n;let e=Math.atan2(It.at(It.tx,-9),It.at(It.tz,-9))+Math.sin(t.t*.4)*.4+.1,i=17-3.5*a0(t.t/2.5);ln.fov=40,ln.position.set(sn.x+Math.sin(e)*i,sn.y+4,sn.z+Math.cos(e)*i),ln.lookAt(sn.x,sn.y+2.9,sn.z),t.ks.forEach((s,r)=>s.anim(n,{steer:0,v:0,slip:0,t:Bi+r,happy:!0,look:Math.sin(Bi*1.5+r)*.3})),t.tr&&(t.tr.rotation.y+=n*1.6),(t.c=(t.c||0)-n)<0&&(t.c=.35,bn.burst(sn.x+me(-4,4),sn.y+5.5+me(0,1.5),sn.z+me(-2,3),16,4,qd,{s:.22,gr:-3,drag:1.2,life:2.4})),$d([.235,0])}var YM=n=>{let t=0;for(;n;)t+=n&1,n>>=1;return t},br=[["r1","Rijd een race uit","race",1],["p1","Pak 25 parels","parel",25],["d1","Gebruik 5 voorwerpen","ding",5],["k1","Kleed je dier aan","kleed",1],["j1","Vlieg 5 keer van een schans","sprong",5],["s1","Rijd over 10 turbostroken","strook",10],["b1","Start met een raketstart: toeter vlak voor het licht op Toet! springt","start",1],["f1","Maak 5 drifts: stuur en houd Drift vast","drift",5],["w1","Win een race","win",1],["t1","Rijd een tijdrit","tijd",1],["m1","Race een keer met twee","samen",1],["h1","Raak 10 racers met een voorwerp","raak",10],["f2","Maak 5 superdrifts: hou een drift lang vol","sdrift",5],["a1","Race met 3 verschillende dieren","dier",3],["p2","Pak 150 parels","parel",150],["b2","Win een gouden beker","beker",1],["w2","Win op Vlot of Turbo","winvlot",1],["g1","Win in 4 werelden","wereld",4],["j2","Vlieg 30 keer van een schans","sprong",30],["a2","Race met alle 6 de dieren","dier",6],["t2","Haal goud in een tijdrit","ttgoud",1],["w3","Win 10 races","win",10],["h2","Raak 40 racers","raak",40],["p3","Pak 500 parels","parel",500],["w4","Win op Turbo","winturbo",1]].map(([n,t,e,i])=>({id:n,n:t,k:e,m:i})),x0=n=>Math.min(n.m,n.k==="dier"||n.k==="wereld"?YM(ft.ct[n.k]||0):ft.ct[n.k]||0);function Mn(n){if(!(He==="samen"&&dn&&dn.k[dn.i]!==ft)){n&&(ft.ct[n]=(ft.ct[n]||0)+1);for(let t of br)if(!ft.op[t.id]&&x0(t)>=t.m){ft.op[t.id]=1;let e=ft.tot;if(ft.tot+=2,$M(`Opdracht gelukt: ${t.n.split(":")[0]}`),ni(),!Bt){let i=_f(e,ft.tot);i.length&&setTimeout(()=>on==="menu"&&!es(".nw")&&xa(i),60)}}}}var Nd=[],yr=null;function $M(n){Nd.push(n),yr||Ud()}function Ud(){if(yr?.remove(),yr=null,Nd.length&&es(".ops,.nw")){yr=_t("i"),setTimeout(Ud,500);return}let n=Nd.shift();n&&(yr=_t("div","toast",`${fe.lijst}<span>${n}</span><b>+2</b>${fe.star(1)}`),es(".res")&&yr.classList.add("li"),es("#stage").append(yr),Jt.play("bel"),setTimeout(Ud,3e3))}function ZM(){let n=br.filter(t=>ft.op[t.id]).length;return ce("rnd",fe.lijst,v0,`Opdrachten, ${n} van ${br.length} gelukt`)}function v0(){let n=_t("div","ov"),t=_t("div","box ops"),e=_t("ol",""),i=br.filter(r=>ft.op[r.id]);[...br.filter(r=>!ft.op[r.id]).slice(0,6),...i.reverse()].forEach(r=>{let a=x0(r),o=ft.op[r.id];e.append(_t("li",o?"ok":"",`<span>${r.n}</span><em><i style="width:${a/r.m*100}%"></i><u>${a}/${r.m}</u></em><b>${o?fe.star(1):"+2"+fe.star(1)}</b>`))}),t.append(_t("h2","",`Opdrachten ${i.length}/${br.length}`),e,ce("big","Ok\xE9",()=>n.remove())),n.append(t),zn.append(n)}function _f(n,t){let e=vf.filter(i=>n<Vs[i]&&t>=Vs[i]&&!(ft.st[i]>0)).map(i=>({w:i,n:Xs[i].n}));for(let i of Ui)for(let s of i.o)n<s[2]&&t>=s[2]&&e.push({c:i,x:s,n:s[1]});return e}function JM(){let n=vf.find(e=>!ma(e));if(n)return`Nog <b>${Vs[n]-ft.tot}</b> ${fe.star(1)} tot ${Xs[n].n}`;let t=Ui.flatMap(e=>e.o).filter(e=>e[2]>ft.tot).sort((e,i)=>e[2]-i[2])[0];return t?`Nog <b>${t[2]-ft.tot}</b> ${fe.star(1)} tot ${t[1]}`:`Je hebt <b>${ft.tot}</b> ${fe.star(1)}`}var KM={h:[0,0],b:[1,0],n:[1,6],p:[2,0]},jM=(n,t)=>{let e=Ze[ft.ch],i=t[3]||(t[0]?"":n.k==="f"?{plons:"#8a5a3a",sloom:"#a98f6c",kwebbel:"#26222e",klieder:"#4cc76a",boing:"#5fd13e",vlek:"#f5a63a"}[e.id]:e.col);return t[0]==="goud"?"linear-gradient(140deg,#fff0b0,#ffb92e 45%,#b8760c)":t[0]==="zilver"?"linear-gradient(140deg,#fff,#c3cad8 45%,#8a93a6)":i==="rb"?"conic-gradient(#ff5148,#ffc02e,#5fd13e,#2fb5e0,#8d55dc,#ff5db6,#ff5148)":i};function Fd(n,t){let e=_t("s");if(n.k==="f"||n.k==="c")return e.className="kl",e.style.background=jM(n,t),e;let i=n.o.indexOf(t),s=KM[n.k];return!i&&n.k!=="p"?_t("s","",fe.niet):(e.style.cssText=`background:url(${No("webp","spul")}) ${(s[1]+i)/11*100}% ${s[0]/2*100}%/1200% 300%`,e)}function Kd(n="h"){on="menu",ui=n;let t=Ze[ft.ch],e=mi(ft.ch),i=_t("div","gar drs"),s=_t("h2"),r=_t("div","tabs"),a=_t("div","kast"),o=d=>d[2]<=ft.tot,l=(d,x)=>{if(s.innerHTML="",s.append(d.n+": "+x[1]),!o(x)){let m=_t("span","",`nog ${x[2]-ft.tot} ${fe.star(1)}`);s.append(m)}},h=(d,x)=>{x?e[d]=x:delete e[d],ni(),pa(),Gs=.35},u=()=>{let d=Ui.find(m=>m.k===ui),x=Qi(ui,e[ui]);l(d,x),[...r.children].forEach((m,g)=>m.className=Ui[g].k===ui?"on":""),a.replaceChildren(...d.o.map(m=>{let g=ce((m===x?"on":"")+(o(m)?"":" dicht"),"",()=>{if(!o(m)){l(d,m),Jt.play("drop",.5);return}h(d.k,m[0]),u()},m[1]+(o(m)?"":`, nog ${m[2]-ft.tot} sterren`));return g.append(Fd(d,m)),o(m)||g.append(_t("em","",m[2]+fe.star(1))),g}))};for(let d of Ui){let x=ce("","",()=>{ui=d.k,u()},d.n);d.k==="f"?x.innerHTML=fe.paw:d.k==="c"?x.innerHTML=fe.kwast:x.append(Fd(d,d.o[{h:1,b:2,n:1,p:2}[d.k]])),r.append(x)}let p=_t("div","row"),c=ce("big","Klaar",()=>{Jt.play("toet",.4,1.1),xr(e)&&Mn("kleed"),Zn()});p.append(ce("sm dob",fe.dob,()=>{for(let d of Ui){let x=d.o.filter(o),m=x[Math.random()*x.length|0];m[0]?e[d.k]=m[0]:delete e[d.k]}ni(),pa(),Gs=0,u()},"Verras me"),c),i.append(s,r,a,p);let f=_t("div","top");f.append(ce("rnd",fe.back,Zn,"Terug"),_t("div","logo",t.name),_t("i"),Zd()),f.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",zn.replaceChildren(f,i),u()}function _0(){let n=_t("div","ov"),t=_t("div","box wie");t.append(_t("h2","","Wie speelt er?")),qs().forEach((e,i)=>{let s=We.kids[i]||{},r=ce("sm"+(i===We.cur?" on":""),`<span></span>${fe.star(1)}<b>${i===We.cur?ft.tot:s.tot||0}</b>`,()=>{if(n.remove(),i===We.cur)return;Hd(i),ni();let a=Bd();a&&(a.cur=i,Od("speelkist-v1",a)),ma(Ys(Co))?Zn():e0(Xs.jungle.load,()=>{mf("dag"),Zn()})});r.firstChild.textContent=e,t.append(r)}),n.onclick=e=>{e.target===n&&n.remove()},n.append(t),zn.append(n)}function xa(n){let t=_t("div","ov nw"),e=_t("div","box"),i=n.find(o=>o.w),s=n.filter(o=>o.x).slice(0,i?3:4),r=_t("div","row"),a=_t("div","buit");if(Jt.play("bel"),setTimeout(()=>Jt.play("win",.7),250),e.append(_t("h2","",i?"Nieuwe wereld: "+i.n+"!":"Nieuw vrijgespeeld!")),i&&e.append(_t("img")),i){let o=e.lastChild;o.alt="",o.src=No("jpg","m_"+i.w)}for(let o of s){let l=_t("div");l.append(Fd(o.c,o.x),_t("small","",o.n)),a.append(l)}s.length&&e.append(a),r.append(ce("sm","Straks",()=>t.remove()),i?ce("big","Meteen racen",()=>{ft.mood=i.w,ni(),Do()}):ce("big","Aankleden",()=>{Zn(),Kd(s[0].c.k)})),e.append(r),t.append(e),zn.append(t)}var df={},uf=n=>Ze[n].id+xr(mi(n)),Uo=n=>xr(mi(n))&&df[uf(n)]||No("png","p_"+Ze[n].id);function y0(){if(on!=="menu"||ui)return;let n=Ze.findIndex((t,e)=>xr(mi(e))&&!df[uf(e)]);if(!(n<0)){try{df[uf(n)]=QM(n)}catch{df[uf(n)]=No("png","p_"+Ze[n].id)}document.querySelectorAll(`img[data-p="${n}"]`).forEach(t=>t.src=Uo(n)),setTimeout(y0,90)}}function QM(n){let e=$n.r,i=new Wi,s=So(n,"",mi(n)),r=new In(160,160,{samples:4}),a=new xs("#fff",2.4),o=new Dn(mi(n).h?31:26,1,.1,50),l=s.seat+1.06+(mi(n).h?.13:0);i.environment=Ge.environment,i.environmentIntensity=.8,i.add(s.root,a),s.anim(.016,{steer:0,slip:0,v:0,t:1}),o.position.set(Math.sin(.42)*3.3,l+.2,Math.cos(.42)*3.3),o.lookAt(0,l,.05),a.position.copy(o.position).add(new D(2,3,0));let h=e.getClearColor(new kt),u=e.getClearAlpha(),p=new Uint8Array(25600*4);e.setRenderTarget(r),e.setClearColor(0,0),e.clear(),e.render(i,o),e.readRenderTargetPixels(r,0,0,160,160,p),e.setRenderTarget(null),e.setClearColor(h,u),r.dispose(),s.drop(),a.dispose();let c=document.createElement("canvas");c.width=c.height=160;let f=c.getContext("2d"),d=f.createImageData(160,160);for(let x=0;x<160;x++)for(let m=0;m<160;m++){let g=(x*160+m)*4,_=((159-x)*160+m)*4,y=p[g+3]/255;for(let M=0;M<3;M++)d.data[_+M]=y?255*Math.pow(Math.min(1,p[g+M]/255/y*1.05),1/2.2):0;d.data[_+3]=p[g+3]}return f.putImageData(d,0,0),c.toDataURL()}function t2(){zn.replaceChildren(),Pe={};let n=Pe.pos=_t("div","pos"),t=Pe.inf=_t("div","info"),e=_t("div","rt"),i=Pe.map=_t("canvas");i.id="map",i.width=i.height=208,e.append(i,ce("rnd",fe.pause,jd,"Pauze"));let s=_t("div","zone",`<i></i><i></i><b class="l">${fe.l}</b><b class="r">${fe.r}</b>`),r=_t("div","act"),a=_t("div","act lft"),o=()=>{let m=_t("button","dr",fe.drift+"<em>Drift</em>");return m.setAttribute("aria-label","Driften"),m},l=o(),h=o(),u=Pe.it=_t("button","it");u.setAttribute("aria-label","Voorwerp gebruiken of toeteren"),r.append(l,u),a.append(h),Pe.ctl=[s,r,a];let p=new Map,c=m=>(_r?m.clientY:m.clientX)<ws/2?-1:1,f=()=>{let m=0;for(let _ of p.values())m=_;ts.steer=m||(ua.ArrowRight||ua.d?1:0)-(ua.ArrowLeft||ua.a?1:0);let g=s.children;for(let _ of[0,2])g[_].classList.toggle("on",ts.steer<0);for(let _ of[1,3])g[_].classList.toggle("on",ts.steer>0)};Pe.upd=f,Pe.rel=()=>{p.clear(),f()},s.addEventListener("pointerdown",m=>{m.preventDefault(),Jt.unlock(),p.delete(m.pointerId),p.set(m.pointerId,c(m));try{s.setPointerCapture(m.pointerId)}catch{}f()}),s.addEventListener("pointermove",m=>{p.has(m.pointerId)&&p.get(m.pointerId)!==c(m)&&(p.set(m.pointerId,c(m)),f())});for(let m of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(m,g=>{p.delete(g.pointerId),f()});let d=(m,g,_)=>{m.addEventListener("pointerdown",y=>{y.preventDefault(),Jt.unlock();try{m.setPointerCapture(y.pointerId)}catch{}m.classList.add("on"),g()});for(let y of["pointerup","pointercancel"])m.addEventListener(y,()=>{m.classList.remove("on"),_&&_()})},x=0;for(let m of[l,h])d(m,()=>{x++,ts.drift=!0},()=>{x=Math.max(0,x-1),ts.drift=x>0});if(d(u,M0),zn.append(s,n,t,e,a,r),ts={steer:0,drift:!1},f(),Er(),ft.n<3){let m=_t("div","hint","<div>Tik hier<br>voor links</div><div>Tik hier<br>voor rechts</div>"),g=_t("div","tip","<span>Gas geven gaat vanzelf. Houd vast om te blijven sturen.</span>");zn.append(m,g),setTimeout(()=>{m.remove(),g.remove()},5600)}}function M0(){if(Bt){if(!Bt.go){Bt.early=Bt.t,Jt.play("toet",.8,1.1);return}Xd(Re)}}function Er(n){!Pe.pos||!Bt||(Bt.solo?(Pe.pos.classList.add("klok"),n=0):Pe.pos.innerHTML=`${Re.rank+1}<small>e van 6</small>`,n&&(Pe.pos.classList.remove("ch"),Pe.pos.offsetWidth,Pe.pos.classList.add("ch")),Pe.inf.innerHTML=`<span>Ronde ${Bt.lap||1}/${Bt.laps}</span><span>${fe.mar}${Re.mar}</span>`,Re.roul<=0&&b0(Re.item))}function b0(n){Pe.it.innerHTML=(n?fe[n]:Je(fe.toet.replace(/<\/?svg[^>]*>/g,""),'style="opacity:.55"'))+`<em>${n?"Gebruik":"Toeter"}</em>`,Pe.it.classList.toggle("has",!!n)}function $m(n,t=""){let e=_t("div","cd",`<b class="${t}">${n}</b>`);zn.append(e),setTimeout(()=>e.remove(),950)}var _d=null;function Tr(n){_d&&_d.remove();let t=_d=_t("div","say",n);zn.append(t),setTimeout(()=>t.remove(),1500)}var Ro=null;function e2(){let n=Pe.map;if(Bt.solo&&Pe.pos){let e=wr(Bt.time||0);Pe.kl!==e&&(Pe.pos.textContent=Pe.kl=e)}if(!n||!n.isConnected)return;let t=n.getContext("2d");if(!Ro){let e=1e9,i=-1e9,s=1e9,r=-1e9;for(let o=0;o<It.n;o++)e=Math.min(e,It.px[o]),i=Math.max(i,It.px[o]),s=Math.min(s,It.pz[o]),r=Math.max(r,It.pz[o]);let a=176/Math.max(i-e,r-s);Ro=(o,l)=>[104+(o-(e+i)/2)*a,104+(l-(s+r)/2)*a]}t.clearRect(0,0,208,208),t.lineJoin="round";for(let[e,i]of[[20,"#0d2f28"],[11,"#fff3da"]]){t.beginPath();for(let s=0;s<It.n;s+=4)t.lineTo(...Ro(It.px[s],It.pz[s]));t.closePath(),t.lineWidth=e,t.strokeStyle=i,t.stroke()}for(let e of[...Bt.ks.filter(i=>!i.me),...Oi?[Oi]:[],Re]){let[i,s]=Ro(e.p.x,e.p.z);t.beginPath(),t.arc(i,s,e.me?14:9,0,Mt),t.fillStyle=Ze[e.i].col,t.fill(),t.lineWidth=e.me?6:3,t.strokeStyle=e.me?"#fff":"#0d2f28",t.stroke()}}var Sr=!1;function jd(){if(on!=="race"||Sr)return;Sr=!0,Jt.pause(!0);let n=_t("div","ov"),t=_t("div","box"),e=i=>()=>{Sr=!1,n.remove(),Jt.pause(!1),i&&i()};t.append(_t("h2","","Pauze"),ce("big","Verder racen",e()),ce("sm","Opnieuw beginnen",e($s)),ce("sm","Stoppen",e(Zn))),n.append(t),zn.append(n)}function S0(){let n=Bt;if(n.solo)return He==="samen"?GM():HM();n.res=1,Pe.pos.remove(),Pe.inf.remove(),Pe.map.parentNode.remove(),Yd(!0);let t=_t("div","ov res"),e=_t("div","box"),i=[...n.ks].sort((r,a)=>r.rank-a.rank).map(r=>`<li class="${r.me?"me":""}">${r.rank+1}<img alt="" src="${Uo(r.i)}">${Ze[r.i].name}${He==="beker"?`<em>+${c0[r.rank]}</em>`:""}</li>`).join("");e.append(_t("h2","",["Gewonnen!","Knap, tweede!","Goed, derde!"][Re.rank]||"Goed gereden!"),_t("div","sts",[1,2,3].map(r=>fe.star(r<=n.stars)).join("")),_t("div","",`Jouw tijd: <b>${wr(n.time)}</b>${n.rec?", een nieuw record!":""}<br>${JM()}`),_t("ol","rank",i),He==="beker"?ce("big",Cn.i<Cn.list.length-1?"Volgende race":"Naar het podium",WM):ce("big","Nog een keer",()=>{$s()}));let s=_t("div","row");He==="beker"?s.append(_t("div","tus",VM())):s.append(ce("sm","Andere race",()=>{Zn(),ga()}),ce("sm","Ander dier",Zn)),e.append(s),t.append(e),zn.append(t),n.news?.length&&xa(n.news)}addEventListener("keydown",n=>{ua[n.key]=1,on==="race"&&!Sr&&(n.key===" "&&!n.repeat&&(n.preventDefault(),M0()),n.key==="Shift"&&(ts.drift=!0),n.key==="Escape"&&jd(),Pe.upd&&Pe.upd())});addEventListener("keyup",n=>{delete ua[n.key],n.key==="Shift"&&(ts.drift=!1),on==="race"&&Pe.upd&&Pe.upd()});document.addEventListener("visibilitychange",()=>{document.hidden?(jd(),Jt.pause(!0)):(Sr||Jt.pause(!1),va()),pf=0});for(let n of["gesturestart","dblclick","contextmenu"])document.addEventListener(n,t=>t.preventDefault());es("#gl").addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),300)});var gf=document.body.appendChild(_t("div"));gf.style.cssText="position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1";var w0="";function E0(){let n=gf.clientWidth,t=gf.clientHeight,e=innerWidth,i=innerHeight;(!e||!i||n&&t&&i>e!=t>n)&&(e=n,i=t);let s=screen.orientation?.type||(typeof window.orientation=="number"?Math.abs(window.orientation)===90?"landscape":"portrait":"");return[e,i,i>e&&!s.startsWith("landscape")]}function T0(){let n=E0(),[t,e,i]=n,s=es("#stage"),r=i!==_r;!t||!e||(w0=n.join(),_r=i,ws=_r?e:t,Ss=_r?t:e,s.style.width=ws+"px",s.style.height=Ss+"px",s.style.transform=_r?`translateX(${t}px) rotate(90deg)`:"none",s.style.setProperty("--w",ws+"px"),document.body.classList.toggle("rot",_r),document.body.classList.toggle("low",Ss<=430),document.body.classList.toggle("tiny",Ss<=345),$n.size(ws,Ss,window.TT_TEST?1:Math.min(2,devicePixelRatio||1)),ln.aspect=ws/Ss,ln.updateProjectionMatrix(),r&&Pe.rel&&Pe.rel(),Sr&&Ge&&$n.render(Ge,ln))}var va=()=>{E0().join()!==w0&&T0()};for(let n of["resize","orientationchange","pageshow"])addEventListener(n,va);screen.orientation?.addEventListener?.("change",va);window.ResizeObserver&&new ResizeObserver(va).observe(gf);setInterval(va,250);var pf=0,yd=0,Md=0,Ao=0,ff=0,Zm=!1,bd=[1,.85,.72,.6,.5];function n2(n){if(Zm||on!=="race"||!Bt.go||n>.2||(yd+=n,++Md<80))return;let t=yd/Md;if(yd=Md=0,ff&&t>ff*.93){Ao=Math.max(0,Ao-1),$n.setScale(bd[Ao]),Zm=!0;return}t>1/50&&Ao<bd.length-1?(ff=t,$n.setScale(bd[++Ao])):ff=0}function A0(n){requestAnimationFrame(A0);let t=Math.min(.05,(n-pf)/1e3||.016),e=(n-pf)/1e3;pf=n,!(Sr||document.hidden)&&(i0(t),$n.render(Ge,ln),n2(e))}T0();(document.fonts?document.fonts.load("700 40px Fredoka"):Promise.resolve()).catch(()=>{}).then(()=>setTimeout(()=>{mf(window.TT_TEST?.mood||ft.mood),Zn(),window.TT_TEST||requestAnimationFrame(A0),es("#load").classList.add("off"),window.TT={kidOf:kd,startM(n){pi=n,$s()},OPS:br,CUPS:Io,tel:Mn,cupStart:Jd,cupEnd:m0,opBox:v0,duelStart:u0,get md(){return He},set md(n){He=n},get cup(){return Cn},get duel(){return dn},get gho(){return Oi},tick:i0,render:()=>$n.render(Ge,ln),get mem(){return ft},get inp(){return ts},grid:$s,setMood:mf,menu:Zn,pickTrack:ga,results:S0,use:Xd,pipe:$n,CHARS:Ze,CAT:Ui,db:We,dress:Kd,whoBox:_0,wear:pa,news:_f,por:Uo,unlockBox:xa,get race(){return Bt},get cur(){return Re},get state(){return on},get haz(){return Yn.haz},get cam(){return ln},get sc(){return Ge},get karts(){return is},get T(){return It}}},60));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
