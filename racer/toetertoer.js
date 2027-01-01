(()=>{var tp=0,lh=1,ep=2;var pr=1,np=2,ra=3,Bs=0,On=1,Le=2,mr=0,aa=1,mn=2,ch=3,fh=4,tc=5;var gr=100,ip=101,sp=102,rp=103,ap=104,op=200,ec=201,lp=202,cp=203,hh=204,ho=205,fp=206,hp=207,dp=208,up=209,pp=210,mp=211,gp=212,xp=213,vp=214,_l=0,yl=1,Ml=2,Yr=3,bl=4,Sl=5,wl=6,El=7,dh=0,_p=1,yp=2,Mi=0,uh=1,ph=2,mh=3,gh=4,xh=5,vh=6,_h=7;var yh=300,Ms=301,ks=302,uo=303,po=304,lr=1e3,Kn=1001,Tl=1002,cn=1003,nc=1004;var Mh=1005;var Rn=1006,Mp=1007;var bi=1008;var ri=1009,bh=1010,Sh=1011,oa=1012,ic=1013,Ui=1014,ti=1015,Xn=1016,sc=1017,rc=1018,xr=1020,wh=35902,Eh=35899,Th=1021,Ah=1022,Fi=1023,Xi=1026,Ki=1027,ac=1028,oc=1029,Hs=1030,lc=1031;var cc=1033,mo=33776,go=33777,xo=33778,vo=33779,fc=35840,hc=35841,dc=35842,uc=35843,pc=36196,mc=37492,gc=37496,xc=37488,vc=37489,_o=37490,_c=37491,yc=37808,Mc=37809,bc=37810,Sc=37811,wc=37812,Ec=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Ic=37818,Pc=37819,Lc=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,Oc=36283,zc=36284,yo=36285,Bc=36286;var Na=2300,Al=2301,xl=2302,Jf=2303,jf=2400,Kf=2401,Qf=2402;var bp=3200;var kc=0,Sp=1,bs="",Nn="srgb",Ua="srgb-linear",Fa="linear",Be="srgb";var vl=7680;var wp=519,Ep=512,Tp=513,Ap=514,Rh=515,Rp=516,Cp=517,Ch=518,Ih=519,Ip=35044,Ph=35048;var Lh="300 es",vi=2e3,$r=2001;function Vm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wm.Float16Array=Float16Array);function qm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pp(){let n=Oa("canvas");return n.style.display="block",n}var vu={},Zr=null;function Dh(...n){let t="THREE."+n.shift();Zr?Zr("log",t,...n):console.log(t,...n)}function Lp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ae(...n){n=Lp(n);let t="THREE."+n.shift();if(Zr)Zr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ie(...n){n=Lp(n);let t="THREE."+n.shift();if(Zr)Zr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function _i(...n){let t=n.join(" ");t in vu||(vu[t]=!0,ae(...n))}function Dp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Np={[_l]:_l,[Ml]:wl,[bl]:bl,[Yr]:Sl,[yl]:yl,[wl]:Ml,[El]:El,[Sl]:Yr},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sf=Math.PI/180,za=180/Math.PI;function la(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[t&255]+Wn[t>>8&255]+"-"+Wn[t>>16&15|64]+Wn[t>>24&255]+"-"+Wn[e&63|128]+Wn[e>>8&255]+"-"+Wn[e>>16&255]+Wn[e>>24&255]+Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function Xm(n,t){return(n%t+t)%t}function wf(n,t,e){return(1-e)*n+e*t}function Hc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Nh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ym(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $m(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var kh=class kh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kh.prototype.isVector2=!0;var mt=kh,De=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],f=i[s+1],d=i[s+2],p=i[s+3],x=r[a+0],c=r[a+1],h=r[a+2],m=r[a+3];if(p!==m||l!==x||f!==c||d!==h){let u=l*x+f*c+d*h+p*m;u<0&&(x=-x,c=-c,h=-h,m=-m,u=-u);let g=1-o;if(u<.9995){let _=Math.acos(u),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+x*o,f=f*g+c*o,d=d*g+h*o,p=p*g+m*o}else{l=l*g+x*o,f=f*g+c*o,d=d*g+h*o,p=p*g+m*o;let _=1/Math.sqrt(l*l+f*f+d*d+p*p);l*=_,f*=_,d*=_,p*=_}}t[e]=l,t[e+1]=f,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],f=i[s+2],d=i[s+3],p=r[a],x=r[a+1],c=r[a+2],h=r[a+3];return t[e]=o*h+d*p+l*c-f*x,t[e+1]=l*h+d*x+f*p-o*c,t[e+2]=f*h+d*c+o*x-l*p,t[e+3]=d*h-o*p-l*x-f*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,f=o(i/2),d=o(s/2),p=o(r/2),x=l(i/2),c=l(s/2),h=l(r/2);switch(a){case"XYZ":this._x=x*d*p+f*c*h,this._y=f*c*p-x*d*h,this._z=f*d*h+x*c*p,this._w=f*d*p-x*c*h;break;case"YXZ":this._x=x*d*p+f*c*h,this._y=f*c*p-x*d*h,this._z=f*d*h-x*c*p,this._w=f*d*p+x*c*h;break;case"ZXY":this._x=x*d*p-f*c*h,this._y=f*c*p+x*d*h,this._z=f*d*h+x*c*p,this._w=f*d*p-x*c*h;break;case"ZYX":this._x=x*d*p-f*c*h,this._y=f*c*p+x*d*h,this._z=f*d*h-x*c*p,this._w=f*d*p+x*c*h;break;case"YZX":this._x=x*d*p+f*c*h,this._y=f*c*p+x*d*h,this._z=f*d*h-x*c*p,this._w=f*d*p-x*c*h;break;case"XZY":this._x=x*d*p-f*c*h,this._y=f*c*p-x*d*h,this._z=f*d*h+x*c*p,this._w=f*d*p+x*c*h;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],f=e[2],d=e[6],p=e[10],x=i+o+p;if(x>0){let c=.5/Math.sqrt(x+1);this._w=.25/c,this._x=(d-l)*c,this._y=(r-f)*c,this._z=(a-s)*c}else if(i>o&&i>p){let c=2*Math.sqrt(1+i-o-p);this._w=(d-l)/c,this._x=.25*c,this._y=(s+a)/c,this._z=(r+f)/c}else if(o>p){let c=2*Math.sqrt(1+o-i-p);this._w=(r-f)/c,this._x=(s+a)/c,this._y=.25*c,this._z=(l+d)/c}else{let c=2*Math.sqrt(1+p-i-o);this._w=(a-s)/c,this._x=(r+f)/c,this._y=(l+d)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,f=e._z,d=e._w;return this._x=i*d+a*o+s*f-r*l,this._y=s*d+a*l+r*o-i*f,this._z=r*d+a*f+i*l-s*o,this._w=a*d-i*o-s*l-r*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let f=Math.acos(o),d=Math.sin(f);l=Math.sin(l*f)/d,e=Math.sin(e*f)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,f=2*(a*s-o*i),d=2*(o*e-r*s),p=2*(r*i-a*e);return this.x=e+l*f+a*p-o*d,this.y=i+l*d+o*f-r*p,this.z=s+l*p+r*d-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ef.copy(this).projectOnVector(t),this.sub(Ef)}reflect(t){return this.sub(Ef.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var U=Hh,Ef=new U,_u=new De,Gh=class Gh{constructor(t,e,i,s,r,a,o,l,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,f)}set(t,e,i,s,r,a,o,l,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],f=i[1],d=i[4],p=i[7],x=i[2],c=i[5],h=i[8],m=s[0],u=s[3],g=s[6],_=s[1],S=s[4],M=s[7],w=s[2],y=s[5],v=s[8];return r[0]=a*m+o*_+l*w,r[3]=a*u+o*S+l*y,r[6]=a*g+o*M+l*v,r[1]=f*m+d*_+p*w,r[4]=f*u+d*S+p*y,r[7]=f*g+d*M+p*v,r[2]=x*m+c*_+h*w,r[5]=x*u+c*S+h*y,r[8]=x*g+c*M+h*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],d=t[8];return e*a*d-e*o*f-i*r*d+i*o*l+s*r*f-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],d=t[8],p=d*a-o*f,x=o*l-d*r,c=f*r-a*l,h=e*p+i*x+s*c;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/h;return t[0]=p*m,t[1]=(s*f-d*i)*m,t[2]=(o*i-s*a)*m,t[3]=x*m,t[4]=(d*e-s*l)*m,t[5]=(s*r-o*e)*m,t[6]=c*m,t[7]=(i*l-f*e)*m,t[8]=(a*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),f=Math.sin(r);return this.set(i*l,i*f,-i*(l*a+f*o)+a+t,-s*f,s*l,-s*(-f*a+l*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tf.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tf.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gh.prototype.isMatrix3=!0;var de=Gh,Tf=new de,yu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let n={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ua]:{primaries:t,whitePoint:i,transfer:Fa,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var Pe=Zm();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lr,Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Lr===void 0&&(Lr=Oa("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Lr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ps(e[i]/255)*255):e[i]=ps(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jm=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=la(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Af(s[a].image)):r.push(Af(s[a]))}else r=Af(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Af(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var jm=0,Rf=new U,Qn=class n extends Yi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Kn,s=Kn,r=Rn,a=bi,o=Fi,l=ri,f=n.DEFAULT_ANISOTROPY,d=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=la(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rf).x}get height(){return this.source.getSize(Rf).y}get depth(){return this.source.getSize(Rf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=yh;Qn.DEFAULT_ANISOTROPY=1;var Vh=class Vh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,f=l[0],d=l[4],p=l[8],x=l[1],c=l[5],h=l[9],m=l[2],u=l[6],g=l[10];if(Math.abs(d-x)<.01&&Math.abs(p-m)<.01&&Math.abs(h-u)<.01){if(Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+u)<.1&&Math.abs(f+c+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(f+1)/2,M=(c+1)/2,w=(g+1)/2,y=(d+x)/4,v=(p+m)/4,b=(h+u)/4;return S>M&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=y/i,r=v/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((u-h)*(u-h)+(p-m)*(p-m)+(x-d)*(x-d));return Math.abs(_)<.001&&(_=1),this.x=(u-h)/_,this.y=(p-m)/_,this.z=(x-d)/_,this.w=Math.acos((f+c+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;var He=Vh,Cl=class extends Yi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ba=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ql=class Ql{constructor(t,e,i,s,r,a,o,l,f,d,p,x,c,h,m,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,f,d,p,x,c,h,m,u)}set(t,e,i,s,r,a,o,l,f,d,p,x,c,h,m,u){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=f,g[6]=d,g[10]=p,g[14]=x,g[3]=c,g[7]=h,g[11]=m,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ql().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),a=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),f=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let x=a*d,c=a*p,h=o*d,m=o*p;e[0]=l*d,e[4]=-l*p,e[8]=f,e[1]=c+h*f,e[5]=x-m*f,e[9]=-o*l,e[2]=m-x*f,e[6]=h+c*f,e[10]=a*l}else if(t.order==="YXZ"){let x=l*d,c=l*p,h=f*d,m=f*p;e[0]=x+m*o,e[4]=h*o-c,e[8]=a*f,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=c*o-h,e[6]=m+x*o,e[10]=a*l}else if(t.order==="ZXY"){let x=l*d,c=l*p,h=f*d,m=f*p;e[0]=x-m*o,e[4]=-a*p,e[8]=h+c*o,e[1]=c+h*o,e[5]=a*d,e[9]=m-x*o,e[2]=-a*f,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let x=a*d,c=a*p,h=o*d,m=o*p;e[0]=l*d,e[4]=h*f-c,e[8]=x*f+m,e[1]=l*p,e[5]=m*f+x,e[9]=c*f-h,e[2]=-f,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let x=a*l,c=a*f,h=o*l,m=o*f;e[0]=l*d,e[4]=m-x*p,e[8]=h*p+c,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-f*d,e[6]=c*p+h,e[10]=x-m*p}else if(t.order==="XZY"){let x=a*l,c=a*f,h=o*l,m=o*f;e[0]=l*d,e[4]=-p,e[8]=f*d,e[1]=x*p+m,e[5]=a*d,e[9]=c*p-h,e[2]=h*p-c,e[6]=o*d,e[10]=m*p+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,Qm)}lookAt(t,e,i){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Is.crossVectors(i,oi),Is.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Is.crossVectors(i,oi)),Is.normalize(),Ho.crossVectors(oi,Is),s[0]=Is.x,s[4]=Ho.x,s[8]=oi.x,s[1]=Is.y,s[5]=Ho.y,s[9]=oi.y,s[2]=Is.z,s[6]=Ho.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],f=i[12],d=i[1],p=i[5],x=i[9],c=i[13],h=i[2],m=i[6],u=i[10],g=i[14],_=i[3],S=i[7],M=i[11],w=i[15],y=s[0],v=s[4],b=s[8],E=s[12],T=s[1],C=s[5],O=s[9],D=s[13],W=s[2],I=s[6],F=s[10],N=s[14],V=s[3],B=s[7],q=s[11],J=s[15];return r[0]=a*y+o*T+l*W+f*V,r[4]=a*v+o*C+l*I+f*B,r[8]=a*b+o*O+l*F+f*q,r[12]=a*E+o*D+l*N+f*J,r[1]=d*y+p*T+x*W+c*V,r[5]=d*v+p*C+x*I+c*B,r[9]=d*b+p*O+x*F+c*q,r[13]=d*E+p*D+x*N+c*J,r[2]=h*y+m*T+u*W+g*V,r[6]=h*v+m*C+u*I+g*B,r[10]=h*b+m*O+u*F+g*q,r[14]=h*E+m*D+u*N+g*J,r[3]=_*y+S*T+M*W+w*V,r[7]=_*v+S*C+M*I+w*B,r[11]=_*b+S*O+M*F+w*q,r[15]=_*E+S*D+M*N+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],f=t[13],d=t[2],p=t[6],x=t[10],c=t[14],h=t[3],m=t[7],u=t[11],g=t[15],_=l*c-f*x,S=o*c-f*p,M=o*x-l*p,w=a*c-f*d,y=a*x-l*d,v=a*p-o*d;return e*(m*_-u*S+g*M)-i*(h*_-u*w+g*y)+s*(h*S-m*w+g*v)-r*(h*M-m*y+u*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],f=t[6],d=t[10];return e*(a*d-o*f)-i*(r*d-o*l)+s*(r*f-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],f=t[7],d=t[8],p=t[9],x=t[10],c=t[11],h=t[12],m=t[13],u=t[14],g=t[15],_=e*o-i*a,S=e*l-s*a,M=e*f-r*a,w=i*l-s*o,y=i*f-r*o,v=s*f-r*l,b=d*m-p*h,E=d*u-x*h,T=d*g-c*h,C=p*u-x*m,O=p*g-c*m,D=x*g-c*u,W=_*D-S*O+M*C+w*T-y*E+v*b;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/W;return t[0]=(o*D-l*O+f*C)*I,t[1]=(s*O-i*D-r*C)*I,t[2]=(m*v-u*y+g*w)*I,t[3]=(x*y-p*v-c*w)*I,t[4]=(l*T-a*D-f*E)*I,t[5]=(e*D-s*T+r*E)*I,t[6]=(u*M-h*v-g*S)*I,t[7]=(d*v-x*M+c*S)*I,t[8]=(a*O-o*T+f*b)*I,t[9]=(i*T-e*O-r*b)*I,t[10]=(h*y-m*M+g*_)*I,t[11]=(p*M-d*y-c*_)*I,t[12]=(o*E-a*C-l*b)*I,t[13]=(e*C-i*E+s*b)*I,t[14]=(m*S-h*w-u*_)*I,t[15]=(d*w-p*S+x*_)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,f=r*a,d=r*o;return this.set(f*a+i,f*o-s*l,f*l+s*o,0,f*o+s*l,d*o+i,d*l-s*a,0,f*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,f=r+r,d=a+a,p=o+o,x=r*f,c=r*d,h=r*p,m=a*d,u=a*p,g=o*p,_=l*f,S=l*d,M=l*p,w=i.x,y=i.y,v=i.z;return s[0]=(1-(m+g))*w,s[1]=(c+M)*w,s[2]=(h-S)*w,s[3]=0,s[4]=(c-M)*y,s[5]=(1-(x+g))*y,s[6]=(u+_)*y,s[7]=0,s[8]=(h+S)*v,s[9]=(u-_)*v,s[10]=(1-(x+m))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ci.copy(this);let f=1/a,d=1/o,p=1/l;return Ci.elements[0]*=f,Ci.elements[1]*=f,Ci.elements[2]*=f,Ci.elements[4]*=d,Ci.elements[5]*=d,Ci.elements[6]*=d,Ci.elements[8]*=p,Ci.elements[9]*=p,Ci.elements[10]*=p,e.setFromRotationMatrix(Ci),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=vi,l=!1){let f=this.elements,d=2*r/(e-t),p=2*r/(i-s),x=(e+t)/(e-t),c=(i+s)/(i-s),h,m;if(l)h=r/(a-r),m=a*r/(a-r);else if(o===vi)h=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===$r)h=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=p,f[9]=c,f[13]=0,f[2]=0,f[6]=0,f[10]=h,f[14]=m,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=vi,l=!1){let f=this.elements,d=2/(e-t),p=2/(i-s),x=-(e+t)/(e-t),c=-(i+s)/(i-s),h,m;if(l)h=1/(a-r),m=a/(a-r);else if(o===vi)h=-2/(a-r),m=-(a+r)/(a-r);else if(o===$r)h=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=0,f[12]=x,f[1]=0,f[5]=p,f[9]=0,f[13]=c,f[2]=0,f[6]=0,f[10]=h,f[14]=m,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ql.prototype.isMatrix4=!0;var se=Ql,Dr=new U,Ci=new se,Km=new U(0,0,0),Qm=new U(1,1,1),Is=new U,Ho=new U,oi=new U,bu=new se,Su=new De,_n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],f=s[5],d=s[9],p=s[2],x=s[6],c=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,c),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,c),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,c),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,f),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,c),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tg=0,wu=new U,Nr=new De,cs=new se,Go=new U,Ea=new U,eg=new U,ng=new De,Eu=new U(1,0,0),Tu=new U(0,1,0),Au=new U(0,0,1),Ru={type:"added"},ig={type:"removed"},Ur={type:"childadded",child:null},Cf={type:"childremoved",child:null},If=!0,Pf=!0,Fn=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new _n,i=new De,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new de}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=If,this.matrixWorldAutoUpdate=Pf,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Go.copy(t):Go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Ea,Go,this.up):cs.lookAt(Go,Ea,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(cs),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),Cf.child=t,this.dispatchEvent(Cf),Cf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,d=l.length;f<d;f++){let p=l[f];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),f=a(t.textures),d=a(t.images),p=a(t.shapes),x=a(t.skeletons),c=a(t.animations),h=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),x.length>0&&(i.skeletons=x),c.length>0&&(i.animations=c),h.length>0&&(i.nodes=h)}return i.object=s,i;function a(o){let l=[];for(let f in o){let d=o[f];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),If}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),If=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pf=t}};Fn.DEFAULT_UP=new U(0,1,0);var tn=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let m of t.hand.values()){let u=e.getJointPose(m,i),g=this._getHandJoint(f,m);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}let d=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],x=d.position.distanceTo(p.position),c=.02,h=.005;f.inputState.pinching&&x>c+h?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&x<=c-h&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},nr={h:0,s:0,l:0};function Lf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Pe.workingColorSpace){if(t=Xm(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Lf(a,r,t+1/3),this.g=Lf(a,r,t),this.b=Lf(a,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=Up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Pe.workingToColorSpace(qn.copy(this),t),Math.round(Me(qn.r*255,0,255))*65536+Math.round(Me(qn.g*255,0,255))*256+Math.round(Me(qn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(qn.copy(this),e);let i=qn.r,s=qn.g,r=qn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,f,d=(o+a)/2;if(o===a)l=0,f=0;else{let p=a-o;switch(f=d<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=f,t.l=d,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(qn.copy(this),e),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=Nn){Pe.workingToColorSpace(qn.copy(this),t);let e=qn.r,i=qn.g,s=qn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(nr),Ii.s===0&&(Ii.h=nr.h),nr.s===0&&(nr.h=Ii.h);let i=wf(Ii.h,nr.h,e),s=wf(Ii.s,nr.s,e),r=wf(Ii.l,nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Gt;Gt.NAMES=Up;var Ha=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $i=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new U,fs=new U,Df=new U,hs=new U,Fr=new U,Or=new U,Cu=new U,Nf=new U,Uf=new U,Ff=new U,Of=new He,zf=new He,Bf=new He,Ga=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pi.subVectors(s,e),fs.subVectors(i,e),Df.subVectors(t,e);let a=Pi.dot(Pi),o=Pi.dot(fs),l=Pi.dot(Df),f=fs.dot(fs),d=fs.dot(Df),p=a*f-o*o;if(p===0)return r.set(0,0,0),null;let x=1/p,c=(f*l-o*d)*x,h=(a*d-o*l)*x;return r.set(1-c-h,h,c)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(a,hs.y),l.addScaledVector(o,hs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Of.setScalar(0),zf.setScalar(0),Bf.setScalar(0),Of.fromBufferAttribute(t,e),zf.fromBufferAttribute(t,i),Bf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Of,r.x),a.addScaledVector(zf,r.y),a.addScaledVector(Bf,r.z),a}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),fs.subVectors(t,e),Pi.cross(fs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Pi.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Fr.subVectors(s,i),Or.subVectors(r,i),Nf.subVectors(t,i);let l=Fr.dot(Nf),f=Or.dot(Nf);if(l<=0&&f<=0)return e.copy(i);Uf.subVectors(t,s);let d=Fr.dot(Uf),p=Or.dot(Uf);if(d>=0&&p<=d)return e.copy(s);let x=l*p-d*f;if(x<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(i).addScaledVector(Fr,a);Ff.subVectors(t,r);let c=Fr.dot(Ff),h=Or.dot(Ff);if(h>=0&&c<=h)return e.copy(r);let m=c*f-l*h;if(m<=0&&f>=0&&h<=0)return o=f/(f-h),e.copy(i).addScaledVector(Or,o);let u=d*h-c*p;if(u<=0&&p-d>=0&&c-h>=0)return Cu.subVectors(r,s),o=(p-d)/(p-d+(c-h)),e.copy(s).addScaledVector(Cu,o);let g=1/(u+m+x);return a=m*g,o=x*g,e.copy(i).addScaledVector(Fr,a).addScaledVector(Or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ta),Wo.subVectors(this.max,Ta),zr.subVectors(t.a,Ta),Br.subVectors(t.b,Ta),kr.subVectors(t.c,Ta),!kf(rg,zr,Br,kr,Wo)))return!1;Ps.subVectors(Br,zr),Ls.subVectors(kr,Br),ir.subVectors(zr,kr);let e=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-ir.z,ir.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,ir.z,0,-ir.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-ir.y,ir.x,0];return kf(e,zr,Br,kr,Wo)?(qo.crossVectors(Ps,Ls),e=[qo.x,qo.y,qo.z],kf(e,zr,Br,kr,Wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new U,new U,new U,new U,new U,new U,new U,new U],Li=new U,Vo=new Zi,zr=new U,Br=new U,kr=new U,Ps=new U,Ls=new U,ir=new U,Ta=new U,Wo=new U,qo=new U,sr=new U,rg=[1,0,0,0,1,0,0,0,1];function kf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){sr.fromArray(n,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),f=e.dot(sr),d=i.dot(sr);if(Math.max(-Math.max(l,f,d),Math.min(l,f,d))>o)return!1}return!0}var Sn=new U,Xo=new mt,ag=0,Xe=class extends Yi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ip,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ym(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$m(t,this.array)}};var Kr=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qr=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},og=new Zi,Aa=new U,Hf=new U,ms=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):og.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(Hf)),this.expandByPoint(Aa.copy(t.center).sub(Hf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lg=0,xi=new se,Gf=new Fn,Hr=new U,li=new Zi,Ra=new Zi,Wi=new U,Yo=new U,$o=new U,xe=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vm(t)?Qr:Kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Gf.lookAt(t),Gf.updateMatrix(),this.applyMatrix4(Gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,li.min),$o.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Yo.addVectors(li.min,Ra.min),$o.addVectors(li.max,Ra.max),li.expandByPoint(Yo),li.expandByPoint($o)):(li.expandByPoint(Ra.min),li.expandByPoint(Ra.max))}li.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Wi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let f=0,d=o.count;f<d;f++)Wi.fromBufferAttribute(o,f),l&&(Hr.fromBufferAttribute(t,f),Wi.add(Hr)),s=Math.max(s,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],f=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new U,l[E]=new U;let d=new U,p=new U,x=new U,c=new mt,h=new mt,m=new mt,u=new U,g=new U;function _(E,T,C){f[E]=f[T]=f[C]=1,d.fromBufferAttribute(i,E),p.fromBufferAttribute(i,T),x.fromBufferAttribute(i,C),c.fromBufferAttribute(r,E),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,C),p.sub(d),x.sub(d),h.sub(c),m.sub(c);let O=1/(h.x*m.y-m.x*h.y);isFinite(O)&&(u.copy(p).multiplyScalar(m.y).addScaledVector(x,-h.y).multiplyScalar(O),g.copy(x).multiplyScalar(h.x).addScaledVector(p,-m.x).multiplyScalar(O),o[E].add(u),o[T].add(u),o[C].add(u),l[E].add(g),l[T].add(g),l[C].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,T=S.length;E<T;++E){let C=S[E],O=C.start,D=C.count;for(let W=O,I=Math.min(t.count,O+D);W<I;W+=3)_(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new U,w=new U,y=new U,v=new U;function b(E){y.fromBufferAttribute(s,E),v.copy(y);let T=o[E];M.copy(T),M.sub(y.multiplyScalar(y.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,T);let O=w.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,O)}for(let E=0,T=i.count;E<T;++E)f[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let x=0,c=i.count;x<c;x++)i.setXYZ(x,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,f=new U,d=new U,p=new U;if(t)for(let x=0,c=t.count;x<c;x+=3){let h=t.getX(x+0),m=t.getX(x+1),u=t.getX(x+2);s.fromBufferAttribute(e,h),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,u),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(i,h),l.fromBufferAttribute(i,m),f.fromBufferAttribute(i,u),o.add(d),l.add(d),f.add(d),i.setXYZ(h,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(u,f.x,f.y,f.z)}else for(let x=0,c=e.count;x<c;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),i.setXYZ(x+0,d.x,d.y,d.z),i.setXYZ(x+1,d.x,d.y,d.z),i.setXYZ(x+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(o,l){let f=o.array,d=o.itemSize,p=o.normalized,x=new f.constructor(l.length*d),c=0,h=0;for(let m=0,u=l.length;m<u;m++){o.isInterleavedBufferAttribute?c=l[m]*o.data.stride+o.offset:c=l[m]*d;for(let g=0;g<d;g++)x[h++]=f[c++]}return new Xe(x,d,p)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],f=t(l,i);e.setAttribute(o,f)}let r=this.morphAttributes;for(let o in r){let l=[],f=r[o];for(let d=0,p=f.length;d<p;d++){let x=f[d],c=t(x,i);l.push(c)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(t[f]=l[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let f=i[l];t.data.attributes[l]=f.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],d=[];for(let p=0,x=f.length;p<x;p++){let c=f[p];d.push(c.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let r=t.morphAttributes;for(let f in r){let d=[],p=r[f];for(let x=0,c=p.length;x<c;x++)d.push(p[x].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,d=a.length;f<d;f++){let p=a[f];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vf=new U,cg=new U,fg=new de,Di=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Vf.subVectors(i,e).cross(cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Vf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||fg.getNormalMatrix(t),s=this.coplanarPoint(Vf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hg=0,gs=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=la(),this.name="",this.type="Material",this.blending=aa,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=ho,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var us=new U,Wf=new U,Zo=new U,Jo=new U,Va=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wf.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Jo.copy(this.origin).sub(Wf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zo),o=Jo.dot(this.direction),l=-Jo.dot(Zo),f=Jo.lengthSq(),d=Math.abs(1-a*a),p,x,c,h;if(d>0)if(p=a*l-o,x=a*o-l,h=r*d,p>=0)if(x>=-h)if(x<=h){let m=1/d;p*=m,x*=m,c=p*(p+a*x+2*o)+x*(a*p+x+2*l)+f}else x=r,p=Math.max(0,-(a*x+o)),c=-p*p+x*(x+2*l)+f;else x=-r,p=Math.max(0,-(a*x+o)),c=-p*p+x*(x+2*l)+f;else x<=-h?(p=Math.max(0,-(-a*r+o)),x=p>0?-r:Math.min(Math.max(-r,-l),r),c=-p*p+x*(x+2*l)+f):x<=h?(p=0,x=Math.min(Math.max(-r,-l),r),c=x*(x+2*l)+f):(p=Math.max(0,-(a*r+o)),x=p>0?r:Math.min(Math.max(-r,-l),r),c=-p*p+x*(x+2*l)+f);else x=a>0?-r:r,p=Math.max(0,-(a*x+o)),c=-p*p+x*(x+2*l)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Wf).addScaledVector(Zo,x),c}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let i=us.dot(this.direction),s=us.dot(us)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,f=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,x=this.origin;return f>=0?(i=(t.min.x-x.x)*f,s=(t.max.x-x.x)*f):(i=(t.max.x-x.x)*f,s=(t.min.x-x.x)*f),d>=0?(r=(t.min.y-x.y)*d,a=(t.max.y-x.y)*d):(r=(t.max.y-x.y)*d,a=(t.min.y-x.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-x.z)*p,l=(t.max.z-x.z)*p):(o=(t.max.z-x.z)*p,l=(t.min.z-x.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,f=o.y,d=o.z,p=t.x-a.x,x=t.y-a.y,c=t.z-a.z,h=e.x-a.x,m=e.y-a.y,u=e.z-a.z,g=i.x-a.x,_=i.y-a.y,S=i.z-a.z,M=Math.abs(l),w=Math.abs(f),y=Math.abs(d),v,b,E,T,C,O,D,W,I,F,N,V;if(M>=w&&M>=y?(E=l,O=p,I=h,V=g,l>=0?(v=f,b=d,T=x,C=c,D=m,W=u,F=_,N=S):(v=d,b=f,T=c,C=x,D=u,W=m,F=S,N=_)):w>=y?(E=f,O=x,I=m,V=_,f>=0?(v=d,b=l,T=c,C=p,D=u,W=h,F=S,N=g):(v=l,b=d,T=p,C=c,D=h,W=u,F=g,N=S)):(E=d,O=c,I=u,V=S,d>=0?(v=l,b=f,T=p,C=x,D=h,W=m,F=g,N=_):(v=f,b=l,T=x,C=p,D=m,W=h,F=_,N=g)),E===0)return null;let B=v/E,q=b/E,J=1/E,j=T-B*O,K=C-q*O,G=D-B*I,Z=W-q*I,Y=F-B*V,z=N-q*V,H=Y*Z-z*G,st=j*z-K*Y,at=G*K-Z*j;if(s){if(H<0||st<0||at<0)return null}else if((H<0||st<0||at<0)&&(H>0||st>0||at>0))return null;let it=H+st+at;if(it===0)return null;let yt=J*(H*O+st*I+at*V);return(it>0?yt<0:yt>0)?null:this.at(yt/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Iu=new se,rr=new Va,jo=new ms,Pu=new U,Ko=new U,Qo=new U,tl=new U,Lu=new U,Du=new U,Nu=new U,el=new mt,nl=new mt,il=new mt,qf=new He,sl=new He,Uu=new U,rl=new U,te=class extends Fn{constructor(t=new xe,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){sl.setScalar(0);for(let f=0,d=a.length;f<d;f++){let p=l[f];p!==0&&(qf.fromBufferAttribute(a[f],e),o?sl.addScaledVector(qf,p):sl.addScaledVector(qf.sub(i),p))}i.add(sl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(jo.containsPoint(rr.origin)===!1&&(rr.intersectSphere(jo,Pu)===null||rr.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Iu),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,f=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,x=r.groups,c=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,m=x.length;h<m;h++){let u=x[h],g=a[u.materialIndex],_=Math.max(u.start,c.start),S=Math.min(o.count,Math.min(u.start+u.count,c.start+c.count));for(let M=_,w=S;M<w;M+=3){let y=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);s=al(this,g,t,i,f,d,p,y,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let h=Math.max(0,c.start),m=Math.min(o.count,c.start+c.count);for(let u=h,g=m;u<g;u+=3){let _=o.getX(u),S=o.getX(u+1),M=o.getX(u+2);s=al(this,a,t,i,f,d,p,_,S,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,m=x.length;h<m;h++){let u=x[h],g=a[u.materialIndex],_=Math.max(u.start,c.start),S=Math.min(l.count,Math.min(u.start+u.count,c.start+c.count));for(let M=_,w=S;M<w;M+=3){let y=M,v=M+1,b=M+2;s=al(this,g,t,i,f,d,p,y,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let h=Math.max(0,c.start),m=Math.min(l.count,c.start+c.count);for(let u=h,g=m;u<g;u+=3){let _=u,S=u+1,M=u+2;s=al(this,a,t,i,f,d,p,_,S,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function dg(n,t,e,i,s,r,a,o){let l;if(t.side===On?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Bs,o),l===null)return null;rl.copy(o),rl.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(rl);return f<e.near||f>e.far?null:{distance:f,point:rl.clone(),object:n}}function al(n,t,e,i,s,r,a,o,l,f){n.getVertexAttribute("position",o,Ko),n.getVertexAttribute("position",l,Qo),n.getVertexAttribute("position",f,tl);let d=dg(n,t,e,i,Ko,Qo,tl,Uu);if(d){let p=new U;Ga.getBarycoord(Uu,Ko,Qo,tl,p),s&&(n.getVertexAttribute("uv",o,el),n.getVertexAttribute("uv",l,nl),n.getVertexAttribute("uv",f,il),d.uv=new mt().addScaledVector(el,p.x).addScaledVector(nl,p.y).addScaledVector(il,p.z)),r&&(n.getVertexAttribute("uv1",o,el),n.getVertexAttribute("uv1",l,nl),n.getVertexAttribute("uv1",f,il),d.uv1=new mt().addScaledVector(el,p.x).addScaledVector(nl,p.y).addScaledVector(il,p.z)),a&&(n.getVertexAttribute("normal",o,Lu),n.getVertexAttribute("normal",l,Du),n.getVertexAttribute("normal",f,Nu),d.normal=new U().addScaledVector(Lu,p.x).addScaledVector(Du,p.y).addScaledVector(Nu,p.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let x={a:o,b:l,c:f,normal:new U,materialIndex:0};Ga.getNormal(Ko,Qo,tl,x.normal),d.face=x,d.barycoord=p}return d}var xs=class extends Qn{constructor(t=null,e=1,i=1,s,r,a,o,l,f=cn,d=cn,p,x){super(null,a,o,l,f,d,s,r,p,x),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new se,Fu=new se,ol=[],Ou=new Zi,ug=new se,Ca=new te,Ia=new ms,wn=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ug)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gr),Ou.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gr),Ia.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),Fu.multiplyMatrices(i,Gr),Ca.matrixWorld=Fu,Ca.raycast(t,ol);for(let a=0,o=ol.length;a<o;a++){let l=ol[a];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(s*this.count),s,this.count,ac,ti));let r=this.morphTexture.source.data.data,a=0;for(let f=0;f<i.length;f++)a+=i[f];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ar=new ms,pg=new mt(.5,.5),ll=new U,Ns=class{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,a=new Di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],f=r[3],d=r[4],p=r[5],x=r[6],c=r[7],h=r[8],m=r[9],u=r[10],g=r[11],_=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(f-a,c-d,g-h,w-_).normalize(),s[1].setComponents(f+a,c+d,g+h,w+_).normalize(),s[2].setComponents(f+o,c+p,g+m,w+S).normalize(),s[3].setComponents(f-o,c-p,g-m,w-S).normalize(),i)s[4].setComponents(l,x,u,M).normalize(),s[5].setComponents(f-l,c-x,g-u,w-M).normalize();else if(s[4].setComponents(f-l,c-x,g-u,w-M).normalize(),e===vi)s[5].setComponents(f+l,c+x,g+u,w+M).normalize();else if(e===$r)s[5].setComponents(l,x,u,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=pg.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zu=new se,Pl=class n{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ns),i[s].setFromProjectionMatrix(zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ll=class extends gs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bu=new se,th=new Va,cl=new ms,fl=new U,Ni=class extends Fn{constructor(t=new xe,e=new Ll){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;Bu.copy(s).invert(),th.copy(t.ray).applyMatrix4(Bu);let o=r/s.getMaxScaleOnAxis(),l=o*o,f=i.index,p=i.attributes.position;if(f!==null){let x=Math.max(0,a.start),c=Math.min(f.count,a.start+a.count);for(let h=x,m=c;h<m;h++){let u=f.getX(h);fl.fromBufferAttribute(p,u),ku(fl,u,l,s,t,e,this)}}else{let x=Math.max(0,a.start),c=Math.min(p.count,a.start+a.count);for(let h=x,m=c;h<m;h++)fl.fromBufferAttribute(p,h),ku(fl,h,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ku(n,t,e,i,s,r,a){let o=th.distanceSqToPoint(n);if(o<e){let l=new U;th.closestPointToPoint(n,l),l.applyMatrix4(i);let f=s.ray.origin.distanceTo(l);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Wa=class extends Qn{constructor(t=[],e=Ms,i,s,r,a,o,l,f,d){super(t,e,i,s,r,a,o,l,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qa=class extends Qn{constructor(t,e,i,s,r,a,o,l,f){super(t,e,i,s,r,a,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends Qn{constructor(t,e,i=Ui,s,r,a,o=cn,l=cn,f,d=Xi,p=1){if(d!==Xi&&d!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:p};super(x,s,r,a,o,l,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends vs{constructor(t,e=Ui,i=Ms,s,r,a=cn,o=cn,l,f=Xi){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,l,f),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ii=class n extends xe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],f=[],d=[],p=[],x=0,c=0;h("z","y","x",-1,-1,i,e,t,a,r,0),h("z","y","x",1,-1,i,e,-t,a,r,1),h("x","z","y",1,1,t,i,e,s,a,2),h("x","z","y",1,-1,t,i,-e,s,a,3),h("x","y","z",1,-1,t,e,i,s,r,4),h("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(p,2));function h(m,u,g,_,S,M,w,y,v,b,E){let T=M/v,C=w/b,O=M/2,D=w/2,W=y/2,I=v+1,F=b+1,N=0,V=0,B=new U;for(let q=0;q<F;q++){let J=q*C-D;for(let j=0;j<I;j++){let K=j*T-O;B[m]=K*_,B[u]=J*S,B[g]=W,f.push(B.x,B.y,B.z),B[m]=0,B[u]=0,B[g]=y>0?1:-1,d.push(B.x,B.y,B.z),p.push(j/v),p.push(1-q/b),N+=1}}for(let q=0;q<b;q++)for(let J=0;J<v;J++){let j=x+J+I*q,K=x+J+I*(q+1),G=x+(J+1)+I*(q+1),Z=x+(J+1)+I*q;l.push(j,K,Z),l.push(K,G,Z),V+=6}o.addGroup(c,V,E),c+=V,x+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ci=class n extends xe{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],f=[],d=e/2,p=Math.PI/2*t,x=e,c=2*p+x,h=i*2+r,m=s+1,u=new U,g=new U;for(let _=0;_<=h;_++){let S=0,M=0,w=0,y=0;if(_<=i){let E=_/i,T=E*Math.PI/2;M=-d-t*Math.cos(T),w=t*Math.sin(T),y=-t*Math.cos(T),S=E*p}else if(_<=i+r){let E=(_-i)/r;M=-d+E*e,w=t,y=0,S=p+E*x}else{let E=(_-i-r)/i,T=E*Math.PI/2;M=d+t*Math.sin(T),w=t*Math.cos(T),y=t*Math.sin(T),S=p+x+E*p}let v=Math.max(0,Math.min(1,S/c)),b=0;_===0?b=-.5/s:_===h&&(b=.5/s);for(let E=0;E<=s;E++){let T=E/s,C=T*Math.PI*2,O=Math.sin(C),D=Math.cos(C);g.x=-w*D,g.y=M,g.z=w*O,o.push(g.x,g.y,g.z),u.set(-w*D,y,w*O),u.normalize(),l.push(u.x,u.y,u.z),f.push(T+b,v)}if(_>0){let E=(_-1)*m;for(let T=0;T<s;T++){let C=E+T,O=E+T+1,D=_*m+T,W=_*m+T+1;a.push(C,O,D),a.push(O,W,D)}}}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$a=class n extends xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],f=new U,d=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,x=3;p<=e;p++,x+=3){let c=i+p/e*s;f.x=t*Math.cos(c),f.y=t*Math.sin(c),a.push(f.x,f.y,f.z),o.push(0,0,1),d.x=(a[x]/t+1)/2,d.y=(a[x+1]/t+1)/2,l.push(d.x,d.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ea=class n extends xe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let f=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],x=[],c=[],h=0,m=[],u=i/2,g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(c,2));function _(){let M=new U,w=new U,y=0,v=(e-t)/i;for(let b=0;b<=r;b++){let E=[],T=b/r,C=T*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,W=D*l+o,I=Math.sin(W),F=Math.cos(W);w.x=C*I,w.y=-T*i+u,w.z=C*F,p.push(w.x,w.y,w.z),M.set(I,v,F).normalize(),x.push(M.x,M.y,M.z),c.push(D,1-T),E.push(h++)}m.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let T=m[E][b],C=m[E+1][b],O=m[E+1][b+1],D=m[E][b+1];(t>0||E!==0)&&(d.push(T,C,D),y+=3),(e>0||E!==r-1)&&(d.push(C,O,D),y+=3)}f.addGroup(g,y,0),g+=y}function S(M){let w=h,y=new mt,v=new U,b=0,E=M===!0?t:e,T=M===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,u*T,0),x.push(0,T,0),c.push(.5,.5),h++;let C=h;for(let O=0;O<=s;O++){let W=O/s*l+o,I=Math.cos(W),F=Math.sin(W);v.x=E*F,v.y=u*T,v.z=E*I,p.push(v.x,v.y,v.z),x.push(0,T,0),y.x=I*.5+.5,y.y=F*.5*T+.5,c.push(y.x,y.y),h++}for(let O=0;O<s;O++){let D=w+O,W=C+O;M===!0?d.push(W,W+1,D):d.push(W+1,W,D),b+=3}f.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_s=class n extends ea{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dl=class n extends xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),f(i),d(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new U,M=new U,w=new U;for(let y=0;y<e.length;y+=3)c(e[y+0],S),c(e[y+1],M),c(e[y+2],w),l(S,M,w,_)}function l(_,S,M,w){let y=w+1,v=[];for(let b=0;b<=y;b++){v[b]=[];let E=_.clone().lerp(M,b/y),T=S.clone().lerp(M,b/y),C=y-b;for(let O=0;O<=C;O++)O===0&&b===y?v[b][O]=E:v[b][O]=E.clone().lerp(T,O/C)}for(let b=0;b<y;b++)for(let E=0;E<2*(y-b)-1;E++){let T=Math.floor(E/2);E%2===0?(x(v[b][T+1]),x(v[b+1][T]),x(v[b][T])):(x(v[b][T+1]),x(v[b+1][T+1]),x(v[b+1][T]))}}function f(_){let S=new U;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(_),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function d(){let _=new U;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let M=u(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(M,1-w)}h(),p()}function p(){for(let _=0;_<a.length;_+=6){let S=a[_+0],M=a[_+2],w=a[_+4],y=Math.max(S,M,w),v=Math.min(S,M,w);y>.9&&v<.1&&(S<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function x(_){r.push(_.x,_.y,_.z)}function c(_,S){let M=_*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function h(){let _=new U,S=new U,M=new U,w=new U,y=new mt,v=new mt,b=new mt;for(let E=0,T=0;E<r.length;E+=9,T+=6){_.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),y.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),w.copy(_).add(S).add(M).divideScalar(3);let C=u(w);m(y,T+0,_,C),m(v,T+2,S,C),m(b,T+4,M,C)}}function m(_,S,M,w){w<0&&_.x===1&&(a[S]=_.x-1),M.x===0&&M.z===0&&(a[S]=w/2/Math.PI+.5)}function u(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,f;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),f=i[s]-a,f<0)o=s+1;else if(f>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],x=i[s+1]-d,c=(a-d)/x;return(s+c)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],a=[],o=new U,l=new se;for(let c=0;c<=t;c++){let h=c/t;s[c]=this.getTangentAt(h,new U)}r[0]=new U,a[0]=new U;let f=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),x=Math.abs(s[0].z);d<=f&&(f=d,i.set(1,0,0)),p<=f&&(f=p,i.set(0,1,0)),x<=f&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let c=1;c<=t;c++){if(r[c]=r[c-1].clone(),a[c]=a[c-1].clone(),o.crossVectors(s[c-1],s[c]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(Me(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(l.makeRotationAxis(o,h))}a[c].crossVectors(s[c],r[c])}if(e===!0){let c=Math.acos(Me(r[0].dot(r[t]),-1,1));c/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(c=-c);for(let h=1;h<=t;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],c*h)),a[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},na=class extends fi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),x=l-this.aX,c=f-this.aY;l=x*d-c*p+this.aX,f=x*p+c*d+this.aY}return i.set(l,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends na{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,f){s(a,o,f*(o-r),f*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,f,d,p){let x=(a-r)/f-(o-r)/(f+d)+(o-a)/d,c=(o-a)/d-(l-a)/(d+p)+(l-o)/p;x*=d,c*=d,s(a,o,x,c)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Hu=new U,Gu=new U,Xf=new Uh,Yf=new Uh,$f=new Uh,ji=class extends fi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let f,d;this.closed||o>0?f=s[(o-1)%r]:(Gu.subVectors(s[0],s[1]).add(s[0]),f=Gu);let p=s[o%r],x=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,h=Math.pow(f.distanceToSquared(p),c),m=Math.pow(p.distanceToSquared(x),c),u=Math.pow(x.distanceToSquared(d),c);m<1e-4&&(m=1),h<1e-4&&(h=m),u<1e-4&&(u=m),Xf.initNonuniformCatmullRom(f.x,p.x,x.x,d.x,h,m,u),Yf.initNonuniformCatmullRom(f.y,p.y,x.y,d.y,h,m,u),$f.initNonuniformCatmullRom(f.z,p.z,x.z,d.z,h,m,u)}else this.curveType==="catmullrom"&&(Xf.initCatmullRom(f.x,p.x,x.x,d.x,this.tension),Yf.initCatmullRom(f.y,p.y,x.y,d.y,this.tension),$f.initCatmullRom(f.z,p.z,x.z,d.z,this.tension));return i.set(Xf.calc(l),Yf.calc(l),$f.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function mg(n,t){let e=1-n;return e*e*t}function gg(n,t){return 2*(1-n)*n*t}function xg(n,t){return n*n*t}function La(n,t,e,i){return mg(n,t)+gg(n,e)+xg(n,i)}function vg(n,t){let e=1-n;return e*e*e*t}function _g(n,t){let e=1-n;return 3*e*e*n*t}function yg(n,t){return 3*(1-n)*n*n*t}function Mg(n,t){return n*n*n*t}function Da(n,t,e,i,s){return vg(n,t)+_g(n,e)+yg(n,i)+Mg(n,s)}var Za=class extends fi{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Da(t,s.x,r.x,a.x,o.x),Da(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends fi{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Da(t,s.x,r.x,a.x,o.x),Da(t,s.y,r.y,a.y,o.y),Da(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ja=class extends fi{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends fi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends fi{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(La(t,s.x,r.x,a.x),La(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends fi{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(La(t,s.x,r.x,a.x),La(t,s.y,r.y,a.y),La(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],f=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Vu(o,l.x,f.x,d.x,p.x),Vu(o,l.y,f.y,d.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Ol=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:ji,CubicBezierCurve:Za,CubicBezierCurve3:Ul,EllipseCurve:na,LineCurve:Ja,LineCurve3:Fl,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Ka,SplineCurve:Qa}),zl=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ol[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),f=l===0?0:1-a/l;return o.getPointAt(f,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let f=0;f<l.length;f++){let d=l[f];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ol[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cr=class extends zl{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ja(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ja(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Za(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let f=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+f,e+d,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let f=new na(t,e,i,s,r,a,o,l);if(this.curves.length>0){let p=f.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(f);let d=f.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hi=class extends cr{constructor(t){super(t),this.uuid=la(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new cr().fromJSON(s))}return this}};function bg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Fp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,f;if(i&&(r=Ag(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let d=o,p=l;for(let x=e;x<s;x+=e){let c=n[x],h=n[x+1];c<o&&(o=c),h<l&&(l=h),c>d&&(d=c),h>p&&(p=h)}f=Math.max(d-o,p-l),f=f!==0?32767/f:0}return to(r,a,e,o,l,f,0),a}function Fp(n,t,e,i,s){let r;if(s===zg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Wu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Wu(a/i|0,n[a],n[a+1],r);return r&&ia(r,r.next)&&(no(r),r=r.next),r}function fr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ia(e,e.next)||ln(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function to(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Lg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,f=n.next;if(r?wg(n,i,s,r):Sg(n)){t.push(l.i,n.i,f.i),no(n),n=f.next,o=f.next;continue}if(n=f,n===o){a?a===1?(n=Eg(fr(n),t),to(n,t,e,i,s,r,2)):a===2&&Tg(n,t,e,i,s,r):to(fr(n),t,e,i,s,r,1);break}}}function Sg(n){let t=n.prev,e=n,i=n.next;if(ln(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,f=i.y,d=Math.min(s,r,a),p=Math.min(o,l,f),x=Math.max(s,r,a),c=Math.max(o,l,f),h=i.next;for(;h!==t;){if(h.x>=d&&h.x<=x&&h.y>=p&&h.y<=c&&Pa(s,o,r,l,a,f,h.x,h.y)&&ln(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function wg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ln(s,r,a)>=0)return!1;let o=s.x,l=r.x,f=a.x,d=s.y,p=r.y,x=a.y,c=Math.min(o,l,f),h=Math.min(d,p,x),m=Math.max(o,l,f),u=Math.max(d,p,x),g=eh(c,h,t,e,i),_=eh(m,u,t,e,i),S=n.prevZ,M=n.nextZ;for(;S&&S.z>=g&&M&&M.z<=_;){if(S.x>=c&&S.x<=m&&S.y>=h&&S.y<=u&&S!==s&&S!==a&&Pa(o,d,l,p,f,x,S.x,S.y)&&ln(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=c&&M.x<=m&&M.y>=h&&M.y<=u&&M!==s&&M!==a&&Pa(o,d,l,p,f,x,M.x,M.y)&&ln(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=c&&S.x<=m&&S.y>=h&&S.y<=u&&S!==s&&S!==a&&Pa(o,d,l,p,f,x,S.x,S.y)&&ln(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=c&&M.x<=m&&M.y>=h&&M.y<=u&&M!==s&&M!==a&&Pa(o,d,l,p,f,x,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Eg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ia(i,s)&&zp(i,e,e.next,s)&&eo(i,s)&&eo(s,i)&&(t.push(i.i,e.i,s.i),no(e),no(e.next),e=n=s),e=e.next}while(e!==n);return fr(e)}function Tg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ug(a,o)){let l=Bp(a,o);a=fr(a,a.next),l=fr(l,l.next),to(a,t,e,i,s,r,0),to(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ag(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,f=Fp(n,o,l,i,!1);f===f.next&&(f.steiner=!0),s.push(Ng(f))}s.sort(Rg);for(let r=0;r<s.length;r++)e=Cg(s[r],e);return e}function Rg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Cg(n,t){let e=Ig(n,t);if(!e)return t;let i=Bp(e,n);return fr(i,i.next),fr(e,e.next)}function Ig(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ia(n,e))return e;do{if(ia(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,f=a.y,d=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Op(s<f?i:r,s,l,f,s<f?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);eo(e,n)&&(p<d||p===d&&(e.x>a.x||e.x===a.x&&Pg(a,e)))&&(a=e,d=p)}e=e.next}while(e!==o);return a}function Pg(n,t){return ln(n.prev,n,t.prev)<0&&ln(t.next,n,n.next)<0}function Lg(n,t,e,i){let s=n;do s.z===0&&(s.z=eh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Dg(s)}function Dg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let f=0;f<e&&(o++,a=a.nextZ,!!a);f++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function eh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ng(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Op(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Pa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Op(n,t,e,i,s,r,a,o)}function Ug(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Fg(n,t)&&(eo(n,t)&&eo(t,n)&&Og(n,t)&&(ln(n.prev,n,t.prev)||ln(n,t.prev,t))||ia(n,t)&&ln(n.prev,n,n.next)>0&&ln(t.prev,t,t.next)>0)}function ln(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ia(n,t){return n.x===t.x&&n.y===t.y}function zp(n,t,e,i){let s=dl(ln(n,t,e)),r=dl(ln(n,t,i)),a=dl(ln(e,i,n)),o=dl(ln(e,i,t));return!!(s!==r&&a!==o||s===0&&hl(n,e,t)||r===0&&hl(n,i,t)||a===0&&hl(e,n,i)||o===0&&hl(e,t,i))}function hl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function dl(n){return n>0?1:n<0?-1:0}function Fg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function eo(n,t){return ln(n.prev,n,n.next)<0?ln(n,t,n.next)>=0&&ln(n,n.prev,t)>=0:ln(n,t,n.prev)<0||ln(n,n.next,t)<0}function Og(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bp(n,t){let e=nh(n.i,n.x,n.y),i=nh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wu(n,t,e,i){let s=nh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ih=class{static triangulate(t,e,i=2){return bg(t,e,i)}},or=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];qu(t),Xu(i,t);let a=t.length;e.forEach(qu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Xu(i,e[l]);let o=ih.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var yi=class n extends xe{constructor(t=new hi([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let f=t[o];a(f)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let l=[],f=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,x=e.bevelEnabled!==void 0?e.bevelEnabled:!0,c=e.bevelThickness!==void 0?e.bevelThickness:.2,h=e.bevelSize!==void 0?e.bevelSize:c-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,u=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Bg,S,M=!1,w,y,v,b;if(g){S=g.getSpacedPoints(d),M=!0,x=!1;let et=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(d,et),y=new U,v=new U,b=new U}x||(u=0,c=0,h=0,m=0);let E=o.extractPoints(f),T=E.shape,C=E.holes;!or.isClockWise(T)&&(T=T.reverse());for(let et=0,pt=C.length;et<pt;et++){let ut=C[et];or.isClockWise(ut)&&(C[et]=ut.reverse())}function D(et){let ut=10000000000000001e-36,Dt=et[0];for(let St=1;St<=et.length;St++){let ue=St%et.length,Kt=et[ue],Se=Kt.x-Dt.x,Ce=Kt.y-Dt.y,Oe=Se*Se+Ce*Ce,$=Math.max(Math.abs(Kt.x),Math.abs(Kt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Mn=ut*$*$;if(Oe<=Mn){et.splice(ue,1),St--;continue}Dt=Kt}}D(T),C.forEach(D);let W=C.length,I=T;for(let et=0;et<W;et++){let pt=C[et];T=T.concat(pt)}function F(et,pt,ut){return pt||ie("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(pt,ut)}let N=T.length;function V(et,pt,ut){let Dt,St,ue,Kt=et.x-pt.x,Se=et.y-pt.y,Ce=ut.x-et.x,Oe=ut.y-et.y,$=Kt*Kt+Se*Se,Mn=Kt*Oe-Se*Ce;if(Math.abs(Mn)>Number.EPSILON){let we=Math.sqrt($),Je=Math.sqrt(Ce*Ce+Oe*Oe),Et=pt.x-Se/we,un=pt.y+Kt/we,ne=ut.x-Oe/Je,he=ut.y+Ce/Je,P=((ne-Et)*Oe-(he-un)*Ce)/(Kt*Oe-Se*Ce);Dt=Et+Kt*P-et.x,St=un+Se*P-et.y;let A=Dt*Dt+St*St;if(A<=2)return new mt(Dt,St);ue=Math.sqrt(A/2)}else{let we=!1;Kt>Number.EPSILON?Ce>Number.EPSILON&&(we=!0):Kt<-Number.EPSILON?Ce<-Number.EPSILON&&(we=!0):Math.sign(Se)===Math.sign(Oe)&&(we=!0),we?(Dt=-Se,St=Kt,ue=Math.sqrt($)):(Dt=Kt,St=Se,ue=Math.sqrt($/2))}return new mt(Dt/ue,St/ue)}let B=[];for(let et=0,pt=I.length,ut=pt-1,Dt=et+1;et<pt;et++,ut++,Dt++)ut===pt&&(ut=0),Dt===pt&&(Dt=0),B[et]=V(I[et],I[ut],I[Dt]);let q=[],J,j=B.concat();for(let et=0,pt=W;et<pt;et++){let ut=C[et];J=[];for(let Dt=0,St=ut.length,ue=St-1,Kt=Dt+1;Dt<St;Dt++,ue++,Kt++)ue===St&&(ue=0),Kt===St&&(Kt=0),J[Dt]=V(ut[Dt],ut[ue],ut[Kt]);q.push(J),j=j.concat(J)}let K;if(u===0)K=or.triangulateShape(I,C);else{let et=[],pt=[];for(let ut=0;ut<u;ut++){let Dt=ut/u,St=c*Math.cos(Dt*Math.PI/2),ue=h*Math.sin(Dt*Math.PI/2)+m;for(let Kt=0,Se=I.length;Kt<Se;Kt++){let Ce=F(I[Kt],B[Kt],ue);st(Ce.x,Ce.y,-St),Dt===0&&et.push(Ce)}for(let Kt=0,Se=W;Kt<Se;Kt++){let Ce=C[Kt];J=q[Kt];let Oe=[];for(let $=0,Mn=Ce.length;$<Mn;$++){let we=F(Ce[$],J[$],ue);st(we.x,we.y,-St),Dt===0&&Oe.push(we)}Dt===0&&pt.push(Oe)}}K=or.triangulateShape(et,pt)}let G=K.length,Z=h+m;for(let et=0;et<N;et++){let pt=x?F(T[et],j[et],Z):T[et];M?(v.copy(w.normals[0]).multiplyScalar(pt.x),y.copy(w.binormals[0]).multiplyScalar(pt.y),b.copy(S[0]).add(v).add(y),st(b.x,b.y,b.z)):st(pt.x,pt.y,0)}for(let et=1;et<=d;et++)for(let pt=0;pt<N;pt++){let ut=x?F(T[pt],j[pt],Z):T[pt];M?(v.copy(w.normals[et]).multiplyScalar(ut.x),y.copy(w.binormals[et]).multiplyScalar(ut.y),b.copy(S[et]).add(v).add(y),st(b.x,b.y,b.z)):st(ut.x,ut.y,p/d*et)}for(let et=u-1;et>=0;et--){let pt=et/u,ut=c*Math.cos(pt*Math.PI/2),Dt=h*Math.sin(pt*Math.PI/2)+m;for(let St=0,ue=I.length;St<ue;St++){let Kt=F(I[St],B[St],Dt);st(Kt.x,Kt.y,p+ut)}for(let St=0,ue=C.length;St<ue;St++){let Kt=C[St];J=q[St];for(let Se=0,Ce=Kt.length;Se<Ce;Se++){let Oe=F(Kt[Se],J[Se],Dt);M?st(Oe.x,Oe.y+S[d-1].y,S[d-1].x+ut):st(Oe.x,Oe.y,p+ut)}}}Y(),z();function Y(){let et=s.length/3;if(x){let pt=0,ut=N*pt;for(let Dt=0;Dt<G;Dt++){let St=K[Dt];at(St[2]+ut,St[1]+ut,St[0]+ut)}pt=d+u*2,ut=N*pt;for(let Dt=0;Dt<G;Dt++){let St=K[Dt];at(St[0]+ut,St[1]+ut,St[2]+ut)}}else{for(let pt=0;pt<G;pt++){let ut=K[pt];at(ut[2],ut[1],ut[0])}for(let pt=0;pt<G;pt++){let ut=K[pt];at(ut[0]+N*d,ut[1]+N*d,ut[2]+N*d)}}i.addGroup(et,s.length/3-et,0)}function z(){let et=s.length/3,pt=0;H(I,pt),pt+=I.length;for(let ut=0,Dt=C.length;ut<Dt;ut++){let St=C[ut];H(St,pt),pt+=St.length}i.addGroup(et,s.length/3-et,1)}function H(et,pt){let ut=et.length;for(;--ut>=0;){let Dt=ut,St=ut-1;St<0&&(St=et.length-1);for(let ue=0,Kt=d+u*2;ue<Kt;ue++){let Se=N*ue,Ce=N*(ue+1),Oe=pt+Dt+Se,$=pt+St+Se,Mn=pt+St+Ce,we=pt+Dt+Ce;it(Oe,$,Mn,we)}}}function st(et,pt,ut){l.push(et),l.push(pt),l.push(ut)}function at(et,pt,ut){yt(et),yt(pt),yt(ut);let Dt=s.length/3,St=_.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);Bt(St[0]),Bt(St[1]),Bt(St[2])}function it(et,pt,ut,Dt){yt(et),yt(pt),yt(Dt),yt(pt),yt(ut),yt(Dt);let St=s.length/3,ue=_.generateSideWallUV(i,s,St-6,St-3,St-2,St-1);Bt(ue[0]),Bt(ue[1]),Bt(ue[3]),Bt(ue[1]),Bt(ue[2]),Bt(ue[3])}function yt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Bt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return kg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ol[s.type]().fromJSON(s)),new n(i,t.options)}},Bg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],f=t[s*3],d=t[s*3+1];return[new mt(r,a),new mt(o,l),new mt(f,d)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[s*3],c=t[s*3+1],h=t[s*3+2],m=t[r*3],u=t[r*3+1],g=t[r*3+2];return Math.abs(o-d)<Math.abs(a-f)?[new mt(a,1-l),new mt(f,1-p),new mt(x,1-h),new mt(m,1-g)]:[new mt(o,1-l),new mt(d,1-p),new mt(c,1-h),new mt(u,1-g)]}};function kg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var io=class n extends Dl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},so=class n extends xe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Me(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],f=[],d=1/e,p=new U,x=new mt,c=new U,h=new U,m=new U,u=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:u=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,c.x=g*1,c.y=-u,c.z=g*0,m.copy(c),c.normalize(),l.push(c.x,c.y,c.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:u=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,c.x=g*1,c.y=-u,c.z=g*0,h.copy(c),c.x+=m.x,c.y+=m.y,c.z+=m.z,c.normalize(),l.push(c.x,c.y,c.z),m.copy(h)}for(let _=0;_<=e;_++){let S=i+_*d*s,M=Math.sin(S),w=Math.cos(S);for(let y=0;y<=t.length-1;y++){p.x=t[y].x*M,p.y=t[y].y,p.z=t[y].x*w,a.push(p.x,p.y,p.z),x.x=_/e,x.y=y/(t.length-1),o.push(x.x,x.y);let v=l[3*y+0]*M,b=l[3*y+1],E=l[3*y+0]*w;f.push(v,b,E)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let M=S+_*t.length,w=M,y=M+t.length,v=M+t.length+1,b=M+1;r.push(w,y,b),r.push(v,b,y)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ge=class n extends xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),f=o+1,d=l+1,p=t/o,x=e/l,c=[],h=[],m=[],u=[];for(let g=0;g<d;g++){let _=g*x-a;for(let S=0;S<f;S++){let M=S*p-r;h.push(M,-_,0),m.push(0,0,1),u.push(S/o),u.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+f*g,M=_+f*(g+1),w=_+1+f*(g+1),y=_+1+f*g;c.push(S,M,y),c.push(M,w,y)}this.setIndex(c),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ro=class n extends xe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],f=[],d=[],p=t,x=(e-t)/s,c=new U,h=new mt;for(let m=0;m<=s;m++){for(let u=0;u<=i;u++){let g=r+u/i*a;c.x=p*Math.cos(g),c.y=p*Math.sin(g),l.push(c.x,c.y,c.z),f.push(0,0,1),h.x=(c.x/e+1)/2,h.y=(c.y/e+1)/2,d.push(h.x,h.y)}p+=x}for(let m=0;m<s;m++){let u=m*(i+1);for(let g=0;g<i;g++){let _=g+u,S=_,M=_+i+1,w=_+i+2,y=_+1;o.push(S,M,y),o.push(M,w,y)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Dn=class n extends xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),f=0,d=[],p=new U,x=new U,c=[],h=[],m=[],u=[];for(let g=0;g<=i;g++){let _=[],S=g/i,M=a+S*o,w=t*Math.cos(M),y=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let E=b/e,T=s+E*r;p.x=-y*Math.cos(T),p.y=w,p.z=y*Math.sin(T),h.push(p.x,p.y,p.z),x.copy(p).normalize(),m.push(x.x,x.y,x.z),u.push(E+v,1-S),_.push(f++)}d.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let S=d[g][_+1],M=d[g][_],w=d[g+1][_],y=d[g+1][_+1];(g!==0||a>0)&&c.push(S,M,y),(g!==i-1||l<Math.PI)&&c.push(M,w,y)}this.setIndex(c),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hr=class n extends xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],f=[],d=[],p=[],x=new U,c=new U,h=new U;for(let m=0;m<=i;m++){let u=a+m/i*o;for(let g=0;g<=s;g++){let _=g/s*r;c.x=(t+e*Math.cos(u))*Math.cos(_),c.y=(t+e*Math.cos(u))*Math.sin(_),c.z=e*Math.sin(u),f.push(c.x,c.y,c.z),x.x=t*Math.cos(_),x.y=t*Math.sin(_),h.subVectors(c,x).normalize(),d.push(h.x,h.y,h.z),p.push(g/s),p.push(m/i)}}for(let m=1;m<=i;m++)for(let u=1;u<=s;u++){let g=(s+1)*m+u-1,_=(s+1)*(m-1)+u-1,S=(s+1)*(m-1)+u,M=(s+1)*m+u;l.push(g,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ao=class n extends xe{constructor(t=new Ka(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,f=new mt,d=new U,p=[],x=[],c=[],h=[];m(),this.setIndex(h),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(c,2));function m(){for(let S=0;S<e;S++)u(S);u(r===!1?e:0),_(),g()}function u(S){d=t.getPointAt(S/e,d);let M=a.normals[S],w=a.binormals[S];for(let y=0;y<=s;y++){let v=y/s*Math.PI*2,b=Math.sin(v),E=-Math.cos(v);l.x=E*M.x+b*w.x,l.y=E*M.y+b*w.y,l.z=E*M.z+b*w.z,l.normalize(),x.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let w=(s+1)*(S-1)+(M-1),y=(s+1)*S+(M-1),v=(s+1)*S+M,b=(s+1)*(S-1)+M;h.push(w,y,b),h.push(y,v,b)}}function _(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)f.x=S/e,f.y=M/s,c.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ol[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Yu(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Yn(n){let t={};for(let e=0;e<n.length;e++){let i=vr(n[e]);for(let s in i)t[s]=i[s]}return t}function Yu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Hg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Fh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var kp={clone:vr,merge:Yn},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new de().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bl=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Te=class extends gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},si=class extends Te{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var kl=class extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jf,endingEnd:jf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kf:r=t,o=2*e-i;break;case Qf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kf:a=t,l=2*i-e;break;case Qf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-o),this._weightNext=f/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,d=this._offsetPrev,p=this._offsetNext,x=this._weightPrev,c=this._weightNext,h=(i-e)/(s-e),m=h*h,u=m*h,g=-x*u+2*x*m-x*h,_=(1+x)*u+(-1.5-2*x)*m+(-.5+x)*h+1,S=(-1-c)*u+(1.5+c)*m+.5*h,M=c*u-c*m;for(let w=0;w!==o;++w)r[w]=g*a[d+w]+_*a[f+w]+S*a[l+w]+M*a[p+w];return r}},Vl=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,d=(i-e)/(s-e),p=1-d;for(let x=0;x!==o;++x)r[x]=a[f+x]*p+a[l+x]*d;return r}},Wl=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ql=class extends Us{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,f=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let h=(i-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[f+u]*m+a[l+u]*h;return r}let x=o*2,c=t-1;for(let h=0;h!==o;++h){let m=a[f+h],u=a[l+h],g=c*x+h*2,_=p[g],S=p[g+1],M=t*x+h*2,w=d[M],y=d[M+1],v=qg(i,e,_,w,s);r[h]=Hp(v,m,S,y,u)}return r}};function Hp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Wg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function qg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Hp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Wg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ul(t.settings)&&(i.settings={inTangents:Vr(t.settings.inTangents,Array),outTangents:Vr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break;case Jf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return Jf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ul(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ul(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qm(s))for(let o=0,l=s.length;o!==l;++o){let f=s[o];if(isNaN(f)){ie("KeyframeTrack: Value is not a valid number.",this,o,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,f=t[o],d=t[o+1];if(f!==d&&(o!==1||f!==t[0]))if(s)l=!0;else{let p=o*i,x=p-i,c=p+i;for(let h=0;h!==i;++h){let m=e[p+h];if(m!==e[x+h]||m!==e[c+h]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*i,x=a*i;for(let c=0;c!==i;++c)e[x+c]=e[p+c]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,f=0;f!==i;++f)e[l+f]=e[o+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $u(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Zu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Al;var Fs=class extends di{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Na;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};Xl.prototype.ValueTypeName="color";var Yl=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};Yl.prototype.ValueTypeName="number";var $l=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),f=t*o;for(let d=f+o;f!==d;f+=4)De.slerpFlat(r,0,a,f-o,a,f,l);return r}},oo=class extends di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends di{constructor(t,e,i){super(t,e,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Na;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};Zl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return f.push(d,p),this},this.removeHandler=function(d){let p=f.indexOf(d);return p!==-1&&f.splice(p,2),this},this.getHandler=function(d){for(let p=0,x=f.length;p<x;p+=2){let c=f[p],h=f[p+1];if(c.global&&(c.lastIndex=0),c.test(d))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gp=new Jl,jl=class{constructor(t){this.manager=t!==void 0?t:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends Fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},dr=class extends sa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zf=new se,Ju=new U,ju=new U,lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Zf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Zf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,f=s?s.y/r.y:0;t.coordinateSystem===$r||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),e.multiply(Zf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pl=new U,ml=new De,qi=new U,ur=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pl,ml,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(pl,ml,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ds=new U,Ku=new mt,Qu=new mt,Un=class extends ur{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Sf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,Ku,Qu),e.subVectors(Qu,Ku)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/f,s*=a.width/l,i*=a.height/f}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sh=class extends lo{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=za*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},co=class extends sa{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var fo=class extends ur{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rh=class extends lo{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wr=-90,qr=1,zs=class extends Fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Wr,qr,t,e);s.layers=this.layers,this.add(s);let r=new Un(Wr,qr,t,e);r.layers=this.layers,this.add(r);let a=new Un(Wr,qr,t,e);a.layers=this.layers,this.add(a);let o=new Un(Wr,qr,t,e);o.layers=this.layers,this.add(o);let l=new Un(Wr,qr,t,e);l.layers=this.layers,this.add(l);let f=new Un(Wr,qr,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let f of e)this.remove(f);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,f,d]=this.children,p=t.getRenderTarget(),x=t.getActiveCubeFace(),c=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,x,c),t.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},Kl=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Oh="\\[\\]\\.:\\/",Xg=new RegExp("["+Oh+"]","g"),zh="[^"+Oh+"]",Yg="[^"+Oh.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",zh),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),Kg=new RegExp("^"+$g+Zg+Jg+jg+"$"),Qg=["material","materials","bones","map"],gl=["__proto__","constructor","prototype"],ah=class{constructor(t,e,i){let s=i||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},nn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=Kg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(gl.includes(i)||gl.includes(e.objectIndex)||gl.includes(s)||gl.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[s];if(a===void 0){let f=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=ah;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vM=new Float32Array(1);var Wh=class Wh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Wh.prototype.isMatrix2=!0;var oh=Wh;function Bh(n,t,e,i){let s=t1(i);switch(e){case Th:return n*t;case ac:return n*t/s.components*s.byteLength;case oc:return n*t/s.components*s.byteLength;case Hs:return n*t*2/s.components*s.byteLength;case lc:return n*t*2/s.components*s.byteLength;case Ah:return n*t*3/s.components*s.byteLength;case Fi:return n*t*4/s.components*s.byteLength;case cc:return n*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xo:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:case uc:return Math.max(n,16)*Math.max(t,8)/4;case fc:case dc:return Math.max(n,8)*Math.max(t,8)/2;case pc:case mc:case xc:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gc:case _o:case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Oc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case yo:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t1(n){switch(n){case ri:case bh:return{byteLength:1,components:1};case oa:case Sh:case Xn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case Ui:case ic:case ti:return{byteLength:4,components:1};case wh:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function f0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function l1(n){let t=new WeakMap;function e(l,f){let d=l.array,p=l.usage,x=d.byteLength,c=n.createBuffer();n.bindBuffer(f,c),n.bufferData(f,d,p),l.onUploadCallback();let h;if(d instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)h=n.HALF_FLOAT;else if(d instanceof Uint16Array)h=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)h=n.SHORT;else if(d instanceof Uint32Array)h=n.UNSIGNED_INT;else if(d instanceof Int32Array)h=n.INT;else if(d instanceof Int8Array)h=n.BYTE;else if(d instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:c,type:h,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:x}}function i(l,f,d){let p=f.array,x=f.updateRanges;if(n.bindBuffer(d,l),x.length===0)n.bufferSubData(d,0,p);else{x.sort(s);let c=0;for(let h=1;h<x.length;h++){let m=x[c],u=x[h];u.start<=m.start+m.count+1?m.count=Math.max(m.count,u.start+u.count-m.start):(++c,x[c]=u)}x.length=c+1;for(let h=0,m=x.length;h<m;h++){let u=x[h];n.bufferSubData(d,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l,f){return l.start-f.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=t.get(l);f&&(n.deleteBuffer(f.buffer),t.delete(l))}function o(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,f));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,f),d.version=l.version}}return{get:r,remove:a,update:o}}var c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f1=`#ifdef USE_ALPHAHASH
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
#endif`,h1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m1=`#ifdef USE_AOMAP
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
#endif`,g1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x1=`#ifdef USE_BATCHING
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
#endif`,v1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b1=`#ifdef USE_IRIDESCENCE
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
#endif`,S1=`#ifdef USE_BUMPMAP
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,L1=`#define PI 3.141592653589793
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
} // validated`,D1=`vec3 transformedNormal = objectNormal;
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
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tx=`#ifdef USE_ANISOTROPY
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
#endif`,ex=`ToonMaterial material;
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
#endif`,ax=`uniform sampler2D dfgLUT;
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
}`,ox=`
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,_x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sx=`#ifdef USE_MORPHNORMALS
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
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Px=`#ifdef USE_NORMALMAP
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
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,Hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vx=`#ifdef USE_ROUGHNESSMAP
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
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform float backgroundBlurriness;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform samplerCube tCube;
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
}`,_v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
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
}`,bv=`#include <common>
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Ev=`#define LAMBERT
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define MATCAP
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
}`,Iv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Fv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:c1,alphahash_pars_fragment:f1,alphamap_fragment:h1,alphamap_pars_fragment:d1,alphatest_fragment:u1,alphatest_pars_fragment:p1,aomap_fragment:m1,aomap_pars_fragment:g1,batching_pars_vertex:x1,batching_vertex:v1,begin_vertex:_1,beginnormal_vertex:y1,bsdfs:M1,iridescence_fragment:b1,bumpmap_pars_fragment:S1,clipping_planes_fragment:w1,clipping_planes_pars_fragment:E1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:A1,color_fragment:R1,color_pars_fragment:C1,color_pars_vertex:I1,color_vertex:P1,common:L1,defaultnormal_vertex:D1,displacementmap_pars_vertex:N1,displacementmap_vertex:U1,emissivemap_fragment:F1,emissivemap_pars_fragment:O1,colorspace_fragment:z1,colorspace_pars_fragment:B1,envmap_fragment:k1,envmap_common_pars_fragment:H1,envmap_pars_fragment:G1,envmap_pars_vertex:V1,envmap_physical_pars_fragment:tx,envmap_vertex:W1,fog_vertex:q1,fog_pars_vertex:X1,fog_fragment:Y1,fog_pars_fragment:$1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:J1,lights_lambert_fragment:j1,lights_lambert_pars_fragment:K1,lights_pars_begin:Q1,lights_toon_fragment:ex,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:sx,lights_physical_fragment:rx,lights_physical_pars_fragment:ax,lights_fragment_begin:ox,lights_fragment_maps:lx,lights_fragment_end:cx,lightprobes_pars_fragment:fx,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:dx,logdepthbuf_pars_vertex:ux,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:gx,map_particle_fragment:xx,map_particle_pars_fragment:vx,metalnessmap_fragment:_x,metalnessmap_pars_fragment:yx,morphinstance_vertex:Mx,morphcolor_vertex:bx,morphnormal_vertex:Sx,morphtarget_pars_vertex:wx,morphtarget_vertex:Ex,normal_fragment_begin:Tx,normal_fragment_maps:Ax,normal_pars_fragment:Rx,normal_pars_vertex:Cx,normal_vertex:Ix,normalmap_pars_fragment:Px,clearcoat_normal_fragment_begin:Lx,clearcoat_normal_fragment_maps:Dx,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Ux,opaque_fragment:Fx,packing:Ox,premultiplied_alpha_fragment:zx,project_vertex:Bx,dithering_fragment:kx,dithering_pars_fragment:Hx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Vx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:qx,shadowmap_vertex:Xx,shadowmask_pars_fragment:Yx,skinbase_vertex:$x,skinning_pars_vertex:Zx,skinning_vertex:Jx,skinnormal_vertex:jx,specularmap_fragment:Kx,specularmap_pars_fragment:Qx,tonemapping_fragment:tv,tonemapping_pars_fragment:ev,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:sv,uv_pars_vertex:rv,uv_vertex:av,worldpos_vertex:ov,background_vert:lv,background_frag:cv,backgroundCube_vert:fv,backgroundCube_frag:hv,cube_vert:dv,cube_frag:uv,depth_vert:pv,depth_frag:mv,distance_vert:gv,distance_frag:xv,equirect_vert:vv,equirect_frag:_v,linedashed_vert:yv,linedashed_frag:Mv,meshbasic_vert:bv,meshbasic_frag:Sv,meshlambert_vert:wv,meshlambert_frag:Ev,meshmatcap_vert:Tv,meshmatcap_frag:Av,meshnormal_vert:Rv,meshnormal_frag:Cv,meshphong_vert:Iv,meshphong_frag:Pv,meshphysical_vert:Lv,meshphysical_frag:Dv,meshtoon_vert:Nv,meshtoon_frag:Uv,points_vert:Fv,points_frag:Ov,shadow_vert:zv,shadow_frag:Bv,sprite_vert:kv,sprite_frag:Hv},_r=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:mr});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=Rn),new zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Wc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zs(1,10,null),this._boxMesh=new te(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ms||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qc(n,t,e){return new _r(n,{minFilter:bi,generateMipmaps:t,type:Xn,colorSpace:Ua,depthBuffer:e})}function ha(n,t,e){return new Ue({name:n,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:On,blending:mr,depthTest:!1,depthWrite:!1})}function Vp(n){return ha(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wp(n){return ha(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gv=256,qp=256,Vv=512,Yh=class{constructor(t){this._cubeMapGenerator=new Wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hc(6/r),16),Gv),o=Math.min(2*a,qp),l=2/o,f=2/a,d=Math.max(Math.sqrt(Math.max(r*r-f*f/3-l*l/6,0)),.25*f);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=qc(a,!1,!1),i.texture.minFilter=Rn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Wv());let x=this._blurMaterial.uniforms;return x.envMap.value=p.texture,x.falloff.value=-.5/(d*d),x.level.value=Math.log2(p.width/o),x.sourceSize.value=o,x.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ms||t.mapping===ks?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hc(s),qp),Vv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Wv(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ts={basic:{uniforms:Yn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Yn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Yn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Yn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Yn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Gt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Yn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Yn([Ft.points,Ft.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Yn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Yn([Ft.common,Ft.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Yn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Yn([Ft.sprite,Ft.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Yn([Ft.common,Ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Yn([Ft.lights,Ft.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ts.physical={uniforms:Yn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Gc={r:0,b:0,g:0},qv=new se,h0=new de;h0.set(-1,0,0,0,1,0,0,0,1);function Xv(n,t,e,i,s,r){let a=new Gt(0),o=s===!0?0:1,l,f,d=null,p=0,x=null,c=new WeakMap,h=null;function m(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let v=y.mapping;(v===Ms||v===ks||v===uo||v===po)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=u(w):y=t.get(y)}return y}function u(w){let y=w.background,v=c.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},c.set(w,v));let b=w.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==b){let E=y.image;if(!(E&&(y.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;h===null&&(h=new Yh(n)),v.renderTarget=h.fromTexture(y,b,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(w){let y=!1,v=m(w);v===null?S(a,o):v&&v.isColor&&(S(v,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,y){let v=m(y);v&&v.isCubeTexture?(f===void 0&&(f=new te(new ii(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:vr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=v,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(qv.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(h0),f.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Be,(d!==v||p!==v.version||x!==n.toneMapping)&&(f.material.needsUpdate=!0,d=v,p=v.version,x=n.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new te(new Ge(2,2),new Ue({name:"BackgroundMaterial",uniforms:vr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||p!==v.version||x!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,p=v.version,x=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,y){w.getRGB(Gc,Fh(n)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,y,r)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:g,addToRenderList:_,dispose:M}}function Yv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=x(null),r=s,a=!1;function o(C,O,D,W,I){let F=!1,N=p(C,W,D,O);r!==N&&(r=N,f(r.object)),F=c(C,W,D,I),F&&h(C,W,D,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(C,O,D,W),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function f(C){return n.bindVertexArray(C)}function d(C){return n.deleteVertexArray(C)}function p(C,O,D,W){let I=W.wireframe===!0,F=i[O.id];F===void 0&&(F={},i[O.id]=F);let N=C.isInstancedMesh===!0?C.id:0,V=F[N];V===void 0&&(V={},F[N]=V);let B=V[D.id];B===void 0&&(B={},V[D.id]=B);let q=B[I];return q===void 0&&(q=x(l()),B[I]=q),q}function x(C){let O=[],D=[],W=[];for(let I=0;I<e;I++)O[I]=0,D[I]=0,W[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:W,object:C,attributes:{},index:null}}function c(C,O,D,W){let I=r.attributes,F=O.attributes,N=0,V=D.getAttributes();for(let B in V)if(V[B].location>=0){let J=I[B],j=F[B];if(j===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),J===void 0||J.attribute!==j||j&&J.data!==j.data)return!0;N++}return r.attributesNum!==N||r.index!==W}function h(C,O,D,W){let I={},F=O.attributes,N=0,V=D.getAttributes();for(let B in V)if(V[B].location>=0){let J=F[B];J===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let j={};j.attribute=J,J&&J.data&&(j.data=J.data),I[B]=j,N++}r.attributes=I,r.attributesNum=N,r.index=W}function m(){let C=r.newAttributes;for(let O=0,D=C.length;O<D;O++)C[O]=0}function u(C){g(C,0)}function g(C,O){let D=r.newAttributes,W=r.enabledAttributes,I=r.attributeDivisors;D[C]=1,W[C]===0&&(n.enableVertexAttribArray(C),W[C]=1),I[C]!==O&&(n.vertexAttribDivisor(C,O),I[C]=O)}function _(){let C=r.newAttributes,O=r.enabledAttributes;for(let D=0,W=O.length;D<W;D++)O[D]!==C[D]&&(n.disableVertexAttribArray(D),O[D]=0)}function S(C,O,D,W,I,F,N){N===!0?n.vertexAttribIPointer(C,O,D,I,F):n.vertexAttribPointer(C,O,D,W,I,F)}function M(C,O,D,W){m();let I=W.attributes,F=D.getAttributes(),N=O.defaultAttributeValues;for(let V in F){let B=F[V];if(B.location>=0){let q=I[V];if(q===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let J=q.normalized,j=q.itemSize,K=t.get(q);if(K===void 0)continue;let G=K.buffer,Z=K.type,Y=K.bytesPerElement,z=Z===n.INT||Z===n.UNSIGNED_INT||q.gpuType===ic;if(q.isInterleavedBufferAttribute){let H=q.data,st=H.isInterleavedBuffer===!0?H.stride:H.itemSize,at=q.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let it=0;it<B.locationSize;it++)g(B.location+it,H.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let it=0;it<B.locationSize;it++)u(B.location+it);n.bindBuffer(n.ARRAY_BUFFER,G);for(let it=0;it<B.locationSize;it++)S(B.location+it,j/B.locationSize,Z,J,st*Y,(at+j/B.locationSize*it)*Y,z)}else{if(q.isInstancedBufferAttribute){for(let H=0;H<B.locationSize;H++)g(B.location+H,q.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let H=0;H<B.locationSize;H++)u(B.location+H);n.bindBuffer(n.ARRAY_BUFFER,G);for(let H=0;H<B.locationSize;H++)S(B.location+H,j/B.locationSize,Z,J,j*Y,j/B.locationSize*H*Y,z)}}else if(N!==void 0){let J=N[V];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(B.location,J);break;case 3:n.vertexAttrib3fv(B.location,J);break;case 4:n.vertexAttrib4fv(B.location,J);break;default:n.vertexAttrib1fv(B.location,J)}}}}_()}function w(){E();for(let C in i){let O=i[C];for(let D in O){let W=O[D];for(let I in W){let F=W[I];for(let N in F)d(F[N].object),delete F[N];delete W[I]}}delete i[C]}}function y(C){if(i[C.id]===void 0)return;let O=i[C.id];for(let D in O){let W=O[D];for(let I in W){let F=W[I];for(let N in F)d(F[N].object),delete F[N];delete W[I]}}delete i[C.id]}function v(C){for(let O in i){let D=i[O];for(let W in D){let I=D[W];if(I[C.id]===void 0)continue;let F=I[C.id];for(let N in F)d(F[N].object),delete F[N];delete I[C.id]}}}function b(C){for(let O in i){let D=i[O],W=C.isInstancedMesh===!0?C.id:0,I=D[W];if(I!==void 0){for(let F in I){let N=I[F];for(let V in N)d(N[V].object),delete N[V];delete I[F]}delete D[W],Object.keys(D).length===0&&delete i[O]}}}function E(){T(),a=!0,r!==s&&(r=s,f(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:u,disableUnusedAttributes:_}}function $v(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function a(l,f,d){d!==0&&(n.drawArraysInstanced(i,l,f,d),e.update(f,i,d))}function o(l,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,d);let x=0;for(let c=0;c<d;c++)x+=f[c];e.update(x,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Fi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ri&&v!==ti&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=l(f);d!==f&&(ae("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:x,reversedDepthBuffer:p,maxTextures:c,maxVertexTextures:h,maxTextureSize:m,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:y}}function Jv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Di,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){let c=p.length!==0||x||i!==0||s;return s=x,i=p.length,c},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,x){e=d(p,x,0)},this.setState=function(p,x,c){let h=p.clippingPlanes,m=p.clipIntersection,u=p.clipShadows,g=n.get(p);if(!s||h===null||h.length===0||r&&!u)r?d(null):f();else{let _=r?0:i,S=_*4,M=g.clippingState||null;l.value=M,M=d(h,x,S,c);for(let w=0;w!==S;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function f(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(p,x,c,h){let m=p!==null?p.length:0,u=null;if(m!==0){if(u=l.value,h!==!0||u===null){let g=c+m*4,_=x.matrixWorldInverse;o.getNormalMatrix(_),(u===null||u.length<g)&&(u=new Float32Array(g));for(let S=0,M=c;S!==m;++S,M+=4)a.copy(p[S]).applyMatrix4(_,o),a.normal.toArray(u,M),u[M+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,u}}var Xp=256,jv=3,Kv=20,d0=256,u0=16,Qv=3,t2=new U,e2=new Gt,fa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=t2}=r,l=this._renderer;this._setSize(a);let f=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,x=l.autoClearColor,c=l.autoClearDepth,h=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(e2));let u=new zs(i,s,d);return u.position.copy(o),u.update(l,t),l.autoClear=p,l.autoClearColor=x,l.autoClearDepth=c,l.autoClearStencil=h,t.background=m,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xp,Hc(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===ks?this._setSize(t.image.length===0?Xp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qc(t,!1,!1),i=Math.log2(t)-jv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n2(),this._integrationMaterial=i2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/u0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Qv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(d0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=s2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function n2(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${d0}u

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
	`)}function i2(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u0}},`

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
	`)}function s2(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function r2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(x,c=!1){return x==null?null:c?a(x):r(x)}function r(x){if(x&&x.isTexture){let c=x.mapping;if(c===uo||c===po)if(t.has(x)){let h=t.get(x).texture;return o(h,x.mapping)}else{let h=x.image;if(h&&h.height>0){let m=new _r(h.height);return m.fromEquirectangularTexture(n,x),t.set(x,m),x.addEventListener("dispose",f),o(m.texture,x.mapping)}else return null}}return x}function a(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let c=x.mapping,h=c===uo||c===po,m=c===Ms||c===ks;if(h||m){let u=e.get(x),g=u!==void 0?u.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==g)return i===null&&(i=new fa(n)),u=h?i.fromEquirectangular(x,u):i.fromCubemap(x,u),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),u.texture;if(u!==void 0)return u.texture;{let _=x.image;return h&&_&&_.height>0||m&&_&&l(_)?(i===null&&(i=new fa(n)),u=h?i.fromEquirectangular(x):i.fromCubemap(x),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),x.addEventListener("dispose",d),u.texture):null}}}return x}function o(x,c){return c===uo?x.mapping=Ms:c===po&&(x.mapping=ks),x}function l(x){let c=0,h=6;for(let m=0;m<h;m++)x[m]!==void 0&&c++;return c===h}function f(x){let c=x.target;c.removeEventListener("dispose",f);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function d(x){let c=x.target;c.removeEventListener("dispose",d);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function a2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&_i("WebGLRenderer: "+i+" extension not supported."),s}}}function o2(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(let u in h.attributes)t.remove(h.attributes[u]);h.removeEventListener("dispose",o),delete s[h.id],a.unregister(h);let m=r.get(h);m&&(t.remove(m),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function f(h,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function d(h){let m=h.attributes;for(let u in m)t.update(m[u],n.ARRAY_BUFFER)}function p(h){let m=h.index,u=h.attributes.position,g=0;if(u===void 0)return;let _=m!==null?m.count:u.count-1,S=u.count>=65535?Qr:Kr,M=new S(Math.ceil(_/3)*6,1),w=M.array;if(m!==null){let v=m.array;g=m.version;for(let b=0,E=0;b<_;b+=3){let T=v[b+0],C=v[b+1],O=v[b+2];w[E++]=T,w[E++]=C,w[E++]=C,w[E++]=O,w[E++]=O,w[E++]=T}}else{g=u.version;for(let v=0,b=0;v<_;v+=3){let E=v+0,T=v+1,C=v+2;w[b++]=E,w[b++]=T,w[b++]=T,w[b++]=C,w[b++]=C,w[b++]=E}}M.version=g;let y=r.get(h);y&&t.remove(y),r.set(h,M)}function x(h){let m=r.get(h);if(m){let u=h.index;u!==null&&m.version<u.version&&p(h)}else p(h);return r.get(h)}function c(){for(let h in s){let m=s[h].deref();m!==void 0&&l(m)}}return{get:f,update:d,getWireframeAttribute:x,dispose:c}}function l2(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,x){n.drawElements(i,x,r,p*a),e.update(x,i,1)}function f(p,x,c){c!==0&&(n.drawElementsInstanced(i,x,r,p*a,c),e.update(x,i,c))}function d(p,x,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,r,p,0,c);let m=0;for(let u=0;u<c;u++)m+=x[u];e.update(m,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=d}function c2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function f2(n,t,e){let i=new WeakMap,s=new He;function r(a,o,l){let f=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,x=i.get(o);if(x===void 0||x.count!==p){let E=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",E)};x!==void 0&&x.texture.dispose();let c=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;c===!0&&(S=1),h===!0&&(S=2),m===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*w*4*p),v=new Ba(y,M,w,p);v.type=ti,v.needsUpdate=!0;let b=S*4;for(let T=0;T<p;T++){let C=u[T],O=g[T],D=_[T],W=M*w*4*T;for(let I=0;I<C.count;I++){let F=I*b;c===!0&&(s.fromBufferAttribute(C,I),y[W+F+0]=s.x,y[W+F+1]=s.y,y[W+F+2]=s.z,y[W+F+3]=0),h===!0&&(s.fromBufferAttribute(O,I),y[W+F+4]=s.x,y[W+F+5]=s.y,y[W+F+6]=s.z,y[W+F+7]=0),m===!0&&(s.fromBufferAttribute(D,I),y[W+F+8]=s.x,y[W+F+9]=s.y,y[W+F+10]=s.z,y[W+F+11]=D.itemSize===4?s.w:1)}}x={count:p,texture:v,size:new mt(M,w)},i.set(o,x),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let c=0;for(let m=0;m<f.length;m++)c+=f[m];let h=o.morphTargetsRelative?1:1-c;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",f)}l.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}return{update:r}}function h2(n,t,e,i,s){let r=new WeakMap;function a(f){let d=s.render.frame,p=f.geometry,x=t.get(f,p);if(r.get(x)!==d&&(t.update(x),r.set(x,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),r.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),r.set(f,d))),f.isSkinnedMesh){let c=f.skeleton;r.get(c)!==d&&(c.update(),r.set(c,d))}return x}function o(){r=new WeakMap}function l(f){let d=f.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var d2={[uh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function u2(n,t,e,i,s,r){let a=new Ln(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,f=null,d=new xe;d.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let p=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new te(d,p),c=new fo(-1,1,1,-1,0,1),h=null,m=null,u=!1,g,_=null,S=[],M=!1,w=performance.now();this.setSize=function(y,v){a.setSize(y,v),o!==null&&o.setSize(y,v),l!==null&&l.setSize(y,v);for(let b=0;b<S.length;b++){let E=S[b];E.setSize&&E.setSize(y,v)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;let v=a.width,b=a.height;S.length>0&&o===null&&(o=new Ln(v,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(v,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(T=>T.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&f===null&&(f=new vs(v,b),r===!0&&(f.format=Ki,f.type=xr)),a.dispose(),a.depthTexture=E?f:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let T=0;T<S.length;T++){let C=S[T];C.setSize&&C.setSize(v,b),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(f)}},this.begin=function(y,v){if(u||y.toneMapping===Mi&&S.length===0)return!1;if(_=v,v!==null){let b=v.width,E=v.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return M===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Mi,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,u=!0;let v=performance.now(),b=(v-w)/1e3;w=v;let E=a,T=o;for(let C=0;C<S.length;C++){let O=S[C];O.enabled!==!1&&(O.render(y,T,E,b),O.needsSwap!==!1&&(E=T,T=T===o?l:o))}if(h!==y.outputColorSpace||m!==y.toneMapping){h=y.outputColorSpace,m=y.toneMapping,p.defines={},Pe.getTransfer(h)===Be&&(p.defines.SRGB_TRANSFER="");let C=d2[m];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(_),y.render(x,c),_=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),d.dispose(),p.dispose()}}var p0=new Qn,m0=new vs(1,1),g0=new Xa(1),x0=new Ba,v0=new Il,_0=new Wa,Yp=[],$p=[],Zp=new Float32Array(16),Jp=new Float32Array(9),jp=new Float32Array(4);function da(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function In(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Yc(n,t){let e=$p[t];e===void 0&&(e=new Int32Array(t),$p[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function p2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function m2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2fv(this.addr,t),In(e,t)}}function g2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;n.uniform3fv(this.addr,t),In(e,t)}}function x2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4fv(this.addr,t),In(e,t)}}function v2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;jp.set(i),n.uniformMatrix2fv(this.addr,!1,jp),In(e,i)}}function _2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;Jp.set(i),n.uniformMatrix3fv(this.addr,!1,Jp),In(e,i)}}function y2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Cn(e,i))return;Zp.set(i),n.uniformMatrix4fv(this.addr,!1,Zp),In(e,i)}}function M2(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function b2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2iv(this.addr,t),In(e,t)}}function S2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3iv(this.addr,t),In(e,t)}}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4iv(this.addr,t),In(e,t)}}function E2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function T2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;n.uniform2uiv(this.addr,t),In(e,t)}}function A2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;n.uniform3uiv(this.addr,t),In(e,t)}}function R2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;n.uniform4uiv(this.addr,t),In(e,t)}}function $c(n){return n.version===0&&(n.compareFunction=Ih,n.needsUpdate=!0),n}function C2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$c(m0):r=p0,e.setTexture2D(t||r,s)}function I2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||v0,s)}function P2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$c(g0):r=_0,e.setTextureCube(t||r,s)}function L2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||x0,s)}function D2(n){switch(n){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return x2;case 35674:return v2;case 35675:return _2;case 35676:return y2;case 5124:case 35670:return M2;case 35667:case 35671:return b2;case 35668:case 35672:return S2;case 35669:case 35673:return w2;case 5125:return E2;case 36294:return T2;case 36295:return A2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return L2}}function N2(n,t){n.uniform1fv(this.addr,t)}function U2(n,t){let e=da(t,this.size,2);n.uniform2fv(this.addr,e)}function F2(n,t){let e=da(t,this.size,3);n.uniform3fv(this.addr,e)}function O2(n,t){let e=da(t,this.size,4);n.uniform4fv(this.addr,e)}function z2(n,t){let e=da(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function B2(n,t){let e=da(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function k2(n,t){let e=da(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function H2(n,t){n.uniform1iv(this.addr,t)}function G2(n,t){n.uniform2iv(this.addr,t)}function V2(n,t){n.uniform3iv(this.addr,t)}function W2(n,t){n.uniform4iv(this.addr,t)}function q2(n,t){n.uniform1uiv(this.addr,t)}function X2(n,t){n.uniform2uiv(this.addr,t)}function Y2(n,t){n.uniform3uiv(this.addr,t)}function $2(n,t){n.uniform4uiv(this.addr,t)}function Z2(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=$c(m0):a=p0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J2(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||v0,r[a])}function j2(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=$c(g0):a=_0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function K2(n,t,e){let i=this.cache,s=t.length,r=Yc(e,s);Cn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||x0,r[a])}function Q2(n){switch(n){case 5126:return N2;case 35664:return U2;case 35665:return F2;case 35666:return O2;case 35674:return z2;case 35675:return B2;case 35676:return k2;case 5124:case 35670:return H2;case 35667:case 35671:return G2;case 35668:case 35672:return V2;case 35669:case 35673:return W2;case 5125:return q2;case 36294:return X2;case 36295:return Y2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return K2}}var $h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D2(e.type)}},Zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q2(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Kp(n,t){n.seq.push(t),n.map[t.id]=t}function t_(n,t,e){let i=n.name,s=i.length;for(qh.lastIndex=0;;){let r=qh.exec(i),a=qh.lastIndex,o=r[1],l=r[2]==="]",f=r[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===s){Kp(e,f===void 0?new $h(o,n,t):new Zh(o,n,t));break}else{let p=e.map[o];p===void 0&&(p=new Jh(o),Kp(e,p)),e=p}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);t_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Qp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var e_=37297,n_=0;function i_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var t0=new de;function s_(n){Pe._getMatrix(t0,Pe.workingColorSpace,n);let t=`mat3( ${t0.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(n)){case Fa:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function e0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+i_(n.getShaderSource(t),o)}else return r}function r_(n,t){let e=s_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a_={[uh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[vh]:"AgX",[_h]:"Neutral",[xh]:"Custom"};function o_(n,t){let e=a_[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new U;function l_(){Pe.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function f_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function bo(n){return n!==""}function n0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(n){return n.replace(d_,u_)}function u_(n,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(n){return n.replace(p_,m_)}function m_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function r0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var g_={[pr]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function x_(n){return g_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v_={[ks]:"ENVMAP_MODE_REFRACTION"};function __(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":v_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y_={[dh]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function M_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":y_[n.combine]||"ENVMAP_BLENDING_NONE"}function b_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=x_(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=__(e),p=M_(e),x=c_(e),c=f_(r),h=s.createProgram(),m,u,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c].filter(bo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c].filter(bo).join(`
`),u.length>0&&(u+=`
`)):(m=[r0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),u=[r0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?me.tonemapping_pars_fragment:"",e.toneMapping!==Mi?o_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,r_("linearToOutputTexel",e.outputColorSpace),l_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),a=jh(a),a=n0(a,e),a=i0(a,e),o=jh(o),o=n0(o,e),o=i0(o,e),a=s0(a),o=s0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=g+m+a,S=g+u+o,M=Qp(s,s.VERTEX_SHADER,_),w=Qp(s,s.FRAGMENT_SHADER,S);s.attachShader(h,M),s.attachShader(h,w),e.index0AttributeName!==void 0?s.bindAttribLocation(h,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function y(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(h)||"",O=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(w)||"",W=C.trim(),I=O.trim(),F=D.trim(),N=!0,V=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,h,M,w);else{let B=e0(s,M,"vertex"),q=e0(s,w,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+W+`
`+B+`
`+q)}else W!==""?ae("WebGLProgram: Program Info Log:",W):(I===""||F==="")&&(V=!1);V&&(T.diagnostics={runnable:N,programLog:W,vertexShader:{log:I,prefix:m},fragmentShader:{log:F,prefix:u}})}s.deleteShader(M),s.deleteShader(w),v=new ca(s,h),b=h_(s,h)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(h,e_)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n_++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=M,this.fragmentShader=w,this}var S_=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qh(t),e.set(t,i)),i}},Qh=class{constructor(t){this.id=S_++,this.code=t,this.usedTimes=0}};function w_(n){return n===Hs||n===_o||n===yo}function E_(n,t,e,i,s,r){let a=new ka,o=new Kh,l=new Set,f=[],d=new Map,p=i.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(v){return l.add(v),v===0?"uv":`uv${v}`}function h(v,b,E,T,C,O){let D=T.fog,W=C.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=t.get(v.envMap||I,F),V=x[v.type],B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&ae("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,J=q!==void 0?q.length:0,j=0;W.morphAttributes.position!==void 0&&(j=1),W.morphAttributes.normal!==void 0&&(j=2),W.morphAttributes.color!==void 0&&(j=3);let K,G,Z,Y;if(V){let Ut=ts[V];K=Ut.vertexShader,G=Ut.fragmentShader}else{K=v.vertexShader,G=v.fragmentShader;let Ut=o.getVertexShaderStage(v),ye=o.getFragmentShaderStage(v);o.update(v,Ut,ye),Z=Ut.id,Y=ye.id}let z=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),st=C.isInstancedMesh===!0,at=C.isBatchedMesh===!0,it=!!v.map,yt=!!v.matcap,Bt=!!N,et=Bt&&N.isPMREMTexture===!0,pt=!!v.aoMap,ut=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,St=!!v.normalMap,ue=!!v.displacementMap,Kt=!!v.emissiveMap,Se=!!v.metalnessMap,Ce=!!v.roughnessMap,Oe=v.anisotropy>0,$=v.clearcoat>0,Mn=v.diffuseRoughness>0,we=v.dispersion>0,Je=v.retroreflectivity>0,Et=v.iridescence>0,un=v.sheen>0,ne=v.transmission>0,he=Oe&&!!v.anisotropyMap,P=$&&!!v.clearcoatMap,A=$&&!!v.clearcoatNormalMap,Q=$&&!!v.clearcoatRoughnessMap,gt=Mn&&!!v.diffuseRoughnessMap,ht=Et&&!!v.iridescenceMap,Tt=Et&&!!v.iridescenceThicknessMap,Ct=un&&!!v.sheenColorMap,lt=un&&!!v.sheenRoughnessMap,ft=!!v.specularMap,At=!!v.specularColorMap,qt=!!v.specularIntensityMap,k=ne&&!!v.transmissionMap,ot=ne&&!!v.thicknessMap,xt=!!v.gradientMap,bt=!!v.alphaMap,Lt=v.alphaTest>0,Nt=!!v.alphaHash,re=!!v.extensions,vt=Mi;v.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(vt=n.toneMapping);let ge=et?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,jt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:G,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:at,batchingColor:at&&C._colorsTexture!==null,instancing:st,instancingColor:st&&C.instanceColor!==null,instancingMorph:st&&C.morphTexture!==null,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:it,matcap:yt,envMap:Bt,envMapMode:Bt&&N.mapping,envMapPMREM:et,envMapMaxLod:et?ge.length-1:null,envMapSize:et?ge[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Dt,normalMap:St,displacementMap:ue,emissiveMap:Kt,normalMapObjectSpace:St&&v.normalMapType===Sp,normalMapTangentSpace:St&&v.normalMapType===kc,packedNormalMap:St&&v.normalMapType===kc&&w_(v.normalMap.format),metalnessMap:Se,roughnessMap:Ce,anisotropy:Oe,anisotropyMap:he,clearcoat:$,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:Q,diffuseRoughness:Mn,diffuseRoughnessMap:gt,dispersion:we,retroreflection:Je,iridescence:Et,iridescenceMap:ht,iridescenceThicknessMap:Tt,sheen:un,sheenColorMap:Ct,sheenRoughnessMap:lt,specularMap:ft,specularColorMap:At,specularIntensityMap:qt,transmission:ne,transmissionMap:k,thicknessMap:ot,gradientMap:xt,opaque:v.transparent===!1&&v.blending===aa&&v.alphaToCoverage===!1,alphaMap:bt,alphaTest:Lt,alphaHash:Nt,combine:v.combine,mapUv:it&&c(v.map.channel),aoMapUv:pt&&c(v.aoMap.channel),lightMapUv:ut&&c(v.lightMap.channel),bumpMapUv:Dt&&c(v.bumpMap.channel),normalMapUv:St&&c(v.normalMap.channel),displacementMapUv:ue&&c(v.displacementMap.channel),emissiveMapUv:Kt&&c(v.emissiveMap.channel),metalnessMapUv:Se&&c(v.metalnessMap.channel),roughnessMapUv:Ce&&c(v.roughnessMap.channel),anisotropyMapUv:he&&c(v.anisotropyMap.channel),clearcoatMapUv:P&&c(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&c(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&c(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&c(v.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&c(v.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&c(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&c(v.sheenColorMap.channel),sheenRoughnessMapUv:lt&&c(v.sheenRoughnessMap.channel),specularMapUv:ft&&c(v.specularMap.channel),specularColorMapUv:At&&c(v.specularColorMap.channel),specularIntensityMapUv:qt&&c(v.specularIntensityMap.channel),transmissionMapUv:k&&c(v.transmissionMap.channel),thicknessMapUv:ot&&c(v.thicknessMap.channel),alphaMapUv:bt&&c(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(St||Oe),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!W.attributes.uv&&(it||bt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&St===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:H,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:j,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:it&&v.map.isVideoTexture===!0&&Pe.getTransfer(v.map.colorSpace)===Be,decodeVideoTextureEmissive:Kt&&v.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(v.emissiveMap.colorSpace)===Be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Le,flipSided:v.side===On,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||at)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function m(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)b.push(E),b.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(u(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function u(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=x[v.type],E;if(b){let T=ts[b];E=kp.clone(T.uniforms)}else E=v.uniforms;return E}function S(v,b){let E=d.get(b);return E!==void 0?++E.usedTimes:(E=new b_(n,b,v,s),f.push(E),d.set(b,E)),E}function M(v){if(--v.usedTimes===0){let b=f.indexOf(v);f[b]=f[f.length-1],f.pop(),d.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function y(){o.dispose()}return{getParameters:h,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:f,dispose:y}}function T_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function A_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function a0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function o0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(x){let c=0;return x.isInstancedMesh&&(c+=2),x.isSkinnedMesh&&(c+=1),c}function o(x,c,h,m,u,g){let _=n[t];return _===void 0?(_={id:x.id,object:x,geometry:c,material:h,materialVariant:a(x),groupOrder:m,renderOrder:x.renderOrder,z:u,group:g},n[t]=_):(_.id=x.id,_.object=x,_.geometry=c,_.material=h,_.materialVariant=a(x),_.groupOrder=m,_.renderOrder=x.renderOrder,_.z=u,_.group=g),t++,_}function l(x,c,h,m,u,g,_){_.reversedDepth===!0&&(u=-u);let S=o(x,c,h,m,u,g);h.transmission>0?i.push(S):h.transparent===!0?s.push(S):e.push(S)}function f(x,c,h,m,u,g){let _=o(x,c,h,m,u,g);h.transmission>0?i.unshift(_):h.transparent===!0?s.unshift(_):e.unshift(_)}function d(x,c){e.length>1&&e.sort(x||A_),i.length>1&&i.sort(c||a0),s.length>1&&s.sort(c||a0)}function p(){for(let x=t,c=n.length;x<c;x++){let h=n[x];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:f,finish:p,sort:d}}function R_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new o0,n.set(i,[a])):s>=r.length?(a=new o0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function C_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Gt};break;case"SpotLight":e={position:new U,direction:new U,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function I_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var P_=0;function L_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function D_(n){let t=new C_,e=I_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new se,a=new se;function o(f){let d=0,p=0,x=0,c=0,h=0,m=0,u=0,g=0,_=0,S=0,M=0,w=0,y=0,v=0,b=0,E=0;f.sort(L_);for(let C=0,O=f.length;C<O;C++){let D=f[C],W=D.color,I=D.intensity,F=D.distance,N=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Hs?N=D.shadow.map.texture:N=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=W.r*I,p+=W.g*I,x+=W.b*I;else if(D.isSunLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,q=e.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[h]=q,i.sunShadowMap[h]=N;let J=B.getViewportCount();for(let j=0;j<J;j++)i.sunShadowMatrix[m+j]=B.getMatrix(j),i.sunShadowCascade[m+j]=B._cascadeData[j];m+=J,h++}i.sun[c]=V,c++}else if(D.isDirectionalLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,q=e.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[u]=q,i.directionalShadowMap[u]=N,i.directionalShadowMatrix[u]=D.shadow.matrix,w++}i.directional[u]=V,u++}else if(D.isSpotLight){let V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(W).multiplyScalar(I),V.distance=F,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[_]=V;let B=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,B.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[_]=B.matrix,D.castShadow){let q=e.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=N,v++}_++}else if(D.isRectAreaLight){let V=t.get(D);V.color.copy(W).multiplyScalar(I),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=V,S++}else if(D.isPointLight){let V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let B=D.shadow,q=e.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=D.shadow.matrix,y++}i.point[g]=V,g++}else if(D.isHemisphereLight){let V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(I),V.groundColor.copy(D.groundColor).multiplyScalar(I),i.hemi[M]=V,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=x;let T=i.hash;(T.sunLength!==c||T.directionalLength!==u||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==S||T.hemiLength!==M||T.numSunShadows!==h||T.numDirectionalShadows!==w||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==b)&&(i.sun.length=c,i.directional.length=u,i.spot.length=_,i.rectArea.length=S,i.point.length=g,i.hemi.length=M,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,T.sunLength=c,T.directionalLength=u,T.pointLength=g,T.spotLength=_,T.rectAreaLength=S,T.hemiLength=M,T.numSunShadows=h,T.numDirectionalShadows=w,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=b,i.version=P_++)}function l(f,d){let p=0,x=0,c=0,h=0,m=0,u=0,g=d.matrixWorldInverse;for(let _=0,S=f.length;_<S;_++){let M=f[_];if(M.isSunLight){let w=i.sun[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let w=i.directional[x];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),x++}else if(M.isSpotLight){let w=i.spot[h];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(M.isRectAreaLight){let w=i.rectArea[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let w=i.point[c];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),c++}else if(M.isHemisphereLight){let w=i.hemi[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}}}return{setup:o,setupView:l,state:i}}function l0(n){let t=new D_(n),e=[],i=[],s=[];function r(p){d.camera=p,e.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){i.push(p)}function l(){t.setup(e),s.sort((p,x)=>p.priority-x.priority||p.id-x.id)}function f(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o}}function N_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new l0(n),t.set(s,[o])):r>=a.length?(o=new l0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`,O_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],z_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],c0=new se,Mo=new U,Xh=new U;function B_(n,t,e){let i=new Ns,s=new mt,r=new mt,a=new He,o=new kl,l=new Hl,f={},d=e.maxTextureSize,p={[Bs]:On,[On]:Bs,[Le]:Le},x=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:U_,fragmentShader:F_}),c=x.clone();c.defines.HORIZONTAL_PASS=1;let h=new xe;h.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new te(h,x),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let g=this.type;this.render=function(y,v,b){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||y.length===0)return;this.type===np&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending(mr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=g!==this.type;D&&v.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(I=>I.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,I=y.length;W<I;W++){let F=y[W],N=F.shadow;if(N===void 0){ae("WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();s.multiply(V),r.copy(N.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/V.y),s.y=r.y*V.y,N.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||D===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ra){if(F.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ln(s.x,s.y,{format:Hs,type:Xn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),N.map.texture.name=F.name+".shadowMap",N.map.depthTexture=new vs(s.x,s.y,ti),N.map.depthTexture.name=F.name+".shadowMapDepth",N.map.depthTexture.format=Xi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=cn,N.map.depthTexture.magFilter=cn}else F.isPointLight?(N.map=new _r(s.x),N.map.depthTexture=new Xa(s.x,Ui)):(N.map=new Ln(s.x,s.y),N.map.depthTexture=new vs(s.x,s.y,Ui)),N.map.depthTexture.name=F.name+".shadowMap",N.map.depthTexture.format=Xi,this.type===pr?(N.map.depthTexture.compareFunction=B?Ch:Rh,N.map.depthTexture.minFilter=Rn,N.map.depthTexture.magFilter=Rn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=cn,N.map.depthTexture.magFilter=cn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();F.isPointLight!==!0&&N.updateMatrices(F,b);let J=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let j=0;j<q;j++){let K=N.getCamera(j);if(F.isPointLight){let G=N.camera,Z=N.matrix,Y=F.distance||G.far;Y!==G.far&&(G.far=Y,G.updateProjectionMatrix()),Mo.setFromMatrixPosition(F.matrixWorld),G.position.copy(Mo),Xh.copy(G.position),Xh.add(O_[j]),G.up.copy(z_[j]),G.lookAt(Xh),G.updateMatrixWorld(),Z.makeTranslation(-Mo.x,-Mo.y,-Mo.z),c0.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),N._frustum.setFromProjectionMatrix(c0,G.coordinateSystem,G.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,j),n.clear();else{j===0&&(n.setRenderTarget(N.map),n.clear());let G=N.getViewport(j);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),O.viewport(a)}i=N.getFrustum(j),M(v,b,K,F,J,this.type)}N.isPointLightShadow!==!0&&this.type===ra&&_(N,b),N.needsUpdate=!1}g=this.type,u.needsUpdate=!1,n.setRenderTarget(E,T,C)};function _(y,v){let b=t.update(m);x.defines.VSM_SAMPLES!==y.blurSamples&&(x.defines.VSM_SAMPLES=y.blurSamples,c.defines.VSM_SAMPLES=y.blurSamples,x.needsUpdate=!0,c.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ln(s.x,s.y,{format:Hs,type:Xn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),x.uniforms.shadow_pass.value=y.map.depthTexture,x.uniforms.resolution.value.set(y.map.width,y.map.height),x.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(v,null,b,x,m,null),c.uniforms.shadow_pass.value=y.mapPass.texture,c.uniforms.resolution.value.set(y.map.width,y.map.height),c.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(v,null,b,c,m,null)}function S(y,v,b,E){let T=null,C=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=T.uuid,D=v.uuid,W=f[O];W===void 0&&(W={},f[O]=W);let I=W[D];I===void 0&&(I=T.clone(),W[D]=I,v.addEventListener("dispose",w)),T=I}if(T.visible=v.visible,T.wireframe=v.wireframe,E===ra?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:p[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=n.properties.get(T);O.light=b}return T}function M(y,v,b,E,T,C){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===ra)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let W=t.update(y),I=y.material;if(Array.isArray(I)){let F=W.groups;for(let N=0,V=F.length;N<V;N++){let B=F[N],q=I[B.materialIndex];if(q&&q.visible){let J=S(y,q,E,C);y.onBeforeShadow(n,y,v,b,W,J,B),n.renderBufferDirect(b,null,W,J,y,B),y.onAfterShadow(n,y,v,b,W,J,B)}}}else if(I.visible){let F=S(y,I,E,C);y.onBeforeShadow(n,y,v,b,W,F,null),n.renderBufferDirect(b,null,W,F,y,null),y.onAfterShadow(n,y,v,b,W,F,null)}}let D=y.children;for(let W=0,I=D.length;W<I;W++)M(D[W],v,b,E,T,C)}function w(y){y.target.removeEventListener("dispose",w);for(let b in f){let E=f[b],T=y.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function k_(n,t){function e(){let k=!1,ot=new He,xt=null,bt=new He(0,0,0,0);return{setMask:function(Lt){xt!==Lt&&!k&&(n.colorMask(Lt,Lt,Lt,Lt),xt=Lt)},setLocked:function(Lt){k=Lt},setClear:function(Lt,Nt,re,vt,ge){ge===!0&&(Lt*=vt,Nt*=vt,re*=vt),ot.set(Lt,Nt,re,vt),bt.equals(ot)===!1&&(n.clearColor(Lt,Nt,re,vt),bt.copy(ot))},reset:function(){k=!1,xt=null,bt.set(-1,0,0,0)}}}function i(){let k=!1,ot=!1,xt=null,bt=null,Lt=null;return{setReversed:function(Nt){if(ot!==Nt){let re=t.get("EXT_clip_control");Nt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),ot=Nt;let vt=Lt;Lt=null,this.setClear(vt)}},getReversed:function(){return ot},setTest:function(Nt){Nt?H(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(Nt){xt!==Nt&&!k&&(n.depthMask(Nt),xt=Nt)},setFunc:function(Nt){if(ot&&(Nt=Np[Nt]),bt!==Nt){switch(Nt){case _l:n.depthFunc(n.NEVER);break;case yl:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case bl:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case wl:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=Nt}},setLocked:function(Nt){k=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,ot&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){k=!1,xt=null,bt=null,Lt=null,ot=!1}}}function s(){let k=!1,ot=null,xt=null,bt=null,Lt=null,Nt=null,re=null,vt=null,ge=null;return{setTest:function(jt){k||(jt?H(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(jt){ot!==jt&&!k&&(n.stencilMask(jt),ot=jt)},setFunc:function(jt,Ut,ye){(xt!==jt||bt!==Ut||Lt!==ye)&&(n.stencilFunc(jt,Ut,ye),xt=jt,bt=Ut,Lt=ye)},setOp:function(jt,Ut,ye){(Nt!==jt||re!==Ut||vt!==ye)&&(n.stencilOp(jt,Ut,ye),Nt=jt,re=Ut,vt=ye)},setLocked:function(jt){k=jt},setClear:function(jt){ge!==jt&&(n.clearStencil(jt),ge=jt)},reset:function(){k=!1,ot=null,xt=null,bt=null,Lt=null,Nt=null,re=null,vt=null,ge=null}}}let r=new e,a=new i,o=new s,l={},f=new WeakMap,d={},p={},x={},c=new WeakMap,h=[],m=null,u=!1,g=null,_=null,S=null,M=null,w=null,y=null,v=null,b=new Gt(0,0,0),E=0,T=!1,C=null,O=null,D=null,W=null,I=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=V>=2);let q=null,J={},j=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),G=new He().fromArray(j),Z=new He().fromArray(K);function Y(k,ot,xt,bt){let Lt=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(k,Nt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<xt;re++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(ot+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Nt}let z={};z[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(n.DEPTH_TEST),a.setFunc(Yr),St(!1),ue(lh),H(n.CULL_FACE),ut(mr);function H(k){d[k]!==!0&&(n.enable(k),d[k]=!0)}function st(k){d[k]!==!1&&(n.disable(k),d[k]=!1)}function at(k,ot){return k===n.FRAMEBUFFER?x[n.DRAW_FRAMEBUFFER]===ot&&x[n.READ_FRAMEBUFFER]===ot?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ot),x[n.DRAW_FRAMEBUFFER]=ot,x[n.READ_FRAMEBUFFER]=ot,!0):x[k]===ot?!1:(n.bindFramebuffer(k,ot),x[k]=ot,!0)}function it(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),x[k]||null}function yt(k,ot){let xt=h,bt=!1;if(k){xt=c.get(ot),xt===void 0&&(xt=[],c.set(ot,xt));let Lt=k.textures;if(xt.length!==Lt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,re=Lt.length;Nt<re;Nt++)xt[Nt]=n.COLOR_ATTACHMENT0+Nt;xt.length=Lt.length,bt=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(xt)}function Bt(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let et={[gr]:n.FUNC_ADD,[ip]:n.FUNC_SUBTRACT,[sp]:n.FUNC_REVERSE_SUBTRACT};et[rp]=n.MIN,et[ap]=n.MAX;let pt={[op]:n.ZERO,[ec]:n.ONE,[lp]:n.SRC_COLOR,[hh]:n.SRC_ALPHA,[pp]:n.SRC_ALPHA_SATURATE,[dp]:n.DST_COLOR,[fp]:n.DST_ALPHA,[cp]:n.ONE_MINUS_SRC_COLOR,[ho]:n.ONE_MINUS_SRC_ALPHA,[up]:n.ONE_MINUS_DST_COLOR,[hp]:n.ONE_MINUS_DST_ALPHA,[mp]:n.CONSTANT_COLOR,[gp]:n.ONE_MINUS_CONSTANT_COLOR,[xp]:n.CONSTANT_ALPHA,[vp]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(k,ot,xt,bt,Lt,Nt,re,vt,ge,jt){if(k===mr){u===!0&&(st(n.BLEND),u=!1);return}if(u===!1&&(H(n.BLEND),u=!0),k!==tc){if(k!==g||jt!==T){if((_!==gr||w!==gr)&&(n.blendEquation(n.FUNC_ADD),_=gr,w=gr),jt)switch(k){case aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mn:n.blendFunc(n.ONE,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ie("WebGLState: Invalid blending: ",k);break}else switch(k){case aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ch:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",k);break}S=null,M=null,y=null,v=null,b.set(0,0,0),E=0,g=k,T=jt}return}Lt=Lt||ot,Nt=Nt||xt,re=re||bt,(ot!==_||Lt!==w)&&(n.blendEquationSeparate(et[ot],et[Lt]),_=ot,w=Lt),(xt!==S||bt!==M||Nt!==y||re!==v)&&(n.blendFuncSeparate(pt[xt],pt[bt],pt[Nt],pt[re]),S=xt,M=bt,y=Nt,v=re),(vt.equals(b)===!1||ge!==E)&&(n.blendColor(vt.r,vt.g,vt.b,ge),b.copy(vt),E=ge),g=k,T=!1}function Dt(k,ot){k.side===Le?st(n.CULL_FACE):H(n.CULL_FACE);let xt=k.side===On;ot&&(xt=!xt),St(xt),k.blending===aa&&k.transparent===!1?ut(mr):ut(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let bt=k.stencilWrite;o.setTest(bt),bt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(k){C!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),C=k)}function ue(k){k!==tp?(H(n.CULL_FACE),k!==O&&(k===lh?n.cullFace(n.BACK):k===ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),O=k}function Kt(k){k!==D&&(N&&n.lineWidth(k),D=k)}function Se(k,ot,xt){k?(H(n.POLYGON_OFFSET_FILL),(W!==ot||I!==xt)&&(W=ot,I=xt,a.getReversed()&&(ot=-ot,xt=-xt),n.polygonOffset(ot,xt))):st(n.POLYGON_OFFSET_FILL)}function Ce(k){k?H(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function Oe(k){k===void 0&&(k=n.TEXTURE0+F-1),q!==k&&(n.activeTexture(k),q=k)}function $(k,ot,xt){xt===void 0&&(q===null?xt=n.TEXTURE0+F-1:xt=q);let bt=J[xt];bt===void 0&&(bt={type:void 0,texture:void 0},J[xt]=bt),(bt.type!==k||bt.texture!==ot)&&(q!==xt&&(n.activeTexture(xt),q=xt),n.bindTexture(k,ot||z[k]),bt.type=k,bt.texture=ot)}function Mn(){let k=J[q];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function Je(){try{n.compressedTexImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function Et(){try{n.texSubImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function un(){try{n.texSubImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function P(){try{n.texStorage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function A(){try{n.texStorage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function Q(){try{n.texImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function gt(){try{n.texImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function ht(k){return p[k]!==void 0?p[k]:n.getParameter(k)}function Tt(k,ot){p[k]!==ot&&(n.pixelStorei(k,ot),p[k]=ot)}function Ct(k){G.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),G.copy(k))}function lt(k){Z.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function ft(k,ot){let xt=f.get(ot);xt===void 0&&(xt=new WeakMap,f.set(ot,xt));let bt=xt.get(k);bt===void 0&&(bt=n.getUniformBlockIndex(ot,k.name),n.uniformBlockBinding(ot,bt,bt),xt.set(k,bt))}function At(k,ot,xt){let Lt=f.get(ot).get(k);l[Lt]!==xt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Lt,xt),l[Lt]=xt)}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},q=null,J={},x={},l={},c=new WeakMap,h=[],m=null,u=!1,g=null,_=null,S=null,M=null,w=null,y=null,v=null,b=new Gt(0,0,0),E=0,T=!1,C=null,O=null,D=null,W=null,I=null,G.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:st,bindFramebuffer:at,getBoundFramebuffer:it,drawBuffers:yt,useProgram:Bt,setBlending:ut,setMaterial:Dt,setFlipSided:St,setCullFace:ue,setLineWidth:Kt,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:Oe,bindTexture:$,unbindTexture:Mn,compressedTexImage2D:we,compressedTexImage3D:Je,texImage2D:Q,texImage3D:gt,pixelStorei:Tt,getParameter:ht,updateUBOMapping:ft,uniformBlockBinding:At,texStorage2D:P,texStorage3D:A,texSubImage2D:Et,texSubImage3D:un,compressedTexSubImage2D:ne,compressedTexSubImage3D:he,scissor:Ct,viewport:lt,reset:qt}}function H_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new mt,d=new WeakMap,p=new Set,x,c=new WeakMap,h=new Set,m=new FinalizationRegistry(P=>h.delete(P)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return u?new OffscreenCanvas(P,A):Oa("canvas")}function _(P,A,Q){let gt=1,ht=he(P);if((ht.width>Q||ht.height>Q)&&(gt=Q/Math.max(ht.width,ht.height)),gt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Tt=Math.floor(gt*ht.width),Ct=Math.floor(gt*ht.height);x===void 0&&(x=g(Tt,Ct));let lt=A?g(Tt,Ct):x;return lt.width=Tt,lt.height=Ct,lt.getContext("2d").drawImage(P,0,0,Tt,Ct),ae("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Tt+"x"+Ct+")."),lt}else return"data"in P&&ae("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function S(P){return P.type===ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,A,Q,gt,ht,Tt=!1){if(P!==null){if(n[P]!==void 0)return n[P];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ct;gt&&(Ct=t.get("EXT_texture_norm16"),Ct||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=A;if(A===n.RED&&(Q===n.FLOAT&&(lt=n.R32F),Q===n.HALF_FLOAT&&(lt=n.R16F),Q===n.UNSIGNED_BYTE&&(lt=n.R8),Q===n.UNSIGNED_SHORT&&Ct&&(lt=Ct.R16_EXT),Q===n.SHORT&&Ct&&(lt=Ct.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.R8UI),Q===n.UNSIGNED_SHORT&&(lt=n.R16UI),Q===n.UNSIGNED_INT&&(lt=n.R32UI),Q===n.BYTE&&(lt=n.R8I),Q===n.SHORT&&(lt=n.R16I),Q===n.INT&&(lt=n.R32I)),A===n.RG&&(Q===n.FLOAT&&(lt=n.RG32F),Q===n.HALF_FLOAT&&(lt=n.RG16F),Q===n.UNSIGNED_BYTE&&(lt=n.RG8),Q===n.UNSIGNED_SHORT&&Ct&&(lt=Ct.RG16_EXT),Q===n.SHORT&&Ct&&(lt=Ct.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(lt=n.RG16UI),Q===n.UNSIGNED_INT&&(lt=n.RG32UI),Q===n.BYTE&&(lt=n.RG8I),Q===n.SHORT&&(lt=n.RG16I),Q===n.INT&&(lt=n.RG32I)),A===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),Q===n.UNSIGNED_INT&&(lt=n.RGB32UI),Q===n.BYTE&&(lt=n.RGB8I),Q===n.SHORT&&(lt=n.RGB16I),Q===n.INT&&(lt=n.RGB32I)),A===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),Q===n.UNSIGNED_INT&&(lt=n.RGBA32UI),Q===n.BYTE&&(lt=n.RGBA8I),Q===n.SHORT&&(lt=n.RGBA16I),Q===n.INT&&(lt=n.RGBA32I)),A===n.RGB&&(Q===n.UNSIGNED_SHORT&&Ct&&(lt=Ct.RGB16_EXT),Q===n.SHORT&&Ct&&(lt=Ct.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(lt=n.R11F_G11F_B10F)),A===n.RGBA){let ft=Tt?Fa:Pe.getTransfer(ht);Q===n.FLOAT&&(lt=n.RGBA32F),Q===n.HALF_FLOAT&&(lt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(lt=ft===Be?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Ct&&(lt=Ct.RGBA16_EXT),Q===n.SHORT&&Ct&&(lt=Ct.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function v(P,A){let Q;return P?A===null||A===Ui||A===xr?Q=n.DEPTH24_STENCIL8:A===ti?Q=n.DEPTH32F_STENCIL8:A===oa&&(Q=n.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ui||A===xr?Q=n.DEPTH_COMPONENT24:A===ti?Q=n.DEPTH_COMPONENT32F:A===oa&&(Q=n.DEPTH_COMPONENT16),Q}function b(P,A){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Rn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function E(P){let A=new WeakRef(P);i.get(P).__ref=A,h.add(A),m.register(P,A,A)}function T(P){let A=i.get(P).__ref;A!==void 0&&(h.delete(A),m.unregister(A))}function C(P){D(P.target)}function O(P){W(P.target)}function D(P){P.removeEventListener("dispose",C),T(P),F(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&p.delete(P)}function W(P){P.removeEventListener("dispose",O),T(P),V(P)}function I(){for(let P of h){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?W(A):D(A))}h.clear(),p.clear()}function F(P){let A=i.get(P);if(A.__webglInit===void 0)return;let Q=P.source,gt=c.get(Q);if(gt){let ht=gt[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&N(P),Object.keys(gt).length===0&&c.delete(Q)}i.remove(P)}function N(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let Q=P.source,gt=c.get(Q);delete gt[A.__cacheKey],a.memory.textures--}function V(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Q=P.depthTexture;if(Q&&Q.renderTarget===P&&D(Q),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let Tt=0;Tt<A.__webglFramebuffer[ht].length;Tt++)n.deleteFramebuffer(A.__webglFramebuffer[ht][Tt]);else n.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)n.deleteFramebuffer(A.__webglFramebuffer[ht]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let gt=P.textures;for(let ht=0,Tt=gt.length;ht<Tt;ht++){let Ct=i.get(gt[ht]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(gt[ht])}i.remove(P)}let B=0;function q(){B=0}function J(){return B}function j(P){B=P}function K(){let P=B;return P>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function G(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function Z(P,A){let Q=i.get(P);if(P.isVideoTexture&&un(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){let gt=P.image;if(gt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(Q,P,A);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+A)}function Y(P,A){let Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){ut(Q,P,A);return}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+A)}function z(P,A){let Q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){ut(Q,P,A);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+A)}function H(P,A){let Q=i.get(P);if(P.version>0&&Q.__version!==P.version){Dt(Q,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+A)}let st={[lr]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},at={[cn]:n.NEAREST,[nc]:n.NEAREST_MIPMAP_NEAREST,[Mh]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[Mp]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},it={[Ep]:n.NEVER,[Ih]:n.ALWAYS,[Tp]:n.LESS,[Rh]:n.LEQUAL,[Ap]:n.EQUAL,[Ch]:n.GEQUAL,[Rp]:n.GREATER,[Cp]:n.NOTEQUAL};function yt(P,A){let Q=A.magFilter,gt=A.minFilter;if(A.type===ti&&A.format!==Xi&&A.format!==Ki&&t.has("OES_texture_float_linear")===!1&&((Q!==cn||gt!==cn&&gt!==nc)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=cn,gt=gt!==cn&&gt!==Rn&&A.mipmaps.length>0?nc:cn),n.texParameteri(P,n.TEXTURE_WRAP_S,st[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,st[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,st[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,at[Q]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,at[gt]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,it[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===cn||A.minFilter!==Mh&&A.minFilter!==bi||A.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Bt(P,A){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",C),E(A));let gt=A.source,ht=c.get(gt);ht===void 0&&(ht={},c.set(gt,ht));let Tt=G(A);if(Tt!==P.__cacheKey){ht[Tt]===void 0&&(ht[Tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ht[Tt].usedTimes++;let Ct=ht[P.__cacheKey];Ct!==void 0&&(ht[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&N(A)),P.__cacheKey=Tt,P.__webglTexture=ht[Tt].texture}return Q}function et(P,A,Q){return Math.floor(Math.floor(P/Q)/A)}function pt(P,A,Q,gt){let Tt=P.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Q,gt,A.data);else{Tt.sort((qt,k)=>qt.start-k.start);let Ct=0;for(let qt=1;qt<Tt.length;qt++){let k=Tt[Ct],ot=Tt[qt],xt=k.start+k.count,bt=et(ot.start,A.width,4),Lt=et(k.start,A.width,4);ot.start<=xt+1&&bt===Lt&&et(ot.start+ot.count-1,A.width,4)===bt?k.count=Math.max(k.count,ot.start+ot.count-k.start):(++Ct,Tt[Ct]=ot)}Tt.length=Ct+1;let lt=e.getParameter(n.UNPACK_ROW_LENGTH),ft=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let qt=0,k=Tt.length;qt<k;qt++){let ot=Tt[qt],xt=Math.floor(ot.start/4),bt=Math.ceil(ot.count/4),Lt=xt%A.width,Nt=Math.floor(xt/A.width),re=bt,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,Lt,Nt,re,vt,Q,gt,A.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,lt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function ut(P,A,Q){let gt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(gt=n.TEXTURE_3D);let ht=Bt(P,A),Tt=A.source;e.bindTexture(gt,P.__webglTexture,n.TEXTURE0+Q);let Ct=i.get(Tt);if(Tt.version!==Ct.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let vt=Pe.getPrimaries(Pe.workingColorSpace),ge=A.colorSpace===bs?null:Pe.getPrimaries(A.colorSpace),jt=A.colorSpace===bs||vt===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ft=_(A.image,!1,s.maxTextureSize);ft=ne(A,ft);let At=r.convert(A.format,A.colorSpace),qt=r.convert(A.type),k=y(A.internalFormat,At,qt,A.normalized,A.colorSpace,A.isVideoTexture);yt(gt,A);let ot,xt=A.mipmaps,bt=A.isVideoTexture!==!0,Lt=Ct.__version===void 0||ht===!0,Nt=Tt.dataReady,re=b(A,ft);if(A.isDepthTexture)k=v(A.format===Ki,A.type),Lt&&(bt?e.texStorage2D(n.TEXTURE_2D,1,k,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,k,ft.width,ft.height,0,At,qt,null));else if(A.isDataTexture)if(xt.length>0){bt&&Lt&&e.texStorage2D(n.TEXTURE_2D,re,k,xt[0].width,xt[0].height);for(let vt=0,ge=xt.length;vt<ge;vt++)ot=xt[vt],bt?Nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,ot.width,ot.height,At,qt,ot.data):e.texImage2D(n.TEXTURE_2D,vt,k,ot.width,ot.height,0,At,qt,ot.data);A.generateMipmaps=!1}else bt?(Lt&&e.texStorage2D(n.TEXTURE_2D,re,k,ft.width,ft.height),Nt&&pt(A,ft,At,qt)):e.texImage2D(n.TEXTURE_2D,0,k,ft.width,ft.height,0,At,qt,ft.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){bt&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,k,xt[0].width,xt[0].height,ft.depth);for(let vt=0,ge=xt.length;vt<ge;vt++)if(ot=xt[vt],A.format!==Fi)if(At!==null)if(bt){if(Nt)if(A.layerUpdates.size>0){let jt=Bh(ot.width,ot.height,A.format,A.type);for(let Ut of A.layerUpdates){let ye=ot.data.subarray(Ut*jt/ot.data.BYTES_PER_ELEMENT,(Ut+1)*jt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Ut,ot.width,ot.height,1,At,ye)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,ot.width,ot.height,ft.depth,At,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,k,ot.width,ot.height,ft.depth,0,ot.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,ot.width,ot.height,ft.depth,At,qt,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,k,ot.width,ot.height,ft.depth,0,At,qt,ot.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{bt&&Lt&&e.texStorage2D(n.TEXTURE_2D,re,k,xt[0].width,xt[0].height);for(let vt=0,ge=xt.length;vt<ge;vt++)ot=xt[vt],A.format!==Fi?At!==null?bt?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,ot.width,ot.height,At,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,k,ot.width,ot.height,0,ot.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,ot.width,ot.height,At,qt,ot.data):e.texImage2D(n.TEXTURE_2D,vt,k,ot.width,ot.height,0,At,qt,ot.data)}else if(A.isDataArrayTexture)if(bt){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,k,ft.width,ft.height,ft.depth),Nt)if(A.layerUpdates.size>0){let vt=Bh(ft.width,ft.height,A.format,A.type);for(let ge of A.layerUpdates){let jt=ft.data.subarray(ge*vt/ft.data.BYTES_PER_ELEMENT,(ge+1)*vt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,ft.width,ft.height,1,At,qt,jt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,At,qt,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,ft.width,ft.height,ft.depth,0,At,qt,ft.data);else if(A.isData3DTexture)bt?(Lt&&e.texStorage3D(n.TEXTURE_3D,re,k,ft.width,ft.height,ft.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,At,qt,ft.data)):e.texImage3D(n.TEXTURE_3D,0,k,ft.width,ft.height,ft.depth,0,At,qt,ft.data);else if(A.isFramebufferTexture){if(Lt)if(bt)e.texStorage2D(n.TEXTURE_2D,re,k,ft.width,ft.height);else{let vt=ft.width,ge=ft.height;for(let jt=0;jt<re;jt++)e.texImage2D(n.TEXTURE_2D,jt,k,vt,ge,0,At,qt,null),vt>>=1,ge>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let vt=n.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==vt){vt.appendChild(ft),p.add(A),vt.onpaint=ye=>{let bn=ye.changedElements;for(let Ai of p)bn.includes(Ai.image)&&(Ai.needsUpdate=!0)},vt.requestPaint();return}let ge;try{ge=vt.getElementImageDefaultSize(ft)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;vt.requestPaint();return}let jt=Math.ceil(ge.width),Ut=Math.ceil(ge.height);if(jt===0||Ut===0)return;(Lt||P.__width!==jt||P.__height!==Ut)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,jt,Ut,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=jt,P.__height=Ut),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ft,{width:jt,height:Ut}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(bt&&Lt){let vt=he(xt[0]);e.texStorage2D(n.TEXTURE_2D,re,k,vt.width,vt.height)}for(let vt=0,ge=xt.length;vt<ge;vt++)ot=xt[vt],bt?Nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,At,qt,ot):e.texImage2D(n.TEXTURE_2D,vt,k,At,qt,ot);A.generateMipmaps=!1}else if(bt){if(Lt){let vt=he(ft);e.texStorage2D(n.TEXTURE_2D,re,k,vt.width,vt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,qt,ft)}else e.texImage2D(n.TEXTURE_2D,0,k,At,qt,ft);S(A)&&A.mipmapsAutoUpdate===!0&&M(gt),Ct.__version=Tt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Dt(P,A,Q){if(A.image.length!==6)return;let gt=Bt(P,A),ht=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Q);let Tt=i.get(ht);if(ht.version!==Tt.__version||gt===!0){e.activeTexture(n.TEXTURE0+Q);let Ct=Pe.getPrimaries(Pe.workingColorSpace),lt=A.colorSpace===bs?null:Pe.getPrimaries(A.colorSpace),ft=A.colorSpace===bs||Ct===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let At=A.isCompressedTexture||A.image[0].isCompressedTexture,qt=A.image[0]&&A.image[0].isDataTexture,k=[];for(let Ut=0;Ut<6;Ut++)!At&&!qt?k[Ut]=_(A.image[Ut],!0,s.maxCubemapSize):k[Ut]=qt?A.image[Ut].image:A.image[Ut],k[Ut]=ne(A,k[Ut]);let ot=k[0],xt=r.convert(A.format,A.colorSpace),bt=r.convert(A.type),Lt=y(A.internalFormat,xt,bt,A.normalized,A.colorSpace),Nt=A.isVideoTexture!==!0,re=Tt.__version===void 0||gt===!0,vt=ht.dataReady,ge=b(A,ot);yt(n.TEXTURE_CUBE_MAP,A);let jt;if(A.isDepthTexture){if(Lt=v(A.format===Ki,A.type),re)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Lt,ot.width,ot.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,ot.width,ot.height,0,xt,bt,null)}else if(At){Nt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Lt,ot.width,ot.height);for(let Ut=0;Ut<6;Ut++){jt=k[Ut].mipmaps;for(let ye=0;ye<jt.length;ye++){let bn=jt[ye];A.format!==Fi?xt!==null?Nt?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ye,0,0,bn.width,bn.height,xt,bn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ye,Lt,bn.width,bn.height,0,bn.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ye,0,0,bn.width,bn.height,xt,bt,bn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ye,Lt,bn.width,bn.height,0,xt,bt,bn.data)}}}else{if(jt=A.mipmaps,Nt&&re){jt.length>0&&ge++;let Ut=he(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Lt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(qt){Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,k[Ut].width,k[Ut].height,xt,bt,k[Ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,k[Ut].width,k[Ut].height,0,xt,bt,k[Ut].data);for(let ye=0;ye<jt.length;ye++){let Ai=jt[ye].image[Ut].image;Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ye+1,0,0,Ai.width,Ai.height,xt,bt,Ai.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ye+1,Lt,Ai.width,Ai.height,0,xt,bt,Ai.data)}}else{Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,xt,bt,k[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Lt,xt,bt,k[Ut]);for(let ye=0;ye<jt.length;ye++){let bn=jt[ye];Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ye+1,0,0,xt,bt,bn.image[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ye+1,Lt,xt,bt,bn.image[Ut])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Tt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function St(P,A,Q,gt,ht,Tt){let Ct=r.convert(Q.format,Q.colorSpace),lt=r.convert(Q.type),ft=y(Q.internalFormat,Ct,lt,Q.normalized,Q.colorSpace),At=i.get(A),qt=i.get(Q);if(qt.__renderTarget=A,!At.__hasExternalTextures){let k=Math.max(1,A.width>>Tt),ot=Math.max(1,A.height>>Tt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,Tt,ft,k,ot,A.depth,0,Ct,lt,null):e.texImage2D(ht,Tt,ft,k,ot,0,Ct,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Et(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,ht,qt.__webglTexture,0,Je(A)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,ht,qt.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(P,A,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let gt=A.depthTexture,ht=gt&&gt.isDepthTexture?gt.type:null,Tt=v(A.stencilBuffer,ht),Ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(A),Tt,A.width,A.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(A),Tt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,P)}else{let gt=A.textures;for(let ht=0;ht<gt.length;ht++){let Tt=gt[ht],Ct=r.convert(Tt.format,Tt.colorSpace),lt=r.convert(Tt.type),ft=y(Tt.internalFormat,Ct,lt,Tt.normalized,Tt.colorSpace);Et(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(A),ft,A.width,A.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(A),ft,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ft,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(P,A,Q){let gt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(A.depthTexture);ht.__renderTarget=A;let Tt=gt?A.depthTexture.image[0]:A.depthTexture.image;(!ht.__webglTexture||Tt.width!==A.width||Tt.height!==A.height)&&(Tt.width=A.width,Tt.height=A.height,A.depthTexture.needsUpdate=!0),gt?H(A.depthTexture,0):Z(A.depthTexture,0);let Ct=ht.__webglTexture,lt=Je(A),ft=gt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,At=A.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Xi)Et(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ft,Ct,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,At,ft,Ct,0);else if(A.depthTexture.format===Ki)Et(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ft,Ct,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,At,ft,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(P){let A=i.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let gt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),gt){let ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,gt.removeEventListener("dispose",ht)};gt.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=gt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(Q)for(let gt=0;gt<6;gt++)Kt(A.__webglFramebuffer[gt],P,gt);else P.texture.mipmaps.length>0?Kt(A.__webglFramebuffer[0],P,0):Kt(A.__webglFramebuffer,P,0);else if(Q){A.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[gt]),A.__webglDepthbuffer[gt]===void 0)A.__webglDepthbuffer[gt]=n.createRenderbuffer(),ue(A.__webglDepthbuffer[gt],P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=A.__webglDepthbuffer[gt];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Tt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ue(A.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(P,A,Q){let gt=i.get(P);A!==void 0&&St(gt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Se(P)}function Oe(P){let A=P.texture,Q=i.get(P),gt=i.get(A);P.addEventListener("dispose",O),E(P);let ht=P.textures,Tt=P.isWebGLCubeRenderTarget===!0,Ct=ht.length>1;if(Ct||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=A.version,a.memory.textures++),Tt){Q.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps.length>0){Q.__webglFramebuffer[lt]=[];for(let ft=0;ft<A.mipmaps.length;ft++)Q.__webglFramebuffer[lt][ft]=n.createFramebuffer()}else Q.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)Q.__webglFramebuffer[lt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let lt=0,ft=ht.length;lt<ft;lt++){let At=i.get(ht[lt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Et(P)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let lt=0;lt<ht.length;lt++){let ft=ht[lt];Q.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[lt]);let At=r.convert(ft.format,ft.colorSpace),qt=r.convert(ft.type),k=y(ft.internalFormat,At,qt,ft.normalized,ft.colorSpace,P.isXRRenderTarget===!0),ot=Je(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,k,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(Q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),yt(n.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)St(Q.__webglFramebuffer[lt][ft],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else St(Q.__webglFramebuffer[lt],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);S(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let lt=0,ft=ht.length;lt<ft;lt++){let At=ht[lt],qt=i.get(At),k=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,qt.__webglTexture),yt(k,At),St(Q.__webglFramebuffer,P,At,n.COLOR_ATTACHMENT0+lt,k,0),S(At)&&M(k)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,gt.__webglTexture),yt(lt,A),A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)St(Q.__webglFramebuffer[ft],P,A,n.COLOR_ATTACHMENT0,lt,ft);else St(Q.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,lt,0);S(A)?M(lt):A.mipmaps.length>0&&n.texParameteri(lt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Se(P)}function $(P){let A=P.textures;for(let Q=0,gt=A.length;Q<gt;Q++){let ht=A[Q];if(S(ht)&&ht.mipmapsAutoUpdate===!0){let Tt=w(P),Ct=i.get(ht).__webglTexture;e.bindTexture(Tt,Ct),M(Tt),e.unbindTexture()}}}let Mn=[];function we(P){if(P.samples>0){if(Et(P)===!1){let A=P.textures,Q=P.width,gt=P.height,ht=n.COLOR_BUFFER_BIT,Tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(P),lt=A.length>1;if(lt)for(let At=0;At<A.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let At=0;At<A.length;At++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let qt=i.get(A[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qt,0)}n.blitFramebuffer(0,0,Q,gt,0,0,Q,gt,ht,n.NEAREST),l===!0&&(Mn.length=0,Mn.push(n.COLOR_ATTACHMENT0+At),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Mn.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let At=0;At<A.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[At]);let qt=i.get(A[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Je(P){return Math.min(s.maxSamples,P.samples)}function Et(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function un(P){let A=a.render.frame;d.get(P)!==A&&(d.set(P,A),P.update())}function ne(P,A){let Q=P.colorSpace,gt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Ua&&Q!==bs&&(Pe.getTransfer(Q)===Be?(gt!==Fi||ht!==ri)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",Q)),A}function he(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(f.width=P.naturalWidth||P.width,f.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(f.width=P.displayWidth,f.height=P.displayHeight):(f.width=P.width,f.height=P.height),f}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.getTextureUnits=J,this.setTextureUnits=j,this.setTexture2D=Z,this.setTexture2DArray=Y,this.setTexture3D=z,this.setTextureCube=H,this.rebindTextures=Ce,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Et,this.dispose=I}function G_(n,t){function e(i,s=bs){let r,a=Pe.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bh)return n.BYTE;if(i===Sh)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===ic)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Xn)return n.HALF_FLOAT;if(i===Th)return n.ALPHA;if(i===Ah)return n.RGB;if(i===Fi)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===ac)return n.RED;if(i===oc)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===lc)return n.RG_INTEGER;if(i===cc)return n.RGBA_INTEGER;if(i===mo||i===go||i===xo||i===vo)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===hc||i===dc||i===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pc||i===mc||i===gc||i===xc||i===vc||i===_o||i===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pc||i===mc)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xc)return r.COMPRESSED_R11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_o)return r.COMPRESSED_RG11_EAC;if(i===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ic)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nc||i===Uc||i===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Nc)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oc||i===zc||i===yo||i===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ue({vertexShader:V_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Yi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,f=null,d=null,p=null,x=null,c=null,h=null,m=typeof XRWebGLBinding<"u",u=new td,g={},_=e.getContextAttributes(),S=null,M=null,w=[],y=[],v=new mt,b=null,E=null,T=new Un;T.viewport=new He;let C=new Un;C.viewport=new He;let O=[T,C],D=new Kl,W=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=w[G];return Z===void 0&&(Z=new jr,w[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=w[G];return Z===void 0&&(Z=new jr,w[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=w[G];return Z===void 0&&(Z=new jr,w[G]=Z),Z.getHandSpace()};function F(G){let Z=y.indexOf(G.inputSource);if(Z===-1)return;let Y=w[Z];Y!==void 0&&(Y.update(G.inputSource,G.frame,f||a),Y.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let G=0;G<w.length;G++){let Z=y[G];Z!==null&&(y[G]=null,w[G].disconnect(Z))}W=null,I=null,u.reset();for(let G in g)delete g[G];if(t.setRenderTarget(S),c=null,x=null,p=null,s=null,M=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),E!==null){let G=E.camera;G.fov=E.fov,G.zoom=E.zoom,G.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(G){f=G},this.getBaseLayer=function(){return x!==null?x:c},this.getBinding=function(){return p===null&&m&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,z=null,H=null;_.depth&&(H=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=_.stencil?Ki:Xi,z=_.stencil?xr:Ui);let st={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};p=this.getBinding(),x=p.createProjectionLayer(st),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),M=new Ln(x.textureWidth,x.textureHeight,{format:Fi,type:ri,depthTexture:new vs(x.textureWidth,x.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:c}),t.setPixelRatio(1),t.setSize(c.framebufferWidth,c.framebufferHeight,!1),M=new Ln(c.framebufferWidth,c.framebufferHeight,{format:Fi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function V(G){for(let Z=0;Z<G.removed.length;Z++){let Y=G.removed[Z],z=y.indexOf(Y);z>=0&&(y[z]=null,w[z].disconnect(Y))}for(let Z=0;Z<G.added.length;Z++){let Y=G.added[Z],z=y.indexOf(Y);if(z===-1){for(let st=0;st<w.length;st++)if(st>=y.length){y.push(Y),z=st;break}else if(y[st]===null){y[st]=Y,z=st;break}if(z===-1)break}let H=w[z];H&&H.connect(Y)}}function B(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Z=G.near,Y=G.far;u.texture!==null&&(u.depthNear>0&&(Z=u.depthNear),u.depthFar>0&&(Y=u.depthFar)),D.near=C.near=T.near=Z,D.far=C.far=T.far=Y,(W!==D.near||I!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),W=D.near,I=D.far),D.layers.mask=G.layers.mask|6,T.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let z=G.parent,H=D.cameras;B(D,z);for(let st=0;st<H.length;st++)B(H[st],z);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&G.isPerspectiveCamera&&(E={camera:G,fov:G.fov,zoom:G.zoom}),q(G,D,z)};function q(G,Z,Y){Y===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(Y.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=za*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(x===null&&c===null))return l},this.setFoveation=function(G){l=G,x!==null&&(x.fixedFoveation=G),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=G)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(D)},this.getCameraTexture=function(G){return g[G]};let J=null;function j(G,Z){if(d=Z.getViewerPose(f||a),h=Z,d!==null){let Y=d.views;c!==null&&(t.setRenderTargetFramebuffer(M,c.framebuffer),t.setRenderTarget(M));let z=!1;Y.length!==D.cameras.length&&(D.cameras.length=0,z=!0);for(let it=0;it<Y.length;it++){let yt=Y[it],Bt=null;if(c!==null)Bt=c.getViewport(yt);else{let pt=p.getViewSubImage(x,yt);Bt=pt.viewport,it===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let et=O[it];et===void 0&&(et=new Un,et.layers.enable(it),et.viewport=new He,O[it]=et),et.matrix.fromArray(yt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(yt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),it===0&&(D.matrix.copy(et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),z===!0&&D.cameras.push(et)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){p=i.getBinding();let it=p.getDepthInformation(Y[0]);it&&it.isValid&&it.texture&&u.init(it,s.renderState)}if(H&&H.includes("camera-access")&&m){t.state.unbindTexture(),p=i.getBinding();for(let it=0;it<Y.length;it++){let yt=Y[it].camera;if(yt){let Bt=g[yt];Bt||(Bt=new Ya,g[yt]=Bt);let et=p.getCameraImage(yt);Bt.sourceTexture=et}}}}for(let Y=0;Y<w.length;Y++){let z=y[Y],H=w[Y];z!==null&&H!==void 0&&H.update(z,Z,f||a)}J&&J(G,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),h=null}let K=new f0;K.setAnimationLoop(j),this.setAnimationLoop=function(G){J=G},this.dispose=function(){}}},q_=new se,y0=new de;y0.set(-1,0,0,0,1,0,0,0,1);function X_(n,t){function e(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function i(u,g){g.color.getRGB(u.fogColor.value,Fh(n)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,_,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),p(u,g)):g.isMeshPhongMaterial?(r(u,g),d(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),x(u,g),g.isMeshPhysicalMaterial&&c(u,g,M)):g.isMeshMatcapMaterial?(r(u,g),h(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),m(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(a(u,g),g.isLineDashedMaterial&&o(u,g)):g.isPointsMaterial?l(u,g,_,S):g.isSpriteMaterial?f(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,e(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===On&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,e(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===On&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,e(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,e(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,M=_.envMapRotation;S&&(u.envMap.value=S,u.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(y0),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,u.aoMapTransform))}function a(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform))}function o(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function l(u,g,_,S){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*_,u.scale.value=S*.5,g.map&&(u.map.value=g.map,e(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function f(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function d(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function p(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function x(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function c(u,g,_){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===On&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=_.texture,u.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,u.specularIntensityMapTransform))}function h(u,g){g.matcap&&(u.matcap.value=g.matcap)}function m(u,g){let _=t.get(g).light;u.referencePosition.value.setFromMatrixPosition(_.matrixWorld),u.nearDistance.value=_.shadow.camera.near,u.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Y_(n,t,e,i){let s={},r={};function a(_,S){let M=S.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,S){let M=s[_.id];M===void 0&&(h(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",u));let w=S.program;i.updateUBOMapping(_,w);let y=t.render.frame;r[_.id]!==y&&(f(_),r[_.id]=y)}function l(_){let S=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function f(_){let S=s[_.id],M=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,v=M.length;y<v;y++){let b=M[y];if(Array.isArray(b))for(let E=0,T=b.length;E<T;E++)d(b[E],y,E,w);else d(b,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,S,M,w){if(x(_,S,M,w)===!0){let y=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let E=0;E<v.length;E++){let T=v[E],C=m(T,!0);p(T,_.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,_.__data)}}function p(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function x(_,S,M,w){let y=_.value,v=S+"_"+M;if(Array.isArray(y)){w[v]===void 0&&(w[v]=[]);let b=w[v],E=!1;for(let T=0;T<y.length;T++)c(y[T],b,T)===!0&&(E=!0);return E}return c(y,w,v)}function c(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let w=S[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function h(_){let S=_.uniforms,M=0,w=16;for(let v=0,b=S.length;v<b;v++){let E=Array.isArray(S[v])?S[v]:[S[v]];for(let T=0,C=E.length;T<C;T++){let O=E[T],D=Array.isArray(O.value)?O.value:[O.value],W=Array.isArray(S[v])||Array.isArray(O.value),I=M;for(let N=0,V=D.length;N<V;N++){let B=D[N],q=m(B,W),J=M%w,j=J%q.boundary,K=J+j;M+=j,K!==0&&w-K<q.storage&&(M+=w-K),N===0&&(I=M),M+=q.storage}let F=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new F((M-I)/Float32Array.BYTES_PER_ELEMENT),O.__offset=I}}let y=M%w;return y>0&&(M+=w-y),_.__size=M,_.__cache={},this}function m(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function u(_){let S=_.target;S.removeEventListener("dispose",u),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function Z_(){return Qi===null&&(Qi=new xs($_,16,16,Hs,Xn),Qi.name="DFG_LUT",Qi.minFilter=Rn,Qi.magFilter=Rn,Qi.wrapS=Kn,Qi.wrapT=Kn,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Xc=class{constructor(t={}){let{canvas:e=Pp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1,outputBufferType:c=ri}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let m=c,u=new Set([cc,lc,oc]),g=new Set([ri,Ui,oa,xr,sc,rc]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,v=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,O=null,D=null,W=null,I=null;this._outputColorSpace=Nn;let F=0,N=0,V=null,B=-1,q=null,J=new He,j=new He,K=null,G=new Gt(0),Z=0,Y=e.width,z=e.height,H=1,st=null,at=null,it=new He(0,0,Y,z),yt=new He(0,0,Y,z),Bt=!1,et=new Ns,pt=new Pl,ut=!1,Dt=!1,St=new se,ue=new U,Kt=new He,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Oe(){return V===null?H:1}let $=i;function Mn(R,X){return e.getContext(R,X)}let we,Je,Et,un,ne,he,P,A,Q,gt,ht,Tt,Ct,lt,ft,At,qt,k,ot,xt,bt,Lt,Nt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),$===null){let X="webgl2";if($=Mn(X,R),$===null)throw Mn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(R){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ie("WebGLRenderer: "+R.message),R}function re(){we=new a2($),we.init(),bt=new G_($,we),Je=new Zv($,we,t,bt),Et=new k_($,we),Je.reversedDepthBuffer&&x&&Et.buffers.depth.setReversed(!0),D=$.createFramebuffer(),W=$.createFramebuffer(),I=$.createFramebuffer(),un=new c2($),ne=new T_,he=new H_($,we,Et,ne,Je,bt,un),P=new r2(T),A=new l1($),Lt=new Yv($,A),Q=new o2($,A,un,Lt),gt=new h2($,Q,A,Lt,un),k=new f2($,Je,he),ft=new Jv(ne),ht=new E_(T,P,we,Je,Lt,ft),Tt=new X_(T,ne),Ct=new R_,lt=new N_(we),qt=new Xv(T,P,Et,gt,h,l),At=new B_(T,gt,Je),Nt=new Y_($,un,Je,Et),ot=new $v($,we,un),xt=new l2($,we,un),un.programs=ht.programs,T.capabilities=Je,T.extensions=we,T.properties=ne,T.renderLists=Ct,T.shadowMap=At,T.state=Et,T.info=un}m!==ri&&(E=new u2(m,e.width,e.height,o,s,r));let vt=new ed(T,$);this.xr=vt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let R=we.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=we.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R===void 0||R===H||(H=R,this.setSize(Y,z,!1))},this.getSize=function(R){return R.set(Y,z)},this.setSize=function(R,X,rt=!0){if(vt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,z=X,e.width=Math.floor(R*H),e.height=Math.floor(X*H),rt===!0&&(e.style.width=R+"px",e.style.height=X+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(Y*H,z*H).floor()},this.setDrawingBufferSize=function(R,X,rt){Y=R,z=X,H=rt,e.width=Math.floor(R*rt),e.height=Math.floor(X*rt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(m===ri){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(it)},this.setViewport=function(R,X,rt,tt){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,X,rt,tt),Et.viewport(J.copy(it).multiplyScalar(Oe()).round())},this.getScissor=function(R){return R.copy(yt)},this.setScissor=function(R,X,rt,tt){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,X,rt,tt),Et.scissor(j.copy(yt).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(R){Et.setScissorTest(Bt=R)},this.setOpaqueSort=function(R){st=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,rt=!0){let tt=0;if(R){let nt=!1;if(V!==null){let It=V.texture.format;nt=u.has(It)}if(nt){let It=V.texture.type,Xt=g.has(It),Pt=qt.getClearColor(),kt=qt.getClearAlpha(),Qt=Pt.r,ce=Pt.g,Ie=Pt.b;Xt?(_[0]=Qt,_[1]=ce,_[2]=Ie,_[3]=kt,$.clearBufferuiv($.COLOR,0,_)):(S[0]=Qt,S[1]=ce,S[2]=Ie,S[3]=kt,$.clearBufferiv($.COLOR,0,S))}else tt|=$.COLOR_BUFFER_BIT}X&&(tt|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&$.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),E!==null&&E.dispose(),qt.dispose(),Ct.dispose(),lt.dispose(),he.dispose(),ne.dispose(),P.dispose(),gt.dispose(),Q.dispose(),Lt.dispose(),Nt.dispose(),ht.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",lu),vt.removeEventListener("sessionend",cu),Qs.stop()};function ge(R){R.preventDefault(),Dh("WebGLRenderer: Context Lost."),C=!0}function jt(){Dh("WebGLRenderer: Context Restored."),C=!1;let R=un.autoReset,X=At.enabled,rt=At.autoUpdate,tt=At.needsUpdate,nt=At.type;re(),un.autoReset=R,At.enabled=X,At.autoUpdate=rt,At.needsUpdate=tt,At.type=nt}function Ut(R){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ye(R){let X=R.target;X.removeEventListener("dispose",ye),bn(X)}function bn(R){Ai(R),ne.remove(R)}function Ai(R){let X=ne.get(R).programs;X!==void 0&&(X.forEach(function(rt){ht.releaseProgram(rt)}),(R.isShaderMaterial||R.isNodeMaterial)&&ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,rt,tt,nt,It){X===null&&(X=Se);let Xt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Pt=km(R,X,rt,tt,nt);Et.setMaterial(tt,Xt);let kt=rt.index,Qt=1;if(tt.wireframe===!0){if(kt=Q.getWireframeAttribute(rt),kt===void 0)return;Qt=2}let ce=rt.drawRange,Ie=rt.attributes.position,Zt=ce.start*Qt,Ee=(ce.start+ce.count)*Qt;It!==null&&(Zt=Math.max(Zt,It.start*Qt),Ee=Math.min(Ee,(It.start+It.count)*Qt)),kt!==null?(Zt=Math.max(Zt,0),Ee=Math.min(Ee,kt.count)):Ie!=null&&(Zt=Math.max(Zt,0),Ee=Math.min(Ee,Ie.count));let pn=Ee-Zt;if(pn<0||pn===1/0)return;Lt.setup(nt,tt,Pt,rt,kt);let Qe,je=ot;if(kt!==null&&(Qe=A.get(kt),je=xt,je.setIndex(Qe)),nt.isMesh)tt.wireframe===!0?(Et.setLineWidth(tt.wireframeLinewidth*Oe()),je.setMode($.LINES)):je.setMode($.TRIANGLES);else if(nt.isLine){let Gn=tt.linewidth;Gn===void 0&&(Gn=1),Et.setLineWidth(Gn*Oe()),nt.isLineSegments?je.setMode($.LINES):nt.isLineLoop?je.setMode($.LINE_LOOP):je.setMode($.LINE_STRIP)}else nt.isPoints?je.setMode($.POINTS):nt.isSprite&&je.setMode($.TRIANGLES);if(nt.isBatchedMesh)if(we.get("WEBGL_multi_draw"))je.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Gn=nt._multiDrawStarts,Yt=nt._multiDrawCounts,jn=nt._multiDrawCount,ze=kt?A.get(kt).bytesPerElement:1,tr=ne.get(tt).currentProgram.getUniforms();for(let Vn=0;Vn<jn;Vn++)tr.setValue($,"_gl_DrawID",Vn),je.render(Gn[Vn]/ze,Yt[Vn])}else if(nt.isInstancedMesh)je.renderInstances(Zt,pn,nt.count);else if(rt.isInstancedBufferGeometry){let Gn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Yt=Math.min(rt.instanceCount,Gn);je.renderInstances(Zt,pn,Yt)}else je.render(Zt,pn)};function ou(R,X,rt,tt){O!==null&&R.isNodeMaterial&&O.setObject(tt,R),ut===!0&&ft.setState(R,rt,!1),R.transparent===!0&&R.side===Le&&R.forceSinglePass===!1?(R.side=On,R.needsUpdate=!0,wa(R,X,tt),R.side=Bs,R.needsUpdate=!0,wa(R,X,tt),R.side=Le):wa(R,X,tt)}this.compile=function(R,X,rt=null){rt===null&&(rt=R),O!==null&&O.renderStart(R,X,rt),y=lt.get(rt),y.init(X),b.push(y),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(X.layers)&&(y.pushLight(nt),nt.castShadow&&y.pushShadow(nt))}),R!==rt&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(X.layers)&&(y.pushLight(nt),nt.castShadow&&y.pushShadow(nt))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),Dt=this.localClippingEnabled,ut=ft.init(this.clippingPlanes,Dt),ut===!0&&ft.setGlobalState(this.clippingPlanes,X),O!==null&&At.render(y.state.shadowsArray,rt,X);let tt=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let It=nt.material;if(It)if(Array.isArray(It))for(let Xt=0;Xt<It.length;Xt++){let Pt=It[Xt];ou(Pt,rt,X,nt),tt.add(Pt)}else ou(It,rt,X,nt),tt.add(It)}),y=b.pop(),O!==null&&O.renderEnd(),tt},this.compileAsync=function(R,X,rt=null){let tt=this.compile(R,X,rt);return new Promise(nt=>{function It(){if(tt.forEach(function(Xt){let kt=ne.get(Xt).currentProgram;(kt===void 0||kt.isReady())&&tt.delete(Xt)}),tt.size===0){nt(R);return}setTimeout(It,10)}we.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Mf=null;function zm(R){Mf&&Mf(R)}function lu(){Qs.stop()}function cu(){Qs.start()}let Qs=new f0;Qs.setAnimationLoop(zm),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(R){Mf=R,vt.setAnimationLoop(R),R===null?Qs.stop():Qs.start()},vt.addEventListener("sessionstart",lu),vt.addEventListener("sessionend",cu),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;O!==null&&O.renderStart(R,X);let rt=vt.enabled===!0&&vt.isPresenting===!0,tt=E!==null&&(V===null||rt)&&E.begin(T,V);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(X),X=vt.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,X,V),y=lt.get(R,b.length),y.init(X),y.state.textureUnits=he.getTextureUnits(),b.push(y),St.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?pt.setFromArrayCamera(X):et.setFromProjectionMatrix(St,vi,X.reversedDepth),Dt=this.localClippingEnabled,ut=ft.init(this.clippingPlanes,Dt),w=Ct.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Xt=T.xr.getDepthSensingMesh();Xt!==null&&bf(Xt,X,-1/0,T.sortObjects)}bf(R,X,0,T.sortObjects),w.finish(),O!==null&&O.updateLights(y.state.lightsArray),T.sortObjects===!0&&w.sort(st,at),Ce=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ce&&qt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),ut===!0&&ft.beginShadows();let nt=y.state.shadowsArray;if(At.render(nt,R,X),ut===!0&&ft.endShadows(),(tt&&E.hasRenderPass())===!1){let Xt=w.opaque,Pt=w.transmissive;if(y.setupLights(),X.isArrayCamera){let kt=X.cameras;if(Pt.length>0)for(let Qt=0,ce=kt.length;Qt<ce;Qt++){let Ie=kt[Qt];hu(Xt,Pt,R,Ie)}Ce&&qt.render(R);for(let Qt=0,ce=kt.length;Qt<ce;Qt++){let Ie=kt[Qt];fu(w,R,Ie,Ie.viewport)}}else Pt.length>0&&hu(Xt,Pt,R,X),Ce&&qt.render(R),fu(w,R,X)}V!==null&&N===0&&(he.updateMultisampleRenderTarget(V),he.updateRenderTargetMipmap(V)),tt&&E.end(T),R.isScene===!0&&R.onAfterRender(T,R,X),Lt.resetDefaultState(),B=-1,q=null,b.pop(),b.length>0?(y=b[b.length-1],he.setTextureUnits(y.state.textureUnits),ut===!0&&ft.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,O!==null&&O.renderEnd()};function bf(R,X,rt,tt){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let Xt=X.isArrayCamera?pt:et;if(!R.frustumCulled||R.intersectsFrustum(Xt)){tt&&Kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);let Pt=gt.update(R),kt=R.material;kt.visible&&w.push(R,Pt,kt,rt,Kt.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let Xt=X.isArrayCamera?pt:et;if(!R.frustumCulled||R.intersectsFrustum(Xt)){let Pt=gt.update(R),kt=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Kt.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Kt.copy(Pt.boundingSphere.center)),Kt.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(kt)){let Qt=Pt.groups;for(let ce=0,Ie=Qt.length;ce<Ie;ce++){let Zt=Qt[ce],Ee=kt[Zt.materialIndex];Ee&&Ee.visible&&w.push(R,Pt,Ee,rt,Kt.z,Zt,X)}}else kt.visible&&w.push(R,Pt,kt,rt,Kt.z,null,X)}}}let It=R.children;for(let Xt=0,Pt=It.length;Xt<Pt;Xt++)bf(It[Xt],X,rt,tt)}function fu(R,X,rt,tt){let{opaque:nt,transmissive:It,transparent:Xt}=R;y.setupLightsView(rt),ut===!0&&ft.setGlobalState(T.clippingPlanes,rt),tt&&Et.viewport(J.copy(tt)),nt.length>0&&Bo(nt,X,rt),It.length>0&&Bo(It,X,rt),Xt.length>0&&Bo(Xt,X,rt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function hu(R,X,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[tt.id]===void 0){let Zt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[tt.id]=new Ln(1,1,{generateMipmaps:!0,type:Zt?Xn:ri,minFilter:bi,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let It=y.state.transmissionRenderTarget[tt.id],Xt=tt.viewport||J;It.setSize(Xt.z*T.transmissionResolutionScale,Xt.w*T.transmissionResolutionScale);let Pt=T.getRenderTarget(),kt=T.getActiveCubeFace(),Qt=T.getActiveMipmapLevel();T.setRenderTarget(It),T.getClearColor(G),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),Ce&&qt.render(rt);let ce=T.toneMapping;T.toneMapping=Mi;let Ie=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),y.setupLightsView(tt),ut===!0&&ft.setGlobalState(T.clippingPlanes,tt),Bo(R,rt,tt),he.updateMultisampleRenderTarget(It),he.updateRenderTargetMipmap(It),we.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ee=0,pn=X.length;Ee<pn;Ee++){let Qe=X[Ee],{object:je,geometry:Gn,material:Yt,group:jn}=Qe;if(Yt.side===Le&&je.layers.test(tt.layers)){let ze=Yt.side;Yt.side=On,Yt.needsUpdate=!0,du(je,rt,tt,Gn,Yt,jn),Yt.side=ze,Yt.needsUpdate=!0,Zt=!0}}Zt===!0&&(he.updateMultisampleRenderTarget(It),he.updateRenderTargetMipmap(It))}T.setRenderTarget(Pt,kt,Qt),T.setClearColor(G,Z),Ie!==void 0&&(tt.viewport=Ie),T.toneMapping=ce}function Bo(R,X,rt){let tt=X.isScene===!0?X.overrideMaterial:null;for(let nt=0,It=R.length;nt<It;nt++){let Xt=R[nt],{object:Pt,geometry:kt,group:Qt}=Xt,ce=Xt.material;ce.allowOverride===!0&&tt!==null&&(ce=tt),Pt.layers.test(rt.layers)&&du(Pt,X,rt,kt,ce,Qt)}}function du(R,X,rt,tt,nt,It){O!==null&&nt.isNodeMaterial&&O.setObject(R,nt),R.onBeforeRender(T,X,rt,tt,nt,It),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(T,X,rt,tt,R,It),nt.transparent===!0&&nt.side===Le&&nt.forceSinglePass===!1?(nt.side=On,nt.needsUpdate=!0,T.renderBufferDirect(rt,X,tt,nt,R,It),nt.side=Bs,nt.needsUpdate=!0,T.renderBufferDirect(rt,X,tt,nt,R,It),nt.side=Le):T.renderBufferDirect(rt,X,tt,nt,R,It),R.onAfterRender(T,X,rt,tt,nt,It)}function uu(R){let X=0;for(let rt of R)rt.texture!==null&&X++;return X}function wa(R,X,rt){X.isScene!==!0&&(X=Se);let tt=ne.get(R),nt=y.state.lights,It=y.state.shadowsArray,Xt=nt.state.version,Pt=ht.getParameters(R,nt.state,It,X,rt,y.state.lightProbeGridArray),kt=ht.getProgramCacheKey(Pt),Qt=tt.programs;tt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,tt.fog=X.fog;let ce=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;tt.envMap=P.get(R.envMap||tt.environment,ce),tt.envMapRotation=tt.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",ye),Qt=new Map,tt.programs=Qt,tt.programVariants=new Map);let Ie=Qt.get(kt);if(Ie!==void 0){if(tt.currentProgram===Ie&&tt.lightsStateVersion===Xt)return mu(R,Pt),Ie}else Pt.uniforms=ht.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,rt,Pt),R.onBeforeCompile(Pt,T),Ie=ht.acquireProgram(Pt,kt),Qt.set(kt,Ie),tt.uniforms=Pt.uniforms;let Zt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=ft.uniform),mu(R,Pt),tt.needsLights=Gm(R),tt.lightsStateVersion=Xt,tt.needsLights&&(Zt.ambientLightColor.value=nt.state.ambient,Zt.sunLights.value=nt.state.sun,Zt.sunLightShadows.value=nt.state.sunShadow,Zt.directionalLights.value=nt.state.directional,Zt.directionalLightShadows.value=nt.state.directionalShadow,Zt.spotLights.value=nt.state.spot,Zt.spotLightShadows.value=nt.state.spotShadow,Zt.rectAreaLights.value=nt.state.rectArea,Zt.ltc_1.value=nt.state.rectAreaLTC1,Zt.ltc_2.value=nt.state.rectAreaLTC2,Zt.pointLights.value=nt.state.point,Zt.pointLightShadows.value=nt.state.pointShadow,Zt.hemisphereLights.value=nt.state.hemi,Zt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Zt.sunShadowCascade.value=nt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=nt.state.spotLightMatrix,Zt.spotLightMap.value=nt.state.spotLightMap,Zt.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=uu(y.state.lightProbeGridArray),tt.currentProgram=Ie,tt.uniformsList=null,Ie}function Bm(R,X,rt,tt,nt){let It=ne.get(R),Xt=It.currentProgram.id+","+tt+","+nt,Pt=It.programVariants.get(Xt);return Pt===void 0?(Pt=wa(R,X,rt),It.programVariants.set(Xt,Pt)):(It.currentProgram=Pt,It.uniformsList=null,It.outputColorSpace=tt,It.toneMapping=nt),Pt}function pu(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=ca.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function mu(R,X){let rt=ne.get(R);rt.outputColorSpace=X.outputColorSpace,rt.batching=X.batching,rt.batchingColor=X.batchingColor,rt.instancing=X.instancing,rt.instancingColor=X.instancingColor,rt.instancingMorph=X.instancingMorph,rt.skinning=X.skinning,rt.morphTargets=X.morphTargets,rt.morphNormals=X.morphNormals,rt.morphColors=X.morphColors,rt.morphTargetsCount=X.morphTargetsCount,rt.numClippingPlanes=X.numClippingPlanes,rt.numIntersection=X.numClipIntersection,rt.vertexAlphas=X.vertexAlphas,rt.vertexTangents=X.vertexTangents,rt.toneMapping=X.toneMapping}function km(R,X,rt,tt,nt){X.isScene!==!0&&(X=Se),he.resetTextureUnits();let It=X.fog,Xt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?X.environment:null,Pt=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Pe.workingColorSpace,kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Qt=P.get(tt.envMap||Xt,kt),ce=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Ie=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Zt=!!rt.morphAttributes.position,Ee=!!rt.morphAttributes.normal,pn=!!rt.morphAttributes.color,Qe=Mi;tt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Qe=T.toneMapping);let je=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Gn=je!==void 0?je.length:0,Yt=ne.get(tt),jn=y.state.lights;if(ut===!0&&(Dt===!0||R!==q)){let en=R===q&&tt.id===B;ft.setState(tt,R,en)}let ze=!1,tr=!1;tt.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==jn.state.version||nt.isBatchedMesh&&Yt.batching===!1||!nt.isBatchedMesh&&Yt.batching===!0||nt.isBatchedMesh&&Yt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Yt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Yt.instancing===!1||!nt.isInstancedMesh&&Yt.instancing===!0||nt.isSkinnedMesh&&Yt.skinning===!1||!nt.isSkinnedMesh&&Yt.skinning===!0||nt.isInstancedMesh&&Yt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Yt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Yt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Yt.instancingMorph===!1&&nt.morphTexture!==null||Yt.envMap!==Qt||tt.fog===!0&&Yt.fog!==It||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ft.numPlanes||Yt.numIntersection!==ft.numIntersection)||Yt.vertexAlphas!==ce||Yt.vertexTangents!==Ie||Yt.morphTargets!==Zt||Yt.morphNormals!==Ee||Yt.morphColors!==pn||Yt.morphTargetsCount!==Gn||Yt.numLightProbeGrids!==uu(y.state.lightProbeGridArray)?ze=!0:(Yt.outputColorSpace!==Pt||Yt.toneMapping!==Qe)&&(tr=!0):(ze=!0,Yt.__version=tt.version);let Vn=Yt.currentProgram;(ze===!0||tr===!0)&&(Vn=tr===!0?Bm(tt,X,nt,Pt,Qe):wa(tt,X,nt),O&&tt.isNodeMaterial&&O.onUpdateProgram(tt,Vn,Yt));let ko=!1,Cs=!1,er=!1,Fe=Vn.getUniforms(),Pn=Yt.uniforms;if(Et.useProgram(Vn.program)&&(ko=!0,Cs=!0,er=!0),tt.id!==B&&(B=tt.id,Cs=!0),ko||q!==R){Et.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Fe.setValue($,"projectionMatrix",R.projectionMatrix),Fe.setValue($,"viewMatrix",R.matrixWorldInverse);let An=Fe.map.cameraPosition;An!==void 0&&An.setValue($,ue.setFromMatrixPosition(R.matrixWorld)),Je.logarithmicDepthBuffer&&Fe.setValue($,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Fe.setValue($,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,Cs=!0,er=!0)}if(Yt.needsLights&&(jn.state.sunShadowMap.length>0&&Fe.setValue($,"sunShadowMap",jn.state.sunShadowMap,he),jn.state.directionalShadowMap.length>0&&Fe.setValue($,"directionalShadowMap",jn.state.directionalShadowMap,he),jn.state.spotShadowMap.length>0&&Fe.setValue($,"spotShadowMap",jn.state.spotShadowMap,he),jn.state.pointShadowMap.length>0&&Fe.setValue($,"pointShadowMap",jn.state.pointShadowMap,he)),nt.isSkinnedMesh){Fe.setOptional($,nt,"bindMatrix"),Fe.setOptional($,nt,"bindMatrixInverse");let en=nt.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Fe.setValue($,"boneTexture",en.boneTexture,he))}nt.isBatchedMesh&&(Fe.setOptional($,nt,"batchingTexture"),Fe.setValue($,"batchingTexture",nt._matricesTexture,he),Fe.setOptional($,nt,"batchingIdTexture"),Fe.setValue($,"batchingIdTexture",nt._indirectTexture,he),Fe.setOptional($,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Fe.setValue($,"batchingColorTexture",nt._colorsTexture,he));let Ri=rt.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&k.update(nt,rt,Vn),(Cs||Yt.receiveShadow!==nt.receiveShadow)&&(Yt.receiveShadow=nt.receiveShadow,Fe.setValue($,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&X.environment!==null&&(Pn.envMapIntensity.value=X.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=Z_()),Cs){if(Fe.setValue($,"toneMappingExposure",T.toneMappingExposure),Yt.needsLights&&Hm(Pn,er),It&&tt.fog===!0&&Tt.refreshFogUniforms(Pn,It),Tt.refreshMaterialUniforms(Pn,tt,H,z,y.state.transmissionRenderTarget[R.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let en=M,An=0;for(let Vi of y.state.lightProbeGridArray)Vi.texture!==null&&(en.textures[An]=Vi.texture,en.min[An]=Vi.boundingBox.min,en.max[An]=Vi.boundingBox.max,en.resolution[An]=Vi.resolution,en.intensity[An]=Vi.intensity,An++);for(let Vi in en)en[Vi].length=An;Pn.probesSH.value=en.textures,Pn.probesMin.value=en.min,Pn.probesMax.value=en.max,Pn.probesResolution.value=en.resolution,Pn.probesIntensity.value=en.intensity}ca.upload($,pu(Yt),Pn,he)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ca.upload($,pu(Yt),Pn,he),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Fe.setValue($,"center",nt.center),Fe.setValue($,"modelViewMatrix",nt.modelViewMatrix),Fe.setValue($,"normalMatrix",nt.normalMatrix),Fe.setValue($,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let en=tt.uniformsGroups;for(let An=0,Vi=en.length;An<Vi;An++){let xu=en[An];Nt.update(xu,Vn),Nt.bind(xu,Vn)}}return Vn}function Hm(R,X){R.ambientLightColor.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Gm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,X,rt){let tt=ne.get(R);tt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ne.get(R.texture).__webglTexture=X,ne.get(R.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let rt=ne.get(R);rt.__webglFramebuffer=X,rt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,rt=0){V=R,F=X,N=rt;let tt=null,nt=!1,It=!1;if(R){let Pt=ne.get(R);if(Pt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer($.FRAMEBUFFER,Pt.__webglFramebuffer),J.copy(R.viewport),j.copy(R.scissor),K=R.scissorTest,Et.viewport(J),Et.scissor(j),Et.setScissorTest(K),B=-1;return}else if(Pt.__webglFramebuffer===void 0)he.setupRenderTarget(R);else if(Pt.__hasExternalTextures)he.rebindTextures(R,ne.get(R.texture).__webglTexture,ne.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ce=R.depthTexture;if(Pt.__boundDepthTexture!==ce){if(ce!==null&&ne.has(ce)&&(R.width!==ce.image.width||R.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(R)}}let kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(It=!0);let Qt=ne.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?tt=Qt[X][rt]:tt=Qt[X],nt=!0):R.samples>0&&he.useMultisampledRTT(R)===!1?tt=ne.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?tt=Qt[rt]:tt=Qt,J.copy(R.viewport),j.copy(R.scissor),K=R.scissorTest}else J.copy(it).multiplyScalar(H).round(),j.copy(yt).multiplyScalar(H).round(),K=Bt;if(rt!==0&&(tt=D),Et.bindFramebuffer($.FRAMEBUFFER,tt)&&Et.drawBuffers(R,tt),Et.viewport(J),Et.scissor(j),Et.setScissorTest(K),nt){let Pt=ne.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,rt)}else if(It){let Pt=X;for(let kt=0;kt<R.textures.length;kt++){let Qt=ne.get(R.textures[kt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+kt,Qt.__webglTexture,rt,Pt)}}else if(R!==null&&rt!==0){let Pt=ne.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Pt.__webglTexture,rt)}B=-1};function gu(R){let X=ne.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=Je.textureFormatReadable(R.format),X.__typeReadable=Je.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,rt,tt,nt,It,Xt,Pt=0){if(!(R&&R.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt]),Array.isArray(kt)&&(kt=kt[0]),kt){let Qt=Et.getBoundFramebuffer($.READ_FRAMEBUFFER);Et.bindFramebuffer($.READ_FRAMEBUFFER,kt);try{let ce=R.textures[Pt],Ie=ce.format,Zt=ce.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Pt);let Ee=gu(ce);if(Ee.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-tt&&rt>=0&&rt<=R.height-nt&&$.readPixels(X,rt,tt,nt,bt.convert(Ie),bt.convert(Zt),It)}finally{Et.bindFramebuffer($.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(R,X,rt,tt,nt,It,Xt,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(X>=0&&X<=R.width-tt&&rt>=0&&rt<=R.height-nt){let Qt=Et.getBoundFramebuffer($.READ_FRAMEBUFFER);Et.bindFramebuffer($.READ_FRAMEBUFFER,kt);let ce=R.textures[Pt],Ie=ce.format,Zt=ce.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Pt);let Ee=gu(ce);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,pn),$.bufferData($.PIXEL_PACK_BUFFER,It.byteLength,$.STREAM_READ),$.readPixels(X,rt,tt,nt,bt.convert(Ie),bt.convert(Zt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer($.READ_FRAMEBUFFER,Qt);let Qe=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Dp($,Qe,4),$.bindBuffer($.PIXEL_PACK_BUFFER,pn),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,It),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(pn),$.deleteSync(Qe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,rt=0){let tt=Math.pow(2,-rt),nt=Math.floor(R.image.width*tt),It=Math.floor(R.image.height*tt),Xt=X!==null?X.x:0,Pt=X!==null?X.y:0;he.setTexture2D(R,0),Et.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,rt,0,0,Xt,Pt,nt,It),Et.unbindTexture()},this.copyTextureToTexture=function(R,X,rt=null,tt=null,nt=0,It=0){let Xt,Pt,kt,Qt,ce,Ie,Zt,Ee,pn,Qe=R.isCompressedTexture?R.mipmaps[It]:R.image;if(rt!==null)Xt=rt.max.x-rt.min.x,Pt=rt.max.y-rt.min.y,kt=rt.isBox3?rt.max.z-rt.min.z:1,Qt=rt.min.x,ce=rt.min.y,Ie=rt.isBox3?rt.min.z:0;else{let Fe=Math.pow(2,-nt);Xt=Math.floor(R.width*Fe),Pt=Math.floor(R.height*Fe),R.isDataArrayTexture?kt=Qe.depth:R.isData3DTexture?kt=Math.floor(Qe.depth*Fe):kt=1,Qt=0,ce=0,Ie=0}tt!==null?(Zt=tt.x,Ee=tt.y,pn=tt.z):(Zt=0,Ee=0,pn=0);let je=bt.convert(X.format),Gn=bt.convert(X.type),Yt;X.isData3DTexture?(he.setTexture3D(X,0),Yt=$.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(he.setTexture2DArray(X,0),Yt=$.TEXTURE_2D_ARRAY):(he.setTexture2D(X,0),Yt=$.TEXTURE_2D),Et.activeTexture($.TEXTURE0),Et.pixelStorei($.UNPACK_FLIP_Y_WEBGL,X.flipY),Et.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Et.pixelStorei($.UNPACK_ALIGNMENT,X.unpackAlignment);let jn=Et.getParameter($.UNPACK_ROW_LENGTH),ze=Et.getParameter($.UNPACK_IMAGE_HEIGHT),tr=Et.getParameter($.UNPACK_SKIP_PIXELS),Vn=Et.getParameter($.UNPACK_SKIP_ROWS),ko=Et.getParameter($.UNPACK_SKIP_IMAGES);Et.pixelStorei($.UNPACK_ROW_LENGTH,Qe.width),Et.pixelStorei($.UNPACK_IMAGE_HEIGHT,Qe.height),Et.pixelStorei($.UNPACK_SKIP_PIXELS,Qt),Et.pixelStorei($.UNPACK_SKIP_ROWS,ce),Et.pixelStorei($.UNPACK_SKIP_IMAGES,Ie);let Cs=R.isDataArrayTexture||R.isData3DTexture,er=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let Fe=ne.get(R),Pn=ne.get(X),Ri=ne.get(Fe.__renderTarget),en=ne.get(Pn.__renderTarget);Et.bindFramebuffer($.READ_FRAMEBUFFER,Ri.__webglFramebuffer),Et.bindFramebuffer($.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let An=0;An<kt;An++)Cs&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(R).__webglTexture,nt,Ie+An),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(X).__webglTexture,It,pn+An)),$.blitFramebuffer(Qt,ce,Qt+Xt,ce+Pt,Zt,Ee,Zt+Xt,Ee+Pt,$.DEPTH_BUFFER_BIT,$.NEAREST);Et.bindFramebuffer($.READ_FRAMEBUFFER,null),Et.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||ne.has(R)){let Fe=ne.get(R),Pn=ne.get(X);Et.bindFramebuffer($.READ_FRAMEBUFFER,W),Et.bindFramebuffer($.DRAW_FRAMEBUFFER,I);for(let Ri=0;Ri<kt;Ri++)Cs?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Fe.__webglTexture,nt,Ie+Ri):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Fe.__webglTexture,nt),er?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Pn.__webglTexture,It,pn+Ri):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Pn.__webglTexture,It),nt!==0?$.blitFramebuffer(Qt,ce,Qt+Xt,ce+Pt,Zt,Ee,Zt+Xt,Ee+Pt,$.COLOR_BUFFER_BIT,$.NEAREST):er?$.copyTexSubImage3D(Yt,It,Zt,Ee,pn+Ri,Qt,ce,Xt,Pt):$.copyTexSubImage2D(Yt,It,Zt,Ee,Qt,ce,Xt,Pt);Et.bindFramebuffer($.READ_FRAMEBUFFER,null),Et.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else er?R.isDataTexture||R.isData3DTexture?$.texSubImage3D(Yt,It,Zt,Ee,pn,Xt,Pt,kt,je,Gn,Qe.data):X.isCompressedArrayTexture?$.compressedTexSubImage3D(Yt,It,Zt,Ee,pn,Qe.width,Qe.height,kt,je,Qe.data):$.texSubImage3D(Yt,It,Zt,Ee,pn,Xt,Pt,kt,je,Gn,Qe):R.isDataTexture?$.texSubImage2D($.TEXTURE_2D,It,Zt,Ee,Xt,Pt,je,Gn,Qe.data):R.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,It,Zt,Ee,Qe.width,Qe.height,je,Qe.data):$.texSubImage2D($.TEXTURE_2D,It,Zt,Ee,Xt,Pt,je,Gn,Qe);Et.pixelStorei($.UNPACK_ROW_LENGTH,jn),Et.pixelStorei($.UNPACK_IMAGE_HEIGHT,ze),Et.pixelStorei($.UNPACK_SKIP_PIXELS,tr),Et.pixelStorei($.UNPACK_SKIP_ROWS,Vn),Et.pixelStorei($.UNPACK_SKIP_IMAGES,ko),It===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&$.generateMipmap(Yt),Et.unbindTexture()},this.initRenderTarget=function(R){ne.get(R).__webglFramebuffer===void 0&&he.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?he.setTextureCube(R,0):R.isData3DTexture?he.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?he.setTexture2DArray(R,0):he.setTexture2D(R,0),Et.unbindTexture()},this.resetState=function(){F=0,N=0,V=null,Et.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};function b0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new xe;l.morphTargetsRelative=o;let f=0;for(let d=0;d<n.length;++d){let p=n[d],x=0,c=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in p.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),x++}if(x!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in p.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[h].length!==n[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(p.morphAttributes[h]),c++}if(c!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let h;if(e)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,h,d),f+=h}}if(e){let d=0,p=[];for(let x=0;x<n.length;++x){let c=n[x].index;for(let h=0;h<c.count;++h)p.push(c.getX(h)+d);d+=n[x].attributes.position.count}l.setIndex(p)}for(let d in r){let p=M0(r[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,p)}for(let d in a){let p=a[d][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let x=0;x<p;++x){let c=[];for(let m=0;m<a[d].length;++m)c.push(a[d][m][x]);let h=M0(c);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(h)}}}return l}function M0(n){let t,e,i,s=-1,r=0;for(let f=0;f<n.length;++f){let d=n[f];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=d.isInterleavedBufferAttribute?ti:d.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let a=new t(r),o=new Xe(a,e,i),l=0;for(let f=0;f<n.length;++f){let d=n[f];if(d.isInterleavedBufferAttribute){let p=l/e;for(let x=0,c=d.count;x<c;x++)for(let h=0;h<e;h++){let m=d.getComponent(x,h);o.setComponent(x+p,h,m)}}else a.set(d.array,l);l+=d.count*e}return s!==void 0&&(o.gpuType=s),o}var J_=new Float64Array(1),g3=new Int32Array(J_.buffer);var So=new U;function Si(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;So.copy(t),So[i]=0,So.normalize();let f=.5*a/(a+o),d=1-So.angleTo(n)/l;return Math.sign(So[e])===1?d*f:o/(a+o)+f+f*(1-d)}var Zc=class n extends ii{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,f=new U,d=new U(t,e,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,x=this.attributes.normal.array,c=this.attributes.uv.array,h=p.length/6,m=new U,u=.5/a;for(let g=0,_=0;g<p.length;g+=3,_+=2)switch(l.fromArray(p,g),f.copy(l),f.x-=Math.sign(f.x)*u,f.y-=Math.sign(f.y)*u,f.z-=Math.sign(f.z)*u,f.normalize(),p[g+0]=d.x*Math.sign(l.x)+f.x*r,p[g+1]=d.y*Math.sign(l.y)+f.y*r,p[g+2]=d.z*Math.sign(l.z)+f.z*r,x[g+0]=f.x,x[g+1]=f.y,x[g+2]=f.z,Math.floor(g/h)){case 0:m.set(1,0,0),c[_+0]=Si(m,f,"z","y",r,i),c[_+1]=1-Si(m,f,"y","z",r,e);break;case 1:m.set(-1,0,0),c[_+0]=1-Si(m,f,"z","y",r,i),c[_+1]=1-Si(m,f,"y","z",r,e);break;case 2:m.set(0,1,0),c[_+0]=1-Si(m,f,"x","z",r,t),c[_+1]=Si(m,f,"z","x",r,i);break;case 3:m.set(0,-1,0),c[_+0]=1-Si(m,f,"x","z",r,t),c[_+1]=1-Si(m,f,"z","x",r,i);break;case 4:m.set(0,0,1),c[_+0]=1-Si(m,f,"x","y",r,t),c[_+1]=1-Si(m,f,"y","x",r,e);break;case 5:m.set(0,0,-1),c[_+0]=Si(m,f,"x","y",r,t),c[_+1]=1-Si(m,f,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var ve=(n,t,e)=>n<t?t:n>e?e:n,Jt=(n,t,e)=>n+(t-n)*e,oe=(n,t,e)=>{let i=ve((e-n)/(t-n),0,1);return i*i*(3-2*i)},En=(n,t,e,i)=>Jt(n,t,1-Math.exp(-e*i)),Mt=Math.PI*2;function Ye(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Eo=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Gs(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return Jt(Jt(Eo(e,i),Eo(e+1,i),a),Jt(Eo(e,i+1),Eo(e+1,i+1),a),o)}var Ae=(n,t,e=4)=>{let i=.5,s=0;for(let r=0;r<e;r++)s+=i*Gs(n,t),n=n*2.03+17,t=t*2.03+9,i*=.5;return s},Re={value:0};function jc(n,t=.12,e=!1){return n.onBeforeCompile=i=>{i.uniforms.uT=Re,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float ph=ip.x*.13+ip.z*.17;
#else
 float ph=0.;
#endif
 float sw=${e?"smoothstep(1.,7.,position.y)":"position.y"};
 transformed.x+=sw*${t.toFixed(3)}*(sin(uT*1.7+ph+position.y*.3)+.4*sin(uT*4.1+ph*3.+position.x*2.));
 transformed.z+=sw*${(t*.7).toFixed(3)}*cos(uT*1.3+ph*1.4+position.x);`)},n.customProgramCacheKey=()=>"sway"+t+e,n}var gn={paint:new si({vertexColors:!0,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),matte:new Te({vertexColors:!0,roughness:.78}),flat:new Te({vertexColors:!0,roughness:.85,flatShading:!0}),metal:new Te({vertexColors:!0,roughness:.2,metalness:1}),glow:new Ji({vertexColors:!0}),two:new Te({vertexColors:!0,roughness:.7,side:Le})},wo=new Gt,wt=class{constructor(){this.b={}}add(t,e,i="paint",s=[0,0,0],r=[0,0,0],a=[1,1,1],o=null){t.index?t=t.toNonIndexed():t=t.clone(),typeof a=="number"&&(a=[a,a,a]),this.skin&&this.skin[e]&&(e=this.skin[e],i="skin");let l=this.sub&&this.sub[e],f=new se().compose(new U(...s),r.isQuaternion?r:new De().setFromEuler(new _n(...r)),new U(...a));this.xf&&f.premultiply(this.xf),t.applyMatrix4(f);let d=t.attributes.position.count,p=new Float32Array(d*3);wo.set(e);let x=i==="glow"?2.2:1;for(let c=0;c<d;c++){let h=x;o&&(h*=o(t.attributes.position.getX(c),t.attributes.position.getY(c),t.attributes.position.getZ(c),t.attributes.normal.getY(c))),l&&l(t.attributes.position.getX(c),t.attributes.position.getY(c),t.attributes.position.getZ(c),wo),p[c*3]=wo.r*h,p[c*3+1]=wo.g*h,p[c*3+2]=wo.b*h}t.setAttribute("color",new Xe(p,3));for(let c of Object.keys(t.attributes))["position","normal","color"].includes(c)||t.deleteAttribute(c);return(this.b[i]=this.b[i]||[]).push(t),this}geos(){let t={};for(let e in this.b)t[e]=b0(this.b[e]);return t}mesh(t=!0){let e=new tn,i=this.geos();for(let s in i){let r=new te(i[s],gn[s]||this.sm);r.castShadow=t&&s!=="glow",r.receiveShadow=s!=="glow",e.add(r)}return e}},S0={},L=(n=18)=>S0[n]||(S0[n]=new Dn(1,n,Math.round(n*.7))),Wt=(n,t,e,i=.08,s=3)=>new Zc(n,t,e,s,Math.min(i,n/2.01,t/2.01,e/2.01)),dt=(n,t,e,i=18,s=!1)=>new ea(n,t,e,i,1,s),le=(n,t,e=16)=>new _s(n,t,e),Ot=(n,t,e=20,i=Mt)=>new hr(n,t,10,e,i),fn=(n,t,e=12)=>new ci(n,t,5,e),Tn=(n,t=24)=>new so(n.map(e=>new mt(e[0],e[1])),t),Ht=(n,t,e=14,i=8)=>new ao(new ji(n.map(s=>new U(...s))),e,t,i);function Ss(n,t=2){let e=new io(1,t),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=.72+.55*Ae(r*1.3+n*7+5,o*1.3+a*1.7+n*3+5,3);i.setXYZ(s,r*l,a*l*.8,o*l)}return e.computeVertexNormals(),e}function zn(n,t,e,i={}){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new qa(s);return r.wrapS=r.wrapT=lr,r.anisotropy=8,i.data||(r.colorSpace=Nn),r}function j_(n=256,t=8,e=5){let i=new Uint8Array(n*n*4),s=(r,a,o)=>{let l=Math.floor(r),f=Math.floor(a),d=r-l,p=a-f,x=d*d*(3-2*d),c=p*p*(3-2*p),h=(m,u)=>Eo((m%o+o)%o,(u%o+o)%o+o*3);return Jt(Jt(h(l,f),h(l+1,f),x),Jt(h(l,f+1),h(l+1,f+1),x),c)};for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=.5,l=0,f=t;for(let x=0;x<e;x++)l+=o*s(a/n*f,r/n*f,f),f*=2,o*=.55;let d=ve(l/1.05*255,0,255),p=(r*n+a)*4;i[p]=i[p+1]=i[p+2]=d,i[p+3]=255}return i}function Jc(n,t){let e=new xs(n,t,t);return e.wrapS=e.wrapT=lr,e.magFilter=Rn,e.minFilter=bi,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function K_(n,t,e){let i=new Uint8Array(t*t*4),s=(r,a)=>n[((a+t)%t*t+(r+t)%t)*4]/255;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=(s(a-1,r)-s(a+1,r))*e,l=(s(a,r-1)-s(a,r+1))*e,f=Math.hypot(o,l,1),d=(r*t+a)*4;i[d]=(o/f*.5+.5)*255,i[d+1]=(l/f*.5+.5)*255,i[d+2]=(1/f*.5+.5)*255,i[d+3]=255}return i}var nd,To=()=>{if(!nd){let n=j_(256,8,5);nd={noise:Jc(n,256),normal:Jc(K_(n,256,5),256)}}return nd},Oi=(n,t,e)=>new De().setFromUnitVectors(new U(0,1,0),new U(n,t,e).normalize());var Kc=class{constructor(t){this.def=t,this.hw=t.hw;let e=new ji(t.pts.map(p=>new U(p[0],p[2],p[1])),!0,"centripetal"),i=6e3,s=[];for(let p=0;p<=i;p++)s.push(e.getPoint(p/i));let r=[0];for(let p=1;p<=i;p++)r.push(r[p-1]+Math.hypot(s[p].x-s[p-1].x,s[p].z-s[p-1].z));this.L=r[i];let a=this.n=Math.round(this.L/2);this.ds=this.L/a;let o=()=>new Float32Array(a);Object.assign(this,{px:o(),py:o(),pz:o(),tx:o(),tz:o(),k:o(),ks:o(),bridge:new Uint8Array(a)});let l=0;for(let p=0;p<a;p++){let x=p*this.ds;for(;r[l+1]<x;)l++;let c=(x-r[l])/(r[l+1]-r[l]);this.px[p]=Jt(s[l].x,s[l+1].x,c),this.py[p]=Jt(s[l].y,s[l+1].y,c),this.pz[p]=Jt(s[l].z,s[l+1].z,c)}let f=(p,x)=>{let c=p.slice();for(let h=0;h<a;h++){let m=0;for(let u=-x;u<=x;u++)m+=c[(h+u+a)%a];p[h]=m/(2*x+1)}};f(this.px,3),f(this.pz,3),f(this.py,5);for(let p=0;p<a;p++){let x=(p+1)%a,c=(p-1+a)%a,h=this.px[x]-this.px[c],m=this.pz[x]-this.pz[c],u=Math.hypot(h,m);this.tx[p]=h/u,this.tz[p]=m/u}for(let p=0;p<a;p++){let x=(p+1)%a,c=(p-1+a)%a;this.k[p]=((this.tx[x]-this.tx[c])*-this.tz[p]+(this.tz[x]-this.tz[c])*this.tx[p])/(2*this.ds)}f(this.k,3),this.ks.set(this.k),f(this.ks,8);let d=this.ov=new Uint8Array(a);for(let p=0;p<a;p++){let x=p/a;d[p]=t.over&&x>t.over[0]&&x<t.over[1]?1:0,this.bridge[p]=d[p]||t.water&&t.water(this.px[p],this.pz[p])>.25?1:0}this.ramps=t.ramps.map(([p,x])=>({s:p*this.L,d:x,w:3.4,len:9,h:1.7})),this.terrain()}wrap(t){return(t%this.L+this.L)%this.L}at(t,e){let i=this.wrap(e)/this.ds,s=Math.floor(i)%this.n,r=i-Math.floor(i);return Jt(t[s],t[(s+1)%this.n],r)}pos(t,e,i={}){let s=this.at(this.tx,t),r=this.at(this.tz,t);return i.x=this.at(this.px,t)-r*e,i.z=this.at(this.pz,t)+s*e,i.tx=s,i.tz=r,i}lim(t){let e=this.wrap(t)/this.L;return this.def.narrow&&e>this.def.log[0]&&e<this.def.log[1]?this.hw+1.8:this.bridge[Math.floor(this.wrap(t)/this.ds)%this.n]?this.hw-.4:this.hw+5.5}ramp(t,e){for(let i of this.ramps){let s=this.wrap(t-i.s);if(s<i.len&&Math.abs(e-i.d)<i.w)return Math.pow(s/i.len,1.35)*i.h}return 0}ground(t,e){let i=this.at(this.py,t),s=Math.abs(e)-this.hw;if(s<.9)return i+(s>0?.08:0)+this.ramp(t,e);let r=this.pos(t,e);return Math.min(i+.05,Jt(i,this.height(r.x,r.z),ve((s-.9)/.8,0,1)))}near(t,e){let i=1e9,s=0;for(let r=0;r<this.n;r+=3){let a=(this.px[r]-t)**2+(this.pz[r]-e)**2;a<i&&(i=a,s=r)}return[Math.sqrt(i),s]}inside(t,e){let i=!1;for(let s=0,r=this.n-4;s<this.n;r=s,s+=4){let a=this.pz[s],o=this.pz[r];a>e!=o>e&&t<(this.px[r]-this.px[s])*(e-a)/(o-a)+this.px[s]&&(i=!i)}return i}terrain(){let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let c=0;c<this.n;c++)t=Math.min(t,this.px[c]),e=Math.max(e,this.px[c]),i=Math.min(i,this.pz[c]),s=Math.max(s,this.pz[c]);this.cx=(t+e)/2,this.cz=(i+s)/2;let r=this.size=Math.max(e-t,s-i)+320,a=this.G=Math.round(r/3.1);this.cell=r/a,this.ox=this.cx-r/2,this.oz=this.cz-r/2;let o=a+1;this.h=new Float32Array(o*o),this.dist=new Float32Array(o*o);let l=this.hw,f=this.n,{px:d,py:p,pz:x}=this;for(let c=0;c<o;c++)for(let h=0;h<o;h++){let m=this.ox+h*this.cell,u=this.oz+c*this.cell,g=1e9,_=0,S=0;for(let b=0;b<f;b+=3){let E=(d[b]-m)**2+(x[b]-u)**2;if(E<g&&(g=E),this.ov[b])continue;let T=1/((E+4)*(E+4)*(E+4));_+=T,S+=T*p[b]}let M=Math.sqrt(g),w=M<170&&this.inside(m,u),y=this.def.base(m,u,M,w),v=Jt(S/_-.42,y,oe(l+7,l+34,M));if(this.def.water){let b=this.def.water(m,u);b>0&&(v=Jt(v,Math.min(v,this.def.deep??-3.2),oe(0,1,b)))}this.h[c*o+h]=v,this.dist[c*o+h]=w?-M:M}}height(t,e){let i=ve((t-this.ox)/this.cell,0,this.G-.001),s=ve((e-this.oz)/this.cell,0,this.G-.001),r=i|0,a=s|0,o=i-r,l=s-a,f=this.G+1,d=this.h[a*f+r],p=this.h[a*f+r+1],x=this.h[a*f+f+r],c=this.h[a*f+f+r+1];return o+l<1?d+(p-d)*o+(x-d)*l:c+(x-c)*(1-o)+(p-c)*(1-l)}dst(t,e){let i=ve(Math.round((t-this.ox)/this.cell),0,this.G),s=ve(Math.round((e-this.oz)/this.cell),0,this.G);return this.dist[s*(this.G+1)+i]}under(t,e){let i=1e9;for(let s=0;s<this.n;s++)this.ov[s]||(i=Math.min(i,(this.px[s]-t)**2+(this.pz[s]-e)**2));return Math.sqrt(i)}under2(t){if(!this.def.over)return 99;let e=this.pos(t,0),i=1e9,s=Math.floor(this.wrap(t)/this.ds);for(let r=0;r<this.n;r++)this.ov[r]!==this.ov[s]&&(i=Math.min(i,Math.hypot(this.px[r]-e.x,this.pz[r]-e.z)));return i}cross(){let t=[];if(this.def.over){for(let e=0;e<this.n;e++)if(this.ov[e])for(let i=0;i<this.n;i++)!this.ov[i]&&Math.hypot(this.px[e]-this.px[i],this.pz[e]-this.pz[i])<2&&t.push([(e/this.n).toFixed(3),(i/this.n).toFixed(3),(this.py[e]-this.py[i]).toFixed(1)].join("/"))}return t}check(){let t=1e9,e=1e9;for(let i=0;i<this.n;i++){t=Math.min(t,1/Math.abs(this.k[i]));for(let s=i+40;s<this.n;s+=2)this.n-(s-i)>40&&!this.ov[i]&&!this.ov[s]&&(e=Math.min(e,Math.hypot(this.px[i]-this.px[s],this.pz[i]-this.pz[s])))}return{L:this.L|0,minR:t|0,near:e|0,bridge:this.bridge.reduce((i,s)=>i+s,0)*this.ds|0}}},wi=(n,t,e,i,s,r,a=.35)=>{let o=Math.hypot((n-e)/s,(t-i)/r);return ve((1-o)/a,0,1)},id=[48,64],rd={id:"jungle",cliff:[70,232],frogs:[[.2,1],[.25,-1],[.44,-1],[.488,1],[.985,-1],[.985,1]],name:"Junglebaan",hw:6.8,temple:id,fall:[142,239,13,35],pts:[[0,70,5],[0,-10,5],[12,-90,7],[60,-138,12],[128,-134,18],[168,-84,20],[142,-28,14],[98,8,10],[114,62,7],[176,84,5.4],[198,142,4],[148,184,3.6],[76,172,4],[22,142,5]],base:(n,t,e,i)=>{let s=i?4.5+Ae(n*.02+3,t*.02+8)*7:5+Ae(n*.016+13,t*.016+2)*12+oe(46,150,e)*(10+Ae(n*.02+5,t*.02)*44),r=Math.hypot(n-id[0],t-id[1]);s=Jt(5.5,s,oe(26,38,r));let a=oe(0,1,ve((n-58)/26,0,1))*oe(0,1,ve((262-n)/40,0,1));return Jt(s,35+Ae(n*.05,t*.05)*7,oe(233,243,t+Ae(n*.07,3)*9-4)*a)},water:(n,t)=>Math.max(wi(n,t,132,208,76,48)*(t<241?1:0),wi(n,t,44,9,23,17)),ramps:[[.262,0],[.415,1.5]],pads:[[.055,-2.2],[.345,2.5],[.6,0],[.905,2]],boxes:[.15,.385,.64,.93],log:[.105,.14],arches:[.215,.235,.452,.472]},Q_=[[46,20,20],[-62,-62,24],[-112,62,17],[62,110,26],[-40,112,18],[-215,-120,24],[-100,-205,26],[95,-60,30],[-230,70,28],[-120,148,15],[-20,-190,22],[-235,230,26],[40,215,30],[-112,2,9]],w0=(n,t,e=Q_)=>{let i=0;for(let[s,r,a]of e){let o=Math.hypot(n-s,t-r)/a;o<1.7&&(i+=o<1?(o*o-1)*a*.24+a*.085:a*.085*Math.pow(1-(o-1)/.7,2))}return i},E0={id:"ruimte",kloof:[-112,224],hw:7,grav:13.5,deep:-30,narrow:!0,pts:[[0,70,9],[0,-20,9],[-14,-95,11],[-64,-148,16],[-138,-146,23],[-176,-88,22],[-150,-28,15],[-84,8,10],[-76,62,8],[-128,98,11],[-190,122,16],[-206,178,18],[-152,226,16],[-76,216,12],[-16,164,9]],base:(n,t,e)=>6+Ae(n*.018+4,t*.018+9)*7+w0(n,t)+oe(40,90,e)*Ae(n*.03,t*.03+3)*18-oe(95,165,e)*70,water:(n,t)=>wi(n,t,-112,224,46,46,.28),ramps:[[.085,0],[.455,-1.5],[.9,0]],pads:[[.14,2.2],[.4,-2],[.66,0],[.965,-2]],boxes:[.115,.345,.6,.86],log:[.225,.295]},T0={id:"snoep",hw:6.8,narrow:!0,pts:[[0,60,5],[0,-25,5],[24,-92,9],[84,-122,16],[142,-92,20],[138,-34,15],[104,14,9],[138,58,7],[204,62,6],[250,104,5],[236,162,4.6],[170,190,4.6],[112,172,6],[80,134,9],[44,146,8],[12,118,6]],base:(n,t,e)=>{let i=5+3.2*Math.sin(n*.045+1)*Math.cos(t*.04)+Ae(n*.02,t*.02)*5,s=oe(34,100,e);return i+s*(9+11*Math.sin(n*.05)*Math.sin(t*.045+2)+Ae(n*.02+7,t*.02)*20)},water:(n,t)=>Math.max(wi(n,t,207,182,50,34),wi(n,t,52,-22,26,30)),ramps:[[.49,0],[.77,1.2]],pads:[[.06,2.2],[.4,-2.2],[.7,0],[.93,-1.5]],boxes:[.14,.375,.55,.84],log:[.175,.235]},A0={id:"zee",kloof:[-56,232],hw:7,grav:16,deep:-24,narrow:!0,pts:[[0,66,6],[0,-24,6],[-26,-88,5],[-86,-112,8],[-134,-76,13],[-176,-42,18],[-224,-10,18],[-228,52,13],[-178,88,9],[-122,66,7],[-82,88,5],[-92,148,6],[-84,206,8],[-28,228,9],[18,186,8],[14,126,6]],base:(n,t,e)=>4+Ae(n*.022+2,t*.022)*6+Math.sin(n*.09+Ae(n*.03,t*.03)*6)*.5+oe(34,110,e)*(3+Math.pow(Ae(n*.032+9,t*.032),1.6)*58),water:(n,t)=>wi(n,t,-56,232,42,36,.3),ramps:[[.33,0],[.55,1.5]],pads:[[.07,-2.2],[.44,2],[.68,-1],[.94,1.5]],boxes:[.15,.4,.6,.9],log:[.235,.31]},sd=[62,-18],R0={id:"mist",auto:1,hw:6.8,temple:sd,fall:[-112,243,13,35],cliff:[-186,-38],frogs:[[.985,-1],[.985,1],[.3,1],[.55,-1]],pts:[[0,70,5],[0,-10,5],[-14,-84,8],[-58,-132,14],[-120,-128,20],[-146,-76,23],[-112,-26,17],[-62,12,11],[-72,64,7],[-126,76,6],[-184,104,5],[-184,164,4],[-122,196,3.6],[-52,188,4],[-10,140,5]],base:(n,t,e,i)=>{let s=i?4+Ae(n*.021+6,t*.021+1)*8:5+Ae(n*.016+33,t*.016+7)*13+oe(46,150,e)*(8+Ae(n*.02+1,t*.02+9)*46);s=Jt(5.5,s,oe(26,38,Math.hypot(n-sd[0],t-sd[1])));let r=oe(0,1,ve((n+206)/30,0,1))*oe(0,1,ve((-18-n)/30,0,1));return Jt(s,35+Ae(n*.05+4,t*.05)*7,oe(233,243,t+Ae(n*.07+9,3)*9-4)*r)},water:(n,t)=>Math.max(wi(n,t,-114,212,72,46)*(t<241?1:0),wi(n,t,-34,92,18,16)),ramps:[[.335,0],[.5,-1.5]],pads:[[.05,2.2],[.42,-2.2],[.63,0],[.915,2]],boxes:[.13,.36,.6,.9],log:[.155,.2],arches:[.27,.285,.455,.47]},ty=[[46,10,20],[70,110,28],[-60,-60,20],[-210,-110,26],[-60,-190,24],[-290,20,30],[-190,55,14],[-200,190,30],[60,210,26],[95,-90,30],[-110,40,11],[-280,140,22]],C0={id:"ijs",haz:[[.15,.75],[.44,-.9],[.73,.8]],auto:1,hw:7,grav:13.5,deep:-30,narrow:!0,kloof:[-62,92],pts:[[0,70,9],[0,-24,9],[-20,-94,10],[-78,-136,13],[-136,-110,12],[-150,-50,9],[-150,20,8],[-160,88,9],[-206,118,12],[-250,76,16],[-238,10,20],[-186,-22,22],[-118,-16,21],[-74,24,17],[-64,88,13],[-66,150,10],[-54,188,9],[-26,200,9],[-5,172,9],[0,122,9]],base:(n,t,e)=>6+Ae(n*.018+14,t*.018+2)*8+w0(n,t,ty)+oe(40,90,e)*Math.pow(Ae(n*.03+8,t*.03),1.5)*34-oe(95,165,e)*70,water:(n,t)=>wi(n,t,-62,92,42,36,.28),ramps:[[.1,0],[.42,1.5]],pads:[[.055,2.2],[.33,-2],[.56,0],[.9,2]],boxes:[.125,.345,.53,.82],log:[.185,.245],over:[.617,.692]},I0={id:"feest",auto:1,hw:6.8,narrow:!0,pts:[[0,62,5],[0,-26,5],[16,-96,8],[66,-138,13],[128,-132,13],[160,-82,9],[162,-16,7],[166,52,7],[206,96,8],[252,70,11],[254,6,15],[206,-26,18],[140,-24,19],[86,0,15],[72,58,10],[104,112,7],[94,170,6],[40,182,6],[6,132,6]],base:(n,t,e)=>{let i=5+3.2*Math.sin(n*.045+2)*Math.cos(t*.04+1)+Ae(n*.02+5,t*.02)*5,s=oe(34,100,e);return i+s*(9+11*Math.sin(n*.05+2)*Math.sin(t*.045)+Ae(n*.02+1,t*.02+7)*20)},water:(n,t)=>Math.max(wi(n,t,100,110,34,24),wi(n,t,-44,-60,26,30)),ramps:[[.3,0],[.87,-1.2]],pads:[[.06,-2.2],[.33,2.2],[.645,0],[.94,1.5]],boxes:[.14,.345,.62,.85],log:[.125,.175],over:[.597,.668]},P0={id:"diep",auto:1,hw:7,grav:16,deep:-24,narrow:!0,kloof:[168,12],pts:[[0,70,6],[0,-26,6],[-18,-92,7],[-4,-150,10],[50,-180,14],[108,-156,18],[118,-100,17],[86,-50,12],[96,0,7],[150,16,6],[206,4,6],[252,44,8],[244,108,13],[186,134,16],[126,100,13],[78,120,9],[64,176,7],[22,182,6],[2,130,6]],base:(n,t,e)=>4+Ae(n*.022+12,t*.022+4)*6+Math.sin(n*.09+Ae(n*.03+4,t*.03)*6)*.5+oe(34,110,e)*(4+Math.pow(Ae(n*.032+2,t*.032+8),1.5)*62),water:(n,t)=>wi(n,t,168,12,42,40,.3),ramps:[[.25,0],[.685,-1.5]],pads:[[.07,2.2],[.455,-2],[.66,1],[.935,-1.5]],boxes:[.14,.4,.63,.88],log:[.255,.325]};var Ke=n=>new Gt(n),ad={dag:{name:"Ochtend",top:"#1f86d8",mid:"#6cc4ee",hor:"#d3eddb",sun:"#fff1cc",sunI:3.9,dir:[-.78,.6,-.2],hemiS:"#bfe6ff",hemiG:"#5f7a35",hemiI:.75,env:.75,fog:"#bfe3d4",fogD:.0031,cloud:"#ffffff",cloudD:"#a9c9dc",cov:.5,water:"#0f8f8c",deep:"#05484f",exp:1,bloom:.35,rays:.5,sat:1.14},avond:{name:"Zonsondergang",top:"#37407f",mid:"#e07a5f",hor:"#ffcf8f",sun:"#ffdcb0",sunI:4,dir:[-.72,.34,-.6],hemiS:"#ffe0cc",hemiG:"#6a6a3a",hemiI:1,env:.95,fog:"#f2bf92",fogD:.0034,cloud:"#ffd0a0",cloudD:"#a8567a",cov:.56,water:"#3a7f86",deep:"#16303f",exp:1.1,bloom:.55,rays:.6,sat:1},nacht:{name:"Vuurvliegnacht",top:"#050d2c",mid:"#12315f",hor:"#2b6a7c",sun:"#9cc4ff",sunI:3,dir:[-.5,.55,-.66],hemiS:"#4f7fc0",hemiG:"#16303a",hemiI:1.5,env:1.3,fog:"#1b4a5c",fogD:.0042,cloud:"#3f6790",cloudD:"#0d1f40",cov:.42,water:"#0b4a5e",deep:"#041a2c",exp:1.45,bloom:.9,rays:0,sat:1.12,night:1},ruimte:{name:"Ruimte",space:1,planet:[.34,.3,-.86],top:"#7a3bd0",mid:"#d03a8a",hor:"#060818",sun:"#fff3e0",sunI:3.6,dir:[.62,.55,.56],hemiS:"#8fa0ff",hemiG:"#6a4a90",hemiI:1.15,env:1,fog:"#1a1440",fogD:.0011,cov:0,exp:1.15,bloom:.75,rays:0,sat:1.12},snoep:{name:"Snoepwereld",top:"#5aa8f0",mid:"#a9dcff",hor:"#ffe3ee",sun:"#fff0d8",sunI:3.5,dir:[-.6,.66,.44],hemiS:"#dff0ff",hemiG:"#f0a8b8",hemiI:.75,env:.7,fog:"#ffdcea",fogD:.003,cloud:"#ffffff",cloudD:"#ffb6d6",cov:.55,exp:.88,bloom:.28,rays:0,sat:1.12},mist:{name:"Mistvallei",mist:1,top:"#7fb2c4",mid:"#c6dccb",hor:"#fbe9bf",sun:"#ffeeb8",sunI:3.7,dir:[.7,.5,-.52],hemiS:"#e0f0e6",hemiG:"#6a7a3a",hemiI:1,env:.85,fog:"#dbe6cb",fogD:.0066,cloud:"#fffbe8",cloudD:"#b4ccc4",cov:.62,water:"#2f8f80",deep:"#0c4a4a",exp:1.02,bloom:.45,rays:.75,sat:1.12},ijs:{name:"IJsmaan",space:1,planet:[-.5,.34,-.8],top:"#1f9ad0",mid:"#2a6ae0",hor:"#04101c",sun:"#e4f4ff",sunI:3.3,dir:[-.55,.58,.6],hemiS:"#a8dcff",hemiG:"#6a9ac0",hemiI:1.5,env:1.15,fog:"#123a58",fogD:.0022,cov:0,exp:1.05,bloom:.7,rays:0,sat:1.12},feest:{name:"Taartenfeest",top:"#2a2070",mid:"#a04aa8",hor:"#ffa08a",sun:"#ffc0c8",sunI:2.5,dir:[-.5,.5,.7],hemiS:"#b49cff",hemiG:"#d0709a",hemiI:1.25,env:.85,fog:"#a4609c",fogD:.0036,cloud:"#ff9ac0",cloudD:"#4a2f90",cov:.44,exp:1.12,bloom:.75,rays:0,sat:1.14},diep:{name:"Diepzee",sea:1,top:"#2a7fb0",mid:"#0f3f80",hor:"#0a2050",sun:"#9fd8ff",sunI:2.3,dir:[-.34,.9,.28],hemiS:"#6fa8e0",hemiG:"#6a5ab0",hemiI:2.1,env:.8,fog:"#0c2c62",fogD:.01,cov:0,exp:1.3,bloom:.8,rays:.28,sat:1.16},zee:{name:"Onderwater",sea:1,top:"#8ff0ea",mid:"#1f9fc4",hor:"#0f6fa0",sun:"#fff6e6",sunI:3.3,dir:[-.34,.9,.28],hemiS:"#d4e8f0",hemiG:"#8a7a80",hemiI:1.25,env:.5,fog:"#1380ae",fogD:.0095,cov:0,exp:1.1,bloom:.5,rays:.5,sat:1.14}},ey=`float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.07+3.1;a*=.5;}return s;}`;function od(n,t,e){let i=new U(...t.dir).normalize(),s=new te(new Dn(50,48,32),new Ue({side:On,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:Ke(t.top)},b:{value:Ke(t.mid)},c:{value:Ke(t.hor)},s:{value:Ke(t.sun)},d:{value:i},w:{value:Ke(t.cloud)},e:{value:Ke(t.cloudD)},cov:{value:t.cov},nt:{value:t.night?1:0},gr:{value:Ke(t.hemiG).multiplyScalar(.5)},disc:{value:e?1:.25},md:{value:t.space?1:t.sea?2:0},pd:{value:new U(...t.planet||[0,1,0]).normalize()}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b,c,s,d,w,e,gr;uniform float cov,nt,disc,md;uniform vec3 pd;${ey}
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
  col=mix(col,gr,smoothstep(0.,-.12,y));gl_FragColor=vec4(col,1.);}`})),r=new $i;r.add(s);let a=new _r(e?1024:128,{type:Xn,generateMipmaps:!0,minFilter:bi});return new zs(.1,100,a).update(n,r),s.geometry.dispose(),s.material.dispose(),a}function ny(){let t=document.createElement("canvas");t.width=512*4,t.height=512*2;let e=t.getContext("2d"),i=Ye(5),s=(d,p,x,c,h,m,u,g=1)=>{e.save(),e.translate(d,p),e.rotate(h);let _=e.createLinearGradient(0,-c,0,c);if(_.addColorStop(0,m),_.addColorStop(.5,u),_.addColorStop(.52,m),_.addColorStop(1,u),e.fillStyle=_,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(x*.25,-c*1.25,x*.75,-c,x,0),e.bezierCurveTo(x*.75,c,x*.25,c*1.25,0,0),e.fill(),g){e.strokeStyle="rgba(255,255,235,.35)",e.lineWidth=Math.max(1,c*.07),e.beginPath(),e.moveTo(0,0),e.lineTo(x*.95,0);for(let S=1;S<7;S++){let M=S/7.5*x,w=c*.62*Math.sin(S/7.5*Math.PI);e.moveTo(M,0),e.lineTo(M+x*.1,-w),e.moveTo(M,0),e.lineTo(M+x*.1,w)}e.stroke()}e.restore()},r=d=>`hsl(0,0%,${d}%)`,a=(d,p)=>{e.save(),e.translate(d%4*512,(d>>2)*512),e.beginPath(),e.rect(2,2,508,508),e.clip(),p(),e.restore()};a(0,()=>{for(let d=0;d<64;d++){let p=1-d/64,x=i()*Mt,c=p*512*.34,h=60+34*(1-p)+i()*8-8;s(512/2+Math.cos(x)*c*.9,512/2+Math.sin(x)*c*.9,512*(.15+i()*.05),512*.042,x+(i()-.5)*1.1,r(h),r(h-15),0)}}),a(1,()=>{e.strokeStyle=r(55),e.lineWidth=9,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.95,512/2),e.stroke();for(let d=0;d<27;d++){let p=d/27,x=512*(.05+p*.9),c=512*.45*Math.pow(Math.sin(Math.PI*(.12+p*.86)),.7)*(1-p*.25);for(let h of[-1,1])s(x,512/2,c,512*.02,h*(1.2-p*.5),r(92-i()*12),r(74),0)}}),a(2,()=>{s(0,512/2,512*.99,512*.36,0,r(93),r(76))}),a(3,()=>{for(let d=0;d<34;d++){let p=512*(.2+i()*.6),x=p+(p-512/2)*(.5+i()*.6),c=512*(.45+i()*.5),h=e.createLinearGradient(0,512,0,512-c);h.addColorStop(0,r(42)),h.addColorStop(1,r(96)),e.fillStyle=h,e.beginPath(),e.moveTo(p-9,512),e.quadraticCurveTo(p-3,512-c*.6,x,512-c),e.quadraticCurveTo(p+9,512-c*.5,p+10,512),e.fill()}}),a(4,()=>{e.fillStyle=r(86),e.beginPath(),e.moveTo(6,512/2),e.bezierCurveTo(512*.02,512*.02,512*.55,-512*.02,512*.97,512/2),e.bezierCurveTo(512*.55,512*1.02,512*.02,512*.98,6,512/2),e.fill(),e.globalCompositeOperation="destination-out";for(let d of[-1,1])for(let p=0;p<6;p++){let x=512*(.16+p*.125);e.beginPath(),e.moveTo(x+512*.03,512/2+d*512*.1),e.quadraticCurveTo(x+512*.11,512/2+d*512*.3,x+512*.2,512/2+d*512*.55),e.lineTo(x+512*.25,512/2+d*512*.55),e.quadraticCurveTo(x+512*.13,512/2+d*512*.28,x+512*.03,512/2+d*512*.1),e.fill()}e.globalCompositeOperation="source-over",e.strokeStyle="rgba(255,255,240,.5)",e.lineWidth=8,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.9,512/2),e.stroke(),e.lineWidth=3,e.beginPath();for(let d of[-1,1])for(let p=0;p<6;p++){let x=512*(.1+p*.125);e.moveTo(x,512/2),e.quadraticCurveTo(x+512*.06,512/2+d*512*.2,x+512*.13,512/2+d*512*.34)}e.stroke()}),a(5,()=>{for(let d=0;d<2;d++)for(let p=0;p<5;p++)s(512/2,512/2,512*(.46-d*.14),512*(.15-d*.04),p/5*Mt+d*.6-.3,r(97),r(80+d*8));e.fillStyle="#ffd23c",e.beginPath(),e.arc(512/2,512/2,512*.075,0,Mt),e.fill()}),a(6,()=>{e.strokeStyle=r(45),e.lineWidth=10,e.beginPath(),e.moveTo(0,512/2);for(let d=0;d<=20;d++)e.lineTo(d*512/20,512/2+Math.sin(d*1.1)*10);e.stroke();for(let d=0;d<26;d++)s(d/26*512,512/2,512*.14,512*.045,(d%2?1:-1)*(.8+i()*.6),r(90-i()*14),r(68),0)}),a(7,()=>{e.strokeStyle=r(80),e.lineWidth=12,e.beginPath(),e.moveTo(0,512/2),e.lineTo(512*.97,512/2),e.stroke();for(let d=0;d<46;d++){let p=d/46,x=512*(.03+p*.94),c=512*.5*Math.pow(Math.sin(Math.PI*(.16+p*.8)),.6);for(let h of[-1,1])s(x,512/2,c,512*.013,h*(1.15-p*.6)+(i()-.5)*.08,r(95-i()*14),r(72),0)}});let o=e.getImageData(0,0,t.width,t.height),l=o.data;for(let d=0;d<l.length;d+=4)l[d+3]<8&&(l[d]=l[d+1]=l[d+2]=190,l[d+3]=0);let f=new xs(new Uint8Array(l.buffer),t.width,t.height);return f.colorSpace=Nn,f.magFilter=Rn,f.minFilter=bi,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var zi=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}strip(t,e,i,s,r={}){let a=this.p.length/3,o=i%4/4,l=(i>>2)/2,f=Ke(s),d=t.length,p=.004;return t.forEach((x,c)=>{let h=c/(d-1),m=r.side,u=r.nor?r.nor(x,h):[0,1,0];for(let g of[-1,1]){let _=e*(r.wf?r.wf(h):1)/2,S=(r.fold||0)*_,M=x[0]+m[0]*g*_,w=x[1]+m[1]*g*_-S,y=x[2]+m[2]*g*_;this.p.push(M,w,y),this.n.push(...u),this.u.push(o+p+h*(.25-2*p),l+2*p+(g*.5+.5)*(.5-4*p));let v=r.sh?r.sh(h,w):1;this.c.push(f.r*v,f.g*v,f.b*v)}c&&this.i.push(a+c*2-2,a+c*2-1,a+c*2,a+c*2-1,a+c*2+1,a+c*2)}),this}geo(){let t=new xe,e=(i,s,r)=>t.setAttribute(i,new Vt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("color",this.c,3),t.setIndex(this.i),t}};function Ao(n,t,e,i,s,r,a,o,l,f){let d=Ke(l);for(let p=0;p<a;p++){let x=1-2*(p+.5)/a*.86,c=p*2.39996+o(),h=Math.sqrt(Math.max(0,1-x*x)),m=[Math.cos(c)*h,x,Math.sin(c)*h],u=.74+o()*.26,g=[t+m[0]*s*u,e+m[1]*r*u,i+m[2]*s*u],_=new U(...m).addScaledVector(new U(o()-.5,o()-.5,o()-.5),1.1).normalize(),S=new U(o()-.5,o()-.5,o()-.5).cross(_).normalize(),M=_.clone().cross(S),w=f*(.8+o()*.5),y=.42+.58*oe(-1,.9,x)+(o()-.5)*.16,v=d.clone().offsetHSL((o()-.5)*.035,0,(o()-.5)*.03),b=new U(m[0],m[1]+.45,m[2]).normalize().toArray();n.strip([[g[0]-S.x*w/2,g[1]-S.y*w/2,g[2]-S.z*w/2],[g[0]+S.x*w/2,g[1]+S.y*w/2,g[2]+S.z*w/2]],w,0,v,{side:M.toArray(),nor:()=>b,sh:()=>y})}}var Qc=(n,t,e,i,s=0,r=5,a=0)=>{let o=[];for(let l=0;l<=r;l++){let f=l/r;o.push([Math.cos(n)*(a+t*f*(1-.18*f)),s+e*Math.sin(f*1.7)-i*f*f,Math.sin(n)*(a+t*f*(1-.18*f))])}return o},tf=n=>(t,e)=>{let i=[Math.cos(n)*(.2+e*.5),1,Math.sin(n)*(.2+e*.5)],s=Math.hypot(...i);return i.map(r=>r/s)};function iy(){let n=Ye(11),t={},e=(s,r,a,o=0)=>{let l=new wt,f=Ye(a);l.add(Ht([[0,-1,0],[o*.1,s*.35,.2],[o*.5,s*.7,-.2],[o,s,0]],r,10,9),"#8a7156","bark",[0,0,0],[0,0,0],1,(d,p)=>.55+.5*oe(0,s,p));for(let d=0;d<6;d++){let p=d/6*Mt+f();l.add(Ht([[Math.cos(p)*r*.5,2.7,Math.sin(p)*r*.5],[Math.cos(p)*r*1.5,.9,Math.sin(p)*r*1.5],[Math.cos(p)*r*3.1,-.5,Math.sin(p)*r*3.1]],r*.42,6,6),"#7c654c","bark",[0,0,0],[0,0,0],1,(x,c)=>.5+.3*oe(0,3,c))}for(let d=0;d<4;d++){let p=d/4*Mt+f()*1.5,x=s*(.66+f()*.2);l.add(Ht([[o*.5,x,0],[o*.6+Math.cos(p)*1.9,x+1.7,Math.sin(p)*1.9],[o+Math.cos(p)*3.4,x+2.5,Math.sin(p)*3.4]],r*.34,5,6),"#7c654c","bark")}return l.geos().bark};for(let s=0;s<3;s++){let r=[12,15.5,10][s],a=[1,-1.2,.6][s],o=new zi,l=["#4f9a34","#3b8a3f","#6fae37"][s];Ao(o,a,r+1,0,4.1,2.7,44,n,l,3);for(let f=0;f<5;f++){let d=f/5*Mt+s;Ao(o,a+Math.cos(d)*3.6,r-.7+n()*1.6,Math.sin(d)*3.6,2.7,1.9,19,n,l,2.6)}for(let f=0;f<7;f++){let d=n()*Mt,p=2+n()*3.6,x=a+Math.cos(d)*p,c=Math.sin(d)*p,h=3+n()*5;o.strip([0,1,2,3].map(m=>[x+Math.sin(m)*.15,r-.5-h*m/3,c]),.75,6,"#5f9b3c",{side:[Math.cos(d+1.5),0,Math.sin(d+1.5)],nor:()=>[Math.cos(d)*.8,.6,Math.sin(d)*.8],sh:()=>.75})}t["boom"+s]=[["bark",e(r,[.62,.8,.5][s],s+3,a)],["leaf",o.geo()]]}for(let s=0;s<2;s++){let r=[8.5,11][s],a=new wt,o=new zi,l=[1.6,-1.9][s];a.add(Ht([[0,-.6,0],[l*.15,r*.4,0],[l*.55,r*.75,0],[l,r,0]],.27,12,8),"#a58a66","bark",[0,0,0],[0,0,0],1,(f,d)=>(.7+.3*oe(0,r,d))*(Math.sin(d*9)>.5?.72:1));for(let f=0;f<4;f++)a.add(L(8),"#8a5a2c","bark",[l+Math.cos(f*1.6)*.36,r-.35,Math.sin(f*1.6)*.36],[0,0,0],.26);for(let f=0;f<13;f++){let d=f/13*Mt+f%2*.1,p=f%2;o.strip(Qc(d,4.6+n(),p?2.3:1.1,p?3.1:4.1,r,6).map(x=>[x[0]+l,x[1],x[2]]),2.5,7,f%3?"#63a83a":"#83bd46",{side:[-Math.sin(d),0,Math.cos(d)],nor:tf(d),fold:.25,sh:x=>.62+x*.45})}t["palm"+s]=[["bark",a.geos().bark],["leaf",o.geo()]]}let i=new zi;for(let s=0;s<11;s++){let r=s/11*Mt+n()*.3;i.strip(Qc(r,1.9+n()*.6,1.5,.9,0,5),.95,1,s%2?"#5aa83c":"#3f9138",{side:[-Math.sin(r),0,Math.cos(r)],nor:tf(r),fold:.18,sh:a=>.4+a*.7})}t.varen=[["leaf",i.geo()]],i=new zi;for(let s=0;s<9;s++){let r=s/9*Mt+n()*.4;i.strip(Qc(r,2.2+n()*.9,2.7+n()*.6,1.1,0,6),1.05,2,s%3?"#55ad3f":"#8cc63f",{side:[-Math.sin(r),0,Math.cos(r)],nor:tf(r),fold:.3,sh:a=>.38+a*.7})}t.blad=[["leaf",i.geo()]],i=new zi;for(let s=0;s<8;s++){let r=s/8*Mt+n()*.5,a=.7+n()*1.1,o=Qc(r,1.5,a,.35,0,3,.3);i.strip([o[1],o[2],o[3]].map((l,f)=>[l[0]*(1+f*.25),l[1],l[2]*(1+f*.25)]),1.5,4,s%2?"#2f9a55":"#46ab4c",{side:[-Math.sin(r),0,Math.cos(r)],nor:tf(r),fold:.12,sh:l=>.55+l*.5})}t.gaten=[["leaf",i.geo()]],i=new zi,Ao(i,0,.8,0,1.5,1.1,26,n,"#4c9a3a",1.5),t.struik=[["leaf",i.geo()]],i=new zi,Ao(i,0,.7,0,1.3,1,20,n,"#3f8f3a",1.35);for(let s=0;s<11;s++){let r=s*2.4,a=.35+.65*(s*.37%1),o=Math.sqrt(1-a*a*.7),l=Math.cos(r)*1.5*o,f=Math.sin(r)*1.5*o,d=.7+a*1.15,p=.34;i.strip([[l-Math.sin(r)*p,d,f+Math.cos(r)*p],[l+Math.sin(r)*p,d,f-Math.cos(r)*p]],p*2,5,"#ffffff",{side:[-Math.cos(r)*.6,.8,-Math.sin(r)*.6],nor:()=>[Math.cos(r)*.6,.7,Math.sin(r)*.6],sh:()=>1.15})}t.bloem=[["leaf",i.geo()]],i=new zi;for(let s=0;s<3;s++){let r=s/3*Math.PI,a=.55,o=i.p.length/3;for(let[l,f]of[[-a,0],[a,0],[-a,.72],[a,.72]]){i.p.push(Math.cos(r)*l,f-.04,Math.sin(r)*l),i.n.push(0,1,0);let d=Ke("#6bb040"),p=f?1.1:.45;i.c.push(d.r*p,d.g*p,d.b*p),i.u.push(.75+.004+(l/a*.5+.5)*.242,f?.01:.49)}i.i.push(o,o+1,o+2,o+1,o+3,o+2)}return t.gras=[["leaf",i.geo()]],i=new zi,Ao(i,0,0,0,6.5,4.6,40,n,"#3f8a37",6.2),t.ver=[["leaf",i.geo()]],t}function ld(n,t,e){let i=new tn,s=t,r=Ye(s.mist?78:77),a=To(),o=[],l=[],f=new U(...s.dir).normalize(),d=I=>{I.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+I.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),I.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;
`+I.fragmentShader,I.uniforms.uN={value:a.noise}},p=ny(),x=jc(new Te({map:p,vertexColors:!0,side:Le,alphaTest:.42,roughness:.62,envMapIntensity:.8}),.035,!1);x.alphaToCoverage=!0;let c=x.onBeforeCompile;x.onBeforeCompile=I=>{c(I),I.uniforms.uSun={value:f},I.uniforms.uSC={value:Ke(s.sun).multiplyScalar(s.sunI*.075)},I.fragmentShader=`uniform vec3 uSun,uSC;
`+I.fragmentShader.replace("#include <normal_fragment_begin>",me.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - 1\.0/,"1.0")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {vec3 vs=normalize((viewMatrix*vec4(uSun,0.)).xyz);float bk=pow(max(dot(normalize(vViewPosition),-vs),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSC*(.35+bk*3.2);}`)},x.customProgramCacheKey=()=>"leaf";let h=new Te({vertexColors:!0,roughness:.95});h.onBeforeCompile=I=>{d(I),I.fragmentShader=I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float bn=texture2D(uN,vec2((vW.x+vW.z)*.42,vW.y*.07)).r;float ms=smoothstep(.42,.62,texture2D(uN,vW.xz*.05+vW.y*.06).r+max(vWN.y,0.)*.35);diffuseColor.rgb*=.5+bn*.95;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.19,.035)*(.5+bn),ms*.75);`)},h.customProgramCacheKey=()=>"bark";let m=new Te({vertexColors:!0,roughness:.9});m.onBeforeCompile=I=>{d(I),I.fragmentShader=I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 an=abs(vWN);vec2 su=an.y>.7?vW.xz:(an.x>an.z?vW.zy:vW.xy);vec2 gq=su/vec2(2.3,1.15);gq.x+=step(1.,mod(gq.y,2.))*.5;vec2 gf=abs(fract(gq)-.5);float jt=smoothstep(.5,.455,gf.x)*smoothstep(.5,.42,gf.y);
  float n1=texture2D(uN,su*.11).r,n2=texture2D(uN,su*.5).r,id=fract(sin(dot(floor(gq),vec2(12.9,78.2)))*437.5);diffuseColor.rgb*=(.62+.5*n2)*(.84+id*.3)*mix(.42,1.,jt);
  float ms=smoothstep(.40,.66,n1*.9+max(vWN.y,0.)*.34+(1.-jt)*.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.20,.035)*(.55+n2*.9),ms*.85);`)},m.customProgramCacheKey=()=>"stone";let u={leaf:x,bark:h,stone:m,matte:gn.matte,glow:gn.glow,paint:gn.paint,metal:gn.metal,flat:gn.flat},g={},_=(I,F,N,V,B=1,q=0,J=null,j=1)=>(g[I]=g[I]||[]).push([F,N,V,B,q,J,j]),S=(I,F,N={})=>{let V={},B=N.cell||95;for(let G of g[I]||[]){let Z=Math.floor(G[0]/B)+"_"+Math.floor(G[2]/B);(V[Z]=V[Z]||[]).push(G)}let q=new se,J=new De,j=new U(0,1,0),K=new Gt;for(let G of Object.values(V))for(let[Z,Y]of F){let z=new wn(Y,u[Z],G.length);G.forEach((H,st)=>{q.compose(new U(H[0],H[1],H[2]),J.setFromAxisAngle(j,H[4]),new U(H[3],H[3]*H[6],H[3])),z.setMatrixAt(st,q),(Z!=="bark"||N.tint)&&z.setColorAt(st,K.set(H[5]||"#fff"))}),z.castShadow=N.cast!==!1,z.receiveShadow=N.recv!==!1,z.computeBoundingSphere(),i.add(z)}},M=(I,F)=>{let N=n.pos(I,F);return N.y=n.height(N.x,N.z),N};{let I=n.G+1,F=new Float32Array(I*I*3),N=new Float32Array(I*I*3),V=[],B=Ke("#4f8a2c"),q=Ke("#7fae3c"),J=Ke("#8b5f38"),j=Ke("#2f6128"),K=Ke("#8f8a78"),G=Ke("#d8bf86"),Z=new Gt,Y=(at,it)=>n.h[ve(it,0,I-1)*I+ve(at,0,I-1)];for(let at=0;at<I;at++)for(let it=0;it<I;it++){let yt=at*I+it,Bt=n.ox+it*n.cell,et=n.oz+at*n.cell,pt=n.h[yt];F[yt*3]=Bt,F[yt*3+1]=pt,F[yt*3+2]=et;let ut=Math.abs(n.dist[yt]),Dt=Math.hypot(Y(it+1,at)-Y(it-1,at),Y(it,at+1)-Y(it,at-1))/(2*n.cell);Z.copy(B).lerp(q,Ae(Bt*.05,et*.05,3)*1.1),Z.lerp(j,oe(20,60,ut)*.55),Z.lerp(J,.85*(1-oe(n.hw+.5,n.hw+3.6+Gs(Bt*.2,et*.2)*3,ut))),Z.lerp(K,oe(.75,1.35,Dt)),Z.lerp(G,1-oe(.5,1.9,pt)),pt<0&&Z.multiplyScalar(Jt(1,.35,oe(0,-3,pt))),N[yt*3]=Z.r,N[yt*3+1]=Z.g,N[yt*3+2]=Z.b,it<I-1&&at<I-1&&V.push(yt,yt+I,yt+1,yt+1,yt+I,yt+I+1)}let z=new xe;z.setAttribute("position",new Xe(F,3)),z.setAttribute("color",new Xe(N,3)),z.setIndex(V),z.computeVertexNormals();let H=new Te({vertexColors:!0,roughness:.97,envMapIntensity:.7});H.onBeforeCompile=at=>{d(at),at.fragmentShader=at.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float st=smoothstep(.75,.5,vWN.y);float la=texture2D(uN,vec2((vW.x+vW.z)*.004,vW.y*.075)).r;float vi=smoothstep(.5,.62,texture2D(uN,vec2((vW.x+vW.z)*.05,vW.y*.012)).r)*st;vec2 cu=vec2(vW.x*.7+vW.z*.7,vW.y);float na=texture2D(uN,vW.xz*.021).r,nb=mix(texture2D(uN,vW.xz*.17).r,texture2D(uN,cu*vec2(.05,.11)).r,st),nc=mix(texture2D(uN,vW.xz*.9).r,texture2D(uN,cu*.35).r,st);
   diffuseColor.rgb*=(.55+nb*.8)*(.62+nc*.72)*(.8+na*.42);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.08,.6),smoothstep(.5,.75,na)*(1.-st)*.6);diffuseColor.rgb*=mix(1.,.45+la*1.05,st);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.17,.03)*(.5+nc),vi*.9);`)};let st=new te(z,H);st.receiveShadow=!0,i.add(st)}{let I=zn(1024,1024,(z,H,st)=>{let at=Ye(3);z.fillStyle="#b67a4c",z.fillRect(0,0,H,st);for(let Bt=0;Bt<5200;Bt++){let et=at()*H,pt=at()*st,ut=1+at()*at()*16;z.fillStyle=`rgba(${at()>.5?"90,48,24":"226,172,118"},${.05+at()*.1})`;for(let Dt of[-st,0,st])z.beginPath(),z.ellipse(et,pt+Dt,ut*.8,ut*1.6,0,0,Mt),z.fill()}for(let Bt of[.31,.43,.57,.69]){let et=z.createLinearGradient((Bt-.045)*H,0,(Bt+.045)*H,0);et.addColorStop(0,"rgba(84,44,24,0)"),et.addColorStop(.5,"rgba(84,44,24,.34)"),et.addColorStop(1,"rgba(84,44,24,0)"),z.fillStyle=et,z.fillRect((Bt-.045)*H,0,.09*H,st)}for(let Bt=0;Bt<420;Bt++){let et=at()*H,pt=at()*st,ut=1.5+at()*3.5;z.fillStyle=`rgba(${at()>.4?"235,205,165":"110,74,48"},.55)`,z.beginPath(),z.arc(et,pt,ut,0,Mt),z.fill(),z.fillStyle="rgba(50,24,12,.25)",z.beginPath(),z.arc(et+1.5,pt+2,ut,0,Mt),z.fill(),z.fillStyle="rgba(236,208,170,.6)",z.beginPath(),z.arc(et,pt,ut*.8,0,Mt),z.fill()}let it=H*.068,yt=16;for(let Bt of[0,1])for(let et=0;et<yt;et++){let pt=et*st/yt,ut=Bt?H-it:0;z.fillStyle="#5a3a22",z.fillRect(ut,pt,it,st/yt),z.fillStyle=et%2?"#f6ead0":"#12a391",z.beginPath(),z.roundRect(ut+4,pt+4,it-8,st/yt-8,12),z.fill(),z.fillStyle="rgba(255,255,255,.28)",z.beginPath(),z.roundRect(ut+8,pt+7,it-20,9,5),z.fill(),z.fillStyle="rgba(0,0,0,.16)",z.beginPath(),z.roundRect(ut+6,pt+st/yt-15,it-12,9,5),z.fill()}for(let Bt of[0,1]){let et=z.createLinearGradient(Bt?H-it:it,0,Bt?H-it*1.9:it*1.9,0);et.addColorStop(0,"rgba(50,26,12,.5)"),et.addColorStop(1,"rgba(50,26,12,0)"),z.fillStyle=et,z.fillRect(Bt?H-it*1.9:it,0,it*.9,st)}}),F=[[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],N=[];for(let[z,H,st]of F)N.push(z===null?[0,H,.5]:[-n.hw+z,H,st]);for(let z=F.length-2;z>=0;z--)N.push([-N[z][0],N[z][1],1-N[z][2]]);let V=[],B=[],q=[],J=n.n,j=N.length,K=Math.round(n.L/15);for(let z=0;z<=J;z++){let H=n.pos(z*n.ds,0),st=n.py[z%J];for(let[at,it,yt]of N)V.push(H.x-H.tz*at,st+it,H.z+H.tx*at),B.push(yt,z/J*K);if(z<J&&!n.bridge[z])for(let at=0;at<j-1;at++){let it=z*j+at;q.push(it,it+1,it+j,it+1,it+j+1,it+j)}}let G=new xe;G.setAttribute("position",new Vt(V,3)),G.setAttribute("uv",new Vt(B,2)),G.setIndex(q),G.computeVertexNormals();let Z=a.normal.clone();Z.repeat.set(4,K*4),Z.needsUpdate=!0;let Y=new te(G,new Te({map:I,normalMap:Z,normalScale:new mt(.7,.7),roughness:.86,side:Le}));Y.receiveShadow=!0,i.add(Y)}{let I=new wt,F=new wt,N=[],V=Ye(9),B=["#a8774a","#96683f","#b58553","#8b5f3a"];for(let J=0;J<n.n;J++)if(n.bridge[J]){N.push(J);for(let j=0;j<2;j++){let K=(J+j*.5)*n.ds,G=n.pos(K,0),Z=n.at(n.py,K),Y=Math.atan2(G.tx,G.tz);F.add(Wt(n.hw*2+1.3,.2,.92,.04,1),B[V()*4|0],"matte",[G.x,Z-.06+V()*.03,G.z],[0,Y+(V()-.5)*.025,0],1,(z,H,st,at)=>.75+at*.25)}}let q=[];for(let J of N){if(J%3)continue;let j=J*n.ds,K=n.py[J],G=n.pos(j,0),Z=Math.atan2(G.tx,G.tz);I.add(dt(.2,.24,n.hw*2+1.4,8),"#6e4a2c","matte",[G.x,K-.32,G.z],[0,Z,Math.PI/2]);for(let Y of[-1,1]){let z=n.pos(j,Y*(n.hw+.45)),H=Math.min(n.height(z.x,z.z),K)-1,st=K+1.25-H;I.add(dt(.17,.22,st,8),"#7b5433","matte",[z.x,H+st/2,z.z]),I.add(le(.3,.28,8),"#12a391","matte",[z.x,K+1.38,z.z]),q.push([Y,J,z.x,K,z.z]),J%9===0&&(I.add(Wt(.36,.44,.36,.06,1),s.night?"#ffb648":"#ffd98a",s.night?"glow":"paint",[z.x,K+1.75,z.z]),I.add(le(.36,.26,6),"#5a3a22","matte",[z.x,K+2.1,z.z]))}}for(let J of[-1,1]){let j=q.filter(K=>K[0]===J);for(let K=0;K<j.length-1;K++){if(j[K+1][1]-j[K][1]>4)continue;let G=j[K],Z=j[K+1];for(let Y of[1.05,.55])I.add(Ht([0,.25,.5,.75,1].map(z=>[Jt(G[2],Z[2],z),Jt(G[3],Z[3],z)+Y-Math.sin(z*Math.PI)*.22,Jt(G[4],Z[4],z)]),.055,6,5),"#e0c184","matte")}}i.add(I.mesh(),F.mesh())}{let I=n.G+1,F=new Uint8Array(I*I*4);for(let J=0;J<I*I;J++)F[J*4]=ve(-n.h[J]/5*255,0,255),F[J*4+3]=255;let N=Jc(F,I);N.wrapS=N.wrapT=Kn;let V=new Te({color:"#fff",roughness:.07,metalness:0,transparent:!0,envMapIntensity:1.5,normalMap:a.normal,normalScale:new mt(.35,.35)}),B=n.def.fall;V.onBeforeCompile=J=>{J.uniforms.uT=Re,J.uniforms.uD={value:N},J.uniforms.uO={value:new He(n.ox,n.oz,n.size,0)},J.uniforms.uA={value:Ke(s.water)},J.uniforms.uB={value:Ke(s.deep)},J.uniforms.uF={value:new U(...B.slice(0,3))},J.uniforms.uN={value:a.noise},J.vertexShader=`varying vec3 vW;
`+J.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),J.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uD,uN;uniform vec4 uO;uniform vec3 uA,uB,uF;
`+J.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.045+uT*vec2(.012,.018)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.11+uT*vec2(-.02,.013)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.2,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>",`float dp=texture2D(uD,(vW.xz-uO.xy)/uO.z).r*5.;vec2 wb=(texture2D(uN,vW.xz*.05+uT*.015).rg-.5);float fn=texture2D(uN,vW.xz*.16+wb*.5+uT*vec2(.02,-.015)).r;
    float cau=pow(1.-abs(texture2D(uN,vW.xz*.09+wb+uT*.02).r-.5)*2.,9.);diffuseColor.rgb=mix(uA*1.5+vec3(.05,.07,.04),uB,smoothstep(.2,3.4,dp));diffuseColor.rgb+=cau*.16*(1.-smoothstep(.3,3.,dp));
    float sh=smoothstep(.55+.25*sin(uT*.9+vW.x*.2),.0,dp-fn*.35);float fd=length((vW.xz-uF.xy)*vec2(.62,1.));float ff=smoothstep(17.,2.,fd+fn*13.-3.)+smoothstep(.55,.9,sin(fd*.9-uT*3.2)*.5+.5)*smoothstep(30.,8.,fd)*smoothstep(.35,.6,fn)*.6;
    float fo=clamp(sh*.85+ff,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),fo);diffuseColor.a=mix(smoothstep(-.02,.9,dp)*.5+.44,1.,max(fo,smoothstep(.8,2.6,dp)));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.8,fo);")};let q=new te(new Ge(n.size*.98,n.size*.98).rotateX(-Math.PI/2),V);q.position.set(n.cx,0,n.cz),q.receiveShadow=!0,q.renderOrder=1,i.add(q)}{let[I,F,N,V]=n.def.fall,B=new Ge(N*2,1,24,30),q=B.attributes.position,J=B.attributes.uv;for(let H=0;H<q.count;H++){let st=1-J.getY(H),at=q.getX(H),it=Math.sqrt(st);q.setXYZ(H,at*(1+st*.12)+Math.sin(at*.9)*.3,Jt(V+2.2,-.4,Math.max(0,st*1.1-.1)),st<.1?Jt(9,1,st/.1):-it*6-Math.cos(at*.55)*1.1+1.5)}B.computeVertexNormals();let j=new Ue({transparent:!0,side:Le,depthWrite:!1,fog:!1,uniforms:{uT:Re,uN:{value:a.noise},a:{value:Ke(s.water).lerp(Ke("#dff6f5"),s.night?.25:.45)},l:{value:s.night?.42:1},su:{value:Ke(s.sun)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT,l;uniform sampler2D uN;uniform vec3 a,su;void main(){float t=1.-v.y;float y=sqrt(t+.02)*2.2-uT*.62;float n=texture2D(uN,vec2(v.x*2.6,y*.34)).r,k=texture2D(uN,vec2(v.x*6.,y*.55+.3)).r,q=texture2D(uN,vec2(v.x*1.1,y*.12)).r;
   float f=smoothstep(.34,.72,n*.55+k*.5+t*.16);vec3 c=mix(a*.62,mix(vec3(1.),su,.18),f);float e=smoothstep(0.,.09,v.x+n*.07-.04)*smoothstep(0.,.09,1.-v.x+k*.07-.04);gl_FragColor=vec4(c*l,e*(.72+.28*f)*smoothstep(0.,.05,t+.02)*(.82+.3*q));}`}),K=new te(B,j);K.position.set(I,0,F-1.5),K.renderOrder=2,i.add(K);let G=26,Z=new Ge(1,1),Y=new wn(Z,new Ue({transparent:!0,depthWrite:!1,uniforms:{uT:Re,l:{value:s.night?.3:.95}},vertexShader:"uniform float uT;varying vec2 v;varying float al;void main(){v=uv-.5;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float ph=fract(uT*.16+o.x*.37+o.z*.71);al=sin(ph*3.1416);o.y+=ph*9.;o.z-=ph*5.;vec4 q=modelViewMatrix*o;q.xy+=position.xy*(7.+ph*13.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float al;uniform float l;void main(){float d=smoothstep(.5,.0,length(v));gl_FragColor=vec4(vec3(l),d*d*al*.3);}"}),G),z=new se;for(let H=0;H<G;H++)Y.setMatrixAt(H,z.makeTranslation(I+(H/G-.5)*N*2.3,0,F-8-r()*4));Y.frustumCulled=!1,Y.renderOrder=3,i.add(Y);for(let H=0;H<58;H++){let st=H<30,at=st?I+(r()<.5?-1:1)*(N+1+r()*9):Jt(...n.def.cliff,r()),it=st?F-6+r()*6:F-3+r()*4,yt=st?-1+r()*V*.9:n.height(at,it)-2;_("rots"+H%3,at,yt,it,2.3+r()*3.6,r()*6,Vs(r,["#9a927e","#857f70","#aaa08a"]),1.2)}for(let H=0;H<12;H++)_("rots"+H%3,I+(r()-.5)*N*2.4,-.6,F-9-r()*9,1.1+r()*1.9,r()*6,"#7f7a6c")}let w=(I,F,N)=>n.dst(I,F)>=0?!0:Math.hypot(I-n.def.temple[0],F-n.def.temple[1])>N,y=(I,F,N)=>n.height(I,F)>.9&&Math.hypot(I-n.def.temple[0],F-n.def.temple[1])>N&&!(Math.abs(I-n.def.fall[0])<20&&F>n.def.fall[1]-14)&&Math.hypot(I-15,F-36)>0,v=I=>{let F=n.wrap(I)/n.L;return F>n.def.log[0]-.006&&F<n.def.log[1]+.006},b=I=>n.wrap(I+45)<75,E=["#ffffff","#e6ffd0","#d2f0c8","#fff3c4","#c8e8d8"],T=["#ff4f86","#ff8a2b","#ffd23c","#c65bff","#ff5d4a"];{let I=iy(),F=0,N=0,V=[];for(;N<330&&F++<9e3;){let B=r()*n.L,q=r()<.5?-1:1,J=q*(n.hw+9+Math.pow(r(),1.5)*48),j=M(B,J),K=Math.abs(n.dst(j.x,j.z));if(K<n.hw+8||!y(j.x,j.z,37)||b(B)&&K<n.hw+15||V.some(Z=>(Z[0]-j.x)**2+(Z[1]-j.z)**2<30))continue;V.push([j.x,j.z]);let G=r()<.25;_(G?"palm"+(r()*2|0):"boom"+(r()*3|0),j.x,j.y-.3,j.z,.8+r()*.55,r()*6.3,Vs(r,E),.9+r()*.3),N++}for(let B=0;B<1500;B++){let q=r()*Mt,J=60+r()*260,j=n.cx+Math.cos(q)*J,K=n.cz+Math.sin(q)*J;n.dst(j,K)<44||!y(j,K,20)||Math.abs(j-n.cx)>n.size/2-8||Math.abs(K-n.cz)>n.size/2-8||_("ver",j,n.height(j,K)+3.6+r()*2.5,K,.8+r()*.65,r()*6,Vs(r,E))}for(let B=0;B<2300;B++){let q=r()*n.L,J=r()<.5?-1:1,j=r()<.62,K=J*(n.hw+(j?6.3+r()*3:7+r()*26)),G=M(q,K),Z=Math.abs(n.dst(G.x,G.z));if(Z<n.hw+5.9||!y(G.x,G.z,25)||v(q)&&Z<16||b(q)&&Z<n.hw+12)continue;let Y=r(),z=Y<.34?"varen":Y<.56?"blad":Y<.72?"gaten":Y<.86?"struik":"bloem";_(z,G.x,G.y-.12,G.z,.75+r()*.7,r()*6.3,z==="bloem"?Vs(r,T):Vs(r,E))}for(let B=0;B<5200;B++){let q=r()*n.L,J=r()<.5?-1:1,j=J*(n.hw+1.5+Math.pow(r(),1.4)*13),K=M(q,j);Math.abs(n.dst(K.x,K.z))<n.hw+.9||!y(K.x,K.z,23)||_("gras",K.x,K.y-.05,K.z,.6+r()*.8,r()*3,Vs(r,E))}for(let B in I)S(B,I[B],{cast:B!=="gras"&&B!=="ver",cell:B==="ver"?160:95});for(let B=0;B<90;B++){let q=r()*n.L,J=r()<.5?-1:1,j=M(q,J*(n.hw+6.5+r()*9));!y(j.x,j.z,26)||Math.abs(n.dst(j.x,j.z))<n.hw+6||b(q)||_("rots"+B%3,j.x,j.y,j.z,.6+r()*1.3,r()*6,Vs(r,["#9a927e","#857f70","#aaa08a"]))}}for(let I=0;I<3;I++){let F=new wt;F.add(Ss(I+1,2),"#fff","bark",[0,0,0],[0,0,0],1,(N,V)=>.7+.3*oe(-.6,.7,V)),S("rots"+I,[["bark",F.geos().bark]],{tint:!0})}if(s.mist){let I=[["#f0483a","#fff3da"],["#ff8a3c","#fff3da"],["#8f6bff","#d8f0ff"],["#22b8a0","#f0ffd8"]],F=[];for(let q=0;q<4;q++){let J=new wt,j=Ye(q+50),[K,G]=I[q],Z=[5,6.4,4.2,7.4][q],Y=[3.2,2.7,3.6,2.9][q],z=q%2?.5:-.45,H=it=>[z*Math.sin(it*2.4),Z*it,0];J.add(Ht([0,.25,.5,.75,1].map(H),.52,14,12),"#f3e6cc","matte",[0,0,0],[0,0,0],1,(it,yt)=>.62+.38*oe(0,Z*.6,yt)),J.add(L(12),"#e6d4b0","matte",[0,.1,0],[0,0,0],[.95,.6,.95]);let[st,at]=H(1);J.add(new Dn(1,30,12,0,Mt,0,1.62),K,"paint",[st,at-.3,0],[0,0,z*-.2],[Y,Y*.72,Y]),J.add(le(Y*.97,1,30),"#ffe9c8","matte",[st,at-.55,0],[0,0,0],[1,.55,1],(it,yt,Bt)=>.72+.28*Math.abs(Math.sin(Math.atan2(Bt,it)*14))),J.add(Ot(.72,.16,18),"#fff3da","matte",[H(.72)[0],H(.72)[1],0],[Math.PI/2,0,0]);for(let it=0;it<13;it++){let yt=it*2.4,Bt=.25+Math.sqrt(it/13)*1.05,et=[Math.cos(yt)*Math.sin(Bt),Math.cos(Bt),Math.sin(yt)*Math.sin(Bt)];J.add(L(10),G,q>1?"glow":"paint",[st+et[0]*Y*.985,at-.3+et[1]*Y*.72*.985,et[2]*Y*.985],Oi(et[0],et[1]*1.35,et[2]),[Y*(.1+j()*.07),.09,Y*(.1+j()*.07)])}F.push(Object.entries(J.geos()))}let N=[],V=0,B=0;for(;V<120&&B++<4e3;){let q=r()*n.L,J=r()<.5?-1:1,j=V<46,K=M(q,J*(n.hw+(j?9+r()*18:6.6+r()*9))),G=Math.abs(n.dst(K.x,K.z));G<n.hw+(j?8.5:6.2)||!y(K.x,K.z,30)||b(q)&&G<n.hw+17||v(q)&&G<20||N.some(Z=>(Z[0]-K.x)**2+(Z[1]-K.z)**2<(j?90:14))||(N.push([K.x,K.z]),_("zw"+(r()*4|0),K.x,K.y-.3,K.z,j?1.1+r()*1.15:.16+r()*.3,r()*6.3),V++)}F.forEach((q,J)=>S("zw"+J,q))}let C=(I,...F)=>I.add(F[0],F[1],"stone",F[2],F[3],F[4]),O=I=>{let F=I.geos(),N=new tn;for(let V in F){let B=new te(F[V],u[V]);B.castShadow=V!=="glow",B.receiveShadow=V!=="glow",N.add(B)}return N};{let I=new wt,[F,N]=n.def.temple,V=5,B="#cdbb96";for(let J=0;J<7;J++){let j=42-J*5;C(I,Wt(j,3.3,j,.18,1),B,[F,V+J*3.15+.4,N]),C(I,Wt(j+.9,.55,j+.9,.12,1),"#dccaa4",[F,V+J*3.15+2,N])}for(let J=0;J<4;J++){let j=J*Math.PI/2,K=Math.cos(j),G=Math.sin(j);for(let Z=0;Z<30;Z++){let Y=Z/29,z=Jt(23.2,6.4,Y);C(I,Wt(K?1.1:6.4,.95,K?6.4:1.1,.05,1),"#d8c69f",[F+K*z,V-.7+Y*22.3,N+G*z])}for(let Z of[-1,1])C(I,Wt(18.6*Math.SQRT2*1,1.2,1.1,.1,1),"#e2d0a8",[F+K*14.6-G*Z*3.8,V+11.2,N+G*14.6+K*Z*3.8],[0,-j,-.925],1)}let q=V+22.1;for(let[J,j]of[[-4,-4],[4,-4],[-4,4],[4,4]])C(I,Wt(2.6,5,2.6,.1,1),"#d8c69f",[F+J,q+2.4,N+j]);C(I,Wt(12,1.6,12,.15,1),"#dccaa4",[F,q+5.6,N]),C(I,Wt(8.5,1.6,8.5,.15,1),"#cdbb96",[F,q+7.1,N]),I.add(L(20),s.night?"#39ffd0":"#ffcf3c",s.night?"glow":"paint",[F,q+3.1,N],[0,0,0],1.9),D0(I,F,q+7.9,N,2.1,-Math.PI/2,s),i.add(O(I))}{let I=new wt;for(let j of n.def.arches){let K=j*n.L,G=n.pos(K,0),Z=n.at(n.py,K),Y=Math.atan2(G.tx,G.tz),z=(H,st,at=0)=>{let it=n.pos(K+at,H);return[it.x,Z+st,it.z]};for(let H of[-1,1]){let st=H*(n.hw+2.4);for(let at=0;at<5;at++)C(I,Wt(3.2-at%2*.25,2.1,3-at%2*.25,.14,1),at%2?"#c9b78f":"#d8c69f",z(st,-.9+at*2.05),[0,Y+(at%2?.03:-.02),0])}C(I,Wt(n.hw*2+10.5,1.9,3.4,.18,1),"#dccaa4",z(0,10.3),[0,Y,0]),C(I,Wt(n.hw*2+6,1.3,2.8,.15,1),"#cdbb96",z(0,11.8),[0,Y,0]),C(I,Wt(5.2,3.4,3.9,.2,1),"#dccaa4",z(0,10.9),[0,Y,0]);for(let H of[-1,1]){let st=n.pos(K-2.05,H*1.15);I.add(L(14),"#12a391","paint",[st.x,Z+11.5,st.z],[0,0,0],.62);let at=n.pos(K-2.55,H*1.15);I.add(L(10),s.night?"#eaffff":"#fff3c4",s.night?"glow":"paint",[at.x,Z+11.5,at.z],[0,0,0],.3)}}for(let[j,K]of n.def.frogs){let G=j*n.L,Z=M(G,K*(n.hw+8.6)),Y=n.pos(G,0);C(I,Wt(5,2,5,.15,1),"#cdbb96",[Z.x,Z.y+.5,Z.z],[0,.2,0]),D0(I,Z.x,Z.y+1.5,Z.z,1.75,Math.atan2(Y.x-Z.x,Y.z-Z.z),s)}i.add(O(I));let[F,N]=n.def.log.map(j=>j*n.L),V=26,B=Math.round((N-F)/2),q=(j,K)=>{let G=[],Z=[],Y=[];for(let H=0;H<=B;H++){let st=Jt(F,N,H/B),at=n.at(n.py,st);for(let it=0;it<=V;it++){let yt=Jt(-.42,Math.PI+.42,it/V),Bt=H===0||H===B?Ae(it*.9+H,3)*2.6-1.3:0,et=j*(1+.1*(Ae(it*.55,H*.12+(K?9:0))-.5)+(K?0:.05*Math.sin(it*2.1))),pt=n.pos(st+Bt,Math.cos(yt)*et);G.push(pt.x,at+Math.sin(yt)*et*.94,pt.z);let ut=Ke(K?"#6b4426":"#8a6a48"),Dt=K?.5+.25*Gs(it,H*.3):.95;if(Z.push(ut.r*Dt,ut.g*Dt,ut.b*Dt),H<B&&it<V){let St=H*(V+1)+it;Y.push(St,St+V+1,St+1,St+1,St+V+1,St+V+2)}}}let z=new xe;return z.setAttribute("position",new Vt(G,3)),z.setAttribute("color",new Vt(Z,3)),z.setIndex(Y),z.computeVertexNormals(),z},J=h.clone();J.side=Le,J.onBeforeCompile=h.onBeforeCompile,J.customProgramCacheKey=()=>"bark2";for(let[j,K]of[[10.2,1],[11.7,0]]){let G=new te(q(j,K),J);G.castShadow=G.receiveShadow=!0,i.add(G)}{let j=new wt;for(let G of[F,N])for(let Z=0;Z<22;Z++){let Y=Jt(-.3,Math.PI+.3,Z/21),z=n.pos(G,Math.cos(Y)*10.95);j.add(L(8),"#a98258","bark",[z.x,n.at(n.py,G)+Math.sin(Y)*10.95*.94,z.z],[0,0,0],[1.1,1.1,1.1])}let K=Ye(4);for(let G=0;G<34;G++){let Z=Jt(F+2,N-2,K()),Y=K()<.5?-1:1,z=.05+K()*.75,H=9.5,st=Y*Math.cos(z)*H,at=n.pos(Z,st),it=n.at(n.py,Z)+Math.sin(z)*H*.94,yt=.35+K()*.5,Bt=Vs(K,["#36f0d0","#ff7ad0","#ffd34a"]);j.add(new Dn(1,14,8,0,Mt,0,1.5),Bt,"glow",[at.x,it,at.z],[0,0,0],[yt,yt*.7,yt],(et,pt,ut,Dt)=>.5+.5*Dt),j.add(dt(yt*.22,yt*.3,yt*1.1,8),"#fff0d8","bark",[at.x,it-yt*.4,at.z])}i.add(O(j))}}{let I=new wt,F=n.py[0],N=n.pos(0,0),V=Math.atan2(N.tx,N.tz);for(let Y of[-1,1]){let z=n.pos(0,Y*(n.hw+2.1));for(let st=0;st<4;st++){let at=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]][st];I.add(dt(.26,.28,11.5,10),st%2?"#d9b75a":"#c8a347","paint",[z.x+at[0],F+4.9,z.z+at[1]],[0,0,0],1,(it,yt)=>Math.abs(((yt-F)%1.5+1.5)%1.5)<.1?.55:1)}for(let st of[1.5,5,8.4])I.add(Ot(.95,.13,16),"#e9d6a0","matte",[z.x,F+st,z.z],[Math.PI/2,0,0]);let H=n.pos(0,Y*(n.hw+2.1));I.add(le(2.1,2,9),"#4f9a34","matte",[H.x,F+11.5,H.z]),I.add(le(1.5,1.6,9),"#7fbf45","matte",[H.x,F+12.6,H.z])}for(let Y of[7.1,9.7])I.add(dt(.22,.22,n.hw*2+5,10),"#d9b75a","paint",[N.x,F+Y,N.z],[0,V,Math.PI/2]);let B=[];for(let Y of[-1,1])for(let z=0;z<2;z++){for(let H=0;H<3;H++){let st=-24+z*-0+(z?44:0),at=n.pos(st,Y*(n.hw+8+H*1.9)),it=n.at(n.py,st)-.4,yt=Math.atan2(n.at(n.tx,st),n.at(n.tz,st));I.add(Wt(1.9,1+H*.9,17,.08,1),H%2?"#a8774a":"#bb8855","matte",[at.x,it+(1+H*.9)/2,at.z],[0,yt,0]);for(let Bt=0;Bt<9;Bt++){if(r()<.14)continue;let et=n.pos(st-7.4+Bt*1.85,Y*(n.hw+8+H*1.9));B.push([et.x,it+1+H*.9,et.z,Math.atan2(-Y*-et.tz*-1,-Y*et.tx),r()])}}for(let H of[-8.3,8.3]){let st=-24+(z?44:0),at=n.pos(st+H,Y*(n.hw+12.9));I.add(dt(.2,.2,8,8),"#d9b75a","paint",[at.x,F+3.8,at.z]);let it=n.pos(st+H,Y*(n.hw+7));I.add(dt(.2,.2,6.4,8),"#d9b75a","paint",[it.x,F+3,it.z])}{let H=-24+(z?44:0);for(let st=0;st<9;st++){let at=n.pos(H-8+st*2,Y*(n.hw+10)),it=Math.atan2(n.at(n.tx,H),n.at(n.tz,H));I.add(Wt(7.4,.16,2.02,.05,1),st%2?"#fff3da":["#ff6a4d","#12a391"][z],"matte",[at.x,F+7,at.z],[0,it,Y*-.24])}}}i.add(I.mesh());let q=zn(2048,360,(Y,z,H)=>{let st=Y.createLinearGradient(0,0,0,H);st.addColorStop(0,"#ff7d4d"),st.addColorStop(1,"#e8432f"),Y.fillStyle=st,Y.fillRect(0,0,z,H),Y.fillStyle="#fff3da";for(let at=0;at<32;at++)for(let it=0;it<2;it++)(at+it)%2&&(Y.fillRect(at*z/32,it*22,z/32,22),Y.fillRect(at*z/32,H-44+it*22,z/32,22));Y.font="700 232px Fredoka,sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.lineJoin="round",Y.lineWidth=34,Y.strokeStyle="#5a1f2a",Y.strokeText("TOETERTOER",z/2,H/2+8),Y.fillStyle="#ffe15a",Y.fillText("TOETERTOER",z/2,H/2+8)});q.wrapS=q.wrapT=Kn;for(let Y of[0,1]){let z=new te(new Ge(n.hw*2+3,2.6,20,1),new Te({map:q,roughness:.8})),H=z.geometry.attributes.position;for(let at=0;at<H.count;at++)H.setZ(at,Math.cos(H.getX(at)*1.3)*.1);let st=n.pos(Y?.32:-.32,0);z.position.set(st.x,F+8.4,st.z),z.rotation.y=V+(Y?0:Math.PI),z.castShadow=!Y,i.add(z)}{let Y=zn(512,64,(H,st,at)=>{for(let it=0;it<16;it++)for(let yt=0;yt<2;yt++)H.fillStyle=(it+yt)%2?"#2a1c18":"#fff6e4",H.fillRect(it*32,yt*32,32,32)}),z=new te(new Ge(n.hw*2,1.9).rotateX(-Math.PI/2),new Te({map:Y,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));z.position.set(N.x,F+.085,N.z),z.rotation.y=V,z.receiveShadow=!0,i.add(z)}let J=new wt;J.add(new ci(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),J.add(L(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]);for(let Y of[-1,1])J.add(L(7),"#ffffff","matte",[Y*.17,1.16,.3],[0,0,0],.14),J.add(L(6),"#1c1420","matte",[Y*.17,1.17,.41],[0,0,0],.075),J.add(L(6),"#ffffff","matte",[Y*.33,1.45,0],[0,0,0],.16),J.add(new ci(.1,.4,2,5),"#ffffff","matte",[Y*.5,1,0],[0,0,Y*-.7]);J.add(L(6),"#1c1420","matte",[0,1,.42],[0,0,0],[.09,.05,.05]);let j=new Te({vertexColors:!0,roughness:.7});j.onBeforeCompile=Y=>{Y.uniforms.uT=Re,Y.vertexShader=`uniform float uT;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)};let K=new wn(J.geos().matte,j,B.length),G=new se,Z=["#ff8f4d","#ffcb3d","#57c26a","#4fb5e8","#b27be0","#ff7ba6","#a87950"];B.forEach((Y,z)=>{G.makeRotationY(Math.atan2(N.x-Y[0],0)+0).setPosition(Y[0],Y[1],Y[2]),K.setMatrixAt(z,G),K.setColorAt(z,Ke(Z[Y[4]*99%7|0]))}),K.castShadow=!0,K.computeBoundingSphere(),i.add(K)}{let I=[],F=[],N=new wt,V=["#ff6a4d","#ffd23c","#12a391","#fff3da","#4fa3e8"].map(Ke),B=(Z,Y)=>{let z=n.pos(Z,-(n.hw+2.4)),H=n.pos(Z,n.hw+2.4),st=n.at(n.py,Z)+Y,at=[];for(let it=0;it<=14;it++){let yt=it/14;at.push([Jt(z.x,H.x,yt),st-Math.sin(yt*Math.PI)*1.5,Jt(z.z,H.z,yt)])}N.add(Ht(at,.035,20,4),"#f2e2bd","matte");for(let it=0;it<14;it++){let yt=at[it],Bt=at[it+1],et=V[it%5];I.push(...yt,...Bt,(yt[0]+Bt[0])/2,(yt[1]+Bt[1])/2-.95,(yt[2]+Bt[2])/2);for(let pt=0;pt<3;pt++)F.push(et.r,et.g,et.b)}for(let it of[z,H])N.add(dt(.14,.18,Y+1.5,8),"#d9b75a","paint",[it.x,st-Y/2-.5,it.z])};for(let Z of[-50,-36,14,34,48])B(Z,7.6);let q=new xe;q.setAttribute("position",new Vt(I,3)),q.setAttribute("color",new Vt(F,3)),q.computeVertexNormals(),i.add(new te(q,gn.two));let J=zn(256,256,(Z,Y)=>{Z.fillStyle="#fff3da",Z.fillRect(0,0,Y,Y),Z.fillStyle="#e8432f";for(let z=0;z<2;z++){Z.beginPath();let H=30+z*100;Z.moveTo(H,24),Z.lineTo(H+50,24),Z.lineTo(H+110,128),Z.lineTo(H+50,232),Z.lineTo(H,232),Z.lineTo(H+60,128),Z.fill()}}),j=new Te({map:J,roughness:.7}),K=-99;for(let Z=0;Z<n.n;Z++){let Y=Z*n.ds;if(Math.abs(n.ks[Z])<.021||n.bridge[Z]||Y-K<9||v(Y)||n.def.arches.some(it=>Math.abs(it*n.L-Y)<7))continue;K=Y;let z=-Math.sign(n.ks[Z]),H=M(Y,z*(n.hw+6.1)),st=n.pos(Y-16,0),at=new te(sy(),j);at.position.set(H.x,H.y+1.75,H.z),at.lookAt(st.x,H.y+1.75,st.z),z>0&&(at.scale.x=-1),at.castShadow=!0,i.add(at),N.add(dt(.13,.15,2.6,8),"#6e4a2c","matte",[H.x,H.y+.6,H.z]),N.add(dt(.13,.15,2.6,8),"#6e4a2c","matte",[H.x,H.y+.6,H.z])}let G=[];for(let Z=20;Z<n.L-10;Z+=s.night?21:34){if(n.bridge[Math.floor(Z/n.ds)]||v(Z))continue;let Y=(Z/21|0)%2?1:-1,z=M(Z,Y*(n.hw+5.9));N.add(dt(.1,.14,3.2,8),"#6e4a2c","matte",[z.x,z.y+1.3,z.z]),N.add(dt(.42,.2,.5,9),"#3c2a20","matte",[z.x,z.y+3,z.z]),(s.night||s.name==="Zonsondergang")&&G.push([z.x,z.y+3.25,z.z])}if(G.length){let Z=new Ge(1,1),Y=new wn(Z,new Ue({transparent:!0,depthWrite:!1,blending:mn,uniforms:{uT:Re,uN:{value:a.noise}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);ph=o.x;vec4 q=modelViewMatrix*o;q.xy+=vec2(position.x*2.6,(position.y+.32)*3.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT;uniform sampler2D uN;void main(){vec2 p=v-vec2(.5,.18);float n=texture2D(uN,vec2(v.x*.35+ph,v.y*.3-uT*.75)).r-.5;p.x+=n*p.y*.7;float w=.17*(1.-smoothstep(0.,.62,p.y));float f=smoothstep(w,w*.2,abs(p.x))*smoothstep(-.1,.05,p.y)*smoothstep(.62,.1,p.y);float g=exp(-length(p-vec2(0.,.08))*6.5)*.42*smoothstep(.5,.3,length(v-.5));vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.82,.35),f);gl_FragColor=vec4(c*(f*3.+g),1.);}"}),G.length),z=new se;G.forEach((H,st)=>Y.setMatrixAt(st,z.makeTranslation(...H))),Y.computeBoundingSphere(),Y.boundingSphere.radius+=4,Y.renderOrder=4,i.add(Y)}if(G.length){let Z=new Ge(1,1).rotateX(-Math.PI/2),Y=new Ue({transparent:!0,depthWrite:!1,blending:mn,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:Re,k:{value:s.night?.5:.16}},vertexShader:"varying vec2 v;varying float ph;void main(){v=uv-.5;ph=instanceMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;varying float ph;uniform float uT,k;void main(){float d=smoothstep(.5,0.,length(v));gl_FragColor=vec4(vec3(1.,.5,.16)*d*d*k*(.85+.15*sin(uT*9.+ph)),1.);}"}),z=new wn(Z,Y,G.length),H=new se;G.forEach((st,at)=>{z.setMatrixAt(at,H.makeScale(17,1,17).setPosition(st[0],st[1]-2.75,st[2]))}),z.computeBoundingSphere(),z.renderOrder=2,i.add(z)}i.add(N.mesh())}if(s.rays){let I=new Ge(1,1),F=new Ue({transparent:!0,depthWrite:!1,side:Le,blending:mn,uniforms:{uT:Re,c:{value:Ke(s.sun).multiplyScalar(s.rays*.3)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),N=[];for(let K=0;K<34;K++){let G=Jt(.05,.98,K/34)*n.L+r()*8,Z=M(G,(r()<.5?-1:1)*(r()*n.hw*1.6+1));n.bridge[Math.floor(n.wrap(G)/n.ds)]||v(G)||N.push(Z)}let V=new wn(I,F,N.length),B=new se,q=f.clone(),J=new U(1,0,0).cross(q).normalize(),j=q.clone().cross(J).negate();N.forEach((K,G)=>{let Z=2.5+r()*3.5,Y=r()*Math.PI,z=J.clone().applyAxisAngle(q,Y),H=z.clone().cross(q);B.makeBasis(z.multiplyScalar(Z),q.clone().multiplyScalar(26),H).setPosition(K.x+q.x*10,K.y+q.y*10,K.z+q.z*10),V.setMatrixAt(G,B)}),V.frustumCulled=!1,V.renderOrder=5,i.add(V)}{let I=s.night?420:200,F=new xe,N=new Float32Array(I*3);for(let q=0;q<I*3;q++)N[q]=r();F.setAttribute("position",new Xe(N,3));let V=new Ue({transparent:!0,depthWrite:!1,blending:mn,uniforms:{uT:Re,cam:{value:new U},px:{value:1},c:{value:s.night?new Gt(1.5,2.6,.5):Ke(s.sun).multiplyScalar(.5)},nt:{value:s.night?1:0}},vertexShader:"uniform float uT,px,nt;uniform vec3 cam;varying float al;void main(){vec3 b=vec3(70.,nt>.5?15.:24.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*2.,sin(uT*.7+position.x*50.)*1.2,cos(uT*.4+position.z*45.)*2.);p=mod(p-cam,b)-b*.5+cam;p.y=mod(position.y*b.y+sin(uT+position.x*30.),b.y)+cam.y-4.;vec4 q=viewMatrix*vec4(p,1.);al=(nt>.5?pow(sin(uT*1.6+position.x*80.)*.5+.5,2.):.5)*smoothstep(35.,20.,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=px*(nt>.5?.34:.11)/-q.z;}",fragmentShader:"varying float al;uniform vec3 c;void main(){float d=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(c*(d*d)*al,1.);}"}),B=new Ni(F,V);B.frustumCulled=!1,B.renderOrder=6,i.add(B),o.push((q,J,j)=>{V.uniforms.cam.value.copy(J.position),V.uniforms.px.value=j/(2*Math.tan(J.fov*Math.PI/360))})}{let I=[];for(let N=0;N<3;N++)for(let V=0;V<5;V++){let B=["#ff4b3a","#2f9df0","#ffc62e"][(N+V)%3],q=["#2f7de0","#ffcf3c","#22a86b"][(N+V)%3],J=new wt;J.add(L(10),B,"matte",[0,0,0],[0,0,0],[.28,.26,.62]),J.add(L(10),B,"matte",[0,.14,.6],[0,0,0],.25),J.add(le(.12,.3,8),"#2a2024","matte",[0,.1,.9],[1.9,0,0]),J.add(Wt(.22,.05,1,.02,1),q,"matte",[0,0,-.95]);let j=J.mesh(!1),K=[-1,1].map(G=>{let Z=new wt;Z.add(Wt(1,.05,.5,.02,1),q,"matte",[G*.5,0,0]),Z.add(Wt(.55,.05,.36,.02,1),B,"matte",[G*1.1,0,-.08]);let Y=Z.mesh(!1);return j.add(Y),[Y,G]});i.add(j),I.push([j,K,N,V])}let F=s.mist?[[-40,24,-60,34],[-120,28,150,44],[-100,36,-60,38]]:[[10,20,-40,34],[120,26,170,44],[120,34,-80,38]];o.push((N,V)=>{let B=Re.value;for(let[q,J,j,K]of I){let[G,Z,Y,z]=F[j],H=-B*.28+K*.17+j*2,st=z+K%2*3;q.position.set(G+Math.cos(H)*st,Z+Math.sin(B*.8+K)*1.2+K*.5,Y+Math.sin(H)*st),q.rotation.set(0,-H+Math.PI,0),q.rotateZ(-.3);for(let[at,it]of J)at.rotation.z=it*Math.sin(B*9+K*1.3)*.75}})}let D=new ys(s.sun,s.sunI);D.castShadow=!0,D.shadow.mapSize.set(2048,2048),Object.assign(D.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),D.shadow.bias=-6e-4,D.shadow.normalBias=.07,D.shadow.radius=1.6,i.add(D,D.target,new dr(s.hemiS,s.hemiG,s.hemiI));let W=new U;return o.push((I,F,N,V)=>{V&&(W.set(Math.round(V.x/2)*2,V.y,Math.round(V.z/2)*2),D.target.position.copy(W),D.position.copy(W).addScaledVector(f,130))}),{group:i,update:(I,F,N,V)=>{for(let B of o)B(I,F,N,V)},sun:D,mats:u}}var Vs=(n,t)=>t[n()*t.length|0],L0,sy=()=>L0||(L0=new ii(2.1,2.1,.16));function D0(n,t,e,i,s,r,a){let o=Math.cos(r),l=Math.sin(r),f=(x,c,h)=>[t+(x*o+h*l)*s,e+c*s,i+(-x*l+h*o)*s],d="#c8b88f",p=(x,c,h,m=d,u="stone",g=[0,r,0])=>n.add(x,m,u,f(...c),g,(Array.isArray(h)?h:[h,h,h]).map(_=>_*s));p(L(18),[0,.95,-.1],[1.15,1,1]),p(L(18),[0,1.85,.35],[1.05,.62,.85]);for(let x of[-1,1])p(L(14),[x*.6,2.4,.35],.38),p(L(12),[x*.66,2.45,.62],.2,a.night?"#39ffd0":"#ffcf3c",a.night?"glow":"paint"),p(L(12),[x*1.05,.5,.25],[.5,.55,.75]),p(fn(.2,.7,8),[x*.72,.75,.85],1),p(L(10),[x*.78,.15,1.15],[.36,.16,.42]);n.add(le(.5,1.1,16),"#e0a93a","metal",f(0,1.62,1.75),Oi(-l,-.25,-o),[s,s,s]),n.add(Ot(.5,.07,20),"#f0c050","metal",f(0,1.76,2.28),Oi(l,.25,o).multiply(new De().setFromAxisAngle(new U(1,0,0),Math.PI/2)),[s,s,s])}var ns=n=>new Gt(n),rn=(n,t)=>t[n()*t.length|0];function ry(n){n.vertexShader=`varying vec3 vW;varying vec3 vWN;
`+n.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);`),n.fragmentShader=`varying vec3 vW;varying vec3 vWN;uniform sampler2D uN;uniform float uT;
`+n.fragmentShader,n.uniforms.uN={value:To().noise},n.uniforms.uT=Re}var ay=0;function Ei(n,t="",e="",i=""){let s=new Te(n),r="wm"+(i||ay++);return s.onBeforeCompile=a=>{ry(a),t&&(a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t)),e&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e))},s.customProgramCacheKey=()=>r,s}var yr="vec2 cq=vW.xz*.085+vW.y*.03;vec2 cw=(texture2D(uN,cq*.5+uT*.012).rg-.5)*.7;float c1=texture2D(uN,cq+cw+uT*vec2(.014,.01)).r,c2=texture2D(uN,cq*1.17-cw-uT*vec2(.011,.016)).r;float cau=pow(1.-abs(c1-c2)*2.2,11.)*clamp(vWN.y*1.2,0.,1.);",ua=class{constructor(t,e,i){Object.assign(this,{T:t,m:e,W:new tn,up:[],r:Ye(i),tx:To(),sunDir:new U(...e.dir).normalize(),inst:{},haz:[]}),this.mats={matte:gn.matte,glow:gn.glow,paint:gn.paint,metal:gn.metal,flat:gn.flat,two:gn.two}}add(...t){this.W.add(...t)}mesh(t,e=!0){let i=new tn,s=t.geos();for(let r in s){let a=new te(s[r],this.mats[r]);a.castShadow=e&&r!=="glow",a.receiveShadow=r!=="glow",i.add(a)}return i}put(t,e,i,s,r=1,a=0,o=null,l=1){(this.inst[t]=this.inst[t]||[]).push([e,i,s,r,a,o,l])}flush(t,e,i={}){let s=e instanceof wt?Object.entries(e.geos()):e,r={},a=i.cell||95;for(let p of this.inst[t]||[]){let x=Math.floor(p[0]/a)+"_"+Math.floor(p[2]/a);(r[x]=r[x]||[]).push(p)}let o=new se,l=new De,f=new U(0,1,0),d=new Gt;for(let p of Object.values(r))for(let[x,c]of s){let h=new wn(c,this.mats[x],p.length),m=!i.tint||i.tint.includes(x);p.forEach((u,g)=>{o.compose(new U(u[0],u[1],u[2]),l.setFromAxisAngle(f,u[4]),new U(u[3],u[3]*u[6],u[3])),h.setMatrixAt(g,o),h.setColorAt(g,d.set(m&&u[5]||"#fff"))}),h.castShadow=i.cast!==!1&&x!=="glow",h.receiveShadow=i.recv!==!1&&x!=="glow",h.computeBoundingSphere(),this.W.add(h)}}place(t,e){let i=this.T.pos(t,e);return i.y=this.T.height(i.x,i.z),i}start(t,e=45,i=32){return this.T.wrap(t+e)<e+i}bridge(t){return this.T.bridge[Math.floor(this.T.wrap(t)/this.T.ds)%this.T.n]}inLog(t,e=.006){let i=this.T.wrap(t)/this.T.L;return i>this.T.def.log[0]-e&&i<this.T.def.log[1]+e}scatter(t,e,i,s,r,a={}){let{T:o,r:l}=this,f=[],d=0,p=0;for(;d<t&&p++<t*14;){let x=l()*o.L,c=l()<.5?-1:1,h=this.place(x,c*(o.hw+e+Math.pow(l(),s)*i)),m=Math.abs(o.dst(h.x,h.z));if(!(m<o.hw+e-.4||this.start(x)&&m<o.hw+(a.start||15)||a.low!=null&&h.y<a.low||this.blocked(h.x,h.z,a.size||1))){if(a.gap){if(f.some(u=>(u[0]-h.x)**2+(u[1]-h.z)**2<a.gap*a.gap))continue;f.push([h.x,h.z])}r(h.x,h.y,h.z,m,x,c),d++}}return d}block(t,e,i){(this.bl=this.bl||[]).push([t,e,i])}blocked(t,e,i){return(this.bl||[]).some(s=>(s[0]-t)**2+(s[1]-e)**2<(s[2]+i)**2)}spot(t,e,i){this.T.def.auto&&([t,e]=this.free(t,e,i));let s=this.place(t*this.T.L,e),r=Math.abs(this.T.dst(s.x,s.z));r<this.T.hw+i&&console.warn("decor te dicht bij de baan",t,e,r|0),this.block(s.x,s.z,i),s.a=Math.atan2(-s.tz*-Math.sign(e)*-1,s.tx*-Math.sign(e));let a=this.T.pos(t*this.T.L,0);return s.a=Math.atan2(a.x-s.x,a.z-s.z),s}free(t,e,i){let{T:s}=this,r=null,a=1e9;for(let o=-14;o<=14;o++)for(let l of[1,-1])for(let f=0;f<5;f++){let d=(t+o*.007)*s.L,p=l*Math.sign(e)*(Math.max(Math.abs(e),s.hw+i+1)+f*7),x=this.place(d,p),c=Math.abs(o)+(l<0?5:0)+f*3;c<a&&Math.abs(s.dst(x.x,x.z))>=s.hw+i&&!this.blocked(x.x,x.z,i*.9)&&x.y>.5&&!this.start(d,55,62+i)&&(r=[d/s.L,p],a=c)}return r||[t,e]}rond(t,e,i,s=40){let{T:r}=this,a=[];for(let o=0;o<t;o++){let l=this.place((o+.35)/t*r.L,(o%2?1:-1)*18);a.push([l.x,Math.max(l.y,r.at(r.py,(o+.35)/t*r.L))+e+o*.37%1*(i-e),l.z,s+o%3*6])}return a}draad(t,e,i,s,r){let{T:a}=this,o=new wt;for(let l of t){let f=a.at(a.py,l)+e,d=a.pos(l,-(a.hw+2.2)),p=a.pos(l,a.hw+2.2),x=c=>[Jt(d.x,p.x,c),f-Math.sin(c*Math.PI)*1.3,Jt(d.z,p.z,c)];o.add(Ht([0,.2,.4,.6,.8,1].map(x),.04,18,4),s,"matte");for(let c of[d,p]){let h=this.T.height(c.x,c.z);o.add(dt(.13,.2,f-h+.6,8),s,"matte",[c.x,(f+h)/2,c.z])}for(let c=0;c<i;c++)r(o,...x((c+.5)/i),c)}this.add(this.mesh(o,!1))}terrain(t,e){let{T:i}=this,s=i.G+1,r=new Float32Array(s*s*3),a=new Float32Array(s*s*3),o=[],l=new Gt,f=(x,c)=>i.h[ve(c,0,s-1)*s+ve(x,0,s-1)];for(let x=0;x<s;x++)for(let c=0;c<s;c++){let h=x*s+c,m=i.ox+c*i.cell,u=i.oz+x*i.cell,g=i.h[h];r[h*3]=m,r[h*3+1]=g,r[h*3+2]=u,t(l,m,u,g,Math.abs(i.dist[h]),Math.hypot(f(c+1,x)-f(c-1,x),f(c,x+1)-f(c,x-1))/(2*i.cell)),a[h*3]=l.r,a[h*3+1]=l.g,a[h*3+2]=l.b,c<s-1&&x<s-1&&o.push(h,h+s,h+1,h+1,h+s,h+s+1)}let d=new xe;d.setAttribute("position",new Xe(r,3)),d.setAttribute("color",new Xe(a,3)),d.setIndex(o),d.computeVertexNormals();let p=new te(d,e);p.receiveShadow=!0,this.add(p)}ribbon(t,e,i,s={}){let{T:r}=this,a=[];for(let[h,m,u]of t)a.push(h===null?[0,m,u]:[-r.hw+h,m,u]);if(!s.open)for(let h=t.length-2;h>=0;h--)a.push([-a[h][0],a[h][1],1-a[h][2]]);let o=[],l=[],f=[],d=r.n,p=a.length;for(let h=0;h<=d;h++){let m=r.pos(h*r.ds,0),u=r.py[h%d];for(let[g,_,S]of a)o.push(m.x-m.tz*g,u+_,m.z+m.tx*g),l.push(S,h/d*i);if(h<d&&(s.all||!r.bridge[h]))for(let g=0;g<p-1;g++){let _=h*p+g;f.push(_,_+1,_+p,_+1,_+p+1,_+p)}}let x=new xe;x.setAttribute("position",new Vt(o,3)),x.setAttribute("uv",new Vt(l,2)),x.setIndex(f),x.computeVertexNormals();let c=new te(x,e);return c.receiveShadow=!0,this.add(c),c}road(t,e={}){this.ribbon([[-2,-1.3,0],[-1.05,0,0],[-.9,.17,.01],[-.12,.15,.066],[0,.02,.072],[2.6,.045,.25],[null,.06,.5]],t,Math.round(this.T.L/(e.every||15)),e)}normal(t,e){let i=this.tx.normal.clone();return i.repeat.set(t,e),i.needsUpdate=!0,i}deck(t){let{T:e}=this,i=new wt,s=new wt,r=[],a=Ye(9);for(let l=0;l<e.n;l++)if(e.bridge[l]){r.push(l);for(let f=0;f<2;f++){let d=(l+f*.5)*e.ds,p=e.pos(d,0),x=e.at(e.py,d),c=Math.atan2(p.tx,p.tz);if(s.add(Wt(e.hw*2+1.3,.26,t.gap||.94,t.round||.05,t.round?2:1),t.deck[(l*2+f)%t.deck.length],t.mat||"matte",[p.x,x-.09+a()*.02,p.z],[0,c,0],1,(h,m,u,g)=>.75+g*.25),t.edge)for(let h of[-1,1]){let m=e.pos(d,h*(e.hw+.3));s.add(Wt(.3,.14,.8,.05,1),t.edge[(l*2+f)%t.edge.length],t.edgeMat||"paint",[m.x,x+.08,m.z],[0,c,0])}}}let o=[];for(let l of r){if(l%3)continue;let f=l*e.ds,d=e.py[l],p=e.pos(f,0),x=Math.atan2(p.tx,p.tz);i.add(dt(.22,.26,e.hw*2+1.4,8),t.beam,t.mat||"matte",[p.x,d-.4,p.z],[0,x,Math.PI/2]);for(let c of[-1,1]){let h=e.pos(f,c*(e.hw+.45)),m=1.5;if(i.add(dt(.15,.18,m,8),t.post,t.mat||"matte",[h.x,d+m/2-.3,h.z]),i.add(L(10),t.tip[(l/3|0)%t.tip.length],t.tipMat||"paint",[h.x,d+1.32,h.z],[0,0,0],.27),o.push([c,l,h.x,d,h.z]),l%12===0&&(!e.ov[l]||e.under(h.x,h.z)>e.hw+2)){let u=Math.max(1,d-e.height(h.x,h.z)+1);i.add(dt(.34,.5,u,10),t.post,t.mat||"matte",[h.x,d-.4-u/2,h.z])}}}for(let l of[-1,1]){let f=o.filter(d=>d[0]===l);for(let d=0;d<f.length-1;d++){if(f[d+1][1]-f[d][1]>4)continue;let p=f[d],x=f[d+1];for(let c of[1.05,.55])i.add(Ht([0,.25,.5,.75,1].map(h=>[Jt(p[2],x[2],h),Jt(p[3],x[3],h)+c-Math.sin(h*Math.PI)*(t.sag??.2),Jt(p[4],x[4],h)]),.07,6,5),t.rail,t.railMat||"matte")}}this.add(this.mesh(i),this.mesh(s))}gate(t){let{T:e,r:i}=this,s=new wt,r=e.py[0],a=e.pos(0,0),o=Math.atan2(a.tx,a.tz);for(let h of[-1,1]){let m=e.pos(0,h*(e.hw+2.1));t.post(s,m.x,r,m.z,h)}for(let h of[7.1,9.7])s.add(dt(.22,.22,e.hw*2+5,10),t.bar,t.barMat||"paint",[a.x,r+h,a.z],[0,o,Math.PI/2]);let l=[];for(let h of[-1,1])for(let m=0;m<2;m++){let u=-24+m*44,g=Math.atan2(e.at(e.tx,u),e.at(e.tz,u));for(let _=0;_<3;_++){let S=e.pos(u,h*(e.hw+8+_*1.9)),M=e.at(e.py,u)-.4;s.add(Wt(1.9,1+_*.9,17,.12,2),t.seat[_%t.seat.length],t.seatMat||"matte",[S.x,M+(1+_*.9)/2,S.z],[0,g,0]),t.trim&&s.add(Wt(.2,.16,17.1,.05,1),t.trim,t.trimMat||"glow",[S.x-Math.cos(g)*h*0,M+1+_*.9,S.z],[0,g,0]);for(let w=0;w<9;w++){if(i()<.14)continue;let y=e.pos(u-7.4+w*1.85,h*(e.hw+8+_*1.9));l.push([y.x,M+1+_*.9,y.z,i()])}}for(let _ of[-8.3,8.3]){let S=e.pos(u+_,h*(e.hw+12.9));s.add(dt(.2,.2,8,8),t.bar,"paint",[S.x,r+3.8,S.z]);let M=e.pos(u+_,h*(e.hw+7));s.add(dt(.2,.2,6.4,8),t.bar,"paint",[M.x,r+3,M.z])}for(let _=0;_<9;_++){let S=e.pos(u-8+_*2,h*(e.hw+10));s.add(Wt(7.4,t.roofH||.2,2.02,t.roofH?.3:.06,t.roofH?3:1),t.roof[_%t.roof.length],t.roofMat||"matte",[S.x,r+7,S.z],[0,g,h*-.24])}}this.add(this.mesh(s));let f=zn(1024,180,(h,m,u)=>{h.scale(.5,.5),m*=2,u*=2;let g=h.createLinearGradient(0,0,0,u);g.addColorStop(0,t.ban[0]),g.addColorStop(1,t.ban[1]),h.fillStyle=g,h.fillRect(0,0,m,u),t.deco&&t.deco(h,m,u),h.font="700 232px Fredoka,sans-serif",h.textAlign="center",h.textBaseline="middle",h.lineJoin="round",h.lineWidth=34,h.strokeStyle=t.ban[2],h.strokeText("TOETERTOER",m/2,u/2+8),h.fillStyle=t.ban[3],h.fillText("TOETERTOER",m/2,u/2+8)});f.wrapS=f.wrapT=Kn;for(let h of[0,1]){let m=new te(new Ge(e.hw*2+3,2.6,20,1),new Te({map:f,roughness:.8,emissive:"#ffffff",emissiveMap:f,emissiveIntensity:t.lit||0})),u=m.geometry.attributes.position;for(let _=0;_<u.count;_++)u.setZ(_,Math.cos(u.getX(_)*1.3)*.1);let g=e.pos(h?.32:-.32,0);m.position.set(g.x,r+8.4,g.z),m.rotation.y=o+(h?0:Math.PI),m.castShadow=!h,this.add(m)}{let h=zn(512,64,(u,g,_)=>{for(let S=0;S<16;S++)for(let M=0;M<2;M++)u.fillStyle=(S+M)%2?t.line[0]:t.line[1],u.fillRect(S*32,M*32,32,32)}),m=new te(new Ge(e.hw*2,1.9).rotateX(-Math.PI/2),new Te({map:h,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));m.position.set(a.x,r+.085,a.z),m.rotation.y=o,m.receiveShadow=!0,this.add(m)}let d=new wt;d.add(new ci(.42,.5,3,9),"#ffffff","matte",[0,.62,0]),d.add(L(7),"#fffdf5","matte",[0,.72,.24],[0,0,0],[.3,.38,.24]),t.fan(d);let p=new Te({vertexColors:!0,roughness:.7});p.onBeforeCompile=h=>{h.uniforms.uT=Re,h.vertexShader=`uniform float uT;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float cp=instanceMatrix[3].x*2.7+instanceMatrix[3].z*1.9;float cj=abs(sin(uT*4.6+cp));transformed.y=transformed.y*(.92+.1*cj)+cj*.34;`)},p.customProgramCacheKey=()=>"fans";let x=new wn(d.geos().matte,p,l.length),c=new se;l.forEach((h,m)=>{c.makeRotationY(Math.atan2(a.x-h[0],0)).setPosition(h[0],h[1],h[2]),x.setMatrixAt(m,c),x.setColorAt(m,ns(t.fans[h[3]*99%t.fans.length|0]))}),x.castShadow=!0,x.computeBoundingSphere(),this.add(x)}flags(t,e,i,s="paint"){let{T:r}=this,a=[],o=[],l=new wt,f=t.map(ns);for(let p of i){let c=r.pos(p,-(r.hw+2.4)),h=r.pos(p,r.hw+2.4),m=r.at(r.py,p)+7.6,u=[];for(let g=0;g<=14;g++){let _=g/14;u.push([Jt(c.x,h.x,_),m-Math.sin(_*Math.PI)*1.5,Jt(c.z,h.z,_)])}l.add(Ht(u,.035,20,4),"#f2e2bd","matte");for(let g=0;g<14;g++){let _=u[g],S=u[g+1],M=f[g%f.length];a.push(..._,...S,(_[0]+S[0])/2,(_[1]+S[1])/2-.95,(_[2]+S[2])/2);for(let w=0;w<3;w++)o.push(M.r,M.g,M.b)}for(let g of[c,h])l.add(dt(.14,.18,7.6+1.5,8),e,s,[g.x,m-7.6/2-.5,g.z])}let d=new xe;d.setAttribute("position",new Vt(a,3)),d.setAttribute("color",new Vt(o,3)),d.computeVertexNormals(),this.add(new te(d,gn.two),this.mesh(l))}signs(t,e,i,s=0){let{T:r}=this,a=new wt,o=zn(256,256,(p,x)=>{p.fillStyle=t,p.fillRect(0,0,x,x),p.fillStyle=e;for(let c=0;c<2;c++){p.beginPath();let h=30+c*100;p.moveTo(h,24),p.lineTo(h+50,24),p.lineTo(h+110,128),p.lineTo(h+50,232),p.lineTo(h,232),p.lineTo(h+60,128),p.fill()}}),l=new Te({map:o,roughness:.6,emissive:"#fff",emissiveMap:o,emissiveIntensity:s}),f=new ii(2.1,2.1,.16),d=-99;for(let p=0;p<r.n;p++){let x=p*r.ds;if(Math.abs(r.ks[p])<.021||r.bridge[p]||x-d<9||this.inLog(x))continue;d=x;let c=-Math.sign(r.ks[p]),h=this.place(x,c*(r.hw+6.1)),m=r.pos(x-16,0),u=new te(f,l);u.position.set(h.x,h.y+1.75,h.z),u.lookAt(m.x,h.y+1.75,m.z),c>0&&(u.scale.x=-1),u.castShadow=!0,this.add(u),a.add(dt(.13,.15,2.6,8),i,"paint",[h.x,h.y+.6,h.z])}this.add(this.mesh(a))}motes(t){let{r:e,up:i}=this,s=t.n,r=new xe,a=new Float32Array(s*3);for(let f=0;f<s*3;f++)a[f]=e();r.setAttribute("position",new Xe(a,3));let o=new Ue({transparent:!0,depthWrite:!1,blending:mn,uniforms:{uT:Re,cam:{value:new U},px:{value:1},c:{value:ns(t.col).multiplyScalar(t.k||1)},sz:{value:t.size},rs:{value:t.rise||0},ring:{value:t.ring?1:0}},vertexShader:"uniform float uT,px,sz,rs;uniform vec3 cam;varying float al;varying float id;void main(){vec3 b=vec3(70.,26.,70.);vec3 p=position*b;p+=vec3(sin(uT*.5+position.y*40.)*1.6,uT*rs*(.6+position.x*.8),cos(uT*.4+position.z*45.)*1.6);p=mod(p-cam+vec3(0.,6.,0.),b)-vec3(b.x*.5,0.,b.z*.5)+cam-vec3(0.,6.,0.);vec4 q=viewMatrix*vec4(p,1.);al=smoothstep(35.,20.,-q.z)*smoothstep(.5,2.5,-q.z);id=fract(position.x*91.);gl_Position=projectionMatrix*q;gl_PointSize=min(px*sz*(.5+id)/-q.z,60.);}",fragmentShader:"varying float al,id;uniform vec3 c;uniform float ring;void main(){vec2 q=gl_PointCoord-.5;float l=length(q);float d=smoothstep(.5,0.,l);d*=d;if(ring>.5)d=smoothstep(.5,.44,l)*(.1+.9*smoothstep(.3,.47,l))+smoothstep(.12,.04,length(q+vec2(.16,.16)))*.9;gl_FragColor=vec4(c*d*al,1.);}"}),l=new Ni(r,o);l.frustumCulled=!1,l.renderOrder=6,this.add(l),i.push((f,d,p)=>{o.uniforms.cam.value.copy(d.position),o.uniforms.px.value=p/(2*Math.tan(d.fov*Math.PI/360))})}rays(t,e){let{T:i,r:s,sunDir:r}=this,a=new Ge(1,1),o=new Ue({transparent:!0,depthWrite:!1,side:Le,blending:mn,uniforms:{uT:Re,c:{value:ns(this.m.sun).multiplyScalar(t)}},vertexShader:"varying vec2 v;varying float ph,ds;void main(){v=uv;ph=instanceMatrix[3].x;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);ds=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float ph,ds;uniform float uT;uniform vec3 c;void main(){float a=smoothstep(0.,.4,v.x)*smoothstep(1.,.6,v.x)*smoothstep(0.,.35,v.y)*smoothstep(1.,.55,v.y);a*=.55+.45*sin(uT*.6+ph);a*=smoothstep(5.,18.,ds)*smoothstep(130.,60.,ds);gl_FragColor=vec4(c*a,1.);}"}),l=[];for(let c=0;c<e;c++)l.push(this.place(c/e*i.L+s()*8,(s()<.5?-1:1)*(s()*i.hw*2.6+1)));let f=new wn(a,o,l.length),d=new se,p=r.clone(),x=new U(1,0,0).cross(p).normalize();l.forEach((c,h)=>{let m=2.5+s()*4.5,u=x.clone().applyAxisAngle(p,s()*Math.PI),g=u.clone().cross(p);d.makeBasis(u.multiplyScalar(m),p.clone().multiplyScalar(34),g).setPosition(c.x+p.x*13,c.y+p.y*13,c.z+p.z*13),f.setMatrixAt(h,d)}),f.frustumCulled=!1,f.renderOrder=5,this.add(f)}hazard(t,e,i={}){let s=this.mesh(e);this.add(s),this.haz.push({s:t*this.T.L,g:s,amp:this.T.hw-1.5,w:i.w||.8,ph:t*40,hop:i.hop||0,spin:i.spin||0,say:i.say||"Oei!",face:i.face})}done(){let{m:t,W:e,up:i,sunDir:s}=this,r=new ys(t.sun,t.sunI);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:260}),r.shadow.bias=-6e-4,r.shadow.normalBias=.07,r.shadow.radius=1.6,e.add(r,r.target,new dr(t.hemiS,t.hemiG,t.hemiI));let a=new U;return i.push((o,l,f,d)=>{d&&(a.set(Math.round(d.x/2)*2,d.y,Math.round(d.z/2)*2),r.target.position.copy(a),r.position.copy(a).addScaledVector(s,130))}),{group:e,update:(o,l,f,d)=>{for(let p of i)p(o,l,f,d)},sun:r,mats:this.mats,haz:this.haz}}};var ws=(n=20,t=1.571)=>new Dn(1,n,Math.round(n*.5),0,Mt,0,t),Ws=(n,t,e)=>new De().setFromEuler(new _n(n,t,e));function ef(n,t,e,i,s,r,a="paint",o=1){let l=new ji(t.map(f=>new U(...f)));for(let f=0;f<i;f++){let d=[0,.5,1].map(p=>l.getPoint((f+p)/i).toArray());n.add(Ht(d,e,2,9),f%2?s:r,a)}for(let f of[0,1])n.add(L(9),f&&(i-1)%2?s:r,a,l.getPoint(f).toArray(),[0,0,0],e)}function cd(n,t){let e=n.def.id==="ijs",i=new ua(n,t,e?111:101),{r:s,up:r,mats:a}=i,o=e?["#8fc4dc","#d8f2ff","#6fa4c8","#f2fbff"]:["#8d83bd","#a79ad2","#6f659f","#b9aede"],l=a.cry=new Te({vertexColors:!0,roughness:.12,flatShading:!0,envMapIntensity:1.6});l.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*1.15;`)},l.customProgramCacheKey=()=>"cry",a.moon=Ei({vertexColors:!0,roughness:.95,flatShading:!0},"float n1=texture2D(uN,vW.xz*.09+vW.y*.07).r;diffuseColor.rgb*=.6+n1*.8;","","moonrock"),a.glass=new si({color:"#bfe9ff",roughness:.03,transparent:!0,opacity:.24,envMapIntensity:3,clearcoat:1,depthWrite:!1,emissive:"#3fc8ff",emissiveIntensity:.16});{let[c,h,m,u,g]=(e?["#7fc0dc","#d4f0fc","#3f7ca6","#ffffff","#0e3f66"]:["#7d74ad","#a79bd0","#4f4680","#d7cdf0","#2a2258"]).map(ns);i.terrain((_,S,M,w,y,v)=>{_.copy(c).lerp(h,Ae(S*.03,M*.03,3)*1.3-.1),_.lerp(m,oe(.35,.9,v)*.8),_.lerp(u,oe(.55,.75,Ae(S*.07+3,M*.07,3))*.5),_.lerp(m,oe(60,120,y)*.4),_.lerp(g,oe(-3,-14,w))},Ei({vertexColors:!0,roughness:.96,envMapIntensity:.5},`float na=texture2D(uN,vW.xz*.03).r,nb=texture2D(uN,vW.xz*.14).r,nc=texture2D(uN,vW.xz*.7).r;diffuseColor.rgb*=(.55+nb*.75)*(.62+nc*.72);
   vec2 g=vW.xz*.16;vec2 ci=floor(g),cf=fract(g);float hh=fract(sin(dot(ci,vec2(12.9,78.2)))*4375.5);vec2 cc=vec2(.5)+(vec2(fract(hh*7.3),fract(hh*13.7))-.5)*.4;float cr=.10+.18*fract(hh*3.1),cd=length(cf-cc)/cr;float on=step(.45,hh)*smoothstep(.5,.9,vWN.y);diffuseColor.rgb*=mix(1.,cd<1.?.62+.25*dot(normalize(cf-cc+.001),vec2(-.7,-.7)):1.+.35*smoothstep(1.35,1.,cd),on);`,`${e?"float gs=pow(texture2D(uN,vW.xz*1.7).r,7.)*smoothstep(.7,.95,vWN.y);totalEmissiveRadiance+=vec3(.6,.9,1.1)*gs*3.;":""}float dp=smoothstep(-9.,-27.,vW.y);float vn=texture2D(uN,vW.xz*.045+uT*.004).r;totalEmissiveRadiance+=vec3(.02,.85,.95)*dp*pow(smoothstep(.35,.65,vn),2.)*1.6+vec3(.5,.05,.9)*dp*.35;`,e?"ijsmaan":"maan"))}{let c=h=>zn(512,1024,(m,u,g)=>{let _=Ye(4);if(m.fillStyle=h?"#000":"#39405f",m.fillRect(0,0,u,g),!h){for(let S=0;S<8;S++)for(let M=0;M<4;M++){let w=u*.07+M*u*.215,y=S*g/8;m.fillStyle=["#3f4769","#454e72","#3a4262","#414a6c"][_()*4|0],m.fillRect(w+2,y+2,u*.215-4,g/8-4),m.fillStyle="rgba(190,210,255,.13)",m.fillRect(w+2,y+2,u*.215-4,3),m.fillStyle="rgba(0,0,10,.35)",m.fillRect(w+2,y+g/8-5,u*.215-4,3);for(let[v,b]of[[9,9],[u*.215-12,9],[9,g/8-13],[u*.215-12,g/8-13]])m.fillStyle="#232842",m.beginPath(),m.arc(w+v,y+b,3.4,0,Mt),m.fill(),m.fillStyle="#8f9cc8",m.beginPath(),m.arc(w+v-1,y+b-1,1.6,0,Mt),m.fill()}for(let S=0;S<260;S++){m.strokeStyle=`rgba(${_()>.5?"200,215,255":"10,12,30"},.10)`;let M=_()*u,w=_()*g;m.beginPath(),m.moveTo(M,w),m.lineTo(M+(_()-.5)*16,w+20+_()*70),m.stroke()}}for(let S of[0,1]){let M=S?u*.934:0,w=u*.066;h||(m.fillStyle="#e9edfb",m.fillRect(M,0,w,g));for(let y=0;y<16;y++){let v=y*g/16;m.fillStyle=h?y%2?"#ff3fa8":"#21d8ff":y%2?"#ff5db6":"#45dcff",m.beginPath(),m.roundRect(M+6,v+5,w-12,g/16-10,7),m.fill()}m.fillStyle=h?"#2bd9ff":"#7be9ff",m.fillRect(S?u*.915:u*.078,0,u*.007,g)}for(let S=0;S<4;S++){let M=S*g/4+30;m.fillStyle=h?"#31406a":"#9fb0e6",m.beginPath(),m.moveTo(u*.5-26,M+50),m.lineTo(u*.5,M+20),m.lineTo(u*.5+26,M+50),m.lineTo(u*.5+26,M+66),m.lineTo(u*.5,M+36),m.lineTo(u*.5-26,M+66),m.fill()}});i.road(new Te({map:c(0),emissiveMap:c(1),emissive:"#ffffff",emissiveIntensity:1.15,normalMap:i.normal(4,140),normalScale:new mt(.16,.16),roughness:.66,metalness:.1,side:Le}))}i.deck({deck:["#4a5378","#3e4668"],gap:.9,round:.08,mat:"matte",edge:["#21d8ff","#ff3fa8"],edgeMat:"glow",beam:"#9aa6d0",post:"#c8d0ee",tip:["#21d8ff","#ff5db6"],tipMat:"glow",rail:"#d6def8",railMat:"metal",sag:0}),i.gate({post:(c,h,m,u,g)=>{c.add(dt(.55,.75,1.2,14),"#e9edfb","paint",[h,m+.2,u]),c.add(dt(.34,.34,11,14),"#dfe5fa","paint",[h,m+5.5,u]);for(let _=0;_<5;_++)c.add(Ot(.42,.1,18),_%2?"#ff3fa8":"#21d8ff","glow",[h,m+1.6+_*2.1,u],[Math.PI/2,0,0]);c.add(Tn([[0,0],[.8,.1],[1.1,.9],[.8,1.9],[0,3]],18),"#ff5a4a","paint",[h,m+10.8,u]),c.add(L(12),"#ffe15a","glow",[h,m+13.9,u],[0,0,0],.28),c.add(Ot(1.5,.07,26),"#ffe15a","metal",[h,m+11.9,u],[1.3,.3,0])},bar:"#c9d2f2",barMat:"metal",seat:["#5a63a0","#6d77b8"],seatMat:"paint",trim:"#21d8ff",roof:["#e9edfb","#7a5ad0"],roofMat:"paint",ban:["#3a2a8a","#1a1650","#0a0830","#7df0ff"],lit:.5,deco:(c,h,m)=>{let u=Ye(8);for(let g=0;g<120;g++)c.fillStyle=rn(u,["#fff","#ffe15a","#ff8fd0"]),c.beginPath(),c.arc(u()*h,u()*m,1+u()*4,0,Mt),c.fill()},line:["#10142c","#f2f6ff"],fans:["#8df05a","#4fd8e8","#ff8fd0","#ffcb3d","#b98cff","#ff9a4d"],fan:c=>{c.add(L(8),"#ffffff","matte",[0,1.2,.3],[0,0,0],.24),c.add(L(7),"#1c1420","matte",[0,1.22,.47],[0,0,0],.13);for(let h of[-1,1])c.add(dt(.03,.03,.5,5),"#ffffff","matte",[h*.16,1.62,0],[0,0,h*-.3]),c.add(L(6),"#ffffff","matte",[h*.24,1.9,0],[0,0,0],.1),c.add(new ci(.09,.4,2,5),"#ffffff","matte",[h*.5,1,0],[0,0,h*-.7]);c.add(Wt(.3,.06,.06,.02,1),"#1c1420","matte",[0,.9,.42])}}),i.flags(["#21d8ff","#ff5db6","#ffe15a","#8df05a","#b98cff"],"#c9d2f2",[-50,-36,14,34,48],"metal"),i.signs("#16183a","#35e0ff","#9aa6d0",.9);{let c=new wt,[h,m]=n.def.log.map(E=>E*n.L),u=Math.round((m-h)/5),g=n.hw+3.3;for(let E=0;E<=u;E++){let T=Jt(h,m,E/u),C=n.pos(T,0),O=n.at(n.py,T),D=Math.atan2(C.tx,C.tz);c.add(Ot(g,.34,40),"#dfe5fa","paint",[C.x,O+.6,C.z],[0,D,0]),c.add(Ot(g-.36,.09,40),E%2?"#ff3fa8":"#21d8ff","glow",[C.x,O+.6,C.z],[0,D,0]),c.add(Ot(g+.2,.12,30),"#7a5ad0","metal",[C.x,O+.6,C.z],[0,D,0])}for(let E=0;E<7;E++){let T=Jt(.02,Math.PI-.02,E/6),C=[];for(let O=0;O<=u*2;O++){let D=Jt(h,m,O/u/2),W=n.pos(D,Math.cos(T)*(g+.1));C.push([W.x,n.at(n.py,D)+.6+Math.sin(T)*(g+.1),W.z])}c.add(Ht(C,E%2?.1:.2,u*4,7),E%2?"#9aa6d0":"#e9edfb","metal")}i.add(i.mesh(c));let _=[],S=[],M=Math.round((m-h)/3),w=16;for(let E=0;E<=M;E++){let T=Jt(h,m,E/M),C=n.at(n.py,T);for(let O=0;O<=w;O++){let D=Jt(.35,Math.PI-.35,O/w),W=n.pos(T,Math.cos(D)*g);if(_.push(W.x,C+.6+Math.sin(D)*g,W.z),E<M&&O<w){let I=E*(w+1)+O;S.push(I,I+w+1,I+1,I+1,I+w+1,I+w+2)}}}let y=new xe;y.setAttribute("position",new Vt(_,3)),y.setIndex(S),y.computeVertexNormals();let v=a.glass.clone();v.side=Le,v.opacity=.13;let b=new te(y,v);b.renderOrder=4,i.add(b)}let f=(c,h,m,u)=>{let g=new te(ws(32),a.glass);g.position.set(c,h,m),g.scale.setScalar(u),g.renderOrder=4,i.add(g)},d=(c,h,m,u)=>{let g=i.spot(c,h,10*m),_=new wt,S=(w,y,v)=>{let b=Math.cos(g.a),E=Math.sin(g.a);return[g.x+(w*b+v*E)*m,g.y-.4+y*m,g.z+(-w*E+v*b)*m]},M=w=>[w*m,w*m,w*m];if(_.add(dt(6.2,6.6,1.6,32),"#dfe5fa","paint",S(0,.6,0),[0,0,0],M(1)),_.add(Ot(6.3,.18,40),"#21d8ff","glow",S(0,1.45,0),[Math.PI/2,0,0],M(1)),u===0){f(...S(0,1.3,0),5.9*m),_.add(dt(5.6,5.6,.3,28),"#3fae5a","matte",S(0,1.4,0),[0,0,0],M(1));for(let w=0;w<9;w++){let y=w*2.4,v=1+w*.45;_.add(dt(.14,.2,1.6,7),"#8a6a4a","matte",S(Math.cos(y)*v,2.2,Math.sin(y)*v),[0,0,0],M(1)),_.add(Ss(w,1),rn(s,["#5fd13e","#8de05a","#ff9ad0"]),"flat",S(Math.cos(y)*v,3.5,Math.sin(y)*v),[0,w,0],M(.95))}}else{_.add(ws(28),"#f4f6ff","paint",S(0,1.3,0),[0,0,0],M(5.4));for(let w=0;w<7;w++){let y=w/7*Mt;_.add(L(14),"#ffcf5a","glow",S(Math.cos(y)*4.72,3.6,Math.sin(y)*4.72),[0,0,0],[.75*m,.75*m,.75*m])}_.add(Ot(4.1,.28,34),"#ff5a4a","paint",S(0,4.8,0),[Math.PI/2,0,0],M(1)),_.add(dt(.09,.09,4,6),"#c9d2f2","metal",S(0,8.2,0),[0,0,0],M(1)),_.add(L(10),"#ff3fa8","glow",S(0,10.3,0),[0,0,0],M(.3))}for(let w of[-1,1]){_.add(dt(1.7,1.7,5.5,20),"#e9edfb","paint",S(w*8.2,1.2,0),[0,g.a,Math.PI/2],M(1));for(let y of[-1,1])_.add(Ot(1.75,.18,22),"#7a5ad0","metal",S(w*(8.2+y*1.5),1.2,0),[0,g.a+Math.PI/2,0],M(1));_.add(ws(20),"#f4f6ff","paint",S(w*11.6,.6,0),[0,0,0],M(2.9)),_.add(L(12),"#ffcf5a","glow",S(w*11.6,2,2.35),[0,0,0],M(.62))}_.add(dt(.25,.5,4,10),"#9aa6d0","metal",S(-6,1.8,-7),[0,0,0],M(1)),_.add(Tn([[0,0],[1.3,.25],[2.3,1],[2.4,1.05],[1.3,.4],[0,.15]],26),"#f4f6ff","paint",S(-6,4,-7),[.9,g.a,0],M(1)),_.add(dt(.05,.05,2,5),"#ff5a4a","paint",S(-6,4.8,-6),[.9,g.a,0],M(1));for(let w=0;w<3;w++)_.add(dt(.12,.12,2.4,6),"#9aa6d0","metal",S(6+w*3.4,.9,-7),[0,0,0],M(1)),_.add(Wt(3,.12,2.1,.04,1),"#2338a8","paint",S(6+w*3.4,2.3,-7),[.7,g.a,0],M(1)),_.add(Wt(3.15,.08,2.25,.04,1),"#dfe5fa","metal",S(6+w*3.4,2.25,-7),[.7,g.a,0],M(1));i.add(i.mesh(_))};e?(d(.14,-36,1.1,0),d(.27,34,1,1),d(.47,36,1,1),d(.72,40,1,0),d(.84,-36,1.1,1)):(d(.035,38,1,0),d(.165,-34,1.1,1),d(.52,-36,1,1),d(.575,36,1.15,0),d(.7,38,1,1),d(.93,36,.9,0));{let c=i.spot(.36,40,15),h=new wt,m=c.y-.5;h.add(dt(8,9,1.6,8),"#9aa6d0","paint",[c.x,m+.6,c.z]),h.add(dt(5,5,.2,28),"#2a3052","matte",[c.x,m+1.5,c.z]),h.add(Ot(5.2,.16,36),"#ffe15a","glow",[c.x,m+1.5,c.z],[Math.PI/2,0,0]);for(let S=0;S<9;S++)for(let[M,w]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.add(Wt(.28,2.8,.28,.03,1),"#ff5a4a","paint",[c.x-7.4+M,m+2.6+S*2.7,c.z+w]),M===w&&h.add(dt(.09,.09,3.4,5),"#ffd0c8","metal",[c.x-7.4,m+2.6+S*2.7,c.z+w],[0,0,.63*(S%2?1:-1)]);for(let S of[9,19])h.add(Wt(3.6,.3,1,.05,1),"#ffe15a","paint",[c.x-4.9,m+S,c.z]);i.add(i.mesh(h));let u=new wt;u.add(Tn([[1.1,0],[1.9,2],[2.4,6],[2.5,11],[2.1,16],[1.2,20],[0,23.5]],30),"#f6f8ff","paint",[0,2.6,0]),u.add(Tn([[2.14,0],[1.24,4.05],[0,7.6]],30),"#ff5a4a","paint",[0,18.6,0]);for(let S of[7,13.4])u.add(Ot(S>9?2.5:2.42,.16,34),"#21d8ff","glow",[0,S,0],[Math.PI/2,0,0]);for(let S=0;S<4;S++){let M=S/4*Mt+.4,w=Math.cos(M),y=Math.sin(M);u.add(Wt(2.4,4.4,.35,.14,2),"#ff5a4a","paint",[w*3,3.6,y*3],Ws(0,-M,0).multiply(Ws(0,0,.42))),u.add(L(16),"#ffcf5a","glow",[w*2.25,15.2,y*2.25],[0,0,0],.55),u.add(Ot(.62,.13,18),"#c9d2f2","metal",[w*2.28,15.2,y*2.28],[0,-M+Math.PI/2,0])}u.add(dt(1.1,1.7,1.5,20,!0),"#5a6080","metal",[0,2.2,0]);let g=i.mesh(u);g.position.set(c.x,m+.2,c.z),i.add(g);let _=new te(new _s(1.5,9,16,5,!0).rotateX(Math.PI).translate(0,-4.5,0),new Ue({transparent:!0,depthWrite:!1,blending:mn,side:Le,uniforms:{uT:Re},vertexShader:"varying float y;uniform float uT;void main(){y=-position.y/9.;vec3 p=position;p.xz*=1.+.2*sin(uT*40.+p.y*3.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){vec3 c=mix(vec3(1.5,2.,4.),vec3(4.,1.2,.2),smoothstep(0.,.4,y));gl_FragColor=vec4(c*(1.-y),1.);}"}));_.position.y=2,g.add(_),r.push(()=>{let S=(Re.value+9)%34,M=Math.max(0,S-10);_.visible=S>8.2,g.position.y=m+.2+M*M*3.2,g.visible=M<13,g.position.x=c.x+(S>8.2&&S<11?Math.sin(S*70)*.08:0),M>=13&&S<33&&(_.visible=!1)})}for(let c=0;c<3;c++){let h=new wt,m=Ye(c+40);for(let u=0;u<5+c;u++){let g=u*2.4+c,_=(u?1.1:2.6)+m()*1.5,S=u?.35+m()*.35:.06,M=.22+_*.12,w=Oi(Math.cos(g)*S,1,Math.sin(g)*S),y=new U(0,_*.5,0).applyQuaternion(w);h.add(dt(M,M*.75,_,6),"#ffffff","cry",[Math.cos(g)*S*1.2+y.x,y.y-.2,Math.sin(g)*S*1.2+y.z],w);let v=new U(0,_+M*.6,0).applyQuaternion(w);h.add(le(M,M*1.5,6),"#ffffff","cry",[Math.cos(g)*S*1.2+v.x,v.y-.2+M*.1,Math.sin(g)*S*1.2+v.z],w)}i["kr"+c]=h}let p=e?["#2fe0ff","#7df0ff","#5a9bff","#5affd0","#c8a0ff"]:["#2fe0ff","#ff4fc0","#8f6bff","#5affb0","#ffb03a"];i.scatter(190,7.4,40,1.6,(c,h,m,u,g)=>i.put("kr"+(s()*3|0),c,h,m,.7+s()*1.1,s()*6,p[(g/n.L*9+s()*1.4|0)%5],.9+s()*.5),{gap:5,low:2});for(let c=0,h=0;c<900&&h<70;c++){let m=n.def.kloof[0]+(s()-.5)*92,u=n.def.kloof[1]+(s()-.5)*92,g=n.height(m,u);g>-14||(h++,i.put("kr"+(s()*3|0),m,g-.3,u,2+s()*3.5,s()*6,rn(s,["#2fe0ff","#5affb0","#8f6bff"]),1+s()*.7))}for(let c=0;c<3;c++){i.flush("kr"+c,i["kr"+c],{cast:!1});let h=new wt;h.add(Ss(c+60,2),"#ffffff","moon"),i["ro"+c]=h}i.scatter(420,7,52,1.3,(c,h,m,u)=>i.put("ro"+(s()*3|0),c,h-.1,m,.35+s()*s()*(u>22?4.2:1.3),s()*6,rn(s,o),.6+s()*.6),{gap:2.5});for(let c=0;c<70;c++){let h=s()*Mt,m=90+s()*190;i.put("as"+c%3,n.cx+Math.cos(h)*m,34+s()*70,n.cz+Math.sin(h)*m,1.5+s()*s()*8,s()*6,rn(s,o),.8)}for(let c=0;c<3;c++)i.flush("ro"+c,i["ro"+c]),i.flush("as"+c,i["ro"+c],{cast:!1,cell:190});{let c=new wt;c.add(dt(.11,.17,3,8),"#c9d2f2","metal",[0,1.4,0]),c.add(Ot(.5,.09,20),"#ffffff","glow",[0,3.4,0]),c.add(L(10),"#ffffff","glow",[0,3.4,0],[0,0,0],.2);for(let h=18,m=0;h<n.L-8;h+=22,m++){if(i.bridge(h)||i.inLog(h))continue;let u=m%2?1:-1,g=i.place(h,u*(n.hw+5.9));i.put("lamp",g.x,g.y,g.z,1,Math.atan2(g.tx,g.tz),p[m%5])}i.flush("lamp",c,{tint:["glow"]})}{let c=[];for(let m=0;m<4;m++){let u=new wt;u.add(Tn([[0,-.5],[1.6,-.35],[3,.1],[1.7,.55],[0,.6]],32),rn(s,["#c9d2f2","#b98cff","#8df0c0"]),"paint"),u.add(ws(22),"#9ff3ff","paint",[0,.5,0],[0,0,0],[1.25,1.1,1.25]),u.add(Ot(2.55,.1,30),"#5a63a0","metal",[0,.12,0],[Math.PI/2,0,0]);for(let _=0;_<9;_++){let S=_/9*Mt;u.add(L(8),p[_%5],"glow",[Math.cos(S)*2.45,-.12,Math.sin(S)*2.45],[0,0,0],.2)}let g=i.mesh(u,!1);i.add(g),c.push(g)}let h=e?i.rond(4,20,32,42):[[40,26,-30,46],[-120,34,-60,50],[-130,30,170,48],[-20,38,210,52]];r.push(()=>{let m=Re.value;c.forEach((u,g)=>{let[_,S,M,w]=h[g],y=m*.22+g*2;u.position.set(_+Math.cos(y)*w,S+Math.sin(m*.9+g)*3,M+Math.sin(y*1.3)*w),u.rotation.set(Math.sin(m+g)*.16,m*1.4,Math.cos(m*.8+g)*.16)})})}{let h=new Ge(1,1),m=new Ue({transparent:!0,depthWrite:!1,side:Le,blending:mn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float a=pow(v.x,3.)*smoothstep(.5,0.,abs(v.y-.5));gl_FragColor=vec4(vec3(1.2,1.7,2.4)*a*2.,1.);}"}),u=[];for(let g=0;g<5;g++){let _=new te(h,m);_.scale.set(46,1.1,1),_.frustumCulled=!1,i.add(_),u.push(_)}r.push((g,_)=>{u.forEach((S,M)=>{let w=(Re.value*.55+M*1.37)%5.5,y=Math.floor((Re.value*.55+M*1.37)/5.5),v=y*2.4+M;S.visible=w<1,S.position.set(_.position.x+Math.cos(v)*220+w*120,130-w*60,_.position.z+Math.sin(v)*220),S.rotation.set(0,0,-.46)})})}let x=()=>{let c=new wt;c.add(dt(1.15,1.25,.55,26),"#f4f6ff","paint",[0,.45,0]),c.add(Ot(1.2,.12,28),"#ff5a4a","paint",[0,.35,0],[Math.PI/2,0,0]),c.add(ws(18),"#2a3052","paint",[0,.7,0],[0,0,0],[.7,.5,.7]);for(let h of[-1,1]){c.add(L(10),"#35e0ff","glow",[h*.24,.98,.52],[0,0,0],.13),c.add(dt(.5,.5,.08,14),"#ffe15a","matte",[h*.9,.12,.8]);for(let m=0;m<6;m++)c.add(Wt(.9,.04,.07,.02,1),"#ffb03a","matte",[h*.9,.09,.8],[0,m*.52,0])}return c.add(dt(.03,.03,.7,5),"#c9d2f2","metal",[0,1.4,-.2]),c.add(L(8),"#ff3fa8","glow",[0,1.8,-.2],[0,0,0],.13),c};for(let[c,h]of n.def.haz||[[.2,.75],[.505,-.9],[.685,.8]])i.hazard(c,x(),{w:h,spin:1,say:"Biep biep!"});if(e){let c=new xe,h=[],m=[],u=[],g=0;for(let b=0;b<4;b++)for(let E=0;E<=40;E++){let T=(E/40-.5)*2.5+b*1.55,C=330+b*26+Math.sin(E*.55+b)*26;for(let O of[0,1])h.push(Math.cos(T)*C,70+b*12+O*(120+40*Math.sin(E*.31+b)),Math.sin(T)*C),m.push(E/40,O);E<40&&u.push(g,g+1,g+2,g+1,g+3,g+2),g+=2}c.setAttribute("position",new Vt(h,3)),c.setAttribute("uv",new Vt(m,2)),c.setIndex(u);let _=new te(c,new Ue({transparent:!0,depthWrite:!1,side:Le,blending:mn,fog:!1,uniforms:{uT:Re,uN:{value:i.tx.noise}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT;uniform sampler2D uN;void main(){float n=texture2D(uN,vec2(v.x*1.6+uT*.006,uT*.004)).r,k=texture2D(uN,vec2(v.x*9.+uT*.02,.3)).r;float y=v.y+(n-.5)*.35;float a=smoothstep(.02,.16,y)*pow(max(0.,1.-y),1.7)*(.35+1.1*k)*smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x)*smoothstep(.25,.6,n);vec3 c=mix(vec3(.10,1.5,.75),vec3(.75,.25,1.6),smoothstep(.15,.75,y));gl_FragColor=vec4(c*a*1.15,1.);}"}));_.frustumCulled=!1,_.renderOrder=-1,i.add(_),r.push((b,E)=>_.position.set(E.position.x,0,E.position.z));let S=new Ue({transparent:!0,depthWrite:!1,uniforms:{uT:Re},vertexShader:"uniform float uT;varying vec2 v;varying float al;void main(){v=uv-.5;vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float id=instanceMatrix[0].x,cy=fract(uT*.11+o.x*.013),on=smoothstep(.45,.5,cy)*smoothstep(1.,.85,cy),ph=fract(uT*.55+id);al=sin(ph*3.1416)*on;o.y+=ph*15.*(.6+.4*on);o.xz+=vec2(sin(id*40.),cos(id*33.))*ph*2.4;vec4 q=viewMatrix*o;q.xy+=position.xy*(1.6+ph*6.);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 v;varying float al;void main(){float d=smoothstep(.5,0.,length(v));gl_FragColor=vec4(vec3(.8,.95,1.),d*d*al*.5);}"}),M=14,w=9,y=new wn(new Ge(1,1),S,M*w),v=new se;for(let b=0;b<w;b++){let E=i.place((b+.5)/w*n.L,(b%2?1:-1)*(n.hw+9));for(let T=0;T<M;T++)y.setMatrixAt(b*M+T,v.makeScale((T+.5)/M,1,1).setPosition(E.x,E.y,E.z));i.put("ro1",E.x,E.y,E.z,1,0,"#e8f8ff",.35)}y.frustumCulled=!1,y.renderOrder=3,i.add(y)}return i.motes({n:160,col:"#9fc8ff",size:.1,k:.7}),i.done()}var oy="vec2 sq=vW.xz*SC;vec2 si=floor(sq),sf=fract(sq)-.5;float sh=fract(sin(dot(si,vec2(12.98,78.23)))*43758.5);float sa=sh*6.283;vec2 sd=vec2(cos(sa),sin(sa));sf+=(vec2(fract(sh*7.1),fract(sh*11.3))-.5)*.35;float sl=clamp(dot(sf,sd),-.2,.2);float sp=smoothstep(.085,.06,length(sf-sd*sl))*step(.42,fract(sh*5.7));vec3 sc2=.5+.5*cos(6.283*(fract(sh*9.3)+vec3(0.,.33,.67)));sc2=sc2*.75+.2;";function fd(n,t){let e=n.def.id==="feest",i=new ua(n,t,e?212:202),{r:s,up:r,mats:a}=i,o=["#ff5d8f","#ffcf3c","#57c9f0","#7fd858","#b98cff","#ff8f4d"];a.sugar=Ei({vertexColors:!0,roughness:.55,envMapIntensity:1},"float g1=texture2D(uN,vW.xy*.9+vW.zz*.7).r,g2=fract(sin(dot(floor(vW*26.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb=mix(diffuseColor.rgb*(.86+g1*.28),vec3(1.),step(.86,g2)*.55);","","suiker"),a.cake=Ei({vertexColors:!0,roughness:.92},"float g1=texture2D(uN,vec2(vW.x+vW.z,vW.y*1.3)*.22).r,g2=texture2D(uN,vW.xz*.9+vW.y).r;diffuseColor.rgb*=.55+g1*.45+g2*.45;","","cake");{let[c,h,m,u,g,_]=(e?["#b98cff","#ff9cc4","#ffe0c0","#8fb8ff","#7a4528","#ff8fb8"]:["#ff9cc4","#a6e8b4","#ffeccb","#d7b8ff","#7a4528","#ff8fb8"]).map(ns);i.terrain((S,M,w,y,v,b)=>{let E=Ae(M*.018+2,w*.018+6,3);S.copy(h).lerp(c,oe(.38,.56,E)),S.lerp(u,oe(.56,.72,Ae(M*.022+20,w*.022,3))*.8),S.lerp(m,1-oe(n.hw+1,n.hw+4+Gs(M*.2,w*.2)*3,v)),S.lerp(g,oe(.75,1.2,b)*.85),y<1.2&&S.lerp(_,oe(1.2,.2,y))},Ei({vertexColors:!0,roughness:.6,envMapIntensity:.9},`float na=texture2D(uN,vW.xz*.02).r,nb=texture2D(uN,vW.xz*.11).r;diffuseColor.rgb*=.80+nb*.36;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.1,1.02,.95),na);${oy.replace("SC","1.05")}float flt=smoothstep(.75,.92,vWN.y)*smoothstep(95.,45.,-vViewPosition.z*-1.);diffuseColor.rgb=mix(diffuseColor.rgb,sc2,sp*flt);`,"","snoepgrond"))}{let c=zn(1024,1024,(h,m,u)=>{let g=Ye(6);h.fillStyle="#6f3f26",h.fillRect(0,0,m,u);let _=m*.075,S=m*.85,M=4,w=8;for(let v=0;v<w;v++)for(let b=0;b<M;b++){let E=_+b*S/M,T=v*u/w,C=S/M,O=u/w;h.fillStyle=["#74432a","#7a472c","#6f3f26","#7f4c30"][g()*4|0],h.fillRect(E,T,C,O),h.fillStyle="rgba(255,214,170,.20)",h.fillRect(E+6,T+6,C-12,7),h.fillRect(E+6,T+6,7,O-12),h.fillStyle="rgba(50,20,8,.38)",h.fillRect(E+6,T+O-13,C-12,7),h.fillRect(E+C-13,T+6,7,O-12),h.fillStyle="rgba(50,20,8,.5)",h.fillRect(E-2,T,4,O),h.fillRect(E,T-2,C,4)}for(let v=0;v<900;v++){let b=_+g()*S,E=g()*u;h.fillStyle=`rgba(255,240,220,${.1+g()*.25})`,h.beginPath(),h.arc(b,E,1+g()*2,0,Mt),h.fill()}let y=m*.068;for(let v of[0,1]){let b=v?m-y:0;h.save(),h.beginPath(),h.rect(b,0,y,u),h.clip(),h.fillStyle="#fffaf2",h.fillRect(b,0,y,u),h.fillStyle="#f0395f";for(let T=-2;T<18;T++){let C=T*u/16;h.beginPath(),h.moveTo(b,C),h.lineTo(b+y,C-44*(v?-1:1)),h.lineTo(b+y,C-44*(v?-1:1)+32),h.lineTo(b,C+32),h.fill()}h.fillStyle="rgba(255,255,255,.45)",h.fillRect(b+y*.25,0,y*.14,u),h.fillStyle="rgba(120,20,40,.18)",h.fillRect(b+y*.8,0,y*.2,u),h.restore();let E=h.createLinearGradient(v?m-y:y,0,v?m-y*1.8:y*1.8,0);E.addColorStop(0,"rgba(50,20,8,.45)"),E.addColorStop(1,"rgba(50,20,8,0)"),h.fillStyle=E,h.fillRect(v?m-y*1.8:y,0,y*.8,u)}});i.road(new Te({map:c,normalMap:i.normal(3,120),normalScale:new mt(.14,.14),roughness:.5,envMapIntensity:.55,side:Le}))}i.deck({deck:["#e9b06a","#dd9f57","#eeba78"],gap:.97,round:.12,edge:["#fff4e0","#ff8fb8"],beam:"#c98a48",post:"#fff4f0",tip:o,rail:"#f0395f",railMat:"paint",sag:.15});{let c=new Te({color:"#ffb3cf",roughness:.16,envMapIntensity:1.1,normalMap:i.tx.normal,normalScale:new mt(.3,.3)});c.onBeforeCompile=m=>{m.uniforms.uT=Re,m.uniforms.uN={value:i.tx.noise},m.vertexShader=`varying vec3 vW;
`+m.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),m.fragmentShader=`varying vec3 vW;uniform float uT;uniform sampler2D uN;
`+m.fragmentShader.replace("#include <normal_fragment_maps>","vec3 w1=texture2D(normalMap,vW.xz*.03+uT*vec2(.01,.016)).xyz*2.-1.,w2=texture2D(normalMap,vW.zx*.07+uT*vec2(-.016,.01)).xyz*2.-1.;vec3 wv=normalize(vec3((w1.xy+w2.xy)*.16,1.)).xzy;normal=normalize((viewMatrix*vec4(wv,0.)).xyz);").replace("#include <color_fragment>","vec2 wq=vW.xz*.035+(texture2D(uN,vW.xz*.012+uT*.006).rg-.5)*1.6;float sw=sin(wq.x*9.+sin(wq.y*7.+uT*.3)*1.6);diffuseColor.rgb=mix(vec3(1.,.38,.58),vec3(1.,.80,.88),smoothstep(-.2,.7,sw));")},c.customProgramCacheKey=()=>"melk";let h=new te(new Ge(n.size*.98,n.size*.98).rotateX(-Math.PI/2),c);h.position.set(n.cx,0,n.cz),h.receiveShadow=!0,i.add(h)}i.gate({post:(c,h,m,u,g)=>{ef(c,[[h,m-.6,u],[h,m+5.5,u],[h,m+11.6,u]],.5,15,"#f0395f","#fffaf2"),c.add(dt(1.5,1.05,1.5,18),"#57c9f0","paint",[h,m+12,u]);for(let _=0;_<3;_++)c.add(L(18),"#fff0f6","sugar",[h,m+13.1+_*.75,u],[0,0,0],[1.5-_*.42,.66,1.5-_*.42]);c.add(L(14),"#f0234a","paint",[h,m+15.2,u],[0,0,0],.5)},bar:"#fffaf2",seat:["#f6c489","#ffd9a8"],seatMat:"cake",trim:"#fff0f6",trimMat:"paint",roof:["#ff8fb8","#fffaf2","#8fd8f5","#fffaf2"],roofMat:"paint",roofH:.5,ban:["#ff8fc0","#f0498f","#7a1f4a","#fff6c8"],deco:(c,h,m)=>{let u=Ye(3);for(let g=0;g<160;g++)c.save(),c.translate(u()*h,u()*m),c.rotate(u()*6),c.fillStyle=rn(u,o),c.beginPath(),c.roundRect(-16,-5,32,10,5),c.fill(),c.restore()},line:["#5a2f1c","#fff6e4"],fans:["#ff6a5a","#ffcb3d","#6ad85a","#57b9f0","#b98cff","#ff8fc8"],fan:c=>{for(let h of[-1,1])c.add(L(7),"#ffffff","matte",[h*.2,1.4,0],[0,0,0],.17),c.add(L(6),"#1c1420","matte",[h*.16,1.08,.37],[0,0,0],.07),c.add(new ci(.12,.3,2,5),"#ffffff","matte",[h*.5,.9,0],[0,0,h*-.8]);c.add(L(6),"#1c1420","matte",[0,.95,.42],[0,0,0],[.1,.04,.05])}}),i.flags(["#ff5d8f","#fffaf2","#57c9f0","#ffcf3c","#7fd858"],"#fffaf2",[-50,-36,14,34,48]),i.signs("#fffaf2","#f0395f","#8a5232");{let[c,h]=n.def.log.map(g=>g*n.L),m=Math.round((h-c)/8.5),u=n.hw+5.6;for(let g=0;g<=m;g++){let _=new wt,S=Jt(c,h,g/m),M=n.pos(S,0),w=n.at(n.py,S)+1.2,y=Math.atan2(M.tx,M.tz),v=["#ff7fb0","#7a4528","#fff0f6","#8fd8f5","#c8a0ff"][g%5],b=Ye(g+5);_.add(Ot(u,2.35,44),"#e0a056","cake",[0,0,0]),_.add(new hr(u,2.42,12,60),v,"paint",[0,0,-.28],[0,0,0],[1,1,.94]);for(let T=0;T<90;T++){let C=b()*Math.PI*1.25-.4,O=Math.PI*(1+b()),D=u+Math.cos(O)*2.45,W=Math.sin(O)*2.32-.28;_.add(fn(.1,.36,5),rn(b,v==="#fff0f6"?o:[...o,"#ffffff"]),"paint",[Math.cos(C)*D,Math.sin(C)*D,W],[b()*6,b()*6,b()*6])}let E=i.mesh(_);E.position.set(M.x,w,M.z),E.rotation.y=y,i.add(E)}}let l=(c,h,m,u,g)=>{let _=i.spot(c,h,6*m),S=new wt;for(let v=0;v<22;v++){let b=v/22*Mt;S.add(dt(.62,.44,5,6),v%2?"#fffaf2":u,"paint",[Math.cos(b)*4.1,2.3,Math.sin(b)*4.1],Ws(0,-b,0).multiply(Ws(0,0,-.16)))}S.add(dt(4.5,3.6,4.9,26),"#c98a48","cake",[0,2.3,0]);let M=["#ff9cc8","#fff3dc","#b4f0d0","#c8a8ff"][g%4];for(let v=0;v<5;v++)S.add(Ot(4.1-v*.95,1.15-v*.08,34),M,"sugar",[0,5.3+v*1.28,0],[Math.PI/2+.05*(v%2?1:-1),0,v]);S.add(L(16),M,"sugar",[0,10.3,0],[0,0,0],[1.5,1.5,1.5]),S.add(L(18),"#f0234a","paint",[0,12.3,0],[0,0,0],1.1),S.add(Ht([[0,13.2,0],[.3,14.4,0],[1.1,15.1,0]],.08,6,5),"#3f8a3a","matte");let w=Ye(g);for(let v=0;v<46;v++){let b=w()*Mt,E=w()*.9,T=Jt(5.1,1.6,E);S.add(fn(.13,.5,5),rn(w,o),"paint",[Math.cos(b)*T,5.5+E*5.2,Math.sin(b)*T],[w()*6,w()*6,w()*6])}let y=i.mesh(S);y.position.set(_.x,_.y-.5,_.z),y.scale.setScalar(m),i.add(y)},f=(c,h,m,u)=>{let g=i.spot(c,h,5*m),_=new wt;_.add(le(3.2,10,26),"#e8ab60","cake",[0,4.4,0],[Math.PI,0,0]);for(let w=0;w<12;w++)for(let y of[-1,1]){let v=[];for(let b=0;b<=6;b++){let E=b/6,T=w/12*Mt+y*E*1.4,C=3.25*(1-E*.97);v.push([Math.cos(T)*C,9.3-E*9.6,Math.sin(T)*C])}_.add(Ht(v,.09,10,4),"#b8783a","matte")}u.forEach((w,y)=>{let v=10.6+y*3.6,b=3.5-y*.45;_.add(L(24),w,"sugar",[0,v,0],[0,0,0],[b,b*.95,b]);for(let E=0;E<12;E++){let T=E/12*Mt+y;_.add(L(10),w,"sugar",[Math.cos(T)*b*.86,v-b*.5-E%3*.18,Math.sin(T)*b*.86],[0,0,0],.85)}});let S=10.6+(u.length-1)*3.6+3;_.add(dt(.45,.45,6,14),"#d89a54","cake",[1.5,S,.3],[0,0,-.35]),_.add(L(14),"#f0234a","paint",[-.4,S+.5,0],[0,0,0],.85);let M=i.mesh(_);M.position.set(g.x,g.y+.2,g.z),M.scale.setScalar(m),M.rotation.y=s()*6,i.add(M)},d=(c,h,m)=>{let u=i.spot(c,h,10*m),g=new wt;[[9,5,"#ffb3d1"],[6.6,4.4,"#fff3dc"],[4.2,3.8,"#a8e8f5"]].reduce((S,[M,w,y],v)=>{g.add(dt(M,M,w,44),"#d99c5c","cake",[0,S+w/2,0]),g.add(dt(M+.12,M+.12,w*.34,44),"#fff6ea","paint",[0,S+w*.42,0]),g.add(dt(M+.22,M+.16,.9,44),y,"paint",[0,S+w-.2,0]);for(let b=0;b<Math.round(M*3.2);b++){let E=b/Math.round(M*3.2)*Mt,T=.7+b*7%5*.34;g.add(fn(.5,T,7),y,"paint",[Math.cos(E)*(M+.06),S+w-.4-T/2,Math.sin(E)*(M+.06)]),b%2&&g.add(L(10),"#fffaf2","sugar",[Math.cos(E)*(M-.5),S+w+.5,Math.sin(E)*(M-.5)],[0,0,0],.62)}return S+w},0);for(let S=0;S<6;S++){let M=S/6*Mt;ef(g,[[Math.cos(M)*2.4,13,Math.sin(M)*2.4],[Math.cos(M)*2.4,14.2,Math.sin(M)*2.4],[Math.cos(M)*2.4,15.6,Math.sin(M)*2.4]],.22,7,o[S],"#fffaf2"),g.add(L(10),"#ffb03a","glow",[Math.cos(M)*2.4,16.2,Math.sin(M)*2.4],[0,0,0],[.2,.42,.2])}let _=i.mesh(g);_.position.set(u.x,u.y-.8,u.z),_.scale.setScalar(m),i.add(_)};e?(d(.045,42,1.15),d(.44,40,1.2),d(.74,-40,1),l(.1,-28,1,"#57c9f0",0),l(.27,28,.9,"#ff5d8f",1),l(.52,28,1,"#7fd858",2),l(.7,27,1.1,"#b98cff",3),l(.95,-27,.9,"#ffcf3c",0),f(.19,27,1,["#ffb3d1","#fff3dc","#8a5232"]),f(.38,26,1.1,["#a8e8c8","#ffb3d1"]),f(.56,-26,1,["#8fd8f5","#fff3dc","#ff9cc8"]),f(.89,26,1,["#ffcf3c","#ff8f6a","#ffb3d1"])):(d(.325,44,1.05),d(.8,-38,.85),l(.06,30,1,"#57c9f0",0),l(.115,-27,.85,"#ff5d8f",1),l(.28,28,.9,"#7fd858",2),l(.6,27,1.1,"#b98cff",3),l(.93,-26,.9,"#ffcf3c",0),f(.145,26,1,["#ffb3d1","#fff3dc","#8a5232"]),f(.43,26,1.15,["#a8e8c8","#ffb3d1"]),f(.455,-25,.9,["#8fd8f5","#fff3dc","#ff9cc8"]),f(.635,26,1.1,["#ffcf3c","#ff8f6a","#ffb3d1"]),f(.875,-27,1,["#c8a8ff","#fff3dc"]));for(let c=0;c<3;c++){let h=new wt,m=[["#ff5d8f","#fffaf2"],["#57c9f0","#ffe98a"],["#7fd858","#fffaf2"]][c],u=[5.2,6.6,4.4][c],g=[1.7,2,1.45][c];h.add(dt(.13,.13,u,8),"#fffdf6","paint",[0,u/2-.4,0]),h.add(dt(g,g,.42,34),m[0],"paint",[0,u+g*.7,0],[Math.PI/2,0,0]);for(let _ of[-1,1]){let S=[];for(let M=0;M<=34;M++){let w=M/34,y=w*Mt*2.6;S.push([Math.cos(y)*g*(.06+.84*w),u+g*.7+Math.sin(y)*g*(.06+.84*w),_*.2])}h.add(Ht(S,g*.1,44,5),m[1],"paint")}h.add(Ot(g,.2,36),m[0],"paint",[0,u+g*.7,0]);for(let _ of[-1,1])h.add(le(.34,.7,8),"#ff5d8f","paint",[_*.36,u-.75,.12],[0,0,_*1.57]);i["lo"+c]=h}for(let c=0;c<2;c++){let h=new wt,m=[6,4.6][c];ef(h,[[0,-.5,0],[0,m*.5,0],[0,m,0],[.5,m+1.1,0],[1.5,m+1.3,0],[2.1,m+.5,0],[2.1,m-.2,0]],.34,22,["#f0395f","#37b86a"][c],"#fffaf2"),i["zk"+c]=h}for(let c=0;c<3;c++){let h=new wt,m=Ye(c+30),u=[4,5.4,3.2][c];ef(h,[[0,-.5,0],[.15,u*.5,0],[0,u+1,0]],.34,10,["#57c9f0","#ffcf3c","#b98cff"][c],"#fffaf2");let g=[[0,u+1.9,0,2.2]];for(let _=0;_<11;_++){let S=_*2.4,M=(_/10-.45)*2.6;g.push([Math.cos(S)*1.7*(1-Math.abs(M)*.18),u+2+M,Math.sin(S)*1.7*(1-Math.abs(M)*.18),1.05+m()*.5])}for(let[_,S,M,w]of g)h.add(L(10),"#ffffff","matte",[_,S,M],[0,0,0],w,(y,v)=>.74+.3*oe(u,u+4,v));i["sp"+c]=h}{let c=new wt;c.add(Tn([[0,0],[1,0],[1.02,.2],[.82,1],[.5,1.35],[0,1.45]],20),"#ffffff","sugar"),i.wg=c;let h=new wt;h.add(dt(1.5,1.5,.36,26),"#d99c5c","cake",[0,1.3,0],[1.35,0,0]);let m=Ye(2);for(let g=0;g<11;g++){let _=g*2.4,S=Math.sqrt(g/11)*1.3;h.add(L(8),g%3?"#5a2f1c":o[g%6],"paint",[Math.cos(_)*S,1.3+Math.sin(_)*S*.97,.2+Math.sin(_)*S*.2],[0,0,0],[.2,.2,.14])}i.ko=h;let u=new wt;for(let g of[0,1])u.add(ws(22),"#ffffff","matte",[0,.5+g*.55,0],[g?0:Math.PI,0,0],[1.3,.5,1.3]);u.add(dt(1.2,1.2,.5,22),"#fff6ea","sugar",[0,.78,0]),i.ma=u}let p=["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2","sp0","sp1","sp2"];i.scatter(300,7.2,50,1.5,(c,h,m,u,g,_)=>{let S=rn(s,p);i.put(S,c,h-.1,m,(.8+s()*.6)*(u>30?1.35:1),S[0]==="s"?s()*6:Math.atan2(n.at(n.tx,g),n.at(n.tz,g))+(s()-.5)*.8,S[0]==="s"?rn(s,["#ffb0d4","#ffd0e6","#b8e0ff","#ffe9a8","#d8c0ff"]):"#fff")},{gap:5.2,low:1.4}),i.scatter(620,6.3,30,1.5,(c,h,m)=>{let u=s();i.put(u<.72?"wg":u<.86?"ko":"ma",c,h-.05,m,.5+s()*s()*1.1,s()*6,rn(s,o))},{gap:1.8,low:1.2,start:12});for(let c of["lo0","lo1","lo2","zk0","zk1","sp0","sp1","sp2"])i.flush(c,i[c],{tint:["matte"]});i.flush("wg",i.wg,{cast:!1}),i.flush("ko",i.ko,{tint:[],cast:!1}),i.flush("ma",i.ma,{tint:["matte"],cast:!1});{let c=new wt;c.add(L(16),"#ffffff","sugar",[0,0,0],[0,0,0],[10,9,10]);for(let h=0;h<13;h++){let m=h/13*Mt;c.add(L(7),"#ffffff","sugar",[Math.cos(m)*9.2,-3.4-h%3*.5,Math.sin(m)*9.2],[0,0,0],2.6)}for(let h=0;h<220;h++){let m=s()*Mt,u=70+s()*230,g=n.cx+Math.cos(m)*u,_=n.cz+Math.sin(m)*u;n.dst(g,_)<70||Math.abs(g-n.cx)>n.size/2-10||Math.abs(_-n.cz)>n.size/2-10||i.put("berg",g,n.height(g,_)+3,_,.8+s()*1.1,s()*6,rn(s,["#ffb3d1","#fff3dc","#b4f0d0","#c8b0ff","#a8dcf5","#9a6040"]),.9+s()*.5)}i.flush("berg",c,{cast:!1})}{let c=[];for(let m=0;m<6;m++){let u=new wt,g=o[m],_=o[(m+2)%6];for(let M=0;M<12;M++)u.add(new Dn(1,4,14,M/12*Mt,Mt/12),M%2?g:"#fffaf2","paint",[0,0,0],[0,0,0],[4,4.6,4]);u.add(le(2,2.2,16),g,"paint",[0,-4.6,0],[Math.PI,0,0]),u.add(Wt(1.7,1.3,1.7,.25,2),"#d99c5c","cake",[0,-7.8,0]);for(let[M,w]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])u.add(dt(.04,.04,2.4,4),"#fffaf2","matte",[M,-6.2,w]);let S=i.mesh(u,!1);i.add(S),c.push(S)}let h=e?i.rond(6,32,42):[[40,40,-150],[70,46,60],[180,42,-60],[-60,44,20],[170,50,120],[10,42,200]];r.push(()=>c.forEach((m,u)=>{let g=Re.value*.05+u*2;m.position.set(h[u][0]+Math.cos(g)*22,h[u][1]+Math.sin(g*5)*2,h[u][2]+Math.sin(g)*22),m.rotation.y=g*2}))}let x=c=>{let h=new wt;h.add(dt(1.35,1.45,.14,24),"#fffaf2","paint",[0,.1,0]),h.add(Tn([[0,0],[1.2,0],[1.15,.35],[.95,1.1],[.75,1.5],[.3,1.62],[0,1.62]],26),c,"paint",[0,.16,0]);for(let m=0;m<8;m++){let u=m/8*Mt;h.add(L(8),c,"paint",[Math.cos(u)*1.1,.42,Math.sin(u)*1.1],[0,0,0],[.28,.3,.28])}for(let m of[-1,1])h.add(L(12),"#ffffff","paint",[m*.34,1.05,.86],[0,0,0],.24),h.add(L(10),"#1b1320","paint",[m*.34,1.05,1.03],[0,0,0],.13);return h.add(Ht([[-.22,.72,1.03],[0,.62,1.1],[.22,.72,1.03]],.04,6,5),"#7a1f4a","matte"),h.add(L(12),"#fffaf2","sugar",[0,1.85,0],[0,0,0],[.5,.3,.5]),h.add(L(10),"#f0234a","paint",[0,2.15,0],[0,0,0],.24),h};for(let[c,h,m]of e?[[.09,.75,"#ff8a3c"],[.36,-.85,"#7fd858"],[.77,.8,"#ff5d8f"]]:[[.085,.75,"#ff8a3c"],[.355,-.85,"#7fd858"],[.63,.8,"#ff5d8f"]])i.hazard(c,x(m),{w:h,hop:.9,say:"Blubber!"});if(e){let c=[];for(let y=70;y<n.L-62;y+=46)!i.bridge(y)&&!i.inLog(y,.02)&&!n.ov[Math.floor(y/n.ds)]&&n.under2(y)>20&&c.push(y);i.draad(c,7.4,7,"#fff0e0",(y,v,b,E,T)=>{y.add(L(12),o[T%6],"glow",[v,b-.75,E],[0,0,0],[.62,.72,.62]),y.add(dt(.28,.28,.14,10),"#fff6e4","paint",[v,b-.08,E]),y.add(dt(.28,.28,.14,10),"#fff6e4","paint",[v,b-1.42,E])});let h=new wt;h.add(dt(.1,.14,2.4,8),"#fffaf2","paint",[0,1,0]),h.add(Tn([[0,0],[.5,.05],[.62,.5],[.42,.95],[0,1.05]],14),"#ffffff","glow",[0,2.1,0]);for(let y=16,v=0;y<n.L-8;y+=17,v++){if(i.bridge(y)||i.inLog(y))continue;let b=i.place(y,(v%2?1:-1)*(n.hw+5.9));i.put("lp",b.x,b.y,b.z,1,0,o[v%6])}i.flush("lp",h,{tint:["glow"]});let m=8,u=130,g=new xe,_=new Float32Array(m*u*3),S=new Float32Array(m*u*4);for(let y=0;y<m;y++)for(let v=0;v<u;v++){let b=y*u+v,E=s()*2-1,T=s()*Mt,C=Math.sqrt(1-E*E),O=y%2?1:.75+s()*.35;_.set([Math.cos(T)*C*O,E*O,Math.sin(T)*C*O],b*3),S.set([y,s(),y/m,y%3],b*4)}g.setAttribute("position",new Xe(_,3)),g.setAttribute("o",new Xe(S,4));let M=new Ue({transparent:!0,depthWrite:!1,blending:mn,uniforms:{uT:Re,cam:{value:new U},px:{value:1}},vertexShader:"attribute vec4 o;uniform float uT,px;uniform vec3 cam;varying vec3 c;void main(){float q=uT*.24+o.z,n=floor(q),t=fract(q)*3.2,h=fract(sin(n*12.9+o.x*78.2)*437.5),h2=fract(h*91.7);float a=n*2.4+o.x*.785;vec3 ce=vec3(cam.x+cos(a)*(150.+h*60.),44.+h2*34.,cam.z+sin(a)*(150.+h*60.));vec3 p=ce+position*(30.+h*16.)*(1.-exp(-t*2.6));p.y-=t*t*3.2;float al=smoothstep(0.,.05,t)*pow(max(0.,1.-t/2.6),1.6)*(t>1.2?.5+.5*sin(uT*30.+o.y*60.):1.);c=(.55+.5*cos(6.283*(h*1.7+o.y*.12+vec3(0.,.33,.67))))*al*3.;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=px*1.5/-v.z;}",fragmentShader:"varying vec3 c;void main(){float d=smoothstep(.5,.05,length(gl_PointCoord-.5));gl_FragColor=vec4(c*d,1.);}"}),w=new Ni(g,M);w.frustumCulled=!1,i.add(w),r.push((y,v,b)=>{M.uniforms.cam.value.copy(v.position),M.uniforms.px.value=b/(2*Math.tan(v.fov*Math.PI/360))})}return i.motes({n:170,col:"#fff0f8",size:.16,k:.5,rise:-1.1}),i.done()}function hd(n,t){let e=n.def.id==="diep",i=new ua(n,t,e?313:303),{r:s,up:r,mats:a}=i,o=e?["#ff4fc0","#39e8ff","#8f7bff","#4affb0","#ff8a5a","#57a8ff"]:["#ff6a7a","#ff9a3c","#ffd23c","#c86bff","#ff7ac8","#39d8b8"];a.sway=jc(new Te({vertexColors:!0,roughness:.7,side:Le,...e?{emissive:"#2a5a8a",emissiveIntensity:.5}:{}}),.07),a.coral=Ei({vertexColors:!0,roughness:.75},"float g1=fract(sin(dot(floor(vW*7.),vec3(12.9,78.2,37.7)))*437.5);diffuseColor.rgb*=.82+.3*g1;"+yr,`totalEmissiveRadiance+=diffuseColor.rgb*(cau*.8+${e?".62+.25*sin(uT*1.3+vW.x*.3+vW.z*.2)":".05"});`,e?"koraal2":"koraal"),a.reef=Ei({vertexColors:!0,roughness:.92,flatShading:!1},"float g1=texture2D(uN,vW.xz*.16+vW.y*.11).r,g2=texture2D(uN,vW.xz*.6+vW.y*.5).r;diffuseColor.rgb*=.5+g1*.6+g2*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.18,.42)*(.5+g2),smoothstep(.52,.68,g1)*.6);"+yr,"totalEmissiveRadiance+=diffuseColor.rgb*cau*1.1;","rif"),a.bone=Ei({vertexColors:!0,roughness:.7},"float g1=texture2D(uN,vW.xz*.2+vW.y*.16).r;diffuseColor.rgb*=.78+g1*.4;"+yr,"totalEmissiveRadiance+=diffuseColor.rgb*(cau*.7+.16);","bot"),a.wood=Ei({vertexColors:!0,roughness:.9,side:Le},"float g1=texture2D(uN,vec2((vW.x+vW.z)*.3,vW.y*.06)).r,g2=texture2D(uN,vW.xz*.1+vW.y*.1).r;diffuseColor.rgb*=.5+g1*.9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.30,.20),smoothstep(.48,.66,g2)*.7);"+yr,"totalEmissiveRadiance+=diffuseColor.rgb*cau*.8;","wrak");{let[c,h,m,u,g,_]=(e?["#9fb0d0","#7f8fc0","#4a5080","#2a4878","#0a2a5a","#6a4ab0"]:["#f2dcb4","#e0b890","#6a6f8a","#3f6a88","#123a5a","#a85a90"]).map(ns);i.terrain((S,M,w,y,v,b)=>{S.copy(c).lerp(h,Ae(M*.04,w*.04,3)*1.2-.1),S.lerp(u,oe(30,90,v)*.55),S.lerp(m,oe(.5,1,b)),S.lerp(_,oe(.55,.7,Ae(M*.05+9,w*.05,3))*oe(14,26,v)*.5),S.lerp(g,oe(0,-10,y))},Ei({vertexColors:!0,roughness:.95,envMapIntensity:.6},"float nb=texture2D(uN,vW.xz*.12).r,nc=texture2D(uN,vW.xz*.8).r;float rp=sin(vW.x*1.5+vW.z*.9+texture2D(uN,vW.xz*.035).r*16.)*.5+.5;float fl=smoothstep(.8,.95,vWN.y);diffuseColor.rgb*=(.66+nb*.5)*(.72+nc*.5)*mix(1.,.80+rp*.3,fl);"+yr,`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.8,.95,1.)*cau*1.15;float dp=smoothstep(-6.,-22.,vW.y);totalEmissiveRadiance+=vec3(.05,.5,.9)*dp*${e?".7":".25"};`,e?"zeebodem2":"zeebodem"))}{let c=zn(1024,1024,(m,u,g)=>{let _=Ye(7);m.fillStyle="#c9805a",m.fillRect(0,0,u,g);for(let w=0;w<4200;w++){let y=_()*u,v=_()*g,b=1+_()*_()*12;m.fillStyle=`rgba(${_()>.5?"140,96,52":"255,236,196"},${.05+_()*.1})`;for(let E of[-g,0,g])m.beginPath(),m.ellipse(y,v+E,b*1.5,b*.7,0,0,Mt),m.fill()}for(let w of[.32,.44,.56,.68]){let y=m.createLinearGradient((w-.04)*u,0,(w+.04)*u,0);y.addColorStop(0,"rgba(130,86,46,0)"),y.addColorStop(.5,"rgba(130,86,46,.30)"),y.addColorStop(1,"rgba(130,86,46,0)"),m.fillStyle=y,m.fillRect((w-.04)*u,0,.08*u,g)}for(let w=0;w<46;w++){let y=u*(.12+_()*.76),v=40+_()*(g-80),b=9+_()*9;if(m.save(),m.translate(y,v),m.rotate(_()*6),m.fillStyle=rn(_,["#fff4e0","#ffc8b0","#f6a8a0","#c8e8e0"]),m.strokeStyle="rgba(110,60,40,.45)",m.lineWidth=2,w%3){m.beginPath();for(let E=0;E<=10;E++){let T=Math.PI*(1+E/10);m.lineTo(Math.cos(T)*b,Math.sin(T)*b*(E%2?1:.9))}m.lineTo(0,b*.5),m.closePath(),m.fill(),m.stroke();for(let E=1;E<5;E++){let T=Math.PI*(1+E/5);m.beginPath(),m.moveTo(0,b*.4),m.lineTo(Math.cos(T)*b*.9,Math.sin(T)*b*.85),m.stroke()}}else{m.fillStyle="#ff8a5a",m.beginPath();for(let E=0;E<10;E++){let T=E/10*Mt,C=E%2?b*.45:b*1.15;m.lineTo(Math.cos(T)*C,Math.sin(T)*C)}m.closePath(),m.fill(),m.stroke()}m.restore()}let S=u*.068,M=14;for(let w of[0,1])for(let y=0;y<M;y++){let v=y*g/M,b=w?u-S:0,E=g/M;m.fillStyle="#8a6a58",m.fillRect(b,v,S,E),m.fillStyle=y%2?"#fff4e6":"#ff7a6a",m.beginPath(),m.ellipse(b+S/2,v+E/2,S*.46,E*.45,0,0,Mt),m.fill(),m.strokeStyle="rgba(120,60,50,.35)",m.lineWidth=3;for(let T=-2;T<=2;T++)m.beginPath(),m.moveTo(b+S/2,v+E*.9),m.lineTo(b+S/2+T*S*.17,v+E*.12),m.stroke();m.fillStyle="rgba(255,255,255,.35)",m.beginPath(),m.ellipse(b+S*.38,v+E*.3,S*.13,E*.1,0,0,Mt),m.fill()}}),h=Ei({...e?{color:"#9fb4f0"}:{},map:c,normalMap:i.normal(4,260),normalScale:new mt(.6,.6),roughness:.9,side:Le},yr,e?"totalEmissiveRadiance+=vec3(.10,.42,.60)*cau;":"totalEmissiveRadiance+=diffuseColor.rgb*cau*.9;",e?"zeeweg2":"zeeweg");i.road(h)}i.deck({deck:["#9a7450","#8a6644","#a98058"],gap:.86,mat:"wood",beam:"#6a4a30",post:"#8a6644",tip:["#fff6ee","#ffd0d8"],rail:"#e0c890",sag:.25}),i.gate({post:(c,h,m,u,g)=>{for(let _=0;_<7;_++){let S=1.25-_*.1;c.add(dt(S*.62,S*.78,1.7,12),_%2?"#ff8a7a":"#fff0e0","coral",[h,m+_*1.62+.4,u])}c.add(L(20),"#fff6f8","paint",[h,m+12.4,u],[0,0,0],1);for(let _ of[-1,1])for(let S=-3;S<=3;S++)c.add(L(10),"#ff9ab0","coral",[h+S*.44,m+12.1+Math.cos(S*.42)*.9,u+_*.95],Ws(_*.5,0,-S*.22),[.26,1.25,.14])},bar:"#e0b060",seat:["#c88a70","#e0a080"],seatMat:"coral",roof:["#ff8a7a","#fff0e0"],roofMat:"coral",ban:["#19c0c0","#0a7f9a","#083a50","#fff0b0"],lit:.12,deco:(c,h,m)=>{for(let u=0;u<70;u++)c.strokeStyle="rgba(255,255,255,.35)",c.lineWidth=4,c.beginPath(),c.arc(u*137%h,u*71%m,6+u%5*5,0,Mt),c.stroke()},line:["#123a4a","#f4fff8"],fans:["#ff8f4d","#ffcb3d","#57d89a","#4fc5f8","#c27be8","#ff7ba6"],fan:c=>{for(let h of[-1,1])c.add(L(7),"#ffffff","matte",[h*.2,1.34,.18],[0,0,0],.16),c.add(L(6),"#1c1420","matte",[h*.2,1.36,.31],[0,0,0],.085),c.add(le(.2,.5,6),"#ffffff","matte",[h*.52,.8,0],[0,0,h*1.9]);c.add(le(.16,.55,6),"#ffffff","matte",[0,1.62,-.1],[-.3,0,0]),c.add(L(6),"#ff8fa0","matte",[0,1.02,.44],[0,0,0],[.14,.08,.07])}}),i.flags(["#ff8a7a","#ffe08a","#39d8b8","#fff6ee","#c86bff"],"#d8a878",[-50,-36,14,34,48]),i.signs("#fff4e0","#ff6a5a","#8a6644");{let[c,h]=n.def.log.map(_=>_*n.L),m=new wt,u=Math.round((h-c)/5.4),g=[];for(let _=0;_<=u;_++){let S=Jt(c,h,_/u),M=n.at(n.py,S),w=.82+.26*Math.sin(_/u*Math.PI),y=n.hw+3.6,v=11.5*w;for(let E of[-1,1]){let T=[];for(let C=0;C<=8;C++){let O=C/8,D=-.12+O*1.69,W=n.pos(S+Math.sin(O*3)*1.1,E*Math.cos(D)*y*(1+.16*Math.sin(O*3.1)));T.push([W.x,M-.9+Math.sin(D)*v,W.z])}for(let C=0;C<4;C++)m.add(Ht(T.slice(C*2,C*2+3),.62-C*.07,5,9),"#f6ecd4","bone");m.add(L(10),"#f6ecd4","bone",T[0],[0,0,0],.8)}let b=n.pos(S,0);g.push([b.x,M-.7+v,b.z]),m.add(L(14),"#fff6e2","bone",[b.x,M-.5+v,b.z],[0,Math.atan2(b.tx,b.tz),0],[1.5,.8,1.25]),m.add(le(.5,1.7,8),"#fff6e2","bone",[b.x,M+.8+v,b.z])}m.add(Ht(g,.6,u*3,9),"#efe2c4","bone"),i.add(i.mesh(m))}let l=(c,h,m,u)=>{let g=i.spot(c,h,13*m),_=new tn,S=new wt,M=C=>{let O=3.9*Math.pow(Math.sin(Math.PI*ve(.1+C*.86,0,1)),.55),D=Math.pow(Math.abs(C-.45)*2,2.4);return[O,D*2.6]},w=18;for(let C=0;C<w;C++){let O=C/w,D=(O-.5)*25;for(let W of[-1,1])for(let I=0;I<7;I++){if(W>0&&C>6&&C<10&&I>1&&I<6||(C*7+I*5+(W>0?3:0))%19===0)continue;let F=I/7*1.5,N=(I+1)/7*1.5,[V,B]=M(O),[q,J]=M((C+1)/w),j=(F+N)/2,K=(V+q)/2*Math.sin(j)*W,G=(B+J)/2+5.2*(1-Math.cos(j)),Z=Math.cos(j)*W,Y=Math.sin(j);S.add(Wt(1.28,.2,1.5,.04,1),["#8a6040","#7a5236","#96694a"][(C+I)%3],"wood",[K,G,D],Ws(0,-(q-V)/1.4*W*.9,0).multiply(Ws(0,0,W*j)))}if(C%3===0)for(let W of[-1,1]){let[I,F]=M(O);S.add(Ht([0,.35,.7,1.05,1.4,1.55].map(N=>[I*.97*Math.sin(N)*W,F+5.2*(1-Math.cos(N))+(N>1.5?1:0),D]),.2,10,6),"#5d3e28","wood")}}for(let C=0;C<7;C++)S.add(Wt(6.6,.16,1.3,.03,1),"#9a7450","wood",[0,4.3,-9+C*1.45]);S.add(dt(.34,.46,13,10),"#6a4a30","wood",[0,9.6,-2],[.16,0,.1]),S.add(dt(.16,.2,8.5,8),"#6a4a30","wood",[.6,12,-1.2],[0,.3,1.45]),S.add(Ot(.9,.14,20),"#d8a848","metal",[2.9,3.6,11],[0,.7,0]),S.add(Wt(5.6,3,4,.2,2),"#8a6040","wood",[0,6.2,-10.4]);for(let C of[-1,1])S.add(L(12),"#ffd060","glow",[C*1.4,6.6,-12.42],[0,0,0],[.6,.6,.12]),S.add(Ot(.7,.12,18),"#d8a848","metal",[C*1.4,6.6,-12.45]);_.add(i.mesh(S));let y=new Ge(7.6,5.6,12,10),v=y.attributes.position;for(let C=0;C<v.count;C++){let O=v.getX(C),D=v.getY(C);v.setZ(C,Math.cos(O*.4)*1.1*Math.cos(D*.3)+Gs(O,D)*.4),Gs(O*1.3+5,D*1.3)>.78&&D<1&&v.setXYZ(C,O*.9,D+.5,v.getZ(C))}y.computeVertexNormals();let b=new te(y,new Te({color:"#f0e2c4",side:Le,roughness:.9}));b.position.set(.5,9,-1),b.rotation.set(0,.2,-.1),b.castShadow=!0,_.add(b),_.position.set(g.x,g.y-1,g.z),_.rotation.set(-.1,u??g.a+1.2,.26),_.scale.setScalar(m),i.add(_);let E=new wt,T=i.place(c*n.L,h-Math.sign(h)*12);E.add(Wt(1.9,.95,1.2,.1,2),"#8a5232","paint",[T.x,T.y+.45,T.z],[0,.5,0]),E.add(dt(.6,.6,1.9,18),"#96603c","paint",[T.x-.2,T.y+1.35,T.z-.55],[0,.5,Math.PI/2]);for(let C=0;C<16;C++)E.add(L(8),C%4?"#ffd23c":f(C),C%4?"metal":"glow",[T.x+(s()-.5)*1.5,T.y+1+s()*.3,T.z+(s()-.5)*.8+.1],[0,0,0],.2);i.add(i.mesh(E))},f=c=>["#ff4f80","#39e8c8","#57a8ff"][c%3];e?(l(.1,-33,1.1),l(.6,33,1.1,2.2)):(l(.185,32,1.15),l(.66,-31,1,2.2));let d=(c,h,m,u,g,_,S,M,w,y,v,b)=>{let E=[h+g*M,m+_*M,u+S*M];if(c.add(dt(w*.72,w,M*1.06,5,!0),"#ffffff",b,[(h+E[0])/2,(m+E[1])/2,(u+E[2])/2],Oi(g,_,S)),!y){c.add(L(6),"#fff6f0",b,E,[0,0,0],w*1.05);return}for(let T=0;T<(y>1?3:2);T++){let C=v()*Mt,O=.55+v()*.35,D=new U(g+Math.cos(C)*O,_*.9+.25,S+Math.sin(C)*O).normalize();d(c,...E,D.x,D.y,D.z,M*(.68+v()*.2),w*.74,y-1,v,b)}};for(let c=0;c<2;c++){let h=new wt,m=Ye(c+70);for(let u=0;u<3+c;u++){let g=u/(3+c)*Mt;d(h,Math.cos(g)*.15,-.2,Math.sin(g)*.15,Math.cos(g)*.45,1,Math.sin(g)*.45,.95,.2,2,m,"coral")}i["ta"+c]=h}{let c=new wt;for(let u=0;u<7;u++){let g=u*2.4,_=u?.55+u%2*.3:0,S=1.1+u*5%4*.45;c.add(Tn([[.22,0],[.3,S*.6],[.42,S],[.34,S],[.2,S*.55],[0,S*.5]],12),"#ffffff","coral",[Math.cos(g)*_,-.1,Math.sin(g)*_],[Math.sin(g)*.22,0,-Math.cos(g)*.22])}i.buis=c,c=new wt;let h=Ss(9,2),m=h.attributes.position;for(let u=0;u<m.count;u++){let g=m.getX(u),_=m.getY(u),S=m.getZ(u),M=1+.07*Math.sin(g*13+Math.sin(S*9)*2)*Math.sin(_*12+Math.cos(g*8)*2);m.setXYZ(u,g*M*1.2,_*M,S*M*1.2)}h.computeVertexNormals(),c.add(h,"#ffffff","coral",[0,.3,0]),i.brein=c,c=new wt;for(let u=0;u<3;u++){let g=new $a(1.5,22,.25,Math.PI-.5),_=g.attributes.position;for(let S=0;S<_.count;S++){let M=Math.atan2(_.getY(S),_.getX(S)),w=Math.hypot(_.getX(S),_.getY(S))*(1+.09*Math.sin(M*16));_.setXYZ(S,Math.cos(M)*w,Math.sin(M)*w,Math.sin(M*5)*.14*w)}g.computeVertexNormals(),c.add(g,"#ffffff","sway",[0,0,u*.25-.25],[0,u*.9,0],[1-.16*u,1-.16*u,1]);for(let S=0;S<7;S++){let M=.45+S*.38;c.add(dt(.025,.06,1.4,4),"#fff0f0","sway",[Math.cos(M)*.7*(1-.16*u),Math.sin(M)*.7*(1-.16*u),u*.25-.22],[0,0,M-Math.PI/2])}}i.waaier=c,c=new wt,c.add(dt(.7,.85,.7,16),"#ffe8e0","coral",[0,.2,0]);for(let u=0;u<17;u++){let g=Math.sqrt(u/17)*.72,_=u*2.4,S=.9+u%3*.12;c.add(Ht([[Math.cos(_)*g,.5,Math.sin(_)*g],[Math.cos(_)*g*1.25,.5+S*.5,Math.sin(_)*g*1.25],[Math.cos(_)*g*1.7,.5+S,Math.sin(_)*g*1.7]],.075,4,5),"#ffffff","sway"),c.add(L(6),"#fff8d0","sway",[Math.cos(_)*g*1.7,.5+S,Math.sin(_)*g*1.7],[0,0,0],.12)}i.anem=c;for(let u=0;u<2;u++){let g=[],_=[],S=[],M=Ye(u+3);for(let y=0;y<7;y++){let v=M()*Mt,b=M()*.9,E=(u?8:4)*(.6+M()*.6),T=.24+M()*.12,C=Math.cos(v)*b,O=Math.sin(v)*b,D=M()*3,W=9,I=(F,N)=>{let V=F/W,B=T*(1-V*.75)*(1+.3*Math.sin(F*1.9));return[C+Math.cos(D+V*2)*B*N+Math.sin(V*5+D)*.25,V*E-.3,O+Math.sin(D+V*2)*B*N]};for(let F=0;F<W;F++){let N=I(F,-1),V=I(F,1),B=I(F+1,-1),q=I(F+1,1);g.push(...N,...V,...B,...V,...q,...B);for(let J of[F,F,F+1,F,F+1,F+1]){let j=.4+.75*J/W;S.push(j,j,j),_.push(Math.cos(D)*.3,.9,Math.sin(D)*.3)}}}let w=new xe;w.setAttribute("position",new Vt(g,3)),w.setAttribute("normal",new Vt(_,3)),w.setAttribute("color",new Vt(S,3)),i["wier"+u]=[["sway",w]]}c=new wt,c.add(Ss(21,2),"#ffffff","reef"),i.st0=c,c=new wt,c.add(Ss(23,2),"#ffffff","reef"),c.add(Ss(24,2),"#ffffff","reef",[.9,.3,.3],[0,1,0],.7),i.st1=c}let p=["ta0","ta1","buis","brein","waaier","anem"];i.scatter(620,6.4,34,1.5,(c,h,m)=>{let u=rn(s,p);i.put(u,c,h-.05,m,.7+s()*.85,s()*6,rn(s,o),.85+s()*.4)},{gap:1.9,low:-.5,start:12}),i.scatter(70,11,26,1.2,(c,h,m)=>{let u=rn(s,["ta0","ta1","waaier","buis"]);i.put(u,c,h-.2,m,2.4+s()*2.2,s()*6,rn(s,o))},{gap:9,low:0,size:3}),i.scatter(420,6.8,44,1.4,(c,h,m,u)=>i.put(u>18&&s()<.7?"wier1":"wier0",c,h,m,.8+s()*.7,s()*6,rn(s,["#3fae5a","#2f9a6a","#7fc04a","#a8c84a"])),{gap:2.2,low:-1}),i.scatter(230,8.5,50,1.1,(c,h,m,u)=>i.put("st"+(s()*2|0),c,h-.2,m,.5+s()*s()*(u>24?6.5:1.6),s()*6,rn(s,["#8a90a8","#a89a90","#7a88a0"]),.7+s()*.9),{gap:3});for(let c=0,h=0;c<700&&h<46;c++){let m=n.def.kloof[0]+(s()-.5)*80,u=n.def.kloof[1]+(s()-.5)*70,g=n.height(m,u);g>-12||(h++,i.put(rn(s,["ta0","ta1","anem"]),m,g,u,2.5+s()*3,s()*6,rn(s,["#39e8c8","#57a8ff","#c86bff"])))}for(let c of p)i.flush(c,i[c],{cast:c[0]==="t"||c==="buis"});for(let c of["wier0","wier1"])i.flush(c,i[c],{cast:!1});for(let c of["st0","st1"])i.flush(c,i[c]);{let c=new wt;c.add(ws(18),"#ffb0b8","coral",[0,.45,0],[Math.PI,0,0],[.75,.5,.75]),c.add(L(14),"#fff6e0","glow",[0,.6,0],[0,0,0],.26);for(let h=-3;h<=3;h++)c.add(L(8),"#ffc8cc","coral",[h*.2,1,-.5],Ws(-.35,0,-h*.2),[.15,.62,.08]);for(let h=16,m=0;h<n.L-8;h+=24,m++){if(i.bridge(h)||i.inLog(h))continue;let u=i.place(h,(m%2?1:-1)*(n.hw+5.8));i.put("parel",u.x,u.y,u.z,1.25,Math.atan2(-u.tx,-u.tz))}i.flush("parel",c)}{let c=new wt;c.add(L(9),"#ffffff","matte",[0,0,0],[0,0,0],[.16,.3,.5]),c.add(le(.26,.42,4),"#ffffff","matte",[0,0,-.62],[Math.PI/2,0,0],[.3,1,1]),c.add(le(.16,.3,4),"#ffffff","matte",[0,.3,-.05],[-.5,0,0],[.3,1,1]);for(let w of[-1,1])c.add(L(5),"#1b1320","matte",[w*.14,.06,.3],[0,0,0],.06);let h=c.geos().matte,m=[];(e?i.rond(7,5,10,22).map((w,y)=>[...w,o[y%6]]):[[-10,12,-60,26,"#ffb03a"],[-130,24,-60,30,"#ff6a7a"],[-215,24,30,28,"#ffe15a"],[-110,14,90,24,"#57e0ff"],[-60,16,215,34,"#ff8fd0"],[10,15,150,24,"#8dff9a"],[8,13,40,22,"#ffb03a"]]).forEach(([w,y,v,b,E],T)=>{let O=new wn(h,gn.matte,26),D=[];for(let W=0;W<26;W++)D.push([s()*.9,(s()-.5)*4,(s()-.5)*7,.9+s()*.7]),O.setColorAt(W,ns(E).offsetHSL((s()-.5)*.06,0,(s()-.5)*.1));O.frustumCulled=!1,i.add(O),m.push([O,w,y,v,b,D,T])});let u=new se,g=new De,_=new U(0,1,0),S=new U,M=new U;r.push((w,y)=>{let v=Re.value;for(let[b,E,T,C,O,D,W]of m){let I=Math.hypot(y.position.x-E,y.position.z-C)<O+110;b.visible=I,I&&(D.forEach((F,N)=>{let V=v*.33*(W%2?1:-1)+F[0]+W,B=O+F[2];S.set(E+Math.cos(V)*B,T+F[1]+Math.sin(v*.8+N)*.4,C+Math.sin(V)*B),g.setFromAxisAngle(_,(W%2?-V:-V+Math.PI)+Math.sin(v*9+N*2)*.16),b.setMatrixAt(N,u.compose(S,g,M.setScalar(F[3])))}),b.instanceMatrix.needsUpdate=!0)}})}{let c=new Te({vertexColors:!0,roughness:.25,transparent:!0,opacity:.72,side:Le,depthWrite:!1,envMapIntensity:1.4});c.onBeforeCompile=M=>{M.uniforms.uT=Re,M.vertexShader=`uniform float uT;varying float vy;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float jp=instanceMatrix[3].x;float pu=sin(uT*2.2+jp);transformed.xz*=position.y>-.1?1.+.14*pu*(1.-position.y):1.+.25*sin(uT*2.+position.y*1.4+jp);transformed.x+=position.y<0.?sin(uT*1.5+position.y*1.3+jp)*.28:0.;vy=position.y;`),M.fragmentShader=`varying float vy;
`+M.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.55+.5*smoothstep(-.2,.1,vy)*smoothstep(.5,0.,vy));`)},c.customProgramCacheKey=()=>"kwal",a.kwal=c;let h=new wt;h.add(ws(22,1.75),"#ffffff","kwal",[0,0,0],[0,0,0],[1,.85,1]),h.add(L(12),"#ffffff","kwal",[0,.2,0],[0,0,0],[.45,.35,.45]);for(let M=0;M<9;M++){let w=M/9*Mt,y=M%2?.72:.4;h.add(Ht([0,1,2,3].map(v=>[Math.cos(w)*y*(1-v*.1),-.1-v*(M%2?.55:.85),Math.sin(w)*y*(1-v*.1)]),M%2?.03:.075,8,4),"#ffffff","kwal")}let m=h.geos().kwal,u=30,g=new wn(m,c,u),_=[],S=new se;for(let M=0;M<u;M++){let w=i.place(M/u*n.L+s()*20,(s()<.5?-1:1)*(s()*26+3));_.push([w.x,Math.max(w.y,n.py[0]*0)+9+s()*9,w.z,.9+s()*1.5]),g.setColorAt(M,ns(rn(s,["#ff8fe0","#8fd0ff","#c8a0ff","#8ff5d8","#ffb89a"])))}g.frustumCulled=!1,g.renderOrder=4,i.add(g),r.push(()=>{let M=Re.value;_.forEach((w,y)=>{S.makeScale(w[3],w[3],w[3]).setPosition(w[0],w[1]+Math.sin(M*.6+y)*1.3,w[2]),g.setMatrixAt(y,S)}),g.instanceMatrix.needsUpdate=!0})}{let c=new wt,h="#3f78b0",m="#e6f2f8";c.add(L(36),h,"paint",[0,0,0],[0,0,0],[3.4,3,8.4]),c.add(L(30),m,"matte",[0,-.9,1.4],[0,0,0],[3.05,2.5,7]);for(let v of[-1,1])c.add(L(14),"#ffffff","paint",[v*2.85,.1,5],[0,0,0],.42),c.add(L(12),"#1b1320","paint",[v*3.12,.12,5.16],[0,0,0],.27),c.add(L(16),h,"paint",[v*4.1,-1.3,2],[0,v*.5,v*-.45],[2.4,.28,1]);c.add(Ht([[-2.6,-.5,6],[0,-1.1,8.35],[2.6,-.5,6]],.09,12,5),"#2a4a70","matte");let u=i.mesh(c,!1),g=new wt;g.add(le(2.1,7,16),h,"paint",[0,0,-2.2],[-Math.PI/2,0,0],[1,1,.85]);for(let v of[-1,1])g.add(L(16),h,"paint",[v*1.9,0,-5.7],[0,v*-.5,0],[2.2,.24,1.1]);let _=i.mesh(g,!1);_.position.z=-5.6,u.add(_),i.add(u);let S=[];for(let v=0;v<4;v++){let b=new wt;b.add(ws(20),"#5a9a4a","paint",[0,0,0],[0,0,0],[1.2,.75,1.45]);for(let C=0;C<7;C++){let O=C/6*Mt;b.add(dt(.34,.4,.1,6),"#8ac85a","paint",C?[Math.cos(O)*.7,.55,Math.sin(O)*.85]:[0,.76,0],C?[Math.sin(O)*.5,0,-Math.cos(O)*.5]:[0,0,0])}b.add(L(16),"#f0dca0","matte",[0,-.05,0],[0,0,0],[1.1,.25,1.35]),b.add(L(14),"#a8d878","matte",[0,.12,1.75],[0,0,0],[.42,.38,.5]);for(let C of[-1,1])b.add(L(8),"#1b1320","paint",[C*.3,.22,2],[0,0,0],.1),b.add(L(10),"#a8d878","matte",[C*.85,-.1,-1.2],[0,C*.6,0],[.5,.1,.3]);let E=i.mesh(b,!1),T=[-1,1].map(C=>{let O=new wt;O.add(L(12),"#a8d878","matte",[C*.9,0,0],[0,C*-.45,0],[1,.1,.38]);let D=O.mesh(!1);return D.position.set(C*.85,0,.8),E.add(D),[D,C]});i.add(E),S.push([E,T])}let M=e?i.rond(4,11,16,34):[[0,17,-20,32],[-150,27,-10,46],[-95,19,140,38],[-10,20,190,34]],w=e?n.cx:-105,y=e?n.cz:60;r.push(()=>{let v=Re.value,b=v*.07;u.position.set(w+Math.cos(b)*105,40+Math.sin(v*.3)*3,y+Math.sin(b)*120),u.rotation.set(Math.sin(v*.3)*.06,-b+0,0),u.rotation.y=Math.atan2(-Math.sin(b)*105,Math.cos(b)*120),_.rotation.x=Math.sin(v*1.1)*.3,S.forEach(([E,T],C)=>{let[O,D,W,I]=M[C],F=v*.16+C*2;E.position.set(O+Math.cos(F)*I,D+Math.sin(v*.5+C)*1.5,W+Math.sin(F)*I),E.rotation.set(0,-F,0),E.rotateZ(-.2);for(let[N,V]of T)N.rotation.z=V*Math.sin(v*2.4+C)*.5})})}let x=()=>{let c=new wt,h="#ff5a3c";c.add(L(22),h,"paint",[0,.75,0],[0,0,0],[1.15,.6,.85]),c.add(L(18),"#ffb89a","matte",[0,.6,.15],[0,0,0],[.95,.45,.76]);for(let m of[-1,1]){c.add(dt(.06,.06,.5,6),h,"paint",[m*.32,1.45,.4]),c.add(L(12),"#ffffff","paint",[m*.32,1.75,.42],[0,0,0],.22),c.add(L(10),"#1b1320","paint",[m*.32,1.77,.58],[0,0,0],.12),c.add(Ht([[m*1,.8,.4],[m*1.6,1.1,.7],[m*1.6,1.6,.9]],.13,8,6),h,"paint"),c.add(L(14),h,"paint",[m*1.55,1.95,.95],[0,0,m*.3],[.36,.48,.26]),c.add(le(.16,.5,8),"#ffd0c0","paint",[m*1.35,2.4,.98],[0,0,m*.3]);for(let u=0;u<3;u++)c.add(Ht([[m*.9,.65,-.3+u*.25],[m*1.5,.7,-.5+u*.35],[m*1.7,.05,-.6+u*.4]],.08,8,5),h,"paint")}return c.add(Ht([[-.2,.68,.9],[0,.6,.95],[.2,.68,.9]],.035,6,5),"#7a2018","matte"),c};if(e){let c=[];for(let h=0;h<7;h++){let m=new wt,u=["#5a4a9a","#3f6a9a","#7a3f7a"][h%3];m.add(L(22),u,"paint",[0,0,0],[0,0,0],[1.5,1.35,1.9]),m.add(L(16),"#c8b8f0","matte",[0,-.45,.5],[0,0,0],[1.2,.8,1.45]),m.add(le(1,1.6,10),u,"paint",[0,0,-2.3],[-Math.PI/2,0,0],[.35,1,1.2]),m.add(Ht([[0,1.2,.6],[0,2.3,1.2],[0,2.5,2.2],[0,2,2.8]],.07,12,6),u,"paint"),m.add(L(14),o[h%6],"glow",[0,1.8,2.85],[0,0,0],.38);for(let M of[-1,1])m.add(L(14),"#ffffff","paint",[M*.72,.55,1.35],[0,0,0],.44),m.add(L(12),"#1b1320","paint",[M*.78,.57,1.7],[0,0,0],.2),m.add(L(10),u,"paint",[M*1.6,-.2,0],[0,M*.5,M*-.4],[.8,.14,.5]);m.add(Ht([[-.8,-.35,1.65],[0,-.62,1.95],[.8,-.35,1.65]],.07,10,5),"#2a1a3a","matte");for(let M=-2;M<=2;M++)m.add(le(.11,.3,5),"#ffffff","paint",[M*.3,-.42+Math.abs(M)*.06,1.86-Math.abs(M)*.06],[Math.PI,0,0]);let g=i.mesh(m,!1),_=(h+.6)/7*n.L,S=h%2?1:-1;i.add(g),c.push([g,_,S])}r.push(()=>{let h=Re.value;c.forEach(([m,u,g],_)=>{let S=u+Math.sin(h*.22+_)*26,M=n.pos(S,g*(n.hw+5+Math.sin(h*.5+_*2)*1.4)),w=Math.sign(Math.cos(h*.22+_));m.position.set(M.x,n.at(n.py,S)+3.2+Math.sin(h*.9+_)*.5,M.z),m.rotation.y=Math.atan2(M.tx*w,M.tz*w)+Math.sin(h*3+_)*.08})})}for(let[c,h]of e?[[.19,.9],[.44,-.8],[.8,.95]]:[[.1,.9],[.455,-.8],[.715,.95]])i.hazard(c,x(),{w:h,hop:.12,face:1,say:"Knip knap!"});return i.rays(t.rays*.34,46),i.motes({n:210,col:"#cff6ff",size:.34,k:.9,rise:2.1,ring:1}),i.done()}var nf=(n,t)=>new Ue({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+n}),sf=class{constructor(t){let e=this.r=new Xc({canvas:t,antialias:!1,alpha:!!globalThis.ALPHA,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=pr,e.toneMapping=Mi,e.info.autoReset=!1,this.q=new te(new Ge(2,2)),this.q.frustumCulled=!1,this.qs=new $i,this.qs.add(this.q),this.qc=new ur,this.scale=1,this.boost=0;let i=()=>({t:{value:null},p:{value:new mt}});this.pre=nf("uniform sampler2D t;uniform vec2 p;vec3 g(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(12.));return c/(1.+max(c.r,max(c.g,c.b))*.25);}void main(){vec3 c=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.5,l),1.);}",i()),this.dn=nf("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+vec2(-1.,-1.)*p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb;gl_FragColor=vec4(c/8.,1.);}",i()),this.upm=nf("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v+vec2(-2.,0.)*p).rgb+texture2D(t,v+vec2(2.,0.)*p).rgb+texture2D(t,v+vec2(0.,2.)*p).rgb+texture2D(t,v+vec2(0.,-2.)*p).rgb+2.*(texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v-p).rgb);gl_FragColor=vec4(c/12.,1.);}",i()),this.upm.blending=mn,this.upm.transparent=!0,this.fin=nf(`uniform sampler2D t,b;uniform float ex,bl,bo,sat,asp,fade;
  vec3 aces(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 d=v-vec2(.5,.45);vec3 c=texture2D(t,v).rgb;float r=dot(d,d);if(bo>.01){float w=smoothstep(.03,.3,r)*bo;vec3 s=c;for(int i=1;i<7;i++)s+=texture2D(t,v-d*w*.012*float(i)).rgb;c=s/7.;}
  c+=texture2D(b,v).rgb*bl;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sat),0.);c*=1.-smoothstep(.16,.62,r)*.34;c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:.4},bo:{value:0},sat:{value:1.1},asp:{value:1},fade:{value:1}})}size(t,e,i){this.w=t,this.h=e,this.dpr=i,this.r.setPixelRatio(1),this.r.setSize(Math.round(t*i),Math.round(e*i),!1),this.alloc()}alloc(){let t=Math.max(2,Math.round(this.w*this.dpr*this.scale)),e=Math.max(2,Math.round(this.h*this.dpr*this.scale));this.rt&&this.rt.dispose(),(this.mips||[]).forEach(r=>r.dispose()),this.rt=new Ln(t,e,{type:Xn,samples:this.scale<.6?2:4}),this.mips=[];let i=t,s=e;for(let r=0;r<5;r++)i=Math.max(2,i>>1),s=Math.max(2,s>>1),this.mips.push(new Ln(i,s,{type:Xn,depthBuffer:!1}))}setScale(t){this.scale=t,this.alloc()}pass(t,e,i,s=!0){t.uniforms.p&&(t.uniforms.t.value=e.texture,t.uniforms.p.value.set(1/e.width,1/e.height)),this.q.material=t,this.r.setRenderTarget(i);let r=this.r.autoClear;this.r.autoClear=s,this.r.render(this.qs,this.qc),this.r.autoClear=r}render(t,e){let i=this.r,s=this.mips;i.info.reset(),i.setRenderTarget(this.rt),i.render(t,e),this.stats={calls:i.info.render.calls,tris:i.info.render.triangles},this.pass(this.pre,this.rt,s[0]);for(let a=1;a<5;a++)this.pass(this.dn,s[a-1],s[a]);for(let a=4;a>0;a--)this.pass(this.upm,s[a],s[a-1],!1);let r=this.fin.uniforms;r.t.value=this.rt.texture,r.b.value=s[0].texture,r.bo.value=this.boost,this.q.material=this.fin,i.setRenderTarget(null),i.render(this.qs,this.qc)}mood(t){let e=this.fin.uniforms;e.ex.value=t.exp,e.bl.value=t.bloom*.5,e.sat.value=t.sat}};var Bi=[{k:"f",n:"Vacht",o:[["","Gewoon",0],["honing","Honing",0,"#f2b23c"],["hemel","Hemels\xADblauw",0,"#4fb4ee"],["roze","Roze",0,"#ff8fbd"],["mint","Mint",2,"#6fdcb0"],["paars","Paars",4,"#a06be8"],["vuur","Vuurrood",7,"#f2553a"],["sneeuw","Sneeuw\xADwit",10,"#f3f5fb"],["nacht","Nacht\xADblauw",14,"#3a4a94"],["rb","Regenboog",24,"rb"]]},{k:"h",n:"Hoed",o:[["","Niets",0],["feest","Feestmuts",0],["strik","Strik",0],["pompom","Pompom\xADmuts",1],["krans","Bloemen\xADkrans",3],["antenne","Sterren\xADantennes",5],["kok","Koksmuts",6],["ijs","IJs\xADhoorntje",8],["prop","Propeller\xADpet",11],["tover","Tovenaars\xADhoed",15],["kroon","Kroon",18],["ananas","Ananas",22]]},{k:"b",n:"Bril",o:[["","Niets",0],["zon","Zonnebril",0],["rond","Ronde bril",2],["hart","Hartjes\xADbril",6],["ster","Sterren\xADbril",9],["duik","Duikbril",13]]},{k:"n",n:"Hals",o:[["","Gewoon",0],["strikje","Strikje",0],["slinger","Bloemen\xADslinger",3],["cape","Cape",7],["medaille","Medaille",12],["parels","Parel\xADketting",17]]},{k:"c",n:"Kleur",o:[["","Gewoon",0],["rood","Rood",0,"#ec3f38"],["blauw","Blauw",0,"#2f74ea"],["groen","Groen",0,"#45b944"],["geel","Geel",0,"#ffcc2e"],["roze","Roze",2,"#ff7fb4"],["paars","Paars",4,"#8d55dc"],["wit","Wit",8,"#f7f8fc"],["zwart","Zwart",10,"#2c2936"],["goud","Goud",16,"#ffb92e"],["zilver","Zilver",20,"#dfe4ee"],["rb","Regenboog",28,"rb"]]},{k:"p",n:"Patroon",o:[["","Effen",0],["streep","Strepen",0],["stip","Stippen",0],["golf","Golven",3],["ruit","Ruitjes",5],["flits","Bliksem",8],["hart","Hartjes",10],["ster","Sterren",13],["vlam","Vlammen",17]]}],ly=Bi[5].o.map(n=>n[0]),is=(n,t)=>{let e=Bi.find(i=>i.k===n).o;return e.find(i=>i[0]===t)||e[0]},Mr=n=>n?Bi.map(t=>n[t.k]||"").join("|").replace(/^\|+$/,""):"",cy=new Gt,fy=(n,t,e,i)=>i.copy(cy.setHSL(((e*.35+t*.55)%1+1)%1,.85,.6));function hy(n,t,e,i){let s=n.c||"",r=s==="goud"||s==="zilver",a=new si({vertexColors:!0,roughness:r?.24:.32,metalness:s==="zilver"?.7:r?1:0,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),o=new Gt(i),l=o.r*.3+o.g*.6+o.b*.1,f=new Gt(n.p==="vlam"&&s!=="geel"&&s!=="goud"?"#ffc22e":s==="rb"?"#ffffff":l>.5?s==="geel"||s==="goud"?"#d8332e":"#3f6fe0":s==="zwart"?"#ffc22e":"#fff6df");return a.onBeforeCompile=d=>{Object.assign(d.uniforms,{uPt:{value:Math.max(0,ly.indexOf(n.p||""))},uAx:{value:t},uCy:{value:e},uRb:{value:s==="rb"?1:0},uC2:{value:f}}),d.vertexShader=`varying vec3 oP;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),d.fragmentShader=`varying vec3 oP;uniform float uPt,uAx,uCy,uRb;uniform vec3 uC2;
float aa(float d){float w=min(fwidth(d),.1)+1e-4;return smoothstep(-w,w,d);}
vec2 cel(vec2 q){q.x+=.5*mod(floor(q.y),2.);return fract(q)-.5;}
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
 diffuseColor.rgb=mix(diffuseColor.rgb,uC2,m);}`)},a.customProgramCacheKey=()=>"skin1",a}var hn="paint",Ve="matte",N0={feest(n){n.add(le(.27,.6,24),"#2fb5e0",hn,[0,.28,0]);for(let t=0;t<14;t++){let e=.06+t%4*.115,i=t*2.4,s=.27*(1-e/.6)+.012;n.add(L(8),["#ffd23c","#ff5d8f","#ffffff"][t%3],hn,[Math.cos(i)*s,e,Math.sin(i)*s],[0,0,0],.036)}n.add(Ot(.265,.045,26),"#ffd23c",Ve,[0,0,0],[Math.PI/2,0,0]);for(let t=0;t<9;t++)n.add(L(8),"#ff5d8f",Ve,[Math.cos(t*2.4)*.06,.6+Math.sin(t*1.7)*.05,Math.sin(t*2.4)*.06],[0,0,0],.062)},strik(n){for(let t of[-1,1])n.add(L(18),"#ff4f8b",hn,[t*.23,.12,0],[0,0,t*.35],[.23,.17,.1]),n.add(L(12),"#d92f6c",hn,[t*.17,.11,.05],[0,0,t*.35],[.1,.05,.07]);n.add(L(14),"#ffd23c",hn,[0,.11,.03],[0,0,0],[.09,.11,.1])},pompom(n){n.add(new Dn(1,22,12,0,Mt,0,1.6),"#12a391",Ve,[0,.02,0],[0,0,0],[.35,.4,.35]);for(let t of[.14,.26])n.add(Ot(Math.sqrt(1-Math.pow((t-.02)/.4,2))*.35,.026,26),"#fff3da",Ve,[0,t,0],[Math.PI/2,0,0]);n.add(Ot(.33,.075,26),"#0d7f72",Ve,[0,.02,0],[Math.PI/2,0,0]);for(let t=0;t<14;t++){let e=t*2.4,i=1-t/6.5,s=Math.sqrt(Math.max(0,1-i*i));n.add(L(8),"#fff3da",Ve,[Math.cos(e)*s*.085,.5+i*.085,Math.sin(e)*s*.085],[0,0,0],.06)}},krans(n){n.add(Ot(.33,.035,28),"#4f9a34",Ve,[0,.03,0],[Math.PI/2,0,0]);for(let t=0;t<9;t++){let e=t/9*Mt,i=Math.cos(e)*.34,s=Math.sin(e)*.34,r=["#ff5d8f","#fff6df","#ffb02e"][t%3];for(let a=0;a<5;a++){let o=a/5*Mt;n.add(L(8),r,Ve,[i+Math.cos(o)*.055,.07,s+Math.sin(o)*.055],[0,0,0],[.045,.03,.045])}n.add(L(8),t%3===2?"#8a3d12":"#ffd23c",Ve,[i,.09,s],[0,0,0],.033),n.add(L(8),"#6dbb45",Ve,[Math.cos(e+.35)*.35,.03,Math.sin(e+.35)*.35],[0,-e,.4],[.07,.02,.04])}},antenne(n){n.add(Ot(.3,.035,24,Math.PI),"#8d55dc",hn,[0,-.12,0],[0,0,0]);for(let t of[-1,1]){let e=[];for(let s=0;s<=30;s++){let r=s*1.25;e.push([t*(.14+s*.006)+Math.cos(r)*.03,.13+s*.0125,Math.sin(r)*.03])}n.add(Ht(e,.014,60,6),"#e9ecf2","metal");let i=new hi;for(let s=0;s<10;s++){let r=s/10*Mt,a=s%2?.065:.14;i[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}n.add(new yi(i,{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),"#ffcb2e",hn,[t*.33,.62,-.025],[0,0,-t*.2])}},kok(n){n.add(dt(.27,.25,.26,24),"#ffffff",Ve,[0,.12,0],[0,0,0],1,(t,e,i)=>.9+.1*Math.abs(Math.sin(Math.atan2(i,t)*9)));for(let t=0;t<7;t++){let e=t/7*Mt;n.add(L(14),"#ffffff",Ve,[Math.cos(e)*.2,.36,Math.sin(e)*.2],[0,0,0],[.19,.16,.19])}n.add(L(16),"#ffffff",Ve,[0,.45,0],[0,0,0],[.25,.17,.25]),n.add(Ot(.262,.022,26),"#ff6a3a",hn,[0,.05,0],[Math.PI/2,0,0])},ijs(n){for(let[t,e,i,s,r]of[[0,.13,0,.29,"#ffb3cf"],[0,.12,0,.27,"#ff9ac0"]])n.add(L(20),r,Ve,[t,e,i],[0,0,0],[s,s*.8,s]);for(let t=0;t<9;t++){let e=t/9*Mt;n.add(L(10),"#ffb3cf",Ve,[Math.cos(e)*.25,.02+t%3*.02,Math.sin(e)*.25],[0,0,0],[.09,.07+t%2*.04,.09])}n.add(le(.23,.56,20),"#e0a04e",Ve,[0,.56,0],[0,0,0],1,(t,e,i)=>{let s=Math.atan2(i,t)*3;return .8+.3*Math.abs(Math.sin(s+e*12))});for(let t=0;t<10;t++)n.add(fn(.014,.05,6),["#2fb5e0","#ffd23c","#ffffff","#5fd13e"][t%4],hn,[Math.cos(t*2.4)*.26,.16+t%3*.03,Math.sin(t*2.4)*.26],[t,t*2,0])},prop(n){let t=["#ffcc2e","#2f74ea","#45b944","#ff7fb4"];for(let e=0;e<8;e++)n.add(new Dn(1,5,12,e/8*Mt,Mt/8,0,1.58),t[e%4],hn,[0,0,0],[0,0,0],[.34,.34,.34]);n.add(L(16),"#2f74ea",hn,[0,.02,.3],[.12,0,0],[.25,.025,.2]),n.add(dt(.02,.02,.16,8),"#c9ccd6","metal",[0,.4,0]);for(let e of[-1,1])n.add(L(12),e>0?"#ffcc2e":"#ec3f38",hn,[e*.17,.48,0],[e*.5,0,0],[.18,.02,.065]);n.add(L(10),"#ffffff",hn,[0,.48,0],[0,0,0],.045)},tover(n){n.add(dt(.5,.5,.035,30),"#4a35a8",Ve,[0,0,0]),n.add(Ot(.5,.022,30),"#ffcf3c","metal",[0,0,0],[Math.PI/2,0,0]);for(let[t,e,i,s,r,a]of[[.14,.27,.21,0,0,0],[.36,.215,.13,.01,-.02,-.08],[.55,.135,.06,.03,-.05,-.22]])n.add(dt(i,e,.25,20),"#5a42c8",Ve,[s,t,r],[a,0,0]);n.add(le(.062,.24,12),"#5a42c8",Ve,[.05,.74,-.12],[-.75,0,0]),n.add(Ot(.275,.035,26),"#ffcf3c","metal",[0,.06,0],[Math.PI/2,0,0]);for(let[t,e,i]of[[1.2,.2,.255],[2.4,.3,.215],[.2,.34,.2],[4,.22,.25],[5.2,.36,.19],[1.7,.48,.155]])n.add(L(8),"#ffe15a","glow",[Math.cos(t)*i,e,Math.sin(t)*i],[0,0,0],.022)},kroon(n){n.add(dt(.29,.27,.16,26,!0),"#ffc02e","metal",[0,.06,0]),n.add(dt(.27,.25,.16,26,!0).scale(-1,1,1),"#e09a1c",hn,[0,.06,0]);for(let t=0;t<8;t++){let e=t/8*Mt;n.add(le(.085,.24,4),"#ffc02e","metal",[Math.cos(e)*.28,.23,Math.sin(e)*.28],[0,-e+Math.PI/4,0],[1,1,1]),n.add(L(10),"#ffe9b0","metal",[Math.cos(e)*.28,.37,Math.sin(e)*.28],[0,0,0],.036),n.add(L(10),["#ec2f5a","#2f8bea","#3cc06a"][t%3],hn,[Math.cos(e+.39)*.292,.06,Math.sin(e+.39)*.292],[0,0,0],.045)}n.add(Ot(.285,.03,28),"#ffd86a","metal",[0,-.02,0],[Math.PI/2,0,0]),n.add(L(16),"#b02a5c",Ve,[0,.06,0],[0,0,0],[.25,.16,.25])},ananas(n){n.add(L(22),"#ffb52e",Ve,[0,.27,0],[0,0,0],[.27,.34,.27]);for(let t=0;t<5;t++)for(let e=0;e<9;e++){let i=-.7+t*.34,s=Math.sqrt(1-i*i),r=(e+t%2*.5)/9*Mt;n.add(L(6),"#d9831c",Ve,[Math.cos(r)*s*.272,.27+i*.342,Math.sin(r)*s*.272],[0,0,0],.034)}for(let t=0;t<13;t++){let e=t*2.4,i=.34-t*.012,s=.95-t*.07;n.add(le(.05,i,6),t%2?"#4fa83a":"#3b8a34",Ve,[Math.cos(e)*Math.sin(s)*i*.5,.58+Math.cos(s)*i*.5,Math.sin(e)*Math.sin(s)*i*.5],new De().setFromUnitVectors(new U(0,1,0),new U(Math.cos(e)*Math.sin(s),Math.cos(s),Math.sin(e)*Math.sin(s))),[1,1,1])}}},dy={plons:[.77,-.04,1],sloom:[.79,-.06,1.02],kwebbel:[.78,-.06,.98],klieder:[.69,-.08,.86],boing:[.72,-.1,.82],vlek:[.77,-.05,.9],tuut:[.8,-.05,.95],prik:[.84,-.06,1],glij:[.8,-.06,.96],glinster:[.83,-.06,.86]},U0=(n,t,e)=>new se().compose(new U(...n),new De().setFromEuler(new _n(...t)),new U(e,e,e));function uy(n,t,e,i){if(!N0[e])return;let s=dy[t];n.xf=i?U0([0,1.12,t==="kwebbel"?.22:.03],[-.03,0,-.07],.95):U0([0,s[0],s[1]],[-.08,0,-.09],s[2]),N0[e](n),n.xf=null}var F0={plons:[.2,.47,.35,.125,0],sloom:[.18,.39,.43,.115,0],kwebbel:[.29,.48,.3,.125,.42],klieder:[.37,.53,.27,.165,.36],boing:[.335,.61,.175,.185,.2],vlek:[.2,.46,.37,.125,0],tuut:[.2,.5,.35,.12,0],prik:[.17,.42,.38,.115,0],glij:[.19,.47,.38,.12,0],glinster:[.24,.49,.32,.13,.15]},py=(n,t)=>{let e=new hi;if(t==="hart"){let s=n*1.28;e.moveTo(0,-s*1.15),e.bezierCurveTo(-s*1.6,-s*.1,-s*1.05,s*1.25,0,s*.55),e.bezierCurveTo(s*1.05,s*1.25,s*1.6,-s*.1,0,-s*1.15)}else if(t==="ster")for(let s=0;s<10;s++){let r=s/10*Mt,a=s%2?n*1.16:n*1.3+Math.min(n*.75,.1);e[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}else e.absarc(0,0,n*1.25,0,Mt);let i=new cr;return i.absarc(0,0,n*.88,0,Mt,!0),e.holes.push(i),new yi(e,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14})};function my(n,t,e){let i=F0[t]||F0.plons;if(!e)return;let[s,r,a,o,l]=i,f={zon:"#1b1320",rond:"#e8b53a",hart:"#ff3f7f",ster:"#ffc02e",duik:"#ff8a2e"}[e],d=o*1.12,p=o+.045,x=e==="rond"?"metal":hn;for(let m of[-1,1]){let u=[m*s+Math.sin(m*l)*p,r+.01,a+Math.cos(l)*p],g=[0,m*l,0];if(e==="zon"){let S=(M,w)=>{let y=new hi,v=d*M*1.25,b=d*M;return y.moveTo(-v,b*.75),y.quadraticCurveTo(-v,b*.95,-v*.7,b*.95),y.lineTo(v*.7,b*.95),y.quadraticCurveTo(v,b*.95,v,b*.75),y.quadraticCurveTo(v*.95,-b,0,-b),y.quadraticCurveTo(-v*.95,-b,-v,b*.75),new yi(y,{depth:w,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:2})};n.add(S(1.02,.03),f,hn,[u[0],u[1],u[2]-.02],g),n.add(S(.8,.01),"#3c4f86",hn,[u[0]+Math.sin(m*l)*.015,u[1],u[2]+.015],g)}else e==="rond"?n.add(Ot(d*1.15,.028,30),f,x,u,g):e==="duik"?(n.add(Ot(d*1.2,.065,26),f,Ve,u,g),n.add(Ot(d*1.05,.03,26),"#3fd0e8",hn,[u[0],u[1],u[2]+.04],g)):n.add(py(d,e),f,hn,[u[0],u[1]-(e==="hart"?.01:0),u[2]-.02],g);let _=m*(Math.abs(u[0])+d*1.15*Math.cos(l));n.add(Ht([[_,r+.01,u[2]-Math.sin(l)*d],[m*Math.max(.47,Math.abs(_)*.98),r+.03,a*.45],[m*.46,r+.02,-.1]],e==="duik"?.03:.018,10,6),e==="duik"?"#26222a":f,x)}let c=s+Math.sin(l)*p-d*1.1,h=a+Math.cos(l)*p;n.add(Ht([[-c,r+.02,h+Math.sin(l)*d],[0,r+.05,h+Math.sin(l)*d*1.4+.01],[c,r+.02,h+Math.sin(l)*d]],e==="duik"?.035:.02,8,6),f,x)}function gy(n,t){if(t==="strikje"){n.add(Ot(.3,.035,24),"#8c1f33",Ve,[0,.63,0],[Math.PI/2,0,0]);for(let e of[-1,1])n.add(le(.15,.24,14),"#e8324f",hn,[e*.13,.6,.35],[0,0,e*Math.PI/2],[1,1,.5]);n.add(L(12),"#ffd23c",hn,[0,.6,.37],[0,0,0],.065)}else if(t==="slinger")for(let e=0;e<13;e++){let i=e/13*Mt,s=Math.sin(i)*.37,r=Math.cos(i)*.35+.03,a=.55-Math.cos(i)*.1,o=["#ff5d8f","#ffd23c","#8d55dc","#fff6df"][e%4];for(let l=0;l<5;l++)n.add(L(7),o,Ve,[s+Math.cos(l*1.257)*.06,a+Math.sin(l*1.257)*.06,r],[0,0,0],[.05,.05,.035]);n.add(L(7),e%4===1?"#ff8a2e":"#ffd23c",Ve,[s*1.1,a,r*1.1],[0,0,0],.035)}else if(t==="cape"){let e=new Ge(1,1,14,12),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s)*2,a=.5-i.getY(s);i.setXYZ(s,r*(.24+.42*a),.67+.3*Math.sin(a*2.1)-.12*a*a+Math.cos(r*8)*.045*a,-.16-1.15*a+Math.abs(r)*.16*(1-a))}e.computeVertexNormals(),n.add(e,"#e02f4c","two"),n.add(Ot(.29,.055,24),"#e02f4c",Ve,[0,.64,0],[Math.PI/2,0,0]),n.add(L(12),"#ffc02e","metal",[0,.61,.33],[0,0,0],.075)}else if(t==="medaille"){for(let e of[-1,1])n.add(Ht([[e*.24,.66,-.1],[e*.25,.58,.2],[e*.12,.42,.37],[0,.3,.41]],.035,12,6),e>0?"#2f74ea":"#ec3f38",Ve);n.add(dt(.14,.14,.05,26),"#ffc02e","metal",[0,.2,.43],[Math.PI/2-.1,0,0]),n.add(Ot(.14,.025,26),"#ffe08a","metal",[0,.2,.44],[-.1,0,0]),n.add(L(10),"#fff2b8","metal",[0,.2,.455],[0,0,0],[.06,.06,.03])}else if(t==="parels")for(let e=0;e<20;e++){let i=e/20*Mt,s=e===0;n.add(L(12),s?"#ff9ac0":"#fdf6ee",hn,[Math.sin(i)*.34,.56-Math.cos(i)*.1-(s?.03:0),Math.cos(i)*.33+.04],[0,0,0],s?.085:.056)}}var O0={plons:{"#8a5a3a":1,"#6e4429":.74,"#5d3822":.62},sloom:{"#a98f6c":1,"#5b4331":.55},kwebbel:{"#26222e":1},klieder:{"#4cc76a":1,"#35a653":.78,"#62d67c":1.12,"#2a7a40":.5,"#23663a":.45},boing:{"#5fd13e":1,"#2c7a2a":.5,"#23662a":.45},vlek:{"#f5a63a":1},tuut:{"#8fa6cc":1,"#7389b0":.8},prik:{"#5a4030":1},glij:{"#2c3a66":1},glinster:{"#fbf6ff":1}};function z0(n,t,e,i,s){let r=t&&is("f",t.f),a=r&&r[3];if(a){let o={};for(let l in O0[n]){let f=O0[n][l];if(a==="rb")o[l]=(d,p,x,c)=>fy(d,p,x,c).multiplyScalar(f);else{let d=new Gt(a).multiplyScalar(f);o[l]=(p,x,c,h)=>h.copy(d)}}e.sub=i.sub=o}e.neck=t&&is("n",t.n)[0],i.hat=t&&is("h",t.h)[0]}function B0(n,t,e,i,s){e.sub=i.sub=null,t&&(gy(e,is("n",t.n)[0]),my(i,n,is("b",t.b)[0]),uy(i,n,is("h",t.h)[0],s))}var xy={plons:["#fdfdff"],sloom:["#8a5f3a"],kwebbel:["#d79a4a","#b97a34"],klieder:["#b45be0"],boing:["#ff5d8f","#ff85ab"],vlek:["#d8432f"],tuut:["#8f4a2c"],prik:["#35b8ae"],glij:["#8fd4f8","#b8e6ff"],glinster:["#fdf7ff","#ffdff0"]};function k0(n,t,e,i,s){let r=e&&is("c",e.c)[3],a=e&&is("p",e.p)[0];if(!r&&!a)return t;let o=s?[t]:xy[n],l=r==="rb"?"#ffffff":r||o[0];i.skin={},o.forEach((d,p)=>{let x=new Gt(r?l:d);r&&p&&x.multiplyScalar(.82),i.skin[d]="#"+x.getHexString()});let f=s||n==="sloom";return i.sm=hy({c:r?e.c:"",p:a},f?0:1,s==="duik"?.78:s?.72:.66,l),r&&r!=="rb"?l:t}var $e=[{id:"plons",name:"Plons",what:"de rivierotter",kart:"de Badkuip",col:"#2fb5e0"},{id:"sloom",name:"Sloom",what:"de luiaard met haast",kart:"de Boomstam",col:"#8ac63f"},{id:"kwebbel",name:"Kwebbel",what:"de toekan",kart:"de Fruitmand",col:"#ffb02e"},{id:"klieder",name:"Klieder",what:"de kameleon",kart:"de Verfpot",col:"#b45be0"},{id:"boing",name:"Boing",what:"de boomkikker",kart:"de Bloemkelk",col:"#ff5d8f"},{id:"vlek",name:"Vlek",what:"de jaguar",kart:"de Trommel",col:"#ff6a3a"},{id:"tuut",name:"Tuut",what:"het olifantje",kart:"de Grammofoon",col:"#6f9be8",z:6},{id:"prik",name:"Prik",what:"de egel",kart:"de Theepot",col:"#2fc0b0",z:14},{id:"glij",name:"Glij",what:"de pingu\xEFn",kart:"het IJsblok",col:"#7fc8f8",z:22},{id:"glinster",name:"Glinster",what:"de eenhoorn",kart:"de Wolk",col:"#d07af0",z:32}],Sr="#1b1320";function ss(n,t,e,i,s,r,a=[0,0,1]){n.add(L(16),"#ffffff","paint",[t,e,i],[0,0,0],s);let o=Math.hypot(...a),l=a.map(d=>d/o),f=(d,p,x,c=[0,0])=>n.add(L(14),x,"paint",[t+l[0]*s*d+c[0]*s,e+l[1]*s*d+c[1]*s,i+l[2]*s*d],[0,0,0],s*p);f(.42,.68,r),f(.66,.47,Sr),n.add(L(8),"#ffffff","glow",[t+l[0]*s*1.05+s*.2,e+l[1]*s*1.02+s*.28,i+l[2]*s*1.02],[0,0,0],s*.15)}var qs=(n,t,e,i=.3)=>{n.neck||n.add(Ot(i,.085,20),e,"matte",[0,t,0],[Math.PI/2,0,0])},br=(n,t,e,i=.38,s=.34)=>{for(let r of[-1,1])n.add(Ht([[r*s,i,0],[r*(s+.13),i-.16,.28],[r*.2,i-.1,.55]],.095,8,8),t,"matte"),n.add(L(12),e,"matte",[r*.2,i-.09,.57],[0,0,0],.125)},vy=(n,t,e,i,s=.5,r=.2)=>{n.add(Ot(s,.05,28),"#3a2a24","matte",[0,t,0],[Math.PI/2-.12,0,0]);for(let a of[-1,1])n.add(dt(.16,.17,.12,18),i,"metal",[a*r,t+.06,e],[Math.PI/2-.3,0,0]),n.add(L(14),"#8fe6ff","paint",[a*r,t+.08,e+.05],[-.3,0,0],[.13,.13,.05])},_y={plons(n,t){let e="#8a5a3a",i="#e9cfa6";n.add(fn(.33,.4,16),e,"matte",[0,.28,0]),n.add(L(16),i,"matte",[0,.28,.12],[0,0,0],[.26,.36,.25]),br(n,e,"#6e4429"),qs(n,.64,"#ffcf3c"),n.add(Ht([[0,.1,-.25],[.08,.35,-.48],[.25,.8,-.55]],.1,8,8),e,"matte"),t.add(L(24),e,"matte",[0,.36,0],[0,0,0],[.5,.44,.46]),t.add(L(18),i,"matte",[0,.24,.22],[0,0,0],[.36,.27,.3]);for(let s of[-1,1]){t.add(L(14),i,"matte",[s*.13,.25,.44],[0,0,0],[.17,.13,.13]),t.add(L(12),e,"matte",[s*.42,.68,-.05],[0,0,0],.13),t.add(L(10),"#5d3822","matte",[s*.43,.69,.04],[0,0,0],.08),ss(t,s*.2,.47,.35,.125,"#5b3a1e");for(let r of[-1,0,1])t.add(dt(.008,.004,.34,4),"#fff6e6","matte",[s*.4,.24+r*.05,.45],[0,0,Math.PI/2+s*r*.2])}t.add(L(12),Sr,"paint",[0,.33,.55],[0,0,0],[.09,.065,.06]),t.add(Ht([[-.1,.17,.5],[0,.13,.53],[.1,.17,.5]],.014,6,5),"#5d2b20","matte"),t.hat||vy(t,.7,.42,"#ffb52e",.415,.17)},sloom(n,t){let e="#a98f6c",i="#f3e2bf",s="#5b4331";n.add(fn(.35,.36,16),e,"matte",[0,.28,0]),n.add(L(16),i,"matte",[0,.28,.13],[0,0,0],[.26,.34,.26]),br(n,e,s,.4,.36);for(let r of[-1,1])for(let a of[-1,0,1])n.add(le(.03,.16,6),"#fff3da","paint",[r*.2+a*.05,.3,.7],[Math.PI/2+.5,0,0]);qs(n,.63,"#ff6a4d"),t.add(L(24),e,"matte",[0,.36,-.02],[0,0,0],[.52,.47,.46]),t.add(L(20),i,"matte",[0,.33,.16],[0,0,0],[.42,.36,.34]);for(let r of[-1,1])t.add(L(14),s,"matte",[r*.23,.35,.38],[0,0,r*.55],[.19,.115,.12]),ss(t,r*.18,.39,.43,.105,"#4a2f1c"),t.add(Ht([[r*.28,.52,.44],[r*.18,.55,.47],[r*.09,.53,.47]],.02,6,5),s,"matte");if(t.add(L(12),Sr,"paint",[0,.27,.5],[0,0,0],[.1,.07,.06]),t.add(Ht([[-.17,.17,.45],[0,.09,.49],[.17,.17,.45]],.018,8,5),"#5d2b20","matte"),!t.hat)for(let r=0;r<7;r++)t.add(le(.07,.3,6),r%2?"#8fbf4a":e,"matte",[(r-3)*.07,.82,-.05-Math.abs(r-3)*.02],[-.3,0,-(r-3)*.22]);t.add(Ot(.5,.06,28),"#e8432f","matte",[0,.6,-.02],[Math.PI/2-.18,0,0]),t.add(L(8),"#e8432f","matte",[-.5,.55,-.12],[0,0,0],.1)},kwebbel(n,t){let e="#26222e",i="#fff7e6";n.add(fn(.34,.36,16),e,"paint",[0,.28,0]),n.add(L(16),i,"matte",[0,.4,.13],[0,0,0],[.25,.3,.25]);for(let r of[-1,1])n.add(L(14),e,"matte",[r*.36,.3,.18],[-.7,0,r*.25],[.1,.34,.18]),n.add(L(10),"#2f7de0","matte",[r*.33,.24,.45],[0,0,0],.12);for(let r of[-1,0,1])n.add(Wt(.12,.04,.55,.02,1),r?e:"#e8432f","matte",[r*.12,.1,-.5],[.45,r*.2,0]);t.add(L(24),e,"paint",[0,.38,-.02],[0,0,0],[.44,.44,.43]),t.add(L(18),i,"matte",[0,.26,.13],[0,0,0],[.34,.28,.32]);let s=(r,a,o)=>t.add(L(20),a,"paint",r,[o[3]||0,0,0],o.slice(0,3));s([0,.4,.62],"#ffb02e",[.17,.2,.42,.12]),s([0,.44,.86],"#ff7a2e",[.13,.155,.24,.35]),s([0,.37,1.02],"#26222e",[.075,.09,.12,.6]),s([0,.29,.58],"#ff8f3a",[.13,.08,.33,.16]),s([0,.55,.6],"#8fd44a",[.05,.06,.3,.16]);for(let r of[-1,1])t.add(L(16),"#39c2e8","matte",[r*.25,.46,.24],[0,0,0],[.17,.19,.16]),ss(t,r*.29,.48,.3,.125,"#2b6b30",[r*.5,.05,1]);if(!t.hat)for(let r of[-1,0,1])t.add(L(8),r?"#e8432f":"#ffcf3c","matte",[r*.05,.85,-.1-Math.abs(r)*.04],[-.5,0,-r*.45],[.05,.2,.06])},klieder(n,t){let e="#4cc76a",i="#d9f2a0",s="#ffd23c";n.add(fn(.32,.38,16),e,"paint",[0,.28,0]),n.add(L(16),i,"matte",[0,.28,.11],[0,0,0],[.24,.35,.25]),br(n,e,"#35a653");let r=[];for(let a=0;a<26;a++){let o=a/26*Mt*1.7,l=.36*(1-a/30);r.push([0,.45+Math.sin(o-1.2)*l,-.62-Math.cos(o-1.2)*l+0])}if(n.add(Ht([[0,.05,-.2],[0,.02,-.45],...r],.07,50,8),e,"paint"),qs(n,.62,"#b45be0"),t.add(L(24),e,"paint",[0,.34,0],[0,0,0],[.44,.38,.5]),t.add(L(18),e,"paint",[0,.25,.34],[0,0,0],[.31,.22,.3]),t.add(L(16),i,"matte",[0,.14,.26],[0,0,0],[.28,.14,.33]),t.hat||t.add(new Dn(1,18,10),"#ff8a3c","paint",[0,.6,-.2],[-.55,0,0],[.07,.3,.34]),!t.hat)for(let a=0;a<4;a++)t.add(L(8),s,"paint",[0,.98-a*.17,-.38-a*.09+(a===0?.06:0)],[0,0,0],.07);for(let a of[-1,1])t.add(L(18),"#62d67c","paint",[a*.31,.5,.17],[0,0,0],.215),t.add(Ot(.15,.05,18),s,"paint",[a*.4,.53,.3],[0,a*.4,0],1),ss(t,a*.37,.53,.27,.155,"#8a3fd0",[a*.45,.1,1]),t.add(L(8),s,"paint",[a*.38,.25,.2],[0,0,0],[.05,.08,.1]),t.add(L(6),"#2a7a40","matte",[a*.08,.33,.62],[0,0,0],.022);t.add(Ht([[-.27,.2,.45],[0,.13,.64],[.27,.2,.45]],.017,10,5),"#23663a","matte")},boing(n,t){let e="#5fd13e",i="#fff3c9",s="#2c7fe0",r="#ff7a2e";n.add(L(18),e,"paint",[0,.3,0],[0,0,0],[.37,.42,.33]),n.add(L(16),i,"paint",[0,.28,.1],[0,0,0],[.28,.34,.27]);for(let a of[-1,1]){n.add(L(12),s,"paint",[a*.34,.2,.02],[0,0,0],[.08,.26,.2]),n.add(Ht([[a*.3,.42,.05],[a*.46,.25,.3],[a*.2,.28,.55]],.07,8,8),e,"paint");for(let o of[-1,0,1])n.add(L(8),r,"paint",[a*.2+o*.08,.3,.62],[0,0,0],.055)}t.add(L(24),e,"paint",[0,.3,.02],[0,0,0],[.54,.37,.44]),t.add(L(20),i,"paint",[0,.2,.1],[0,0,0],[.48,.24,.39]);for(let a of[-1,1])t.add(L(18),e,"paint",[a*.32,.58,.1],[0,0,0],.225),ss(t,a*.335,.61,.175,.185,"#ff3b2e",[a*.25,.05,1]),t.add(L(10),"#ff9db5","matte",[a*.41,.27,.33],[0,0,0],[.07,.05,.04]),t.add(L(6),"#2c7a2a","matte",[a*.06,.4,.46],[0,0,0],.02);if(t.add(Ht([[-.37,.3,.3],[-.2,.2,.45],[0,.17,.5],[.2,.2,.45],[.37,.3,.3]],.018,14,5),"#23662a","matte"),t.hat||t.add(L(16),"#ff5d8f","matte",[0,.72,-.12],[0,0,0],[.2,.11,.2]),!t.hat)for(let a=0;a<5;a++)t.add(L(10),"#ff7fa8","matte",[Math.cos(a*1.257)*.17,.74,-.12+Math.sin(a*1.257)*.17],[0,0,0],[.11,.05,.11]);t.hat||t.add(L(10),"#ffd23c","matte",[0,.82,-.12],[0,0,0],.07)},vlek(n,t){let e="#f5a63a",i="#fff3dc",s="#4a2a1c";n.add(fn(.34,.38,16),e,"matte",[0,.28,0]),n.add(L(16),i,"matte",[0,.28,.12],[0,0,0],[.25,.35,.26]),br(n,e,i),qs(n,.63,"#2fb5a0"),n.add(Ht([[0,.1,-.25],[.1,.1,-.6],[.3,.4,-.8],[.25,.75,-.75]],.08,12,8),e,"matte"),n.add(L(10),s,"matte",[.25,.78,-.75],[0,0,0],.11),t.add(L(24),e,"matte",[0,.36,0],[0,0,0],[.52,.45,.46]),t.add(L(14),i,"matte",[0,.15,.3],[0,0,0],[.24,.14,.2]);let r=(a,o,l,f)=>{let d=new U(a/.52,(o-.36)/.45,l/.46).normalize();t.add(L(8),s,"matte",[d.x*.52,.36+d.y*.45,d.z*.46],Oi(d.x,d.y,d.z),[f,.014,f])};for(let a of[-1,1]){t.add(L(14),i,"matte",[a*.12,.23,.42],[0,0,0],[.16,.13,.12]),t.add(L(14),e,"matte",[a*.38,.72,-.04],[0,0,0],[.17,.19,.1]),t.add(L(12),"#ff9db5","matte",[a*.38,.71,.03],[0,0,0],[.1,.12,.06]),t.add(L(12),i,"matte",[a*.2,.5,.34],[0,0,0],[.16,.17,.1]),ss(t,a*.2,.46,.37,.125,"#2f9a3c"),r(a*.45,.5,.15,.075),r(a*.48,.3,.1,.06),r(a*.3,.78,.15,.06),r(a*.42,.4,-.2,.09),r(a*.25,.65,-.35,.09);for(let o of[-1,0,1])t.add(dt(.008,.004,.32,4),"#ffffff","matte",[a*.4,.22+o*.05,.43],[0,0,Math.PI/2+a*o*.2])}r(0,.9,.12,.06),r(0,.7,-.45,.09),t.add(L(12),"#e8577a","paint",[0,.31,.53],[0,0,0],[.085,.06,.055]),t.add(Ht([[-.14,.16,.47],[-.06,.13,.51],[0,.18,.53],[.06,.13,.51],[.14,.16,.47]],.015,12,5),"#5d2b20","matte")},tuut(n,t){let e="#8fa6cc",i="#7389b0",s="#ffb3c4";n.add(fn(.35,.36,16),e,"matte",[0,.28,0]),n.add(L(16),"#b9c9e4","matte",[0,.27,.12],[0,0,0],[.27,.35,.26]),br(n,e,i,.38,.35);for(let a of[-1,1])for(let o of[-1,0,1])n.add(L(7),"#fff3e6","paint",[a*.2+o*.055,.27,.68],[0,0,0],.032);qs(n,.63,"#ff7a3c"),n.add(Ht([[0,.1,-.3],[.05,.05,-.5],[.12,.2,-.62]],.035,8,6),e,"matte"),n.add(L(8),i,"matte",[.13,.22,-.63],[0,0,0],[.05,.08,.05]),t.add(L(24),e,"matte",[0,.38,-.01],[0,0,0],[.47,.46,.45]),t.add(L(18),e,"matte",[0,.26,.26],[0,0,0],[.27,.25,.25]);for(let a of[-1,1])t.add(L(20),e,"matte",[a*.58,.42,-.1],[0,a*-.45,a*.12],[.33,.39,.07]),t.add(L(18),s,"matte",[a*.58,.41,-.055],[0,a*-.45,a*.12],[.24,.3,.06]),ss(t,a*.2,.5,.35,.12,"#3a62b0"),t.add(le(.045,.2,10),"#fff8ea","paint",[a*.17,.14,.48],[2.2,0,a*-.2]),t.add(L(10),s,"matte",[a*.33,.3,.34],[0,0,0],[.08,.05,.04]);let r=[[0,.3,.42],[0,.16,.6],[0,.07,.76],[0,.1,.93],[0,.26,1],[0,.4,.96]];for(let a=0;a<5;a++)t.add(Ht([r[a],r[a].map((o,l)=>(o+r[a+1][l])/2),r[a+1]],.125-a*.013,5,10),e,"matte");for(let a=1;a<5;a++)t.add(Ot(.12-a*.013,.014,14),i,"matte",r[a],[a<3?.9-a*.45:-.7-a*.2,0,0]);if(t.add(Ot(.06,.025,14),s,"matte",r[5],[1.2,0,0]),!t.hat)for(let a=0;a<5;a++)t.add(le(.03,.22,6),i,"matte",[(a-2)*.05,.88,-.04],[-.2,0,-(a-2)*.25])},prik(n,t){let e="#5a4030",i="#f6dfb8",s="#e8c490";n.add(fn(.35,.34,16),i,"matte",[0,.27,.02]),br(n,i,s,.38,.34),qs(n,.63,"#7f6bff");let r=(a,o,l,f,d,p,x,c)=>{a.add(le(.062,c,6),e,"matte",[o+d*c*.5,l+p*c*.5,f+x*c*.5],Oi(d,p,x),[1,1,1],(m,u,g)=>.75+.9*ve(Math.hypot(m-o,u-l,g-f)/c,0,1))};n.add(L(18),e,"matte",[0,.32,-.1],[0,0,0],[.39,.42,.33]);for(let a=0;a<46;a++){let o=1-2*(a+.5)/46,l=Math.sqrt(1-o*o),f=a*2.4,d=l*Math.cos(f),p=l*Math.sin(f);p>.1||r(n,d*.37,.32+o*.4,-.1+p*.31,d,o+.15,p,.2)}t.add(L(22),i,"matte",[0,.32,.06],[0,0,0],[.44,.4,.41]),t.add(L(22),e,"matte",[0,.42,-.08],[0,0,0],[.49,.46,.42]),t.add(le(.2,.36,16),i,"matte",[0,.25,.56],[Math.PI/2,0,0]),t.add(L(12),Sr,"paint",[0,.27,.75],[0,0,0],[.075,.065,.06]);for(let a=0;a<110;a++){let o=1-2*(a+.5)/110,l=Math.sqrt(1-o*o),f=a*2.4,d=l*Math.cos(f),p=l*Math.sin(f);p>.52-Math.max(0,.3-o)*1.5||o<-.75||t.hat&&o>.72||r(t,d*.47,.42+o*.44,-.08+p*.4,d,o+.12,p-.18,.21)}for(let a of[-1,1])t.add(L(14),s,"matte",[a*.36,.64,.2],[0,a*.4,0],[.11,.12,.05]),t.add(L(10),"#ffb3a0","matte",[a*.36,.64,.24],[0,a*.4,0],[.065,.075,.03]),ss(t,a*.17,.42,.38,.115,"#5b3a1e"),t.add(L(10),"#ff9d90","matte",[a*.28,.25,.36],[0,0,0],[.08,.05,.05]);t.add(Ht([[-.11,.12,.5],[0,.08,.55],[.11,.12,.5]],.015,8,5),"#5d2b20","matte")},glij(n,t){let e="#2c3a66",i="#ffffff",s="#ff9a2e";n.add(fn(.36,.36,16),e,"paint",[0,.28,0]),n.add(L(18),i,"matte",[0,.27,.1],[0,0,0],[.3,.4,.3]);for(let r of[-1,1])n.add(L(14),e,"paint",[r*.43,.3,.14],[-.8,0,r*.35],[.07,.33,.15]),n.add(L(12),s,"paint",[r*.2,-.02,.5],[-.3,r*.2,0],[.13,.05,.19]);qs(n,.63,"#ff4f6a"),n.neck||n.add(fn(.075,.3,10),"#ff4f6a","matte",[.3,.48,-.26],[.7,0,-.5]),t.add(L(24),e,"paint",[0,.38,-.02],[0,0,0],[.47,.46,.45]);for(let r of[-1,1])t.add(L(18),i,"matte",[r*.17,.4,.16],[0,0,0],[.24,.29,.29]),ss(t,r*.19,.47,.38,.12,"#2f6fd8"),t.add(L(10),"#ffb3c8","matte",[r*.3,.28,.34],[0,0,0],[.085,.055,.05]);if(t.add(L(16),i,"matte",[0,.22,.2],[0,0,0],[.27,.18,.24]),t.add(L(16),s,"paint",[0,.32,.5],[.12,0,0],[.13,.065,.2]),t.add(L(14),"#e87a1e","paint",[0,.27,.47],[.25,0,0],[.1,.045,.15]),!t.hat)for(let r=0;r<3;r++)t.add(le(.05,.28,7),e,"paint",[(r-1)*.06,.88,-.08-Math.abs(r-1)*.02],[-.55,0,-(r-1)*.4])},glinster(n,t){let e="#fbf6ff",i="#ffd3e6",s=["#ff8fc0","#ffc46b","#fff08a","#8fe8b0","#8fc8ff","#c79bff"];n.add(fn(.33,.38,16),e,"matte",[0,.28,0]),br(n,e,"#c9a0f0"),qs(n,.63,"#c07af0");let r=[[0,.1,-.28],[.05,.3,-.55],[.14,.1,-.75],[.2,-.02,-.95]];for(let a=0;a<6;a++)n.add(Ht(r.map(([o,l,f])=>[o+(a-2.5)*.055,l+Math.abs(a-2.5)*-.02,f]),.055,10,7),s[a],"matte");t.add(L(24),e,"matte",[0,.42,-.02],[0,0,0],[.44,.44,.43]),t.add(L(20),i,"matte",[0,.24,.34],[0,0,0],[.27,.2,.25]),t.add(L(16),e,"matte",[0,.36,.22],[0,0,0],[.33,.28,.28]);for(let a of[-1,1]){t.add(le(.12,.3,12),e,"matte",[a*.28,.88,-.08],[0,0,a*-.28],[1,1,.6]),t.add(le(.07,.2,10),i,"matte",[a*.28,.87,-.045],[0,0,a*-.28],[1,1,.5]),ss(t,a*.24,.49,.32,.13,"#8a4fe0",[a*.15,0,1]);for(let o of[0,1,2])t.add(fn(.012,.07,5),Sr,"paint",[a*(.33+o*.03),.6-o*.045,.37-o*.02],[0,0,a*(-.5-o*.35)]);t.add(L(8),"#e58fb4","matte",[a*.09,.27,.57],[0,0,0],[.03,.04,.02]),t.add(L(10),"#ff9fc8","matte",[a*.33,.3,.3],[0,0,0],[.075,.05,.05])}if(t.add(Ht([[-.11,.13,.52],[0,.09,.56],[.11,.13,.52]],.015,8,5),"#a04a78","matte"),!t.hat){t.add(le(.085,.44,14),"#ffd65a","metal",[0,.96,.36],[.5,0,0]);for(let a=0;a<5;a++)t.add(Ot(.074-a*.014,.014,14),"#fff0b0","metal",[0,.82+a*.072,.285+a*.039],[Math.PI/2+.5,0,0])}for(let a=0;a<11;a++){let o=-.15+a*.27,l=.47;t.add(L(12),s[a%6],"matte",[Math.sin(a*1.9)*.07,.42+Math.cos(o)*l,-.02-Math.sin(o)*l],[o,0,0],[.15,.11,.15])}if(!t.hat)for(let[a,o,l,f]of[[.1,.86,.26,0],[-.06,.88,.25,3],[.2,.78,.3,4]])t.add(L(12),s[f],"matte",[a,o,l],[.5,0,a*-2],[.1,.09,.1])}},yy=(n,t)=>{n.add(Wt(1,.16,2.1,.07),"#3a3440","metal",[0,.3,0]);for(let e of[.82,-.78])n.add(dt(.06,.06,1.5,10),"#c9ccd6","metal",[0,.36,e],[0,0,Math.PI/2]);n.add(Ht([[-.62,.34,1.1],[-.35,.34,1.36],[.35,.34,1.36],[.62,.34,1.1]],.075,14,8),"#e9ecf2","metal"),n.add(Ht([[-.6,.36,-1.08],[-.35,.36,-1.22],[.35,.36,-1.22],[.6,.36,-1.08]],.065,14,8),"#e9ecf2","metal");for(let e of[-1,1])n.add(Ht([[e*.34,.5,-.75],[e*.42,.62,-1.05],[e*.42,.72,-1.36]],.085,10,10),"#d7dae3","metal"),n.add(dt(.12,.1,.12,12),"#8f93a0","metal",[e*.42,.735,-1.4],[-1.25,0,0]),n.add(Wt(.2,.1,.75,.05),t,"paint",[e*.72,.34,0]);n.add(Ht([[.72,.45,.1],[.86,.62,.15],[.86,.72,.3],[.86,.74,.5]],.035,10,8),"#e8b53a","metal"),n.add(le(.16,.34,18),"#e8b53a","metal",[.86,.75,.62],[-Math.PI/2,0,0]),n.add(Ot(.16,.022,20),"#f6cf66","metal",[.86,.75,.79]),n.add(L(14),"#2a2230","paint",[.86,.72,.16],[0,0,0],[.1,.1,.14]),n.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,.72,.55],[-.95,0,0])},My={plons(n){n.add(Tn([[0,0],[.5,.02],[.66,.2],[.72,.48],[.8,.55],[.78,.6],[.68,.56],[.6,.3],[.4,.14],[0,.12]],30),"#fdfdff","paint",[0,.38,0],[0,0,0],[.92,1,1.48]),n.add(Ot(.75,.055,34),"#2fb5e0","paint",[0,.955,0],[Math.PI/2,0,0],[.92,1.48,1]);for(let[e,i]of[[.5,.75],[-.5,.75],[.5,-.75],[-.5,-.75]])n.add(L(12),"#e8b53a","metal",[e,.34,i],[0,0,0],[.11,.16,.13]);n.add(Ht([[0,.9,1],[0,1.3,1],[0,1.36,.84],[0,1.24,.74]],.055,14,10),"#e8b53a","metal");for(let e of[-1,1])n.add(dt(.03,.03,.24,8),"#e8b53a","metal",[e*.16,1.05,1],[0,0,Math.PI/2]),n.add(L(10),e>0?"#ff5040":"#3a8fff","paint",[e*.28,1.05,1],[0,0,0],.07);for(let[e,i,s,r]of[[.45,1.02,-.7,.17],[.2,1.08,-.85,.2],[-.1,1.06,-.9,.22],[-.38,1.03,-.78,.18],[.55,.98,-.45,.12],[-.56,.98,-.5,.13],[.05,1.22,-.88,.14]])n.add(L(14),"#ffffff","paint",[e,i,s],[0,0,0],r);n.add(L(14),"#ffd23c","paint",[.5,1.03,.72],[0,0,0],[.15,.11,.19]),n.add(L(12),"#ffd23c","paint",[.5,1.18,.83],[0,0,0],.1),n.add(le(.05,.1,8),"#ff7a2e","paint",[.5,1.17,.95],[1.57,0,0])},sloom(n){n.add(dt(.6,.64,2,22),"#8a5f3a","matte",[0,.66,0],[Math.PI/2,0,0],1,(t,e,i)=>.75+.35*Math.abs(Math.sin(Math.atan2(e-.66,t)*9)));for(let t of[1.005,-1.005])for(let e=0;e<4;e++)n.add(dt(.56-e*.14,.56-e*.14,.02+e*.012,22),e%2?"#c99559":"#eac88f","matte",[0,.66,t],[Math.PI/2,0,0]);n.add(Wt(.86,.3,.95,.14),"#5a3d26","matte",[0,1.16,-.15]),n.add(Wt(.9,.5,.16,.07),"#8ac63f","paint",[0,1.36,-.62],[-.15,0,0]);for(let[t,e,i]of[[.5,1.05,.6],[-.48,1.1,.3],[.55,.9,-.6],[-.5,1,-.75]])n.add(L(12),"#7fbf45","matte",[t,e,i],[0,0,0],[.2,.09,.24]);for(let[t,e,i]of[[.36,.75,.14],[.2,.88,.1],[-.4,-.85,.13]])n.add(dt(.04*i*8,.05*i*8,.2,8),"#fff3da","matte",[t,1.2,e]),n.add(new Dn(1,16,8,0,Mt,0,1.6),"#ff5040","paint",[t,1.28,e],[0,0,0],[i,i*.8,i]),n.add(L(6),"#fff","paint",[t+i*.4,1.28+i*.6,e+i*.3],[0,0,0],i*.18);n.add(Ht([[-.5,.95,.75],[-.75,1.2,.85],[-.72,1.45,.95]],.06,8,7),"#7b5433","matte"),n.add(L(10),"#8ac63f","matte",[-.72,1.55,.97],[.4,0,.3],[.14,.05,.24])},kwebbel(n){let t="#d79a4a";for(let i=0;i<5;i++)for(let s=0;s<22;s++){let r=s/22*Mt,a=(s+i)%2*.05;n.add(Wt(.235,.13,.1,.04,1),(s+i)%2?t:"#b97a34","matte",[Math.cos(r)*(.66+i*.03+a),.46+i*.115,Math.sin(r)*(.98+i*.035+a)],[0,-r+Math.PI/2,0])}n.add(Ot(.83,.07,30),"#e6b15f","matte",[0,1,0],[Math.PI/2,0,0],[.97,1.4,1]),n.add(dt(.6,.55,.1,20),"#8a5a2c","matte",[0,.45,0],[0,0,0],[1,1,1.5]);let e=[["#ff4b3a",.3,1.06,.95,.2],["#ffb02e",-.05,1.1,1,.22],["#8fd44a",-.38,1.05,.88,.19],["#8a3fd0",.5,1.02,.7,.13],["#8a3fd0",.56,1.1,.6,.12],["#ff4b3a",-.3,1.08,-.95,.2],["#ffb02e",.08,1.12,-1.02,.22],["#8fd44a",.42,1.06,-.9,.19]];for(let[i,s,r,a,o]of e)n.add(L(16),i,"paint",[s,r,a],[0,0,0],o),n.add(dt(.012,.016,.1,5),"#5a3a22","matte",[s,r+o,a]),n.add(L(8),"#4f9a34","matte",[s+.06,r+o+.03,a],[0,0,.4],[.07,.015,.035]);n.add(Ht([[-.8,1,-.3],[-.78,1.5,-.5],[0,1.95,-.62],[.78,1.5,-.5],[.8,1,-.3]],.05,24,8),"#e6b15f","matte")},klieder(n){n.add(dt(.68,.68,.78,30),"#e9ecf4","metal",[0,.74,-.05],[0,0,0],[1,1,1.25]),n.add(dt(.69,.69,.46,30),"#b45be0","paint",[0,.72,-.05],[0,0,0],[1,1,1.25]);for(let e of[.38,1.13])n.add(Ot(.69,.045,30),"#cfd3de","metal",[0,e,-.05],[Math.PI/2,0,0],[1,1.25,1]);let t=["#ff4b3a","#ffd23c","#2fb5e0","#5fd13e","#ff7ab8"];for(let e=0;e<15;e++){let i=e/15*Mt+.2,s=.14+e*7%5*.08,r=Math.cos(i)*.7,a=Math.sin(i)*.875-.05;n.add(fn(.065,s,8),t[e%5],"paint",[r,1.1-s/2,a]),n.add(L(10),t[e%5],"paint",[r,1.13,a],[0,0,0],[.1,.07,.1])}n.add(dt(.5,.5,.07,30),"#e9ecf4","metal",[0,.66,.93],[.42,0,0]),n.add(Ot(.5,.04,30),"#cfd3de","metal",[0,.67,.93],[Math.PI/2+.42,0,0]),n.add(L(20),"#ffd23c","paint",[0,.69,.94],[.42,0,0],[.4,.07,.4]);for(let[e,i]of[[-.2,.2],[.02,.3],[.22,.16]])n.add(fn(.06,i,8),"#ffd23c","paint",[e,.5-i/2,1.36]);for(let e of[-1,1])n.add(dt(.035,.045,.8,8),"#e0a45a","paint",[e*.42,1.35,-.95],[-.5,0,-e*.15]),n.add(dt(.08,.07,.16,10),"#d7dae3","metal",[e*.48,1.72,-1.15],[-.5,0,-e*.15]),n.add(le(.09,.28,10),e>0?"#ff4b3a":"#2fb5e0","matte",[e*.51,1.92,-1.26],[-.5,0,-e*.15])},boing(n){let t="#ff5d8f";n.add(Tn([[0,0],[.45,.03],[.62,.22],[.66,.5],[.6,.5],[.5,.25],[0,.15]],26),"#58b947","paint",[0,.36,0],[0,0,0],[1,1,1.4]);for(let e=0;e<9;e++){let i=e/9*Mt+.35;if(Math.abs(Math.sin(i)-.95)<.02)continue;let s=Math.cos(i),r=Math.sin(i);n.add(L(16),e%2?t:"#ff85ab","paint",[s*.7,.88,r*1],new De().setFromEuler(new _n(0,-i,0)).multiply(new De().setFromEuler(new _n(0,0,-.5))),[.07,.42,.36],(a,o)=>.72+.35*ve((o-.5)/.7,0,1))}for(let e of[-1,1])n.add(L(14),"#7fd05a","paint",[e*.78,.5,-.35],[0,e*.3,e*.5],[.3,.05,.55]),n.add(Ht([[e*.15,.8,1.05],[e*.25,1.25,1.3],[e*.3,1.35,1.5]],.028,10,6),"#ffd23c","paint"),n.add(L(10),"#ffb02e","paint",[e*.3,1.37,1.53],[0,0,0],.085);for(let e=0;e<6;e++)n.add(L(10),"#bff2ff","paint",[Math.cos(e*2.1)*.72,.72+e%3*.13,Math.sin(e*2.1)*1.12],[0,0,0],.05)},vlek(n){n.add(dt(.66,.56,.62,28),"#d8432f","paint",[0,.7,0],[0,0,0],[1,1,1.42]);for(let t of[.42,.99])n.add(Ot(t>.6?.67:.58,.06,30),"#ffcf3c","metal",[0,t,0],[Math.PI/2,0,0],[1,1.42,1]);for(let t=0;t<14;t++){let e=t/14*Mt,i=(t+.5)/14*Mt;for(let[s,r]of[[e,i],[i,e+Mt/14]])n.add(Ht([[Math.cos(s)*.685,s===e?.97:.45,Math.sin(s)*.97],[Math.cos(r)*.66,s===e?.45:.97,Math.sin(r)*.94]].map((a,o)=>{let l=a[1]<.6;return[a[0]*(l?.9:1),a[1],a[2]*(l?.9:1)]}),.022,2,5),"#fff3da","matte")}n.add(L(20),"#2fb5a0","paint",[0,.6,1.02],[.3,0,0],[.5,.14,.34]);for(let t of[-1,0,1])n.add(L(12),t?"#fff3da":"#ffcf3c","paint",[t*.24,.72,1.06+(t?0:.06)],[.3,0,0],[.09,.04,.09]);for(let t of[-1,1])n.add(dt(.2,.17,.3,18),"#2fb5a0","paint",[t*.58,1.12,-.72]),n.add(dt(.205,.205,.04,18),"#fff3da","matte",[t*.58,1.28,-.72]),n.add(dt(.035,.035,.75,8),"#e0a45a","paint",[t*.3,1.35,-1],[-.5,0,t*.5]),n.add(L(10),"#fff3da","paint",[t*.13,1.65,-1.18],[0,0,0],.1)},tuut(n){let t="#8f4a2c",e="#ffc23c";n.add(Wt(1.36,.5,2,.1),t,"paint",[0,.66,0]);for(let s of[.43,.9])n.add(Wt(1.44,.07,2.08,.035),e,"metal",[0,s,0]);for(let s of[-1,1]){for(let r of[-.6,0,.6])n.add(Wt(.03,.24,.42,.012,1),"#b5683e","paint",[s*.69,.66,r]);n.add(L(12),e,"metal",[s*.66,.38,.95],[0,0,0],.1),n.add(L(12),e,"metal",[s*.66,.38,-.95],[0,0,0],.1)}n.add(dt(.46,.46,.05,34),"#26222e","paint",[0,.97,.56],[.12,0,0]);for(let s of[.4,.34,.28])n.add(Ot(s,.008,34),"#5a5468","paint",[0,1,.555],[Math.PI/2+.12,0,0]);n.add(dt(.17,.17,.06,24),"#ff6a4d","paint",[0,.985,.56],[.12,0,0]),n.add(L(8),e,"metal",[0,1.03,.56],[0,0,0],.035),n.add(Ht([[.56,.98,.2],[.5,1.16,.3],[.3,1.06,.52]],.03,10,7),e,"metal"),n.add(Ht([[.34,.9,-.78],[.34,1.3,-.95],[.2,1.62,-1],[0,1.8,-.86]],.075,16,10),e,"metal");let i=new De().setFromEuler(new _n(1.05,0,0));n.add(Tn([[.06,0],[.1,.16],[.2,.34],[.4,.5],[.56,.56]],28),e,"metal",[0,1.78,-.92],i),n.add(Tn([[.05,.02],[.09,.17],[.19,.35],[.39,.51],[.55,.565]].reverse(),28),"#ff8a5a","paint",[0,1.785,-.915],i),n.add(Ot(.56,.035,30),"#fff0b8","metal",[0,1.78+.56*Math.cos(1.05),-.92+.56*Math.sin(1.05)],[1.05+Math.PI/2,0,0]),n.add(Ht([[-.7,.66,-.3],[-.88,.66,-.3],[-.9,.84,-.3]],.03,8,6),e,"metal"),n.add(L(10),"#ff6a4d","paint",[-.9,.88,-.3],[0,0,0],.07)},prik(n){let t="#35b8ae",e="#fff6e4",i="#ffc23c";n.add(Tn([[0,0],[.45,0],[.62,.14],[.72,.36],[.66,.6],[.52,.72],[.46,.72],[.5,.5],[0,.3]],32),t,"paint",[0,.38,-.02],[0,0,0],[1,1,1.36]),n.add(Ot(.5,.05,32),i,"metal",[0,1.11,-.02],[Math.PI/2,0,0],[1,1.36,1]),n.add(Ot(.5,.04,30),i,"metal",[0,.4,-.02],[Math.PI/2,0,0],[1,1.36,1]),n.add(Ht([[0,.62,.85],[0,.68,1.15],[0,.9,1.32],[0,1.16,1.44]],.13,14,12),t,"paint"),n.add(Ot(.13,.035,18),i,"metal",[0,1.19,1.46],[1.1,0,0]),n.add(Ht([[0,1,-.82],[0,1.3,-1.15],[0,1.05,-1.5],[0,.6,-1.35],[0,.5,-.92]],.075,22,10),i,"metal");for(let s=0;s<10;s++){let r=s/10*Mt+.3;if(Math.abs(Math.sin(r))>.93)continue;let a=Math.cos(r)*.725,o=Math.sin(r)*.98-.02,l=.74+s%2*.08;for(let f=0;f<5;f++){let d=f*Mt/5;n.add(L(8),s%2?e:"#ffd0dc","paint",[a-Math.sin(r)*Math.cos(d)*.07,l+Math.sin(d)*.07,o+Math.cos(r)*Math.cos(d)*.07],[0,0,0],[.05,.05,.05])}n.add(L(8),i,"paint",[a*1.03,l,o*1.03],[0,0,0],.04)}n.add(dt(.34,.2,.3,20),e,"paint",[.42,1.22,-.72],[.1,0,-.12],[.62,.62,.62]),n.add(dt(.18,.18,.02,18),"#a8632e","paint",[.43,1.305,-.72],[.1,0,-.12]),n.add(Ot(.08,.02,14),e,"paint",[.62,1.2,-.72]);for(let s of[-1,1])n.add(Wt(.16,.16,.16,.03),"#ffffff","matte",[-.42,1.14+(s>0?.15:0),-.72+s*.05],[0,s*.4,0])},glij(n){let t="#8fd4f8",e="#ffffff";n.add(Wt(1.32,.62,2.02,.14,3),t,"paint",[0,.7,0]),n.add(Wt(1.1,.4,.5,.1,2),"#b8e6ff","paint",[0,.66,.86],[.1,0,0]);for(let[s,r,a]of[[.55,.8,.22],[.25,.98,.2],[-.12,1,.24],[-.5,.84,.22],[.6,.3,.15],[-.62,.35,.16],[.62,-.3,.16],[-.6,-.35,.15],[.55,-.85,.24],[.15,-.98,.24],[-.3,-.96,.22],[-.58,-.75,.18]])n.add(L(14),e,"matte",[s,1.02,r],[0,0,0],[a,a*.6,a]);for(let s=0;s<16;s++){let r=s%2?1:-1,a=-.85+Math.floor(s/2)*.245,o=.16+s*5%4*.06;n.add(le(.05,o,8),"#dff5ff","paint",[r*.69,.98-o/2,a],[Math.PI,0,0])}for(let[s,r]of[[.3,.95],[0,1.1],[-.28,1]])n.add(le(.05,.24,8),"#dff5ff","paint",[s,.82,r+.1],[Math.PI,0,0]);n.add(L(16),"#ff8a5a","paint",[-.35,.66,1.05],[0,0,.2],[.19,.11,.07]),n.add(le(.1,.16,4),"#ff8a5a","paint",[-.58,.62,1.05],[0,0,-1.35],[1,1,.5]),n.add(L(8),Sr,"paint",[-.24,.7,1.12],[0,0,0],.022),n.add(dt(.03,.03,1.1,8),"#e0a45a","paint",[.5,1.5,-.9],[-.12,0,0]);let i=new hi;i.moveTo(0,0),i.lineTo(.6,.16),i.lineTo(0,.34),n.add(new yi(i,{depth:.025,bevelEnabled:!1}),"#ff4f6a","paint",[.5,1.68,-.96],[0,Math.PI,0]);for(let[s,r,a]of[[-.48,1.2,.15],[-.48,1.4,.115]])n.add(L(14),e,"matte",[s,r,-.85],[0,0,0],a);n.add(le(.03,.12,8),"#ff8a2e","paint",[-.48,1.4,-.69],[1.57,0,0]);for(let s of[-1,1])n.add(L(6),Sr,"paint",[-.48+s*.045,1.44,-.75],[0,0,0],.017)},glinster(n){let t="#fdf7ff",e="#ffdff0";[[0,.62,.95,.42],[.42,.6,.72,.38],[-.42,.6,.74,.38],[.58,.66,.15,.36],[-.58,.66,.18,.36],[.56,.64,-.45,.38],[-.56,.64,-.42,.38],[.3,.66,-.9,.42],[-.3,.66,-.92,.42],[0,.5,0,.55],[.3,.88,.55,.26],[-.28,.9,.58,.27],[0,.92,.82,.25],[.6,.92,-.15,.22],[-.6,.9,-.1,.23],[.5,.94,-.7,.25],[-.5,.94,-.72,.25],[0,.95,-1.02,.27]].forEach(([r,a,o,l],f)=>n.add(L(18),f%3===2?e:t,"paint",[r,a,o],[0,0,0],l)),["#ff6f9f","#ffb04f","#ffe96a","#7fdc8a","#6fb8ff","#b585f5"].forEach((r,a)=>n.add(Ot(.8-a*.055,.03,34,Math.PI),r,"paint",[0,.8,-1]));let s=(r,a)=>{let o=new hi;for(let l=0;l<10;l++){let f=l/10*Mt,d=l%2?r*.5:r;o[l?"lineTo":"moveTo"](Math.sin(f)*d,Math.cos(f)*d)}return new yi(o,{depth:.05,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:2})};n.add(s(.2),"#ffcb3c","metal",[0,.82,1.28],[-.25,0,0]);for(let r of[-1,1])n.add(s(.11),"#ffcb3c","metal",[r*.55,.72,1.02],[0,r*.5,.3]),n.add(s(.12),"#ffcb3c","metal",[r*.81,.76,-.98],[0,0,r*.2]),n.add(s(.1),"#ffe08a","metal",[r*.94,.66,.1],[0,r*Math.PI/2,0])}},by={plons:.5,sloom:1.02,kwebbel:.62,klieder:.85,boing:.62,vlek:.82,tuut:.84,prik:.72,glij:.84,glinster:.66},H0={plons:"#fdfdff",sloom:"#f3e2bf",kwebbel:"#26222e",klieder:"#ffd23c",boing:"#5fd13e",vlek:"#ffcf3c",tuut:"#ffc23c",prik:"#fff6e4",glij:"#ffffff",glinster:"#ffe08a"},Sy={tuut:["#ffc23c","#26222e"],prik:["#ffd0dc","#ffc23c"],glij:["#ffffff","#ff8a5a"],glinster:["#ff8fc0","#fff08a"]};function G0(n,t,e,i){let s=(a,o,l,f,d=L(10),p="paint")=>{let x=i(o);n.add(d,f,p,[Math.cos(a)*x,e+Math.sin(a)*x*.9,o],Oi(Math.cos(a),Math.sin(a),0),[l,l*.35,l])},r=[-.5,-.05,.4,.85];for(let a of[0,Math.PI])r.forEach((o,l)=>{let f=a?Math.PI-.1-l%2*.35:.1+l%2*.35;if(t==="plons")s(f,o,.13,"#bdf0ff");else if(t==="sloom")s(f,o,.17,"#7fbf45"),s(f+.2,o+.14,.09,"#5f9b3c");else if(t==="kwebbel")s(f,o,.15,["#ff4b3a","#ffb02e","#8fd44a","#8a3fd0"][l]);else if(t==="klieder")s(f,o,.16,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][l]),s(f-.25,o+.1,.07,["#ff4b3a","#2fb5e0","#5fd13e","#ff7ab8"][l]);else if(t==="boing"){for(let d=0;d<5;d++){let p=d*Mt/5;s(f+Math.sin(p)*.17,o+Math.cos(p)*.11,.07,"#fff3da")}s(f,o,.07,"#ffd23c")}else{let d=Sy[t]||["#4a2a1c","#f5a63a"];s(f,o,.15,d[0]),s(f,o+.01,.08,d[1])}})}var wy={raket(n,t,e){let i=H0[t],s=a=>a<-.5?.56+.16*(a+1.3)/.8:a<.2?.72:.72-.5*Math.pow((a-.2)/1.7,1.6),r=[];for(let a=0;a<=16;a++){let o=-1.3+a/16*3.2;r.push([Math.max(.001,s(o)),o])}n.add(Tn(r,30),e,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.9]),n.add(Tn([[.5,1.12],[.43,1.36],[.3,1.64],[.14,1.86],[0,1.98]].map(([a,o])=>[a*1.02,o]),26),i,"paint",[0,.72,0],[Math.PI/2,0,0],[1,1,.92]),n.add(L(12),"#ffcf3c","metal",[0,.72,2],[0,0,0],.1);for(let a of[-.95,1.08])n.add(Ot(s(a)+.015,.05,30),"#e9ecf2","metal",[0,.72,a],[0,0,0],[1,.92,1]);n.add(Ot(.5,.1,28),"#e9ecf2","metal",[0,1.3,-.2],[Math.PI/2,0,0],[1,1.15,1]),n.add(dt(.5,.42,.3,22),"#3a2a44","matte",[0,1.22,-.2],[0,0,0],[1,1,1.15]),n.add(Wt(.72,.62,.14,.07),i,"matte",[0,1.55,-.74],[-.22,0,0]);for(let a of[-1,1])n.add(Wt(.9,.1,.95,.05),i,"paint",[a*1,.6,-.72],[0,a*.5,a*-.18]),n.add(fn(.2,.75,12),"#f4f6ff","paint",[a*1.36,.58,-.78],[Math.PI/2,0,0]),n.add(L(12),e,"paint",[a*1.36,.58,-.34],[0,0,0],[.2,.2,.34]),n.add(dt(.15,.22,.22,14,!0),"#8f93a0","metal",[a*1.36,.58,-1.36],[-Math.PI/2,0,0]),n.add(Ht([[a*.5,.34,.75],[a*.62,.12,.5],[a*.62,.12,-.6],[a*.5,.34,-.85]],.05,12,7),"#c9ccd6","metal"),n.add(L(10),"#8ff0ff","glow",[a*.36,.86,1.3],[0,0,0],[.11,.09,.1]);n.add(Wt(.1,1,.8,.05),i,"paint",[0,1.5,-1.12],[-.5,0,0]),n.add(dt(.36,.52,.34,20,!0),"#8f93a0","metal",[0,.72,-1.42],[Math.PI/2*-1,0,0]),n.add(dt(.3,.3,.04,18),"#ffb648","glow",[0,.72,-1.34],[Math.PI/2,0,0]),n.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,1.3,.42],[-.95,0,0]),G0(n,t,.72,s)},duik(n,t,e){let i=H0[t],s=r=>.86*Math.sqrt(Math.max(0,1-Math.pow((r-.1)/1.65,2)));n.add(L(34),e,"paint",[0,.78,.1],[0,0,0],[.86,.74,1.65]),n.add(Ot(.865,.055,36),i,"paint",[0,.78,.1],[Math.PI/2,0,0],[1,1.91,1]),n.add(L(22),"#9fe9ff","paint",[0,.82,1.28],[0,0,0],[.5,.4,.46]),n.add(Ot(.5,.075,28),"#e8b53a","metal",[0,.82,1.42],[0,0,0],[1,.82,1]);for(let r=0;r<10;r++){let a=r/10*Mt;n.add(L(7),"#f6cf66","metal",[Math.cos(a)*.5,.82+Math.sin(a)*.41,1.49],[0,0,0],.045)}n.add(Ot(.52,.11,28),"#e8b53a","metal",[0,1.42,-.2],[Math.PI/2,0,0],[1,1.15,1]),n.add(dt(.52,.44,.34,22),"#3a2a44","matte",[0,1.3,-.2],[0,0,0],[1,1,1.15]),n.add(Wt(.72,.62,.14,.07),i,"matte",[0,1.62,-.74],[-.22,0,0]);for(let r of[-1,1])n.add(L(16),i,"paint",[r*.98,.62,-.15],[0,r*.4,r*-.25],[.42,.07,.38]),n.add(L(16),i,"paint",[r*.55,.82,-1.38],[0,r*-.35,0],[.42,.06,.24]),n.add(dt(.13,.16,.2,14),"#e9ecf2","metal",[r*.62,1.16,.82],[Math.PI/2-.1,0,0]),n.add(L(10),"#fff2b0","glow",[r*.62,1.17,.92],[0,0,0],[.11,.11,.05]),n.add(Ot(.24,.05,20),"#e8b53a","metal",[r*.83,.84,.3],[0,Math.PI/2,0]),n.add(L(14),"#9fe9ff","paint",[r*.8,.84,.3],[0,0,0],[.07,.22,.22]),n.add(Ht([[r*.45,.2,.7],[r*.5,.06,.5],[r*.5,.06,-.5],[r*.45,.2,-.7]],.05,12,7),"#c9ccd6","metal");n.add(L(14),i,"paint",[0,1.28,-1.3],[-.35,0,0],[.06,.42,.3]),n.add(Ht([[.62,1.1,-.5],[.66,1.9,-.5],[.66,2.02,-.4],[.66,2.04,-.2]],.06,12,8),"#e9ecf2","metal"),n.add(L(10),"#8ff0ff","glow",[.66,2.04,-.16],[0,0,0],[.07,.07,.03]),n.add(Ot(.4,.05,26),"#e9ecf2","metal",[0,.78,-1.72]),n.add(dt(.035,.035,.5,8),"#8f93a0","metal",[0,1.42,.42],[-.95,0,0]),G0(n,t,.76,r=>s(r)*.98)}},dd=null,ud=null,pd=null,rf=null;function Ey(){if(ud)return ud;let n=new wt;n.add(Ot(.27,.125,26),"#26222a","matte",[0,0,0],[0,Math.PI/2,0],[1,1,1.25]);for(let t=0;t<14;t++){let e=t/14*Mt;n.add(new ii(.26,.07,.07),"#1b181f","matte",[0,Math.sin(e)*.385,Math.cos(e)*.385],[-e,0,0])}n.add(dt(.2,.2,.2,20),"#f6ead0","paint",[0,0,0],[0,0,Math.PI/2]);for(let t of[-1,1]){n.add(Ot(.19,.03,20),"#ffcf3c","metal",[t*.1,0,0],[0,Math.PI/2,0]),n.add(L(12),"#ffcf3c","metal",[t*.1,0,0],[0,0,0],[.06,.07,.07]);for(let e=0;e<5;e++){let i=e/5*Mt;n.add(L(8),"#12a391","paint",[t*.1,Math.sin(i)*.125,Math.cos(i)*.125],[0,0,0],[.02,.035,.035])}}return ud=n}function Ro(n,t,e){let i=$e[n],s=new tn,r=new tn,a=new wt,o=t?.9+(t==="duik"?.1:0):by[i.id],l=k0(i.id,i.col,e,a,t);if(t)wy[t](a,i.id,i.col);else{let y=a.skin;a.skin=null,yy(a,l),a.skin=y,My[i.id](a)}r.add(a.mesh());let f=new tn,d=new wt,p=new wt;z0(i.id,e,d,p,t),_y[i.id](d,p),B0(i.id,e,d,p,t);let x=p.mesh();x.position.set(0,.62,.02);let c=d.mesh();f.add(c,x),f.position.set(0,o,-.2),r.add(f);let h=new wt;h.add(Ot(.19,.035,20),"#3a2a24","matte"),h.add(L(10),i.col,"paint",[0,0,0],[0,0,0],[.06,.06,.03]);for(let y=0;y<3;y++)h.add(dt(.015,.015,.19,6),"#c9ccd6","metal",[Math.sin(y*2.09)*.09,Math.cos(y*2.09)*.09,0],[0,0,-y*2.09]);let m=h.mesh(!1);m.position.set(0,o+(t?.5:.27),.42),m.rotation.x=-.55,r.add(m);let u=[];if(t){dd||(dd=new si({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.2,envMapIntensity:3,clearcoat:1,depthWrite:!1}));let y=new te(L(28),dd),v=i.id==="kwebbel"||i.id==="tuut"||i.id==="prik";y.scale.set(i.id==="tuut"?.9:.74,i.id==="glinster"?.9:.78,v?.98:.74),y.position.set(0,.42,v?.3:.06),y.renderOrder=5,x.add(y);let b=new te(new wt().add(Ot(.44,.06,24),"#e9ecf2","metal",[0,0,0],[Math.PI/2,0,0]).geos().metal,gn.metal);b.position.y=-.14,x.add(b)}let g=null;if(t==="duik"){let y=new wt;for(let v=0;v<4;v++)y.add(L(10),"#f6cf66","metal",[Math.cos(v*1.571)*.19,Math.sin(v*1.571)*.19,0],new De().setFromEuler(new _n(0,0,v*1.571)).multiply(new De().setFromEuler(new _n(.6,0,0))),[.19,.09,.03]);y.add(L(10),"#e8b53a","metal",[0,0,0],[0,0,0],.09),g=y.mesh(!1),g.position.set(0,.78,-1.72),r.add(g)}if(!t)for(let[y,v]of[[-.78,.82],[.78,.82],[-.8,-.78],[.8,-.78]]){let b=new tn,E=Ey().mesh(),T=v<0?1.06:.92;E.scale.setScalar(T),b.position.set(y,.385*T+.03,v),b.add(E),s.add(b),u.push([b,E])}rf||(rf=new Ue({transparent:!0,depthWrite:!1,blending:mn,uniforms:{uT:{value:0}},vertexShader:"varying float y;uniform float uT;void main(){y=position.y;vec3 p=position;p.xz*=1.+.18*sin(uT*50.+p.y*9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float y;void main(){float t=clamp(y,0.,1.);vec3 c=mix(vec3(1.2,1.5,3.),vec3(3.2,1.1,.18),smoothstep(0.,.45,t));gl_FragColor=vec4(c*(1.-t)*1.3,1.);}"}));let _=(t==="raket"?[-1,1,0]:[-1,1]).map(y=>{let v=new te(new _s(.17,1,12,4,!0).translate(0,.5,0),rf);return t==="raket"?(v.position.set(y*1.36,y?.58:.72,-1.42),v.rotation.x=-1.571,v.scale.x=v.scale.z=y?.9:1.9,v.userData.main=!y):(v.position.set(y*.42,.75,-1.42),v.rotation.x=-1.38),v.visible=!1,r.add(v),v});pd||(pd=zn(64,64,y=>{let v=y.createRadialGradient(32,32,4,32,32,32);v.addColorStop(0,"rgba(0,0,0,.62)"),v.addColorStop(.55,"rgba(0,0,0,.4)"),v.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=v,y.fillRect(0,0,64,64)}));let S=new te(new Ge(2.5,3.6).rotateX(-Math.PI/2),new Ji({map:pd,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));S.renderOrder=1;let M=new te(L(32),new si({color:"#dff8ff",roughness:.02,transparent:!0,opacity:.15,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:150,iridescenceThicknessMaximum:600,envMapIntensity:2.6,clearcoat:1,depthWrite:!1,emissive:"#4fc4ff",emissiveIntensity:.12}));M.scale.setScalar(1.9),M.position.y=1.05,M.visible=!1,M.renderOrder=7,s.add(M),s.add(r);let w={roll:0,pitch:0,spin:0,hr:0};return t&&S.scale.setScalar(1),{root:s,blob:S,seat:o,skin:a.sm,drop(){let y=new Set([M.material,S.material,a.sm].filter(Boolean));for(let v of[s,S])v.traverse(b=>{b.isMesh&&b.geometry!==L(32)&&b.geometry!==L(28)&&b.geometry.dispose(),y.has(b.material)&&b.material.dispose()})},ch:i,i:n,bub:M,veh:t,anim(y,v){w.roll=En(w.roll,v.steer*.1+v.slip*.16,9,y),w.pitch=En(w.pitch,v.boost?-.11:v.air?-.09:0,8,y),r.rotation.set(w.pitch,0,w.roll),r.position.y=t?.2+Math.sin(v.t*2.6+n*1.7)*.07:(v.air?0:Math.sin(v.t*38+n)*.011*ve(v.v/15,0,1))+(v.v<.5?Math.sin(v.t*26)*.008:0),t&&(r.rotation.z+=v.steer*.14+v.slip*.1),g&&(g.rotation.z+=(4+v.v*1.2+(v.boost?20:0))*y);for(let b=0;b<u.length;b++){let[E,T]=u[b];T.rotation.x+=v.v*y/.4,b<2&&(E.rotation.y=En(E.rotation.y,-v.steer*.45+v.slip*.35,12,y))}m.rotation.z=En(m.rotation.z,v.steer*.9,12,y),w.hr=En(w.hr,-v.steer*.42-v.slip*.25,8,y),x.rotation.set(v.spin?0:Math.sin(v.t*9+n)*.02,w.hr+(v.look||0),v.steer*.13+(v.spin?Math.sin(v.t*22)*.35:0)),f.rotation.z=En(f.rotation.z,-v.steer*.12,8,y),f.position.y=o+(v.happy?Math.abs(Math.sin(v.t*7+n))*.22:0),x.scale.y=1+Math.sin(v.t*17+n*2)*.012,rf.uniforms.uT.value=v.t;for(let b of _)if(t==="raket"){let E=b.userData.main,T=(E?1.9:.9)*(v.boost?1.25:1);b.visible=!0,b.scale.set(T,(v.boost?2.3:E?.4+v.v*.02:.2+v.v*.012)+Math.random()*.22,T)}else b.visible=!!v.boost,b.scale.set(1,1.1+Math.random()*.5,1);M.visible=!!v.shield,v.shield&&M.scale.setScalar(1.86+Math.sin(v.t*6)*.05)}}}var af=class{constructor(t=700){this.n=t,this.i=0,this.d=[];for(let s=0;s<t;s++)this.d.push({l:0});let e=this.g=new xe;this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t);let i=(s,r,a)=>{let o=new Xe(r,a);o.setUsage(Ph),e.setAttribute(s,o)};i("position",this.p,3),i("c",this.c,4),i("s",this.s,1),this.m=new Ue({transparent:!0,depthWrite:!1,blending:tc,blendSrc:ec,blendDst:ho,uniforms:{px:{value:500}},vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 q;void main(){q=c;vec4 e=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(s*px/-e.z,300.);}",fragmentShader:"varying vec4 q;void main(){float d=smoothstep(.5,.12,length(gl_PointCoord-.5));gl_FragColor=q*d;}"}),this.o=new Ni(e,this.m),this.o.frustumCulled=!1,this.o.renderOrder=8}add(t,e,i,s,r,a,o,l,f,d,p=1,x=!1,c=0,h=0){let m=this.d[this.i=(this.i+1)%this.n];Object.assign(m,{x:t,y:e,z:i,vx:s,vy:r,vz:a,l:o,L:o,s0:l,s1:f,r:d[0],gg:d[1],b:d[2],a:p,add:x,gr:c,drag:h})}burst(t,e,i,s,r,a,o={}){for(let l=0;l<s;l++){let f=Math.random()*Mt,d=Math.random()*1.4-.2,p=r*(.4+Math.random()*.8);this.add(t,e,i,Math.cos(f)*p*Math.cos(d),Math.sin(d)*p+(o.up||2),Math.sin(f)*p*Math.cos(d),(o.life||.9)*(.6+Math.random()*.7),o.s||.2,o.s1??.08,a[l%a.length],o.a??1,o.add,o.gr??-9,o.drag||0)}}step(t,e){this.m.uniforms.px.value=e;for(let i=0;i<this.n;i++){let s=this.d[i];if(s.l<=0){this.s[i]=0;continue}s.l-=t,s.vy+=s.gr*t;let r=1-s.drag*t;s.vx*=r,s.vz*=r,s.vy*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let a=Math.max(0,s.l/s.L),o=s.a*Math.min(1,a*2);this.p[i*3]=s.x,this.p[i*3+1]=s.y,this.p[i*3+2]=s.z,this.c[i*4]=s.r*o,this.c[i*4+1]=s.gg*o,this.c[i*4+2]=s.b*o,this.c[i*4+3]=s.add?0:o,this.s[i]=s.s1+(s.s0-s.s1)*a}for(let i of["position","c","s"])this.g.attributes[i].needsUpdate=!0}},ki=n=>{let t=new Gt(n);return[t.r,t.g,t.b]},Ty={jungle:[["#b98450","#a87340","#c59160","#9c6a3b"],"#ffd23c","#12a391","#7b5433"],ruimte:[["#4a5378","#444d72","#515b84","#3e4668"],"#2fe0ff","#ff5db6","#c9d2f2"],snoep:[["#e9b06a","#dd9f57","#eeba78","#d99850"],"#ff5d8f","#57c9f0","#fffaf2"],zee:[["#9a7450","#8a6644","#a98058","#7f5c3c"],"#39d8b8","#ff8a7a","#8a6644"]};function V0(n,t){let e=Ty[{mist:"jungle",ijs:"ruimte",feest:"snoep",diep:"zee"}[n.def.id]||n.def.id],i=new tn,s=Ye(21),r=[],a=[],o=["#ff5d8f","#ffb02e","#2fb5e0","#8a5be0"];for(let y of n.def.boxes)[-4.6,-1.55,1.55,4.6].forEach((v,b)=>{let E=y*n.L,T=n.pos(E,v),C=new wt,O=o[b];C.add(Wt(1.25,1.15,1.25,.16,3),O,"paint"),C.add(Wt(1.32,.3,.34,.06,2),"#fff3da","paint",[0,.5,0]),C.add(Wt(.34,.3,1.32,.06,2),"#fff3da","paint",[0,.5,0]);for(let W of[[.33,0],[0,.33]])C.add(Wt(W[0]?.34:1.31,1.18,W[0]?1.31:.34,.05,2),"#fff3da","paint");for(let W of[-1,1])C.add(Ot(.22,.075,16),"#ffe15a","paint",[W*.24,.82,0],[.2,0,W*.5]);C.add(L(10),"#ffe15a","paint",[0,.72,0],[0,0,0],.12);let D=C.mesh();D.position.set(T.x,n.at(n.py,E)+1.15,T.z),i.add(D),a.push({s:E,d:v,g:D,t:0,y:D.position.y})});let l=[],f=["#39d0ff","#ff6ab0","#8fe85a","#ffb13a"];for(let[y,v,b]of[[.045,0,2],[.17,-3,0],[.2,3,0],[.31,0,3],[.375,-3.5,0],[.43,2,0],[.5,0,-3],[.56,3,0],[.675,-3,0],[.72,0,3],[.78,2,0],[.86,-2,3],[.965,0,-2]])for(let E=0;E<6;E++){let T=y*n.L+E*3.1,C=v+Math.sin(E/5*Math.PI)*b;l.push({s:T,d:C,t:0,c:E%4})}let d=new wt;d.add(L(20),"#ffffff","paint",[0,0,0],[0,0,0],.42);let p=new si({vertexColors:!0,roughness:.04,clearcoat:1,envMapIntensity:1.9,emissiveIntensity:t?.9:.35,emissive:"#ffffff"});p.onBeforeCompile=y=>{y.uniforms.uT=Re,y.vertexShader=`varying vec3 oP;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),y.fragmentShader=`varying vec3 oP;uniform float uT;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sw=sin(atan(oP.z,oP.x)*2.+oP.y*13.);float sm=smoothstep(.25,.5,sw);vec3 bc=diffuseColor.rgb;diffuseColor.rgb=mix(bc,vec3(1.),sm*.85);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=mix(bc,vec3(1.),sm*.5)*.6;")};let x=new wn(d.geos().paint,p,l.length),c=new se,h=new De,m=new U(.2,1,.1).normalize(),u=new U,g=new U;l.forEach((y,v)=>{let b=n.pos(y.s,y.d);y.x=b.x,y.z=b.z,y.y=n.ground(y.s,y.d)+.75,x.setColorAt(v,new Gt(f[y.c]))}),x.castShadow=!0,x.frustumCulled=!1,i.add(x),r.push((y,v)=>{for(let b of a)b.t>0?(b.t-=y,b.g.visible=b.t<=0,b.pop=0):(b.pop=Math.min(1,(b.pop??1)+y*3),b.g.scale.setScalar(.25+.75*b.pop),b.g.rotation.set(Math.sin(v*1.3+b.d)*.14,v*1.1+b.d,0),b.g.position.y=b.y+Math.sin(v*2.4+b.d)*.15);l.forEach((b,E)=>{b.t>0&&(b.t-=y);let T=b.t>0?1e-4:1;x.setMatrixAt(E,c.compose(u.set(b.x,b.y+Math.sin(v*3+E)*.09,b.z),h.setFromAxisAngle(m,v*2.2+E*.5),g.set(T,T,T)))}),x.instanceMatrix.needsUpdate=!0});let _=new Ue({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{uT:Re},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT;void main(){vec2 p=v;float y=fract(p.y*3.-abs(p.x-.5)*1.5-uT*1.9);float a=smoothstep(.02,.1,y)*smoothstep(.62,.5,y);float e=smoothstep(0.,.05,p.x)*smoothstep(1.,.95,p.x)*smoothstep(0.,.04,p.y)*smoothstep(1.,.96,p.y);float br=1.-smoothstep(.0,.045,min(p.x,1.-p.x))*1.;vec3 c=mix(vec3(.02,.20,.17),vec3(1.9,1.35,.12),a);c=mix(c,vec3(.15,1.5,1.2),br);gl_FragColor=vec4(c,(.82+.18*a)*max(e,br));}"}),S=n.def.pads.map(([y,v])=>({s:y*n.L,d:v,w:1.9,len:7})),M=(y,v,b,E,T,C=8)=>{let O=[],D=[],W=[];for(let F=0;F<=C;F++){let N=y+v*F/C;for(let V of[-1,0,1]){let B=n.pos(N,b+V*E);O.push(B.x,T(N,b+V*E),B.z),D.push((V+1)/2,F/C)}if(F<C)for(let V=0;V<2;V++){let B=F*3+V;W.push(B,B+1,B+3,B+1,B+4,B+3)}}let I=new xe;return I.setAttribute("position",new Vt(O,3)),I.setAttribute("uv",new Vt(D,2)),I.setIndex(W),I.computeVertexNormals(),I};_.side=Le;for(let y of S){let v=new te(M(y.s,y.len,y.d,y.w,(b,E)=>n.at(n.py,b)+.1),_);v.renderOrder=1,i.add(v)}let w=zn(512,512,(y,v)=>{for(let b=0;b<8;b++){y.fillStyle=e[0][b%4],y.fillRect(0,b*64,v,64),y.fillStyle="rgba(40,20,8,.5)",y.fillRect(0,b*64,v,4),y.fillStyle="rgba(255,255,255,.1)",y.fillRect(0,b*64+5,v,5);for(let E=0;E<14;E++)y.fillStyle="rgba(60,32,14,.18)",y.fillRect(s()*v,b*64+10+s()*48,40+s()*160,2)}y.strokeStyle=e[1],y.lineWidth=44,y.lineJoin="miter";for(let b=0;b<2;b++)y.beginPath(),y.moveTo(90,300+b*170),y.lineTo(256,150+b*170),y.lineTo(422,300+b*170),y.stroke()});for(let y of n.ramps){let v=(C,O)=>n.at(n.py,C)+Math.pow(Math.max(0,n.wrap(C-y.s)>y.len+1?0:n.wrap(C-y.s))/y.len,1.35)*y.h+.06,b=new te(M(y.s,y.len,y.d,y.w,v,10),new Te({map:w,roughness:.7,side:Le}));b.castShadow=b.receiveShadow=!0,i.add(b);let E=new wt,T=C=>n.at(n.py,C);for(let C of[-1,1]){let O=[];for(let D=0;D<=8;D++){let W=y.s+y.len*D/8,I=n.pos(W,y.d+C*y.w);O.push([I.x,v(W)+.05,I.z]),D>1&&D%2===0&&E.add(dt(.1,.1,v(W)-T(W),8),e[3],"matte",[I.x,(v(W)+T(W))/2,I.z])}E.add(Ht(O,.11,12,8),e[2],"paint")}for(let C=0;C<5;C++){let O=n.pos(y.s+y.len-.05,y.d+(C-2)*y.w*.42);E.add(Wt(.18,y.h,.18,.03,1),e[3],"matte",[O.x,T(y.s+y.len)+y.h/2,O.z])}i.add(E.mesh())}return{group:i,boxes:a,mar:l,pads:S,step:(y,v)=>r.forEach(b=>b(y,v))}}function W0(){let n=new wt,t=Ye(3);n.add(L(22),"#d3123f","paint",[0,0,0],[0,0,0],[1.15,.13,1.05]);for(let e=0;e<9;e++){let i=e/9*Mt;n.add(L(12),"#d3123f","paint",[Math.cos(i)*1.05,0,Math.sin(i)*1],[0,0,0],[.28+t()*.25,.1,.26+t()*.22])}for(let e=0;e<7;e++)n.add(L(10),"#ff5470","paint",[(t()-.5)*1.3,.1,(t()-.5)*1.3],[0,0,0],[.13,.1,.13]);return n.mesh()}function q0(n){let t=new wt;return t.add(L(22),n,"paint",[0,0,0],[0,0,0],[.5,.5,.6]),t.add(le(.12,.16,10),n,"paint",[0,0,-.64],[Math.PI/2,0,0]),t.add(L(10),"#ffffff","glow",[.18,.26,.3],[0,0,0],[.1,.06,.08]),t.mesh()}function X0(){let n=new te(new ro(.72,1,48).rotateX(-Math.PI/2),new Ji({color:new Gt(3,2.1,.5),transparent:!0,depthWrite:!1,blending:mn,side:Le}));return n.renderOrder=6,n}var Ay=["boost","toet","pak","bel","tol","coin","splash","pop","hit","jump","drop","win","lose"],Ry={boost:.7,toet:.6,pak:.6,bel:.7,tol:.6,coin:.38,splash:.8,pop:.5,hit:.5,drop:.5,jump:.3,win:.8,lose:.6},md=!0,gd=null,xd=[1,1],pe,Ti,pa,Xs,Co=!0,vd=null,ai=null,wr=null,Po={},_d={},Y0={},$t={unlock(){if(!pe){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;pe=new n,Ti=pe.createGain(),Ti.gain.value=Co?1:0;let t=pe.createDynamicsCompressor();Ti.connect(t),t.connect(pe.destination),pa=pe.createGain(),pa.gain.value=.5,pa.connect(Ti),Ay.forEach(Io),Io("sfeer").then(x=>{if(!x)return;wr=pe.createBufferSource(),wr.buffer=x,wr.loop=!0,wr.loopStart=.15,wr.loopEnd=x.duration-.15;let c=pe.createGain();c.gain.value=md?.16:0,gd=c,wr.connect(c),c.connect(Ti),wr.start()});let e=pe.createOscillator(),i=pe.createOscillator(),s=pe.createBiquadFilter(),r=pe.createGain();e.type="sawtooth",i.type="square",e.frequency.value=i.frequency.value=40,s.type="lowpass",s.frequency.value=300,r.gain.value=0;let a=pe.createGain();a.gain.value=.35,e.connect(s),i.connect(a),a.connect(s),s.connect(r),r.connect(Ti),e.start(),i.start();let o=pe.createBuffer(1,pe.sampleRate,pe.sampleRate),l=o.getChannelData(0);for(let x=0;x<l.length;x++)l[x]=Math.random()*2-1;let f=pe.createBufferSource();f.buffer=o,f.loop=!0;let d=pe.createBiquadFilter();d.type="bandpass",d.frequency.value=900,d.Q.value=.8;let p=pe.createGain();p.gain.value=0,f.connect(d),d.connect(p),p.connect(Ti),f.start(),Xs={o1:e,o2:i,f:s,g:r,nf:d,ng:p}}pe.state!=="running"&&pe.resume().catch(()=>{})},set(n){Co=n,Ti&&(Ti.gain.value=n?1:0)},play(n,t=1,e=1){if(!pe||!Co)return;let i=pe.currentTime;if(i-(Y0[n]||-1)<.05)return;if(Y0[n]=i,!Po[n])return void Io(n);let s=pe.createBufferSource(),r=pe.createGain();return s.buffer=Po[n],s.playbackRate.value=e,r.gain.value=(Ry[n]||.8)*t,s.connect(r),r.connect(Ti),s.start(),s},say(n){!pe||!Co||Io(n).then(t=>{if(!t)return;let e=pe.createBufferSource(),i=pe.createGain();e.buffer=t,i.gain.value=1.05,e.connect(i),i.connect(Ti),pa.gain.setTargetAtTime(.2,pe.currentTime,.05),pa.gain.setTargetAtTime(.5,pe.currentTime+t.duration,.25),e.start()})},world(n,t){md=n==="jungle"||n==="mist",gd&&(gd.gain.value=md?.16:0),xd=t==="raket"?[1.7,5]:t==="duik"?[.62,1.6]:[1,1]},beep(n,t=.16,e=.25){if(!pe||!Co)return;let i=pe.currentTime,s=pe.createOscillator(),r=pe.createGain();s.type="triangle",s.frequency.value=n,r.gain.setValueAtTime(e,i),r.gain.exponentialRampToValueAtTime(1e-4,i+t),s.connect(r),r.connect(Ti),s.start(i),s.stop(i+t+.02)},music(n,t=1){if(vd===n&&ai){ai.playbackRate.value=t;return}if(ai){try{ai.stop()}catch{}ai=null}vd=n,!(!n||!pe)&&Io("m_"+n).then(e=>{!e||vd!==n||ai||(ai=pe.createBufferSource(),ai.buffer=e,ai.loop=!0,ai.loopStart=.06,ai.loopEnd=e.duration-.06,ai.playbackRate.value=t,ai.connect(pa),ai.start(0,.06))})},engine(n,t,e,i,s){if(!Xs)return;let r=pe.currentTime,a=(38+n*3.1+(t?26:0))*xd[0];Xs.o1.frequency.setTargetAtTime(a,r,.05),Xs.o2.frequency.setTargetAtTime(a*.503,r,.05),Xs.f.frequency.setTargetAtTime(220+n*26+(t?500:0),r,.08),Xs.g.gain.setTargetAtTime(s?.075+n*.0012:0,r,.08),Xs.nf.frequency.setTargetAtTime(i?420:1300,r,.05),Xs.ng.gain.setTargetAtTime(s?e?.09:i?.1:.012*xd[1]:0,r,.06)},pause(n){pe&&(n?pe.suspend():pe.resume()).catch(()=>{})},get ready(){return!!pe}};function Io(n){return Po[n]?Promise.resolve(Po[n]):pe?_d[n]||(_d[n]=(async()=>{try{let t,e=window.TT_ASSETS&&window.TT_ASSETS[n];if(e){let i=atob(e),s=new Uint8Array(i.length);for(let r=0;r<s.length;r++)s[r]=i.charCodeAt(r);t=s.buffer}else{let i=await fetch("audio/"+n+".mp3");if(!i.ok)throw 0;t=await i.arrayBuffer()}return Po[n]=await new Promise((i,s)=>pe.decodeAudioData(t,i,s))}catch{return delete _d[n],null}})()):Promise.resolve(null)}var as=n=>document.querySelector(n),kn=as("#ui"),_t=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},We=(n,t="")=>`<svg viewBox="0 0 64 64" ${t}>${n}</svg>`,Bn='stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',ee={pepper:We(`<path ${Bn} fill="#ff4b2e" d="M44 18c10 8 8 34-22 40-8 1-14-3-14-7 14 0 20-10 20-20 0-9 8-18 16-13z"/><path ${Bn} fill="#5fc13e" d="M34 20c2-7 12-9 15 1-5-3-9 2-15-1zM43 14c0-5 3-8 8-8"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M42 27c2 8-1 15-7 20"/>`),jam:We(`<path ${Bn} fill="#e0184a" d="M14 24h36l3 8v20a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7V32z"/><path ${Bn} fill="#ffb02e" d="M12 10h40v13H12z"/><path ${Bn} fill="#fff3da" d="M18 36h28v14H18z"/><circle cx="32" cy="43" r="4.500" fill="#e0184a"/>`),ballon:We(`<path ${Bn} fill="#2fb5e0" d="M32 50C10 40 12 7 32 7s22 33 0 43z"/><path ${Bn} fill="#2fb5e0" d="m27 57 5-7 5 7z"/><path fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" d="M23 27c0-6 3-10 7-11"/>`),bel:We(`<circle ${Bn} cx="32" cy="32" r="25" fill="#bdf0ff"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M17 30c1-7 6-12 12-13"/><circle cx="45" cy="44" r="3.500" fill="#ff9fd0"/><circle cx="38" cy="49" r="2" fill="#fff"/>`),toet:We(`<path ${Bn} fill="#ffc02e" d="M24 26 54 10v44L24 38z"/><path ${Bn} fill="#e8432f" d="M8 25h10a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H8a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z"/><path ${Bn} fill="#ffe07a" d="M54 10c6 6 6 38 0 44-4-8-4-36 0-44z"/>`),koek:We(`<circle ${Bn} cx="32" cy="32" r="25" fill="#e0a050"/><circle cx="22" cy="22" r="4" fill="#6a3a1c"/><circle cx="42" cy="19" r="3.500" fill="#6a3a1c"/><circle cx="18" cy="40" r="3.500" fill="#6a3a1c"/><circle cx="47" cy="42" r="4" fill="#6a3a1c"/><path ${Bn} fill="#fff3da" d="m32 18 12 14h-7v14H27V32h-7z"/>`),magneet:We(`<path ${Bn} fill="#e8432f" d="M10 10h14v24a8 8 0 0 0 16 0V10h14v24a22 22 0 0 1-44 0z"/><path ${Bn} fill="#e9ecf2" d="M10 10h14v10H10zM40 10h14v10H40z"/>`),drift:We('<path fill="none" stroke="#fff3da" stroke-width="6" stroke-linecap="round" d="M12 54c0-26 12-36 34-36M26 56c0-18 8-24 22-24"/><path fill="#fff3da" d="m42 6 18 12-18 12z"/>'),l:We('<path fill="#fff3da" d="M44 10v44L12 32z"/>'),r:We('<path fill="#fff3da" d="M20 10v44l32-22z"/>'),back:We('<path fill="none" stroke="#fff3da" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M40 12 20 32l20 20"/>'),pause:We('<path stroke="#fff3da" stroke-width="10" stroke-linecap="round" d="M22 14v36M42 14v36"/>'),on:We('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path fill="none" stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="M43 24q5 8 0 16M51 17q10 15 0 30"/>'),off:We('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M10 24h11l13-11v38L21 40H10z"/><path stroke="#fff3da" stroke-width="5" stroke-linecap="round" d="m44 24 14 16M58 24 44 40"/>'),full:We('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M10 24V10h14M40 10h14v14M54 40v14H40M24 54H10V40"/>'),small:We('<path fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M24 10v14H10M54 24H40V10M40 54V40h14M10 40h14v14"/>'),lock:We('<path fill="none" stroke="#0d2f28" stroke-width="7" d="M20 30V20a12 12 0 0 1 24 0v10"/><rect x="12" y="28" width="40" height="28" rx="8" fill="#0d2f28"/><circle cx="32" cy="41" r="5" fill="#fff3da"/>'),paw:We('<g fill="#fff3da"><ellipse cx="32" cy="43" rx="15" ry="12"/><ellipse cx="13" cy="29" rx="6" ry="8"/><ellipse cx="51" cy="29" rx="6" ry="8"/><ellipse cx="24" cy="17" rx="6" ry="9"/><ellipse cx="40" cy="17" rx="6" ry="9"/></g>'),kwast:We('<path fill="#ffc02e" stroke="#0d2f28" stroke-width="3" stroke-linejoin="round" d="M32 6c10 14 17 22 17 33a17 17 0 0 1-34 0C15 28 22 20 32 6z"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M23 40c0 5 3 8 7 9"/>'),dob:We('<rect x="8" y="8" width="48" height="48" rx="12" fill="#0d2f28"/><g fill="#fff3da"><circle cx="21" cy="21" r="5"/><circle cx="43" cy="43" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="43" cy="21" r="5"/><circle cx="21" cy="43" r="5"/></g>'),niet:We('<circle cx="32" cy="32" r="20" fill="none" stroke="#8a7a58" stroke-width="6"/><path stroke="#8a7a58" stroke-width="6" d="m18 46 28-28"/>'),lijst:We('<rect x="12" y="10" width="40" height="48" rx="7" fill="#fff3da"/><rect x="23" y="5" width="18" height="11" rx="4" fill="#ff6a3a"/><path fill="none" stroke="#12a391" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="m19 28 4 4 7-8M19 44l4 4 7-8"/><path stroke="#0d2f28" stroke-width="4" stroke-linecap="round" d="M36 29h9M36 45h9"/>'),bek:n=>We(`<path fill="none" stroke="#0d2f28" stroke-width="5" d="M16 14H7c0 12 5 17 13 18M48 14h9c0 12-5 17-13 18"/><path ${Bn} fill="${n}" d="M15 7h34c0 18-5 31-13 33v8h9v9H19v-9h9v-8C20 38 15 25 15 7z"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8" d="M23 14c0 8 2 13 4 17"/>`),med:n=>We(`<path fill="#2f74ea" d="M18 4h12l6 22H26z"/><path fill="#ec3f38" d="M46 4H34l-6 22h10z"/><circle ${Bn} cx="32" cy="42" r="16" fill="${n}"/><path fill="#fff" opacity=".75" d="m32 32 3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>`),home:We('<path fill="#fff3da" stroke="#fff3da" stroke-width="4" stroke-linejoin="round" d="M32 10 8 32h7v20h12V38h10v14h12V32h7z"/>'),star:n=>We(`<path fill="${n?"#ffc02e":"#dcc79a"}" stroke="#0d2f28" stroke-width="4" stroke-linejoin="round" d="m32 5 8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 24l19-2z"/>`),mar:We('<circle cx="32" cy="32" r="26" fill="#39d0ff"/><path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" d="M16 40c8 4 10-18 18-16s8 12 14 8"/>')};for(let[n,t]of[["twee",[[-7,-3],[9,5]]],["drie",[[-11,2],[3,-9],[13,9]]]])ee[n]=ee.pepper.replace(/(<svg[^>]*>)(.*)(<\/svg>)/s,(e,i,s,r)=>i+t.map(([a,o])=>`<g transform="translate(${a+10} ${o+10}) scale(.7)">${s}</g>`).join("")+r);var Cd={pepper:"Turbopeper!",jam:"Plakjam!",ballon:"Waterballon!",bel:"Zeepbel!",toet:"Megatoeter!",drie:"Drie pepers!",magneet:"Parelmagneet!",koek:"Groeikoek!"},$0=Object.keys(Cd),rm=[{id:"rustig",n:"Rustig",top:20,ai:.915,rub:.36},{id:"vlot",n:"Vlot",top:25,ai:.985,rub:.24},{id:"turbo",n:"Turbo",top:30,ai:1.005,rub:.15}],am=Object.fromEntries(Object.entries({dag:[80,64,52.3],avond:[80,64,52.3],nacht:[80,64,52.3],snoep:[84.5,67.3,58],ruimte:[98,78.3,66],zee:[86.2,73,59],mist:[85.5,68.4,56.3],ijs:[109,87,73],feest:[106.5,85.7,70.8],diep:[102,82.5,67.4]}).map(([n,t])=>[n,t.map(e=>[e*1.04,e*1.14])])),vf={dag:"jungle",avond:"woud",nacht:"pool",ruimte:"ruimte",snoep:"snoep",zee:"zee",mist:"woud",ijs:"ruimte",feest:"snoep",diep:"zee"},om="toetertoer-v2",Fo=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},Wd=(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}},qd=()=>{let n=Fo("speelkist-v1");return n&&Array.isArray(n.kids)&&n.kids.length?n:null},Zs=()=>qd()?.kids.map((n,t)=>String(n.name||"Speler "+(t+1)))||["Speler 1","Speler 2"],Cy=n=>Object.values(n||{}).reduce((t,e)=>t+(+e||0),0),Ze=Fo(om),ct;if(!Ze||!Array.isArray(Ze.kids)){let n=Fo("toetertoer-v1");if(Ze={snd:n?.snd!==!1,cur:0,kids:[]},n){let{snd:t,...e}=n;e.tot=Math.max(Cy(e.st),+e.n||0),Ze.kids=Zs().map(()=>JSON.parse(JSON.stringify(e)))}}var Zn=()=>Wd(om,Ze),Xd=null,Yd=n=>{let t=Ze.kids[n]={ch:0,mood:"dag",sp:0,help:!0,st:{},best:{},n:0,tot:0,look:{},tb:{},cups:{},ct:{},op:{},...Ze.kids[n]};return ad[t.mood]||(t.mood="dag"),$e[t.ch]||(t.ch=0),t};function $d(n){Ze.cur=n,ct=Yd(n),window.TT_TEST?.tot!=null&&(ct.tot=window.TT_TEST.tot),_a(js(ct.mood))||(ct.mood="dag")}var Rs={jungle:0,mist:3,ruimte:5,ijs:9,snoep:12,feest:16,zee:20,diep:25},_f=Object.keys(Rs),Zd={mist:"jungle",ijs:"ruimte",feest:"snoep",diep:"zee"},Iy=n=>Zd[n]||n,Py=_f.filter(n=>!Zd[n]),_a=n=>ct.tot>=Rs[n]||(ct.st[n]||0)>0,Ly=n=>ct.tot>=($e[n].z||0)||ct.ch===n,mi=n=>{let t=Xd||ct;return t.look[$e[n].id]||(t.look[$e[n].id]={})};$t.set(Ze.snd);var Jn=new sf(as("#gl")),on=new Un(58,1,.25,900),Rt,qe,$n,os,yn,ls=[],an="menu",As=1,Ts=1,Er=!1,Gi=0,be=null,No=null,gi=[],zt=null,Js={jungle:{def:rd,mk:ld,veh:"",n:"Jungle",load:"De jungle wordt geplant...",dust:["#b98a5e","#6f9a3a"],leaf:["#7fbf45","#d6b23c","#4f9a34"]},ruimte:{def:E0,mk:cd,veh:"raket",n:"Ruimte",load:"De raketten worden volgetankt...",dust:["#a9a0d8","#c9c0ea"],leaf:["#2fe0ff","#ff5db6","#d7cdf0"]},snoep:{def:T0,mk:fd,veh:"",n:"Snoepland",load:"De taarten komen uit de oven...",dust:["#c9986e","#ffe3ef"],leaf:["#ff5d8f","#ffcf3c","#57c9f0"]},zee:{def:A0,mk:hd,veh:"duik",n:"Onderwater",load:"De duikboten gaan te water...",dust:["#e8c8a0","#f2e4c8"],leaf:["#ffd8b0","#fff0d8","#ff9a8a"]},mist:{def:R0,mk:ld,veh:"",n:"Mistvallei",load:"De paddenstoelen schieten uit de grond...",dust:["#b98a5e","#6f9a3a"],leaf:["#f0483a","#8f6bff","#7fbf45"]},ijs:{def:C0,mk:cd,veh:"raket",n:"IJsmaan",load:"Het poollicht gaat aan...",dust:["#d8f0ff","#b8dcf0"],leaf:["#2fe0ff","#ffffff","#8fd0ff"]},feest:{def:I0,mk:fd,veh:"",n:"Taartenfeest",load:"De lampions worden aangestoken...",dust:["#c9986e","#ffd0f0"],leaf:["#ff5d8f","#ffcf3c","#b98cff"]},diep:{def:P0,mk:hd,veh:"duik",n:"Diepzee",load:"De duiklampen gaan aan...",dust:["#a8b8e0","#c8d8f8"],leaf:["#39e8ff","#ff4fc0","#8f7bff"]}},js=n=>Js[n]?n:"jungle",Z0={},Id={},ni=null,Jd,jd,Kd,Pd=ki("#ffffff"),Qd=["#ff5d8f","#ffd23c","#2fb5e0","#5fd13e","#ff6a3a"].map(ki),Dy=[[3,1.6,.3],[.5,1.7,3.2],[3.2,.6,2.6]];for(let n=Zs().length;n-- >0;)$d(n);$d(Math.min(qd()?.cur??Ze.cur,Zs().length-1)||0);var yd=n=>{let t=new Set;Object.values(Id).flat().forEach(e=>{e.m.root.traverse(i=>{t.add(i.geometry),t.add(i.material)})}),n.traverse(e=>{e.geometry&&!t.has(e.geometry)&&e.geometry.dispose(),(e.isInstancedMesh||e.isLight)&&e.dispose?.();let i=e.material;if(i&&!t.has(i)&&!Object.values(lm).includes(i)){for(let s of["map","emissiveMap","normalMap"])i[s]?.dispose();for(let s of Object.values(i.uniforms||{}))s?.value?.isTexture&&s.value.dispose();i.dispose()}})},lm={},J0=[];function gf(n){if(No===n)return;let t=ad[n],e=Jn.r;qe&&(yd($n.group),yd(os.group),yd(yn.o),J0.forEach(l=>l.dispose())),qe=new $i;let i=od(e,t,!0),s=od(e,t,!1),r=new fa(e);qe.background=i.texture;let a=r.fromCubemap(s.texture);qe.environment=a.texture,J0=[i,a],r.dispose(),qe.environmentIntensity=t.env,s.dispose(),qe.fog=new Ha(t.fog,t.fogD),Jn.mood(t);let o=js(n);if(ni=Js[o],Rt=Z0[o]=Z0[o]||new Kc(ni.def),Do=null,[Jd,jd]=ni.dust.map(ki),Kd=ni.leaf.map(ki),$t.world(o,ni.veh),$n=ni.mk(Rt,t,e),lm=gn,os=V0(Rt,t.night),qe.add($n.group,os.group),ls=Id[ni.veh]=Id[ni.veh]||$e.map((l,f)=>({m:Ro(f,ni.veh,mi(f)),lk:Mr(mi(f))})),ls.forEach(l=>qe.add(l.m.root,l.m.blob)),va(),yn=new af,qe.add(yn.o),t.night){let l=new co("#ffe2b0",260,48,.52,.75,1.5);qe.add(l,l.target),$n.lamp=l}gi=[],No=n,on.position.set(0,8,40),Ny(-10,on),Jn.r.compile(qe,on)}function va(){ls.forEach((n,t)=>{let e=Mr(mi(t));if(e===n.lk)return;let i=n.m;n.m=Ro(t,ni.veh,mi(t)),n.lk=e;for(let s of["root","blob"])n.m[s].position.copy(i[s].position),n.m[s].rotation.copy(i[s].rotation),n.m[s].visible=i[s].visible,qe.remove(i[s]),qe.add(n.m[s]);i.drop()})}var Ny=(n,t)=>{let e=Rt.pos(n,0);t.position.set(e.x,Rt.at(Rt.py,n)+3,e.z)};function cm(n,t){let e=as("#load");e.querySelector("p").textContent=n,e.classList.remove("off"),setTimeout(()=>requestAnimationFrame(()=>{t(),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("off")))}),window.TT_TEST?0:480)}var _e=(n,t)=>n+Math.random()*(t-n);function Uy(n,t,e,i){return{...ls[n],i:n,me:i,D:t,d:e,phi:0,v:0,y:Rt.ground(t,e),vy:0,gvy:0,air:!1,steer:0,drift:0,ch:0,slip:0,boost:0,spin:0,inv:0,shield:0,item:null,roul:0,mar:0,ai:{lane:_e(-2.5,2.5),t:_e(1,3),use:0,sk:_e(-.025,.02)},rank:0,done:0,top:0,jmp:0}}function Ld(n,t,e){let i=Rt.wrap(n.D),s=Rt.at(Rt.k,i),r=Rt.lim(i),a=n.top*(1+.011*n.mar),o=Math.abs(n.d)>Rt.hw+.4&&!n.air;n.boost>0?(n.boost-=e,a*=1.4):o&&(a*=.68),n.spin>0&&(n.spin-=e,a*=.22),n.inv>0&&(n.inv-=e),n.mag>0&&(n.mag-=e),n.big>0&&(n.big-=e,a*=1.13),n.gr=En(n.gr||1,n.big>0?1.75:1,6,e),n.shield>0&&(n.shield-=e),n.v+=(a-n.v)*(1-Math.exp(-e*(n.v>a?n.spin>0?4:1.6:n.boost>0?4.5:.95))),n.steer=En(n.steer,n.spin>0?0:t.steer,t.ana?18:9,e);let l=n.steer;if(t.drift&&!n.drift&&!n.air&&n.spin<=0&&n.v>9&&Math.abs(l)>.28&&(n.drift=Math.sign(l),n.ch=0,n.vy=3.1*Math.sqrt((Rt.def.grav||23)/23),n.air=!0,n.me&&$t.play("jump")),n.drift)if(!t.drift||n.spin>0||n.v<7){let x=n.ch>2.1?1.45:n.ch>.85?.75:0;x&&n.spin<=0&&(n.boost=Math.max(n.boost,x),n.me&&($t.play("boost",.8,x>1?1:1.2),Pr(x>1?"Superdrift!":"Drift!"),xn(x>1?"sdrift":"drift"),x>1&&xn("drift"))),n.drift=0}else n.ch+=e*(.75+.5*Math.max(0,l*n.drift));n.slip=En(n.slip,n.drift*.42,8,e);let f=n.v*Math.cos(n.phi)/Math.max(.45,1-s*n.d)*e;if(t.help){let x=n.drift?n.drift*.26+l*.36:l*.5;n.phi+=(x-n.phi)*(1-Math.exp(-5*e))-s*f*.24;let c=Math.abs(n.d)-(Rt.hw-1);c>0&&Math.abs(l)<.9&&(n.phi-=Math.sign(n.d)*Math.min(c,2)*.5*e*(1-Math.abs(l)*.5))}else n.phi+=(n.drift?n.drift*.62+l*1.05:l*1.5)*ve(n.v/9,0,1)*e-s*f;if(n.phi=ve(n.phi,-.95,.95),n.d+=n.v*Math.sin(n.phi)*e,Math.abs(n.d)>r){let x=Math.sign(n.d);if(n.d=x*r,n.phi*x>.12&&n.v>8){n.me&&$t.play("hit",ve(n.phi*x,0,1)*1.5);let c=n.p;yn.burst(c.x,c.y+.5,c.z,6,4,Kd,{s:.3,drag:1})}n.phi*x>0&&(n.phi=-x*.1),n.v*=1-1.1*e}n.D+=f;let d=Rt.ground(n.D,n.d);if(n.air)n.vy-=(Rt.def.grav||23)*e,n.y+=n.vy*e,n.jmp+=e,n.y<=d&&n.vy<=Math.max(0,n.gvy)+.01&&(n.y=d,n.air=!1,n.jmp>.42&&(Fy(n,9),n.me&&$t.play("drop",.6),n.boost=Math.max(n.boost,.5)),n.vy=0),n.gvy=0;else{let x=(d-n.y)/e;n.y-d>.55?(n.air=!0,n.jmp=0,n.vy=ve(n.gvy,0,7.5),n.me&&n.vy>3&&(Pr("Hoppa!"),$t.play("jump"),xn("sprong"))):(n.gvy=En(n.gvy,x,20,e),n.y=x<0?Math.max(d,n.y-Math.max(9,-x)*e):d),n.air===!1&&(n.jmp=0)}let p=Rt.pos(n.D,n.d);n.p={x:p.x,y:n.y,z:p.z},n.yaw=Math.atan2(p.tx,p.tz)-n.phi}var Fy=(n,t)=>{let e=Math.abs(n.d)>Rt.hw?jd:Jd;for(let i=0;i<t;i++)yn.add(n.p.x+_e(-.9,.9),n.p.y+.15,n.p.z+_e(-.9,.9),_e(-2,2),_e(.6,2.4),_e(-2,2),_e(.4,.9),.35,1.5,e,.42,!1,-1,2)};function Oy(n,t){let e=Math.sin(n.yaw-n.slip*1),i=Math.cos(n.yaw-n.slip),s=Math.abs(n.d)>Rt.hw+.3;if(!(n.me||Math.abs(n.D-be.D)<45))return;let a=(o,l)=>[n.p.x-e*l-i*o*-1*-1,n.p.y+.14,n.p.z-i*l+e*o];if(!n.air&&n.v>6){let o=n.drift||s?.9:.28;if(Math.random()<o){let l=Math.random()<.5?-1:1,[f,d,p]=a(l*.8,1);yn.add(f,d,p,-e*2+_e(-.8,.8),_e(.5,1.7),-i*2+_e(-.8,.8),_e(.35,.75),.3,s||n.drift?1.5:1,s?jd:Jd,n.drift||s?.42:.26,!1,-.5,1.5)}if(s&&Math.random()<.3){let[l,f,d]=a(_e(-.8,.8),.9);yn.add(l,f,d,_e(-2,2),_e(2,5),_e(-2,2),.7,.16,.12,Kd[Math.random()*3|0],1,!1,-9)}}if(n.drift&&!n.air){let o=Dy[n.ch>2.1?2:n.ch>.85?1:0];if(n.ch>.25)for(let l of[-1,1]){let[f,d,p]=a(l*.82,.95);yn.add(f,d,p,-e*3+_e(-2.5,2.5),_e(1,4.5),-i*3+_e(-2.5,2.5),_e(.15,.38),.2,.05,o,1,!0,-9)}}if(n.boost>0&&Math.random()<.8){let[o,l,f]=a(_e(-.4,.4),1.7);yn.add(o,l+.5,f,-e*4+_e(-1,1),_e(0,1.4),-i*4+_e(-1,1),.3,.42,.08,[2.6,.9,.2],.8,!0,0)}if(ni.veh==="duik"&&Math.random()<(n.boost>0?.9:.35)){let[o,l,f]=a(_e(-.5,.5),1.8);yn.add(o,l+.5,f,_e(-.6,.6),_e(1,2.6),_e(-.6,.6),_e(.5,1.1),.16,.26,[.8,1,1.1],.55,!0,2)}ni.def===rd&&Rt.bridge[Math.floor(Rt.wrap(n.D)/Rt.ds)%Rt.n]&&n.me&&Math.random()<.05&&yn.burst(n.p.x+i*6,1,n.p.z-e*6,4,2,[Pd],{s:.2})}function zy(n){let t=n.rank/5,e={pepper:1+t*3,jam:1.6-t,ballon:n.rank?1.2+t*.6:0,bel:1.3-t*.6,toet:n.rank?.5+t*1.1:.35,drie:t*1.1,magneet:1.1-t*.5,koek:n.rank>1?t*1.2:0},i=Object.values(e).reduce((s,r)=>s+Math.max(0,r),0)*Math.random();for(let s in e)if(i-=Math.max(0,e[s]),i<=0)return s;return"pepper"}function xa(n,t){if(n.shield>0){n.shield=0,n.inv=.8,$t.play("pop",Es(n)),yn.burst(n.p.x,n.p.y+1,n.p.z,16,5,[ki("#bdf0ff"),Pd],{s:.22,gr:-3});return}if(n.inv>0||n.done)return;n.spin=t==="toet"?.7:1.05,n.inv=2.6,n.boost=0,n.drift=0;let e=Math.min(n.mar,2);n.mar-=e,$t.play(t==="ballon"?"splash":"tol",Es(n)),n.me&&(Pr(t.say||(t==="ballon"?"Kletsnat!":t==="jam"?"Plak plak!":t==="koek"?"Boem!":"Toet! Schrik!")),Ir()),yn.burst(n.p.x,n.p.y+.8,n.p.z,t==="ballon"?34:14,t==="ballon"?6:4,t==="ballon"?[ki("#7fdcff"),Pd]:t==="jam"?[ki("#e0184a")]:[ki("#ffe15a")],{s:.3})}var Es=n=>n.me?1:ve(1-Math.abs(n.D-be.D)/55,0,1)*.7;function tu(n){if(!zt||!zt.go||n.spin>0||n.done)return;if(!n.item){n.me&&($t.play("toet",.8,1.1),n.toot=.5);return}let t=n.item;if(--n.n>0||(n.item=null),n.me&&(Pr(t==="drie"?Cd.pepper:Cd[t]),Ir(),zt.solo||xn("ding")),t==="pepper"||t==="drie")n.boost=t==="drie"?1.3:1.9,$t.play("boost",Es(n));else if(t==="magneet")n.mag=8,$t.play("bel",Es(n),1.3);else if(t==="koek")n.big=7,n.inv=7,$t.play("pak",Es(n),.6);else if(t==="bel")n.shield=7,$t.play("bel",Es(n));else if(t==="jam"){let e=n.D-3.2,i=n.d,s=Rt.pos(e,i),r=W0();r.position.set(s.x,Rt.ground(e,i)+.06,s.z),qe.add(r),gi.push({k:"jam",D:e,d:i,m:r,own:n,t:45,age:0}),$t.play("drop",Es(n))}else if(t==="ballon"){let e=q0($e[n.i].col);qe.add(e);let i=null,s=150;for(let r of zt.ks){let a=r.D-n.D;r!==n&&!r.done&&a>1&&a<s&&(s=a,i=r)}gi.push({k:"ballon",D:n.D+2.2,d:n.d,m:e,own:n,tg:i,t:5,age:0}),$t.play("jump",Es(n))}else{$t.play("toet",Math.max(Es(n),.25),.72);let e=X0();e.position.set(n.p.x,n.p.y+.7,n.p.z),qe.add(e),gi.push({k:"ring",m:e,t:.55,T:.55}),n.toot=.8;for(let i of zt.ks)i!==n&&Math.abs(i.D-n.D)<24&&(xa(i,"toet"),n.me&&xn("raak"))}}function By(n){gi=gi.filter(t=>{t.t-=n,t.age=(t.age||0)+n;let e=t.t<=0;if(t.k==="ring"){let i=1-t.t/t.T;t.m.scale.setScalar(2+i*24),t.m.material.opacity=1-i}else{if(t.k==="ballon"){t.D+=n*(Math.max(t.own.v,zt.sp.top)+17),t.tg&&(t.d=En(t.d,t.tg.d,5,n));let i=Rt.pos(t.D,t.d);t.m.position.set(i.x,Rt.ground(t.D,t.d)+1+Math.sin(t.age*9)*.12,i.z),t.m.rotation.set(0,Math.atan2(i.tx,i.tz),t.age*6),Math.random()<.5&&yn.add(i.x,t.m.position.y,i.z,_e(-1,1),_e(0,1),_e(-1,1),.5,.16,.04,ki("#9fe6ff"),.9,!1,-6),t.tg&&t.D>t.tg.D+4&&(e=!0)}else{let i=Math.min(1,t.age*4);t.m.scale.set(i,i,i)}for(let i of zt.ks)!(i===t.own&&t.age<(t.k==="jam"?1.2:9))&&!e&&Math.abs(i.D-t.D-(t.k==="jam"?Math.round((i.D-t.D)/Rt.L)*Rt.L:0))<1.5&&Math.abs(i.d-t.d)<1.5&&i.y-Rt.at(Rt.py,i.D)<1.6&&(xa(i,t.k),t.own.me&&!i.me&&xn("raak"),e=!0);e&&t.k==="ballon"&&t.t>0&&yn.burst(t.m.position.x,t.m.position.y,t.m.position.z,12,4,[ki("#9fe6ff")],{s:.2})}return e&&(qe.remove(t.m),t.m.traverse(i=>i.geometry&&i.geometry.dispose())),!e})}var fm=(n,t)=>Math.sin(t*n.w+n.ph)*n.amp;function ky(){for(let n of $n.haz||[]){let t=n.d=fm(n,Gi),e=Rt.pos(n.s,t),i=Math.abs(Math.sin(Gi*(n.hop>.5?3.4:9)+n.ph)),s=Rt.ground(n.s,t);if(n.y=s+n.hop*i,n.g.position.set(e.x,n.y,e.z),n.g.rotation.y=n.spin?Gi*2.5:Math.atan2(-e.tx,-e.tz),n.hop>.5&&n.g.scale.set(1.12-.2*i,.82+.3*i,1.12-.2*i),zt&&zt.go)for(let r of zt.ks){let a=Rt.wrap(r.D)-n.s;Math.abs(a)<1.9&&Math.abs(r.d-t)<(zt.sp.id==="rustig"&&r.me?1.15:1.6)&&r.y-s<1.5&&r.inv<=0&&!r.done&&(n.n=(n.n||0)+(r.me?1:0),xa(r,n),zt.sp.id==="rustig"&&r.spin>0&&(r.spin=Math.min(r.spin,.6)))}}}function Hy(n){let t=Rt.wrap(n.D),e=n.mag>0;if(n.y-Rt.at(Rt.py,t)>2.4&&!e)return;let i=s=>{let r=Math.abs(s-t);return Math.min(r,Rt.L-r)};for(let s of os.mar)if(s.t<=0&&Math.abs(s.d-n.d)<(e?15:1.35)&&i(s.s)<(e?9:1.3)){if(!n.me&&n.mar>5)continue;s.t=9,n.mar<10&&n.mar++,n.me&&(xn("parel"),$t.play("coin",1,1+n.mar*.05),yn.burst(s.x,s.y,s.z,7,3,[[1.5,2.4,3]],{s:.16,add:!0,life:.5,up:1}),Ir())}for(let s of os.boxes)if(s.t<=0&&Math.abs(s.d-n.d)<1.6&&i(s.s)<1.5){s.t=3.5;let r=s.g.position;Math.abs(n.D-be.D)<60&&yn.burst(r.x,r.y,r.z,22,5,Qd,{s:.22,gr:-7,drag:1}),!n.item&&n.roul<=0&&(n.roul=n.me?1:.5,n.me&&$t.play("pak"))}for(let s of os.pads)Rt.wrap(t-s.s)<s.len&&Math.abs(n.d-s.d)<s.w+.3&&!n.air&&(n.boost<.3&&n.me&&($t.play("boost"),xn("strook")),n.boost=Math.max(n.boost,.95))}function Gy(n,t){let e=n.ai,i=Rt.wrap(n.D),s=Rt.at(Rt.ks,i+14);e.t-=t,e.t<0&&(e.t=_e(1.5,4),e.lane=_e(-3.2,3.2));let r=ve(s*95,-1,1)*(Rt.hw-2.6)*.75+e.lane*.6;if(!n.item){for(let l of os.boxes)if(Rt.wrap(l.s-i)<34&&l.t<=0&&Math.abs(l.d-n.d)<2.6){r=l.d;break}}for(let l of gi)if(l.k==="jam"){let f=l.D-n.D;f>0&&f<20&&Math.abs(l.d-n.d)<2.2&&(n.i+(l.age*.2|0))%4&&(r=l.d+(n.d>=l.d?3:-3))}for(let l of zt.ks)if(l!==n){let f=l.D-n.D;f>0&&f<7&&Math.abs(l.d-n.d)<1.7&&(r+=(n.d>=l.d?1:-1)*2.4)}for(let l of $n.haz||[]){let f=Rt.wrap(l.s-i);if(f<26&&f>.5){let d=fm(l,Gi+f/Math.max(n.v,8));Math.abs(d-n.d)<2.9&&(n.i+Math.floor(n.D/Rt.L))%4&&(r=d+(n.d>=d?3.4:-3.4)),Math.abs(r)>Rt.hw-1.3&&(r=d-Math.sign(r)*3.6)}}r=ve(r,-(Rt.hw-1.3),Rt.hw-1.3);let a=zt.sp,o=n.D-be.D;if(n.top=a.top*(a.ai+e.sk-ve(o/95,-.6,.75)*a.rub),n.done&&(n.top=a.top*.8),n.item&&zt.go){e.use+=t;let l=-o;if(e.use>2.2+n.i*.5){let f=n.item==="ballon"&&l>0&&l<60;(!(a.id==="rustig"&&(f||n.item==="toet"&&Math.abs(o)<26))||e.use>9)&&(a.id==="rustig"&&f?n.item=null:tu(n),e.use=0)}}return{steer:ve((r-n.d)*.34-n.phi*.6,-1,1),drift:Math.abs(s)>.026&&n.v>14,help:!0}}function Vy(){let n=zt.ks;for(let t=0;t<n.length;t++)for(let e=t+1;e<n.length;e++){let i=n[t],s=n[e],r=i.D-s.D,a=i.d-s.d;if(Math.abs(r)<2.5&&Math.abs(a)<1.65&&Math.abs(i.y-s.y)<1.3){if(i.big>0!=s.big>0){let f=i.big>0?i:s,d=i.big>0?s:i;d.inv<=0&&!(d.me&&zt.sp.id==="rustig")&&(xa(d,"koek"),f.me&&xn("reus"));continue}let o=1.65-Math.abs(a),l=2.5-Math.abs(r);if(o<l){let f=(a>=0?1:-1)*o*.5;i.d+=f,s.d-=f,i.phi+=Math.sign(f)*.05,s.phi-=Math.sign(f)*.05}else{let f=r>=0?1:-1;i.D+=f*l*.5,s.D-=f*l*.5;let d=(i.v+s.v)/2;i.v=Jt(i.v,d+f*.8,.5),s.v=Jt(s.v,d-f*.8,.5)}(i.me||s.me)&&$t.play("hit",.45),i.shield>0&&s.shield<=0?xa(s,"bel"):s.shield>0&&i.shield<=0&&xa(i,"bel")}}}function Oo(){ui=null,_a(js(ct.mood))||(ct.mood="dag"),kn.replaceChildren(),pi=ke==="beker"?vn.list[vn.i]:ct.mood,cm(Js[js(pi)].load,()=>{gf(pi),ke==="samen"&&Od(dn.k[dn.i]),$t.music(vf[pi]),Ks()})}function Ks(){gi.forEach(a=>qe.remove(a.m)),gi=[];let n=ke==="tijd"||ke==="samen",t=ke==="samen"?dn.k[dn.i].ch:ct.ch;Mm(),ls.forEach(a=>a.m.root.visible=a.m.blob.visible=!1),n&&(Gi=0),os.mar.forEach(a=>a.t=0),os.boxes.forEach(a=>{a.t=n?1e9:0,a.g.visible=!n});let e=rm[ct.sp],i=ke==="beker"&&vn?[...vn.o].sort(()=>Math.random()-.5):hm(t),r=(n?[t]:[i[0],i[1],i[2],t,i[3],i[4]]).map((a,o)=>Uy(a,-5.5-o*3.5,o%2?2.6:-2.6,a===t));zt={ks:r,sp:e,solo:n,laps:ke==="race"?3:2,tot0:ct.tot,gr:n?[]:null,rn:0,t:-4.3,go:!1,n:4,time:0,res:null},be=r.find(a=>a.me),r.forEach(a=>{a.top=e.top,a.m.root.visible=a.m.blob.visible=!0,Ld(a,{steer:0,help:!0},1e-4),a.v=0}),an="race",ei=null,n&&tM(),mM(),eu(!0)}var hm=n=>$e.map((t,e)=>e).filter(t=>t!==n).sort(()=>Math.random()-.5).slice(0,5),rs={steer:0,drift:!1,ana:!1},ga={},Ne={};function eu(n){[...zt.ks].sort((e,i)=>e.done&&i.done?e.done-i.done:e.done?-1:i.done?1:i.D-e.D).forEach((e,i)=>e.rank=i),(n||zt.pr!==be.rank)&&(zt.pr=be.rank,Ir(!0))}function dm(n){if(Gi+=n,Re.value+=n,an==="race"||an==="done"){let e=zt;if(e.t+=n,e.go)e.clock=(e.clock||0)+n,e.gr&&!be.done&&jy(e),an==="race"&&(e.time=e.clock);else{let a=Math.ceil(-e.t);a!==e.n&&a<=3&&(e.n=a,a>0&&(im(a),$t.beep(523))),e.t>=0&&(e.go=!0,im("Toet!","go"),$t.beep(1046,.45,.3),$t.play("toet",.6,1.15),e.early!=null&&e.early>-.45&&(be.boost=1.2,Pr("Raketstart!"),xn("start"),$t.play("boost")),zt.ks.forEach(o=>{!o.me&&Math.random()<.3&&(o.boost=.5)}))}let i=Math.max(1,Math.ceil(n/.0168)),s=n/i;for(let a=0;a<i;a++)for(let o of e.ks){if(!e.go){o.m.hold=1;continue}o.me&&!o.done?(o.top=e.sp.top,Ld(o,{...rs,help:ct.help},s)):Ld(o,Gy(o,s),s),Hy(o),o.roul>0&&(o.roul-=s,o.me&&(o.roul*12|0)!==o.rq&&(o.rq=o.roul*12|0,Lm($0[Math.random()*$0.length|0])),o.roul<=0&&(o.item=zy(o),o.n=o.item==="drie"?3:1,o.me&&(Ir(),$t.play("pop")))),!o.done&&o.D>=e.laps*Rt.L&&(o.done=e.clock+1e-4-Math.min(.016,(o.D-e.laps*Rt.L)/Math.max(o.v,1)*.5),o.me&&qy())}e.go&&(Vy(),By(n),eu());let r=ve(Math.floor(be.D/Rt.L)+1,1,e.laps);r!==e.lap&&(e.solo&&e.go&&(be.item="pepper"),r===e.laps&&e.lap&&($t.say("v_laatste"),$t.music(vf[pi],1.07),Pr("Laatste ronde!")),e.lap=r,Ir());for(let a of e.ks)Oy(a,n),pm(a,n);Hi&&bm(e,n),$t.engine(be.v,be.boost>0,be.drift&&!be.air,Math.abs(be.d)>Rt.hw+.4,an==="race"&&!e.res),gM(),Wy(n)}else an==="podium"?aM(n):$y(n);ky(),os.step(n,Gi),yn.step(n,Jn.rt.height/(2*Math.tan(on.fov*Math.PI/360)));let t=be&&an!=="menu"&&an!=="podium"?be.p:sn;if($n.update(n,on,Jn.rt.height,t),$n.lamp&&be&&an!=="menu"&&an!=="podium"){let e=be,i=Math.sin(e.yaw),s=Math.cos(e.yaw);$n.lamp.intensity=130,$n.lamp.position.set(e.p.x+i*1.4,e.p.y+1.5,e.p.z+s*1.4),$n.lamp.target.position.set(e.p.x+i*14,e.p.y-.2,e.p.z+s*14)}else $n.lamp&&($n.lamp.intensity=45,$n.lamp.position.set(sn.x,sn.y+6,sn.z+2),$n.lamp.target.position.copy(sn))}var Dd=new U,ow=new U,j0=new De,K0=new De,um=new U(0,1,0);function pm(n,t){let e=n.m.root,i=Rt.at(Rt.py,n.D+1.3)+Rt.ramp(n.D+1.3,n.d),s=Rt.at(Rt.py,n.D-1.3)+Rt.ramp(n.D-1.3,n.d);e.position.set(n.p.x,n.y+.02,n.p.z);let r=n.spin>0?n.spin/1.05*Mt*2:0;if(n.pt=En(n.pt||0,n.air?ve(-n.vy*.035,-.2,.25):-Math.atan2(i-s,2.6),10,t),j0.setFromAxisAngle(um,n.yaw-n.slip+r),K0.setFromAxisAngle(Dd.set(1,0,0),n.pt),e.quaternion.copy(j0).multiply(K0),e.scale.setScalar(n.gr||1),n.mag>0&&n.me&&Math.random()<.5){let o=Math.random()*Mt;yn.add(n.p.x+Math.cos(o)*3,n.p.y+1+Math.random(),n.p.z+Math.sin(o)*3,-Math.cos(o)*7+Math.sin(n.yaw)*n.v,0,-Math.sin(o)*7+Math.cos(n.yaw)*n.v,.35,.14,.05,[1.4,2.2,3],.9,!0,0)}let a=Rt.ground(n.D,n.d);n.m.blob.position.set(n.p.x,a+.07,n.p.z),n.m.blob.rotation.set(0,n.yaw-n.slip+r,0),n.m.blob.scale.setScalar(ve(1-(n.y-a)*.13,.4,1)),n.m.anim(t,{steer:n.steer,v:zt.go?n.v:.2,slip:n.slip,boost:n.boost>0,spin:n.spin>0,air:n.air,shield:n.shield>0,t:Gi,happy:n.done&&n.rank<3})}var ei=null;function Wy(n){let t=be,e=zt,i=t.yaw-t.slip*.35,s=6.3,r=3.45,a=58;t.done&&(e.orb=(e.orb||0)+n*.55,i+=Math.PI-.55+Math.sin(e.orb)*.5,s=5.2,r=1.7,a=44);let o=!e.go&&e.t<-3?mm((-3-e.t)/1.3):0;ei||(ei={yaw:i,y:t.p.y,fov:a});let l=((i-ei.yaw+Math.PI)%Mt+Mt)%Mt-Math.PI;ei.yaw+=l*(1-Math.exp(-n*(t.done?2.4:6.5))),ei.y=En(ei.y,t.p.y,t.air?4:11,n),ei.fov=En(ei.fov,a+(t.boost>0?13:0),t.boost>0?6:3,n),Jn.boost=En(Jn.boost,t.boost>0&&!t.done?1:0,7,n);let f=ei.yaw+o*1.9,d=(s+o*3)*(1+((t.gr||1)-1)*.5),p=t.p.x-Math.sin(f)*d,x=t.p.z-Math.cos(f)*d;on.position.set(p,Math.max(ei.y+r*(1+((t.gr||1)-1)*.45)-o*.8,Rt.height(p,x)+.7),x),on.fov=ei.fov;let c=t.done?0:7;Dd.set(t.p.x+Math.sin(ei.yaw)*c*(1-o),ei.y+(t.done?.9:1.25),t.p.z+Math.cos(ei.yaw)*c*(1-o)),on.lookAt(Dd),on.rotateZ(-t.steer*.018),nu(t.done&&e.res?[.2,0]:[0,0])}var mm=n=>(n=ve(n,0,1),n*n*(3-2*n)),of=0,lf=0;function nu([n,t]){of=Jt(of,n,.08),lf=Jt(lf,t,.08),Math.abs(of)+Math.abs(lf)>.002?on.setViewOffset(As,Ts,of*As,lf*Ts,As,Ts):on.clearViewOffset(),on.updateProjectionMatrix()}function qy(){an="done";let n=be.rank;$t.engine(0,0,0,0,!1),$t.play("win"),setTimeout(()=>$t.say(n===0&&!zt?.solo?"v_eerste":"v_klaar"),500),Pr(zt.solo?"Finish!":n===0?"Eerste!":"Finish!"),Jy(n),Zn(),Ne.ctl?.forEach(i=>i.remove());let t=0,e=setInterval(()=>{if(!zt||t++>9||an!=="done")return clearInterval(e);let i=be.p;yn.burst(i.x+_e(-3,3),i.y+4+_e(0,2),i.z+_e(-3,3),22,4,Qd,{s:.24,gr:-3,drag:1.2,life:2})},260);setTimeout(()=>an==="done"&&Dm(),window.TT_TEST?1e9:2700)}var fe=(n,t,e,i)=>{let s=_t("button",n,t);return i&&s.setAttribute("aria-label",i),s.onclick=()=>{$t.unlock(),$t.play("pop"),e(s)},s},Nd=document.documentElement,df=()=>document.fullscreenElement||document.webkitFullscreenElement,gm=Nd.requestFullscreen||Nd.webkitRequestFullscreen,Q0=!!gm&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),Xy=()=>navigator.standalone===!0||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches,xm=/iPhone|iPod/.test(navigator.userAgent);function Yy(){return Xy()&&!df()||!Q0&&!xm?"":fe("rnd fs",df()?ee.small:ee.full,async()=>{if(!Q0)return tm();try{if(df())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await gm.call(Nd,{navigationUI:"hide"});try{await screen.orientation.lock("landscape")}catch{}}}catch{tm()}},"Volledig scherm")}function tm(){let n=_t("div","ov"),t=_t("div","box");t.append(_t("h2","","Volledig scherm"),_t("p","",xm?window.TT_PREVIEW?"Op een iPhone kan dit niet in de proefversie. Zet Speelkist op je beginscherm en open Toetertoer van daaruit.":"Tik in Safari op Deel en kies \u201CZet op beginscherm\u201D. Open Speelkist daarna vanaf het beginscherm: dan vult de race het hele scherm.":"Deze browser laat hier geen volledig scherm toe."),fe("big","Ok\xE9",()=>n.remove())),n.append(t),kn.append(n)}for(let n of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(n,()=>{document.querySelectorAll(".fs").forEach(t=>t.innerHTML=df()?ee.small:ee.full),Sa()});var iu=()=>fe("rnd",Ze.snd?ee.on:ee.off,n=>{Ze.snd=!Ze.snd,Zn(),$t.set(Ze.snd),n.innerHTML=Ze.snd?ee.on:ee.off},"Geluid aan of uit"),Cr=n=>`${n/60|0}:${(n%60).toFixed(1).padStart(4,"0").replace(".",",")}`,zo=(n,t)=>window.TT_IMG&&window.TT_IMG[t]||`img/${t}.${n}`,sn=new U,Md=0,Ys=1;function Hn(){an="menu",ui=null,vn=dn=null,Tm(),Mm(),Xd=null,va(),zt=null,be=null,Jn.boost=0,$t.engine(0,0,0,0,!1),gi.forEach(d=>qe.remove(d.m)),gi=[],bd(ct.ch);let n=_t("div","gar"),t=_t("h1"),e=_t("p"),i=_t("div","por"),s=d=>{ct.ch=d,Zn(),bd(d),t.textContent=$e[d].name,e.textContent=`${$e[d].what}, ${{raket:"in een raket",duik:"in een duikboot"}[ni.veh]||"met "+$e[d].kart}`,[...i.children].forEach((p,x)=>{p.classList.toggle("on",x===d)})};$e.forEach((d,p)=>{let x=!Ly(p),c=fe("",`<img alt="" data-p="${p}" src="${ba(p)}">`+(x?`<i>${ee.lock}</i>`:""),()=>{if(x){bd(p),t.textContent=d.name,e.innerHTML=`${d.what}: nog <b>${d.z-ct.tot}</b> ${ee.star(1)}`,$t.play("drop",.5),[...i.children].forEach((h,m)=>h.classList.toggle("on",m===p)),r.lastChild.style.visibility=r.firstChild.style.visibility="hidden";return}r.lastChild.style.visibility=r.firstChild.style.visibility="",s(p),$t.play("toet",.4,.9+p*.06)},d.name+(x?`, nog ${d.z-ct.tot} sterren`:""));x&&c.classList.add("dicht"),c.style.setProperty("--c",d.col),i.append(c)});let r=_t("div","row");r.append(fe("sm","Aankleden",()=>ru()),fe("big","Kies een race",ya)),n.append(t,e,i,r),setTimeout(Im,60);let a=_t("div","top");!window.TT_PREVIEW&&a.append(fe("rnd",ee.home,()=>location.href="../index.html","Terug naar Speelkist"));let l=fe("chip",`<span></span>${ee.star(1)}<b>${ct.tot}</b>`,Cm,"Wie speelt er?");l.firstChild.textContent=Zs()[Ze.cur],a.append(_t("div","logo","Toetertoer"),_t("i"),cM(),l,Yy(),iu()),a.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",kn.replaceChildren(a,n),s(ct.ch);let f=vf[No]||"jungle";if($t.ready)$t.music(f);else{let d=()=>{$t.unlock(),an==="menu"&&($t.music(f),$t.say("v_welkom"))};addEventListener("pointerup",d,{once:!0})}}var vm=0;function bd(n){vm=n,Ys=0;let t=-9,e=Rt.pos(t,0),i=Rt.ground(t,0);sn.set(e.x,i,e.z),ls.forEach((s,r)=>{let a=n===r;s.m.root.visible=s.m.blob.visible=a,a&&(s.m.root.position.copy(sn),s.m.root.rotation.set(0,Math.atan2(e.tx,e.tz),0),s.m.blob.position.set(e.x,i+.07,e.z),s.m.blob.rotation.set(0,s.m.root.rotation.y,0),s.m.blob.scale.setScalar(1))})}var ui=null,cf=0,ff=1;function $y(n){let t=ni.veh?1:0;Md+=n,Ys=Math.min(1,Ys+n*2.4);let e=ls[vm].m,i=e.root.rotation.y+.55+Math.sin(Md*.35)*.38,s=5.5+t*1.1,r=1+2.2*Math.pow(1-Ys,2)*Math.sin(Ys*9)*.12;on.fov=38;let a=ui&&ui!=="c"&&ui!=="p",o=mi(ct.ch).h?1:0;cf=En(cf,a?1:0,5,n),ff=En(ff,a?e.seat+.95+(ui==="h"?.3+t*.35:0):1+t*.3+o*(.12+t*.2),5,n);let l=Jt(s+o*(.3+t*.5),t?5:3.9,cf);on.position.set(sn.x+Math.sin(i)*l,sn.y+Jt(1.65,ff+.35,cf),sn.z+Math.cos(i)*l),on.lookAt(sn.x,sn.y+ff,sn.z),e.root.scale.set(1/Math.sqrt(r),r,1/Math.sqrt(r)),e.anim(n,{steer:Math.sin(Md*.9)*.5,v:0,slip:0,t:Gi,happy:Ys<1,look:0}),nu([.2,0])}var ma={dag:["Ochtend",'<circle cx="32" cy="32" r="12" fill="#ffc02e"/><path stroke="#ffc02e" stroke-width="5" stroke-linecap="round" d="M32 6v7M32 51v7M6 32h7M51 32h7M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5"/>'],avond:["Zonsondergang",'<path fill="#ff8a3c" d="M14 42a18 18 0 0 1 36 0z"/><path stroke="#ff8a3c" stroke-width="5" stroke-linecap="round" d="M6 51h52M32 10v8M10 24l6 5M54 24l-6 5"/>'],nacht:["Vuurvliegnacht",'<path fill="#8fb4ff" d="M40 8a24 24 0 1 0 16 36A22 22 0 0 1 40 8z"/>']},Zy=Object.keys(ma),em=[["race","Race"],["beker","Beker"],["tijd","Tijdrit"],["samen","Met twee"]];function ya(){let n=_t("div","pick"),t=_t("div","cards"),e=_t("div","opt"),i=fe("big","Racen!",()=>{if(ke==="beker"){if(!nm(Uo[ct.cu||0]))return;su(ct.cu||0)}else ke==="samen"?Sm():Oo()}),s=()=>ma[ct.mood]?ct.mood:ma[ct.jm]?ct.jm:"dag",r=_t("div","seg jm"),a=_t("div","vs"),o=(w,y,v,b)=>{let E=fe("dicht",`${w}<i>${ee.lock}</i><b>${y}</b><span>${b||`nog ${v} ${ee.star(1)}`}</span>`,()=>{$t.play("drop",.6),E.classList.remove("nee"),E.offsetWidth,E.classList.add("nee")},y+(b?"":`, nog ${v} sterren`));return E},l=w=>`<img alt="" src="${zo("jpg","m_"+w)}">`,f=()=>{let w=t.scrollLeft;if(t.replaceChildren(),n.dataset.md=ke,[...d.children].forEach((y,v)=>y.className=em[v][0]===ke?"on":""),ke==="beker")Uo.forEach((y,v)=>{let b=`<div class="trio">${y.list.map(l).join("")}</div>`,E=ct.cups[y.id]||0;t.append(nm(y)?fe(v===(ct.cu||0)?"on":"",`${b}<b>${y.n}</b><span>${E?ee.bek(Ud[E]):"nog te winnen"}</span>`,()=>{ct.cu=v,Zn(),f()}):o(b,y.n,0,"nog "+(Rs[y.list.map(js).sort((T,C)=>Rs[C]-Rs[T])[0]]-ct.tot)+" "+ee.star(1)))});else for(let y of _f){let v=y==="jungle"?s():y,b=ct.st[v]||0;if(!_a(y)){t.append(o(l(v),Js[y].n,Rs[y]-ct.tot));continue}let E=ct.tb[v+ct.sp];t.append(fe(v===ct.mood?"on":"",`${l(v)}<b>${Js[y].n}</b><span>${ke==="tijd"?E?ee.med(Fd[ym(v,ct.sp,E)])+Cr(E):"nog geen tijd":[1,2,3].map(T=>ee.star(T<=b)).join("")}</span>`,()=>{ct.mood=v,Zn(),f()}))}if(r.style.display=ke!=="beker"&&ma[ct.mood]?"":"none",r.replaceChildren(...Zy.map(y=>fe(y===ct.mood?"on":"",We(ma[y][1]),()=>{ct.mood=ct.jm=y,Zn(),f()},ma[y][0]))),a.style.display=ke==="samen"?"":"none",ke==="samen"){let y=Zs();(ct.vs==null||ct.vs===Ze.cur||ct.vs>=y.length)&&(ct.vs=y.findIndex((E,T)=>T!==Ze.cur));let v=_t("b"),b=fe("",null,()=>{let E=ct.vs;do E=(E+1)%y.length;while(E===Ze.cur);ct.vs=E,Zn(),f()});v.textContent=y[Ze.cur],b.textContent=ct.vs<0?"Speler 2":y[ct.vs],a.replaceChildren(v,_t("i","","tegen"),b)}t.scrollLeft=w,i.textContent=ke==="beker"?"Start de beker!":ke==="samen"?"Samen racen!":"Racen!"},d=_t("div","seg mds");em.forEach(([w,y])=>d.append(fe("",y,()=>{ke=w,f()})));let p=_t("div","seg");rm.forEach((w,y)=>{let v=fe(y===ct.sp?"on":"",w.n,()=>{ct.sp=y,Zn(),[...p.children].forEach((b,E)=>b.className=E===y?"on":""),f()});p.append(v)});let x=_t("div","seg");[["Stuurhulp",!0],["Zelf sturen",!1]].forEach(([w,y])=>{let v=fe(y===ct.help?"on":"",w,()=>{ct.help=y,Zn(),[...x.children].forEach(b=>b.className=b===v?"on":"")});x.append(v)}),e.append(r,p,x);let c=_t("div","top");c.append(fe("rnd",ee.back,Hn,"Terug"),_t("i"),d,_t("i"),iu());let h=_t("div","row");h.append(a,i);let m=_t("div","cw"),u=(w,y)=>fe("rnd "+(w<0?"vl":"vr"),y,()=>{let v=t.firstChild;t.scrollBy({left:w*2*(v.offsetWidth+12),behavior:"smooth"})},w<0?"Vorige banen":"Volgende banen"),g=u(-1,ee.l),_=u(1,ee.r),S=()=>{g.classList.toggle("uit",t.scrollLeft<8),_.classList.toggle("uit",t.scrollLeft>t.scrollWidth-t.clientWidth-8)};t.addEventListener("scroll",S),m.append(t,g,_),n.append(m,e,h),f(),kn.replaceChildren(n,c);let M=()=>{let w=t.querySelector(".on");w&&(t.scrollLeft=w.offsetLeft-(t.clientWidth-w.offsetWidth)/2),S()};M(),[...d.children].forEach(w=>w.addEventListener("click",M))}var ke="race",pi="dag",vn=null,dn=null,Hi=null,$s=null,_m=[10,8,6,4,3,1],Ud=["","#d58a4e","#d7dde8","#ffc02e"],Fd=["#d8c39a","#d58a4e","#d7dde8","#ffc02e"],Uo=[{id:"jungle",n:"Junglebeker",list:["dag","avond","nacht"]},{id:"zoet",n:"Snoepbeker",list:["ruimte","dag","snoep"]},{id:"diep",n:"Parelbeker",list:["nacht","snoep","zee"]},{id:"groot",n:"Grote Beker",list:["ruimte","snoep","avond","zee"]},{id:"avontuur",n:"Avonturenbeker",list:["mist","ijs","feest","diep"]}],nm=n=>n.list.every(t=>_a(js(t)));function Od(n){Xd=n,va()}function Jy(n){let t=pi+ct.sp,e=zt.tot0;if(zt.news=[],zt.solo){let i=zt.time;if(ke==="tijd"){let s=ct.tb[t];zt.old=s,zt.med=ym(pi,ct.sp,i),zt.rec=!s||i<s,zt.stars=Math.max(1,zt.med),zt.rec&&(ct.tb[t]=+i.toFixed(3),Ky(t,zt)),xn("tijd"),zt.med===3&&xn("ttgoud")}else if(dn.t[dn.i]=i,dn.rec[dn.i]=zt.gr,zt.rec=!1,zt.stars=dn.i?1:0,dn.i){xn("samen");let s=dn.k[1];s!==ct&&(s.tot+=1)}}else{let i=zt.stars=[3,2,1][n]||1;ct.st[pi]=Math.max(ct.st[pi]||0,i),zt.rec=ke==="race"&&(!ct.best[t]||zt.time<ct.best[t]),zt.rec&&(ct.best[t]=zt.time),ke==="beker"&&zt.ks.forEach(s=>vn.p[s.i]+=_m[s.rank]),xn("race"),ct.ct.dier=(ct.ct.dier||0)|1<<ct.ch,n===0&&(xn("win"),ct.sp>0&&xn("winvlot"),Rt.def.over&&xn("viaduct"),ct.sp>1&&xn("winturbo"),ct.ct.wereld=(ct.ct.wereld||0)|1<<Py.indexOf(Iy(js(pi)))),xn()}ct.tot+=zt.stars,ct.n++,zt.news=yf(e,ct.tot)}var ym=(n,t,e)=>{let i=am[n]?.[t]||[0,0];return e<=i[0]?3:e<=i[1]?2:1},zd="toetertoer-schim";function jy(n){if(n.clock<n.rn*.2)return;n.rn++;let t=be;n.gr.push(Math.round(t.D*10),Math.round(t.d*20),Math.round(Math.max(0,t.y-Rt.ground(t.D,t.d))*20),Math.round(t.slip*50))}function Ky(n,t){let e=Fo(zd)||{},i=t.gr,s=i.map((a,o)=>o<4?a:a-i[o-4]);e[Ze.cur+n]={c:ct.ch,l:{...mi(ct.ch)},r:s.join()};let r=Object.keys(e);r.length>40&&delete e[r[0]],Wd(zd,e)}function Qy(n){let t=(Fo(zd)||{})[Ze.cur+n];if(!t)return null;let e=t.r.split(",").map(Number);for(let i=4;i<e.length;i++)e[i]+=e[i-4];return{c:t.c,l:t.l,r:e}}var Sd=null;function tM(){let n=null;if(ke==="tijd"?n=Qy(pi+ct.sp):dn.i&&(n={c:dn.k[0].ch,l:dn.k[0].look[$e[dn.k[0].ch].id],r:dn.rec[0]}),!n||!n.r||n.r.length<8||!$e[n.c])return;Sd||(Sd=new Te({vertexColors:!0,transparent:!0,opacity:.42,roughness:.4,emissive:"#5fc8ff",emissiveIntensity:.35,depthWrite:!1}));let t=Ro(n.c,ni.veh,n.l);t.root.traverse(e=>{e.isMesh&&e.geometry.attributes.color&&(e.material=Sd,e.castShadow=e.receiveShadow=!1,e.renderOrder=4)}),qe.add(t.root),Hi={m:t,i:n.c,r:n.r,p:{x:0,y:0,z:0},D:0,d:0,y:0,yaw:0,slip:0,v:0,steer:0,vy:0,spin:0},bm({clock:0,go:!1},.016)}function Mm(){Hi&&(Hi.m.root.parent?.remove(Hi.m.root),Hi.m.drop(),Hi=null)}function bm(n,t){let e=Hi,i=e.r.length/4,s=Math.min(i-1,(n.clock||0)/.2),r=Math.min(i-2,s|0),a=Math.min(1,s-r),o=c=>Jt(e.r[r*4+c],e.r[r*4+4+c],a),l=o(0)/10;e.v=Math.max(0,(l-e.D)/t),e.D=l;let f=o(1)/20;e.steer=En(e.steer,ve((f-e.d)/t*.15,-1,1),6,t),e.d=f,e.slip=o(3)/50,e.y=Rt.ground(l,f)+o(2)/20,e.air=o(2)>4;let d=Rt.pos(l,f);e.p={x:d.x,y:e.y,z:d.z},e.yaw=Math.atan2(d.tx,d.tz),zt&&pm(e,t);let x=be?Math.abs(l-be.D):9;e.m.root.visible=x>2.2||x<-1,e.m.blob.visible=!1}var Bd=(n,t)=>`${Math.abs(n-t).toFixed(1).replace(".",",")} seconden`;function kd(n,t,e,...i){Ne.pos?.remove(),Ne.inf?.remove(),Ne.map?.parentNode?.remove(),zt.res=1;let s=_t("div","ov res"),r=_t("div","box");return r.append(_t("h2","",n)),t!=null&&r.append(_t("div","sts",t)),r.append(_t("div","mid",e),...i),s.append(r),kn.append(s),r}function eM(){let n=zt,t=am[pi]?.[ct.sp]||[0,0],e=_t("div","row");e.append(fe("sm","Andere baan",()=>{Hn(),ya()}),fe("sm","Ander dier",Hn)),kd(n.rec&&n.old?"Nieuw record!":["","Gereden!","Zilver, knap!","Goud, wauw!"][n.med],ee.med(Fd[n.med]),`<div class="groot">${Cr(n.time)}</div>${n.old?n.rec?`${Bd(n.time,n.old)} sneller dan je schim`:`${Bd(n.time,n.old)} trager dan je schim`:"Volgende keer race je tegen je eigen schim."}<br>${n.med<3?`${ee.med(Fd[n.med+1])} vanaf ${Cr(t[n.med===1?1:0])}`:""}`,fe("big","Nog een keer",()=>Ks()),e),n.news?.length&&Ma(n.news)}function Sm(){let n=ct.vs>=0?ct.vs:1;dn={i:0,k:[ct,Yd(n)],n:[Zs()[Ze.cur],Zs()[n]||"Speler 2"],t:[],rec:[]},Oo()}var wd=n=>{let t=_t("i");return t.textContent=n,t.innerHTML};function nM(){let n=dn;if(!n.i){let s=kd("Klaar, "+n.n[0]+"!",null,`<div class="groot">${Cr(zt.time)}</div>Geef de telefoon door aan <b>${wd(n.n[1])}</b>. Je racet tegen de schim van ${wd(n.n[0])}.`,fe("big","",()=>{n.i=1,Od(n.k[1]),Ks()}));s.querySelector("h2").textContent="Klaar, "+n.n[0]+"!",s.querySelector(".big").textContent=n.n[1]+" is klaar!";return}let t=n.t[0]<=n.t[1]?0:1,e=_t("div","row");e.append(fe("sm","Andere baan",()=>{Hn(),ya()}),fe("sm","Stoppen",Hn));let i=kd("",ee.bek("#ffc02e"),`<ol class="duo">${[t,1-t].map((s,r)=>`<li class="${r?"":"me"}"><span>${wd(n.n[s])}</span><b>${Cr(n.t[s])}</b></li>`).join("")}</ol>Het scheelt ${Bd(n.t[0],n.t[1])}. Jullie krijgen elk een ster.`,fe("big","Revanche!",()=>{n.i=0,n.t=[],n.rec=[],n.k.reverse(),n.n.reverse(),Od(n.k[0]),Ks()}),e);i.querySelector("h2").textContent=n.n[t]+" wint!",zt.news?.length&&Ma(zt.news)}function su(n){let t=Uo[n];vn={q:t,list:t.list,i:0,o:hm(ct.ch),p:$e.map(()=>0)},Oo()}var wm=()=>[ct.ch,...vn.o].sort((n,t)=>vn.p[t]-vn.p[n]||(t===ct.ch)-(n===ct.ch)),iM=()=>{let n=wm(),t=n.indexOf(ct.ch);return`Race ${vn.i+1} van ${vn.list.length}. Jij staat <b>${t+1}e</b> met <b>${vn.p[ct.ch]}</b> punten${t?`, ${$e[n[0]].name} leidt met ${vn.p[n[0]]}`:""}.`};function sM(){vn.i<vn.list.length-1?(vn.i++,Oo()):Em()}function rM(n){let t=new wt,e="metal";t.add(Tn([[0,0],[.42,0],[.42,.12],[.3,.2],[.12,.3],[.1,.55],[.2,.68],[.44,.9],[.56,1.25],[.6,1.5],[.55,1.5],[.5,1.25],[.38,.95],[0,.8]],30),n,e);for(let s of[-1,1])t.add(Ht([[s*.53,1.35,0],[s*.85,1.35,0],[s*.82,1,0],[s*.42,.88,0]],.05,16,8),n,e);t.add(Wt(.95,.24,.95,.06),"#4a2f6a","paint",[0,-.1,0]);let i=new hi;for(let s=0;s<10;s++){let r=s/10*Mt,a=s%2?.1:.22;i[s?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}for(let s of[.5,-.5])t.add(new yi(i,{depth:.04,bevelEnabled:!1}),"#ffffff","paint",[0,1.18,s-(s<0?.04:0)]);return t.mesh()}function Em(){let n=wm(),t=n.indexOf(ct.ch),e=t<3?3-t:0,i=vn.q,s=ct.tot;e&&(ct.cups[i.id]=Math.max(ct.cups[i.id]||0,e),ct.tot+=e*2,e===3&&xn("beker")),Zn(),an="podium",zt=null,be=null,gi.forEach(m=>qe.remove(m.m)),gi=[],$t.engine(0,0,0,0,!1),$t.music(vf[No]||"jungle"),$t.play("win");let r=Rt.pos(-9,0),a=Rt.ground(-9,0),o=Math.atan2(r.tx,r.tz);sn.set(r.x,a,r.z);let l=new tn,f=new wt;if([[0,1.5,"#ffc02e"],[3,1,"#d7dde8"],[-3,.6,"#d58a4e"]].forEach(([m,u,g],_)=>{f.add(Wt(2.9,u,4,.12),_?"#fff3da":"#ff6a3a","paint",[m,u/2,0]),f.add(dt(.5,.5,.08,28),g,"metal",[m,u/2,2.02],[Math.PI/2,0,0])}),l.add(f.mesh()),l.position.copy(sn),l.rotation.y=o,ls.forEach(m=>m.m.root.visible=m.m.blob.visible=!1),$s={g:l,ks:[],t:0},n.slice(0,3).forEach((m,u)=>{let g=ls[m].m,_=[0,3,-3][u];g.root.visible=!0,g.root.position.set(_,[1.5,1,.6][u],0).applyAxisAngle(um,o).add(sn),g.root.quaternion.identity(),g.root.rotation.set(0,o,0),g.root.scale.setScalar(1),$s.ks.push(g)}),e){let m=$s.tr=rM(Ud[e]);m.position.set([0,3,-3][t],[1.5,1,.6][t]+4.1,.2),m.scale.setScalar(.85),l.add(m)}qe.add(l);let d=_t("div","ov res"),p=_t("div","box");p.append(_t("h2","",["Jij wint de "+i.n+"!","Zilver in de "+i.n+"!","Brons in de "+i.n+"!"][t]||"Goed geracet!"),_t("div","sts",e?ee.bek(Ud[e]):""),_t("ol","rank",n.map((m,u)=>`<li class="${m===ct.ch?"me":""}">${u+1}<img alt="" src="${ba(m)}">${$e[m].name}<em>${vn.p[m]}</em></li>`).join("")),_t("div","",e?`Extra: +${e*2} ${ee.star(1)}`:"Bij de eerste drie win je een beker. Probeer het nog eens!"));let x=yf(s,ct.tot),c=Uo.indexOf(i),h=_t("div","row");h.append(fe("sm","Opnieuw",()=>{Tm(),su(c)}),fe("big","Klaar",()=>{Hn(),ya()})),p.append(h),d.append(p),kn.replaceChildren(d),x.length&&Ma(x)}function Tm(){$s&&(qe.remove($s.g),$s.g.traverse(n=>n.geometry?.dispose()),$s=null)}function aM(n){let t=$s;t.t+=n;let e=Math.atan2(Rt.at(Rt.tx,-9),Rt.at(Rt.tz,-9))+Math.sin(t.t*.4)*.4+.1,i=17-3.5*mm(t.t/2.5);on.fov=40,on.position.set(sn.x+Math.sin(e)*i,sn.y+4,sn.z+Math.cos(e)*i),on.lookAt(sn.x,sn.y+2.9,sn.z),t.ks.forEach((s,r)=>s.anim(n,{steer:0,v:0,slip:0,t:Gi+r,happy:!0,look:Math.sin(Gi*1.5+r)*.3})),t.tr&&(t.tr.rotation.y+=n*1.6),(t.c=(t.c||0)-n)<0&&(t.c=.35,yn.burst(sn.x+_e(-4,4),sn.y+5.5+_e(0,1.5),sn.z+_e(-2,3),16,4,Qd,{s:.22,gr:-3,drag:1.2,life:2.4})),nu([.235,0])}var oM=n=>{let t=0;for(;n;)t+=n&1,n>>=1;return t},Ar=[["r1","Rijd een race uit","race",1],["p1","Pak 25 parels","parel",25],["d1","Gebruik 5 voorwerpen","ding",5],["k1","Kleed je dier aan","kleed",1],["j1","Vlieg 5 keer van een schans","sprong",5],["s1","Rijd over 10 turbostroken","strook",10],["b1","Start met een raketstart: toeter vlak voor het licht op Toet! springt","start",1],["f1","Maak 5 drifts: stuur en houd Drift vast","drift",5],["w1","Win een race","win",1],["t1","Rijd een tijdrit","tijd",1],["m1","Race een keer met twee","samen",1],["h1","Raak 10 racers met een voorwerp","raak",10],["f2","Maak 5 superdrifts: hou een drift lang vol","sdrift",5],["a1","Race met 3 verschillende dieren","dier",3],["p2","Pak 150 parels","parel",150],["b2","Win een gouden beker","beker",1],["w2","Win op Vlot of Turbo","winvlot",1],["g1","Win in 4 werelden","wereld",4],["j2","Vlieg 30 keer van een schans","sprong",30],["a2","Race met 6 verschillende dieren","dier",6],["t2","Haal goud in een tijdrit","ttgoud",1],["w3","Win 10 races","win",10],["h2","Raak 40 racers","raak",40],["p3","Pak 500 parels","parel",500],["w4","Win op Turbo","winturbo",1],["i1","Bots als reus tegen 3 racers","reus",3],["v1","Win op een viaductbaan: IJsmaan of Taartenfeest","viaduct",1],["a3","Race met 10 verschillende dieren","dier",10]].map(([n,t,e,i])=>({id:n,n:t,k:e,m:i})),Am=n=>Math.min(n.m,n.k==="dier"||n.k==="wereld"?oM(ct.ct[n.k]||0):ct.ct[n.k]||0);function xn(n){if(!(ke==="samen"&&dn&&dn.k[dn.i]!==ct)){n&&(ct.ct[n]=(ct.ct[n]||0)+1);for(let t of Ar)if(!ct.op[t.id]&&Am(t)>=t.m){ct.op[t.id]=1;let e=ct.tot;if(ct.tot+=2,lM(`Opdracht gelukt: ${t.n.split(":")[0]}`),Zn(),!zt){let i=yf(e,ct.tot);i.length&&setTimeout(()=>an==="menu"&&!as(".nw")&&Ma(i),60)}}}}var Hd=[],Tr=null;function lM(n){Hd.push(n),Tr||Gd()}function Gd(){if(Tr?.remove(),Tr=null,Hd.length&&as(".ops,.nw")){Tr=_t("i"),setTimeout(Gd,500);return}let n=Hd.shift();n&&(Tr=_t("div","toast",`${ee.lijst}<span>${n}</span><b>+2</b>${ee.star(1)}`),as(".res")&&Tr.classList.add("li"),as("#stage").append(Tr),$t.play("bel"),setTimeout(Gd,3e3))}function cM(){let n=Ar.filter(t=>ct.op[t.id]).length;return fe("rnd",ee.lijst,Rm,`Opdrachten, ${n} van ${Ar.length} gelukt`)}function Rm(){let n=_t("div","ov"),t=_t("div","box ops"),e=_t("ol",""),i=Ar.filter(r=>ct.op[r.id]);[...Ar.filter(r=>!ct.op[r.id]).slice(0,6),...i.reverse()].forEach(r=>{let a=Am(r),o=ct.op[r.id];e.append(_t("li",o?"ok":"",`<span>${r.n}</span><em><i style="width:${a/r.m*100}%"></i><u>${a}/${r.m}</u></em><b>${o?ee.star(1):"+2"+ee.star(1)}</b>`))}),t.append(_t("h2","",`Opdrachten ${i.length}/${Ar.length}`),e,fe("big","Ok\xE9",()=>n.remove())),n.append(t),kn.append(n)}function yf(n,t){let e=[];return $e.forEach((i,s)=>{i.z&&n<i.z&&t>=i.z&&e.push({d:s,n:i.name})}),e.push(...fM(n,t)),e}function fM(n,t){let e=_f.filter(i=>n<Rs[i]&&t>=Rs[i]&&!(ct.st[i]>0)).map(i=>({w:i,n:Js[i].n}));for(let i of Bi)for(let s of i.o)n<s[2]&&t>=s[2]&&e.push({c:i,x:s,n:s[1]});return e}function hM(){let n=_f.find(e=>!_a(e));if(n)return`Nog <b>${Rs[n]-ct.tot}</b> ${ee.star(1)} tot ${Js[n].n}`;let t=Bi.flatMap(e=>e.o).filter(e=>e[2]>ct.tot).sort((e,i)=>e[2]-i[2])[0];return t?`Nog <b>${t[2]-ct.tot}</b> ${ee.star(1)} tot ${t[1]}`:`Je hebt <b>${ct.tot}</b> ${ee.star(1)}`}var dM={h:[0,0],b:[1,0],n:[1,6],p:[2,0]},uM=(n,t)=>{let e=$e[ct.ch],i=t[3]||(t[0]?"":n.k==="f"?{plons:"#8a5a3a",sloom:"#a98f6c",kwebbel:"#26222e",klieder:"#4cc76a",boing:"#5fd13e",vlek:"#f5a63a",tuut:"#8fa6cc",prik:"#5a4030",glij:"#2c3a66",glinster:"#fbf6ff"}[e.id]:e.col);return t[0]==="goud"?"linear-gradient(140deg,#fff0b0,#ffb92e 45%,#b8760c)":t[0]==="zilver"?"linear-gradient(140deg,#fff,#c3cad8 45%,#8a93a6)":i==="rb"?"conic-gradient(#ff5148,#ffc02e,#5fd13e,#2fb5e0,#8d55dc,#ff5db6,#ff5148)":i};function Vd(n,t){let e=_t("s");if(n.k==="f"||n.k==="c")return e.className="kl",e.style.background=uM(n,t),e;let i=n.o.indexOf(t),s=dM[n.k];return!i&&n.k!=="p"?_t("s","",ee.niet):(e.style.cssText=`background:url(${zo("webp","spul")}) ${(s[1]+i)/11*100}% ${s[0]/2*100}%/1200% 300%`,e)}function ru(n="h"){an="menu",ui=n;let t=$e[ct.ch],e=mi(ct.ch),i=_t("div","gar drs"),s=_t("h2"),r=_t("div","tabs"),a=_t("div","kast"),o=h=>h[2]<=ct.tot,l=(h,m)=>{if(s.innerHTML="",s.append(h.n+": "+m[1]),!o(m)){let u=_t("span","",`nog ${m[2]-ct.tot} ${ee.star(1)}`);s.append(u)}},f=(h,m)=>{m?e[h]=m:delete e[h],Zn(),va(),Ys=.35},d=()=>{let h=Bi.find(u=>u.k===ui),m=is(ui,e[ui]);l(h,m),[...r.children].forEach((u,g)=>u.className=Bi[g].k===ui?"on":""),a.replaceChildren(...h.o.map(u=>{let g=fe((u===m?"on":"")+(o(u)?"":" dicht"),"",()=>{if(!o(u)){l(h,u),$t.play("drop",.5);return}f(h.k,u[0]),d()},u[1]+(o(u)?"":`, nog ${u[2]-ct.tot} sterren`));return g.append(Vd(h,u)),o(u)||g.append(_t("em","",u[2]+ee.star(1))),g}))};for(let h of Bi){let m=fe("","",()=>{ui=h.k,d()},h.n);h.k==="f"?m.innerHTML=ee.paw:h.k==="c"?m.innerHTML=ee.kwast:m.append(Vd(h,h.o[{h:1,b:2,n:1,p:2}[h.k]])),r.append(m)}let p=_t("div","row"),x=fe("big","Klaar",()=>{$t.play("toet",.4,1.1),Mr(e)&&xn("kleed"),Hn()});p.append(fe("sm dob",ee.dob,()=>{for(let h of Bi){let m=h.o.filter(o),u=m[Math.random()*m.length|0];u[0]?e[h.k]=u[0]:delete e[h.k]}Zn(),va(),Ys=0,d()},"Verras me"),x),i.append(s,r,a,p);let c=_t("div","top");c.append(fe("rnd",ee.back,Hn,"Terug"),_t("div","logo",t.name),_t("i"),iu()),c.querySelector(".logo").style.fontSize="clamp(30px,8.5vmin,58px)",kn.replaceChildren(c,i),d()}function Cm(){let n=_t("div","ov"),t=_t("div","box wie");t.append(_t("h2","","Wie speelt er?")),Zs().forEach((e,i)=>{let s=Ze.kids[i]||{},r=fe("sm"+(i===Ze.cur?" on":""),`<span></span>${ee.star(1)}<b>${i===Ze.cur?ct.tot:s.tot||0}</b>`,()=>{if(n.remove(),i===Ze.cur)return;$d(i),Zn();let a=qd();a&&(a.cur=i,Wd("speelkist-v1",a)),_a(js(No))?Hn():cm(Js.jungle.load,()=>{gf("dag"),Hn()})});r.firstChild.textContent=e,t.append(r)}),n.onclick=e=>{e.target===n&&n.remove()},n.append(t),kn.append(n)}function Ma(n){let t=_t("div","ov nw"),e=_t("div","box"),i=n.find(l=>l.w),s=n.find(l=>l.d!=null),r=n.filter(l=>l.x).slice(0,i?3:4),a=_t("div","row"),o=_t("div","buit");if($t.play("bel"),setTimeout(()=>$t.play("win",.7),250),e.append(_t("h2","",i?(Zd[i.w]?"Nieuwe baan: ":"Nieuwe wereld: ")+i.n+"!":s?"Nieuw dier: "+s.n+"!":"Nieuw vrijgespeeld!")),s){let l=_t("div"),f=_t("img");f.alt="",f.src=ba(s.d),f.className="dier",l.append(f,_t("small","",s.n)),o.append(l)}if(i&&e.append(_t("img")),i){let l=e.lastChild;l.alt="",l.src=zo("jpg","m_"+i.w)}for(let l of r){let f=_t("div");f.append(Vd(l.c,l.x),_t("small","",l.n)),o.append(f)}o.children.length&&e.append(o),a.append(fe("sm","Straks",()=>t.remove()),i?fe("big","Meteen racen",()=>{ct.mood=i.w,Zn(),Oo()}):s?fe("big","Kies "+s.n,()=>{ct.ch=s.d,Zn(),Hn()}):fe("big","Aankleden",()=>{Hn(),ru(r[0].c.k)})),e.append(a),t.append(e),kn.append(t)}var uf={},pf=n=>$e[n].id+Mr(mi(n)),ba=n=>Mr(mi(n))&&uf[pf(n)]||zo("png","p_"+$e[n].id);function Im(){if(an!=="menu"||ui)return;let n=$e.findIndex((t,e)=>Mr(mi(e))&&!uf[pf(e)]);if(!(n<0)){try{uf[pf(n)]=pM(n)}catch{uf[pf(n)]=zo("png","p_"+$e[n].id)}document.querySelectorAll(`img[data-p="${n}"]`).forEach(t=>t.src=ba(n)),setTimeout(Im,90)}}function pM(n){let e=Jn.r,i=new $i,s=Ro(n,"",mi(n)),r=new Ln(160,160,{samples:4}),a=new ys("#fff",2.4),o=new Un(mi(n).h?31:26,1,.1,50),l=s.seat+1.06+(mi(n).h?.13:0);i.environment=qe.environment,i.environmentIntensity=.8,i.add(s.root,a),s.anim(.016,{steer:0,slip:0,v:0,t:1}),o.position.set(Math.sin(.42)*3.3,l+.2,Math.cos(.42)*3.3),o.lookAt(0,l,.05),a.position.copy(o.position).add(new U(2,3,0));let f=e.getClearColor(new Gt),d=e.getClearAlpha(),p=new Uint8Array(25600*4);e.setRenderTarget(r),e.setClearColor(0,0),e.clear(),e.render(i,o),e.readRenderTargetPixels(r,0,0,160,160,p),e.setRenderTarget(null),e.setClearColor(f,d),r.dispose(),s.drop(),a.dispose();let x=document.createElement("canvas");x.width=x.height=160;let c=x.getContext("2d"),h=c.createImageData(160,160);for(let m=0;m<160;m++)for(let u=0;u<160;u++){let g=(m*160+u)*4,_=((159-m)*160+u)*4,S=p[g+3]/255;for(let M=0;M<3;M++)h.data[_+M]=S?255*Math.pow(Math.min(1,p[g+M]/255/S*1.05),1/2.2):0;h.data[_+3]=p[g+3]}return c.putImageData(h,0,0),x.toDataURL()}function mM(){kn.replaceChildren(),Ne={};let n=Ne.pos=_t("div","pos"),t=Ne.inf=_t("div","info"),e=_t("div","rt"),i=Ne.map=_t("canvas");i.id="map",i.width=i.height=208,e.append(i,fe("rnd",ee.pause,au,"Pauze"));let s=_t("div","zone",`<i></i><i></i><b class="l">${ee.l}</b><b class="r">${ee.r}</b>`),r=_t("div","act"),a=_t("div","act lft"),o=()=>{let u=_t("button","dr",ee.drift+"<em>Drift</em>");return u.setAttribute("aria-label","Driften"),u},l=o(),f=o(),d=Ne.it=_t("button","it");d.setAttribute("aria-label","Voorwerp gebruiken of toeteren"),r.append(l,d),a.append(f),Ne.ctl=[s,r,a];let p=new Map,x=u=>(Er?u.clientY:u.clientX)<As/2?-1:1,c=()=>{let u=0;for(let _ of p.values())u=_;rs.steer=u||(ga.ArrowRight||ga.d?1:0)-(ga.ArrowLeft||ga.a?1:0);let g=s.children;for(let _ of[0,2])g[_].classList.toggle("on",rs.steer<0);for(let _ of[1,3])g[_].classList.toggle("on",rs.steer>0)};Ne.upd=c,Ne.rel=()=>{p.clear(),c()},s.addEventListener("pointerdown",u=>{u.preventDefault(),$t.unlock(),p.delete(u.pointerId),p.set(u.pointerId,x(u));try{s.setPointerCapture(u.pointerId)}catch{}c()}),s.addEventListener("pointermove",u=>{p.has(u.pointerId)&&p.get(u.pointerId)!==x(u)&&(p.set(u.pointerId,x(u)),c())});for(let u of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(u,g=>{p.delete(g.pointerId),c()});let h=(u,g,_)=>{u.addEventListener("pointerdown",S=>{S.preventDefault(),$t.unlock();try{u.setPointerCapture(S.pointerId)}catch{}u.classList.add("on"),g()});for(let S of["pointerup","pointercancel"])u.addEventListener(S,()=>{u.classList.remove("on"),_&&_()})},m=0;for(let u of[l,f])h(u,()=>{m++,rs.drift=!0},()=>{m=Math.max(0,m-1),rs.drift=m>0});if(h(d,Pm),kn.append(s,n,t,e,a,r),rs={steer:0,drift:!1},c(),Ir(),ct.n<3){let u=_t("div","hint","<div>Tik hier<br>voor links</div><div>Tik hier<br>voor rechts</div>"),g=_t("div","tip","<span>Gas geven gaat vanzelf. Houd vast om te blijven sturen.</span>");kn.append(u,g),setTimeout(()=>{u.remove(),g.remove()},5600)}}function Pm(){if(zt){if(!zt.go){zt.early=zt.t,$t.play("toet",.8,1.1);return}tu(be)}}function Ir(n){!Ne.pos||!zt||(zt.solo?(Ne.pos.classList.add("klok"),n=0):Ne.pos.innerHTML=`${be.rank+1}<small>e van 6</small>`,n&&(Ne.pos.classList.remove("ch"),Ne.pos.offsetWidth,Ne.pos.classList.add("ch")),Ne.inf.innerHTML=`<span>Ronde ${zt.lap||1}/${zt.laps}</span><span>${ee.mar}${be.mar}</span>`,be.roul<=0&&Lm(be.item))}function Lm(n){Ne.it.innerHTML=(n?ee[n==="drie"&&be.item&&be.n<3?be.n===2?"twee":"pepper":n]:We(ee.toet.replace(/<\/?svg[^>]*>/g,""),'style="opacity:.55"'))+`<em>${n?"Gebruik":"Toeter"}</em>`,Ne.it.classList.toggle("has",!!n)}function im(n,t=""){let e=_t("div","cd",`<b class="${t}">${n}</b>`);kn.append(e),setTimeout(()=>e.remove(),950)}var Ed=null;function Pr(n){Ed&&Ed.remove();let t=Ed=_t("div","say",n);kn.append(t),setTimeout(()=>t.remove(),1500)}var Do=null;function gM(){let n=Ne.map;if(zt.solo&&Ne.pos){let e=Cr(zt.time||0);Ne.kl!==e&&(Ne.pos.textContent=Ne.kl=e)}if(!n||!n.isConnected)return;let t=n.getContext("2d");if(!Do){let e=1e9,i=-1e9,s=1e9,r=-1e9;for(let o=0;o<Rt.n;o++)e=Math.min(e,Rt.px[o]),i=Math.max(i,Rt.px[o]),s=Math.min(s,Rt.pz[o]),r=Math.max(r,Rt.pz[o]);let a=176/Math.max(i-e,r-s);Do=(o,l)=>[104+(o-(e+i)/2)*a,104+(l-(s+r)/2)*a]}t.clearRect(0,0,208,208),t.lineJoin="round";for(let[e,i]of[[20,"#0d2f28"],[11,"#fff3da"]]){t.beginPath();for(let s=0;s<Rt.n;s+=4)t.lineTo(...Do(Rt.px[s],Rt.pz[s]));t.closePath(),t.lineWidth=e,t.strokeStyle=i,t.stroke()}for(let e of[...zt.ks.filter(i=>!i.me),...Hi?[Hi]:[],be]){let[i,s]=Do(e.p.x,e.p.z);t.beginPath(),t.arc(i,s,e.me?14:9,0,Mt),t.fillStyle=$e[e.i].col,t.fill(),t.lineWidth=e.me?6:3,t.strokeStyle=e.me?"#fff":"#0d2f28",t.stroke()}}var Rr=!1;function au(){if(an!=="race"||Rr)return;Rr=!0,$t.pause(!0);let n=_t("div","ov"),t=_t("div","box"),e=i=>()=>{Rr=!1,n.remove(),$t.pause(!1),i&&i()};t.append(_t("h2","","Pauze"),fe("big","Verder racen",e()),fe("sm","Opnieuw beginnen",e(Ks)),fe("sm","Stoppen",e(Hn))),n.append(t),kn.append(n)}function Dm(){let n=zt;if(n.solo)return ke==="samen"?nM():eM();n.res=1,Ne.pos.remove(),Ne.inf.remove(),Ne.map.parentNode.remove(),eu(!0);let t=_t("div","ov res"),e=_t("div","box"),i=[...n.ks].sort((r,a)=>r.rank-a.rank).map(r=>`<li class="${r.me?"me":""}">${r.rank+1}<img alt="" src="${ba(r.i)}">${$e[r.i].name}${ke==="beker"?`<em>+${_m[r.rank]}</em>`:""}</li>`).join("");e.append(_t("h2","",["Gewonnen!","Knap, tweede!","Goed, derde!"][be.rank]||"Goed gereden!"),_t("div","sts",[1,2,3].map(r=>ee.star(r<=n.stars)).join("")),_t("div","",`Jouw tijd: <b>${Cr(n.time)}</b>${n.rec?", een nieuw record!":""}<br>${hM()}`),_t("ol","rank",i),ke==="beker"?fe("big",vn.i<vn.list.length-1?"Volgende race":"Naar het podium",sM):fe("big","Nog een keer",()=>{Ks()}));let s=_t("div","row");ke==="beker"?s.append(_t("div","tus",iM())):s.append(fe("sm","Andere race",()=>{Hn(),ya()}),fe("sm","Ander dier",Hn)),e.append(s),t.append(e),kn.append(t),n.news?.length&&Ma(n.news)}addEventListener("keydown",n=>{ga[n.key]=1,an==="race"&&!Rr&&(n.key===" "&&!n.repeat&&(n.preventDefault(),Pm()),n.key==="Shift"&&(rs.drift=!0),n.key==="Escape"&&au(),Ne.upd&&Ne.upd())});addEventListener("keyup",n=>{delete ga[n.key],n.key==="Shift"&&(rs.drift=!1),an==="race"&&Ne.upd&&Ne.upd()});document.addEventListener("visibilitychange",()=>{document.hidden?(au(),$t.pause(!0)):(Rr||$t.pause(!1),Sa()),mf=0});for(let n of["gesturestart","dblclick","contextmenu"])document.addEventListener(n,t=>t.preventDefault());as("#gl").addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),300)});var xf=document.body.appendChild(_t("div"));xf.style.cssText="position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1";var Nm="";function Um(){let n=xf.clientWidth,t=xf.clientHeight,e=innerWidth,i=innerHeight;(!e||!i||n&&t&&i>e!=t>n)&&(e=n,i=t);let s=screen.orientation?.type||(typeof window.orientation=="number"?Math.abs(window.orientation)===90?"landscape":"portrait":"");return[e,i,i>e&&!s.startsWith("landscape")]}function Fm(){let n=Um(),[t,e,i]=n,s=as("#stage"),r=i!==Er;!t||!e||(Nm=n.join(),Er=i,As=Er?e:t,Ts=Er?t:e,s.style.width=As+"px",s.style.height=Ts+"px",s.style.transform=Er?`translateX(${t}px) rotate(90deg)`:"none",s.style.setProperty("--w",As+"px"),document.body.classList.toggle("rot",Er),document.body.classList.toggle("low",Ts<=430),document.body.classList.toggle("tiny",Ts<=345),Jn.size(As,Ts,window.TT_TEST?1:Math.min(2,devicePixelRatio||1)),on.aspect=As/Ts,on.updateProjectionMatrix(),r&&Ne.rel&&Ne.rel(),Rr&&qe&&Jn.render(qe,on))}var Sa=()=>{Um().join()!==Nm&&Fm()};for(let n of["resize","orientationchange","pageshow"])addEventListener(n,Sa);screen.orientation?.addEventListener?.("change",Sa);window.ResizeObserver&&new ResizeObserver(Sa).observe(xf);setInterval(Sa,250);var mf=0,Td=0,Ad=0,Lo=0,hf=0,sm=!1,Rd=[1,.85,.72,.6,.5];function xM(n){if(sm||an!=="race"||!zt.go||n>.2||(Td+=n,++Ad<80))return;let t=Td/Ad;if(Td=Ad=0,hf&&t>hf*.93){Lo=Math.max(0,Lo-1),Jn.setScale(Rd[Lo]),sm=!0;return}t>1/50&&Lo<Rd.length-1?(hf=t,Jn.setScale(Rd[++Lo])):hf=0}function Om(n){requestAnimationFrame(Om);let t=Math.min(.05,(n-mf)/1e3||.016),e=(n-mf)/1e3;mf=n,!(Rr||document.hidden)&&(dm(t),Jn.render(qe,on),xM(e))}Fm();(document.fonts?document.fonts.load("700 40px Fredoka"):Promise.resolve()).catch(()=>{}).then(()=>setTimeout(()=>{gf(window.TT_TEST?.mood||ct.mood),Hn(),window.TT_TEST||requestAnimationFrame(Om),as("#load").classList.add("off"),window.TT={kidOf:Yd,startM(n){pi=n,Ks()},OPS:Ar,CUPS:Uo,tel:xn,cupStart:su,cupEnd:Em,opBox:Rm,duelStart:Sm,get md(){return ke},set md(n){ke=n},get cup(){return vn},get duel(){return dn},get gho(){return Hi},tick:dm,render:()=>Jn.render(qe,on),get mem(){return ct},get inp(){return rs},grid:Ks,setMood:gf,menu:Hn,pickTrack:ya,results:Dm,use:tu,pipe:Jn,CHARS:$e,CAT:Bi,db:Ze,dress:ru,whoBox:Cm,wear:va,news:yf,por:ba,unlockBox:Ma,get race(){return zt},get cur(){return be},get state(){return an},get haz(){return $n.haz},get cam(){return on},get sc(){return qe},get karts(){return ls},get T(){return Rt}}},60));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
